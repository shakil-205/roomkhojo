/* The dashboard demo and Supabase session check are mutually exclusive.
   Never infer owner privileges from a URL, a successful login or signup metadata. */
(() => {
    'use strict';

    const byId = id => document.getElementById(id);
    const status = byId('ownerStatus');
    const account = byId('ownerAccount');
    const retry = byId('ownerRetry');

    function show(title, detail, { pending = false, signedIn = false, canRetry = false } = {}) {
        status.setAttribute('aria-busy', String(pending));
        byId('ownerStatusTitle').textContent = title;
        byId('ownerStatusDetail').textContent = detail;
        account.textContent = signedIn ? 'Account & sign out' : 'Sign in';
        account.hidden = pending;
        retry.hidden = !canRetry;
    }

    function loadScript(src) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            const timer = setTimeout(reject, 15000);
            script.onload = () => { clearTimeout(timer); resolve(); };
            script.onerror = () => { clearTimeout(timer); reject(); };
            script.src = src;
            document.head.append(script);
        });
    }

    async function preview() {
        const entry = byId('ownerAccess');
        document.body.dataset.dashboard = 'owner';
        entry.hidden = true;
        document.body.append(byId('ownerDemo').content.cloneNode(true));
        try {
            await loadScript('dashboard.js');
        } catch {
            document.body.replaceChildren(entry);
            entry.hidden = false;
            show('Preview unavailable', 'The demo could not load. Check your connection.');
        }
    }

    // Release gate for application SELECTs only. No URL, storage or metadata override.
    // Enable only after isolated tests of the real grants, RLS and owner provisioning.
    const OWNER_READS_ENABLED = false;
    // Separate release decision. No writes in preview, or until both gates are approved.
    const OWNER_PUBLISHING_ENABLED = false;
    const operation = byId('ownerOperation');
    const uuid = value => typeof value === 'string' &&
        /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(value);
    const inventory = byId('ownerInventory');

    function validId(value) {
        return (typeof value === 'string' && value.trim() !== '') || Number.isSafeInteger(value);
    }

    function requireData(condition) {
        if (!condition) throw new Error('Unverified owner data');
    }

    // The client narrows each query. Database grants and RLS remain authoritative.
    async function readPortfolio(client, userId, signal) {
        const rows = async query => {
            signal.throwIfAborted();
            const { data, error, count } = await query.abortSignal(signal);
            signal.throwIfAborted();
            requireData(!error && Array.isArray(data) && Number.isSafeInteger(count) && count >= data.length);
            return { data, count };
        };
        const { data: profiles, count: matches } = await rows(client.from('user_profiles')
            .select('auth_user_id,role,is_active,owner_id', { count: 'exact' })
            .eq('auth_user_id', userId).limit(2));
        const profile = profiles[0];
        if (matches !== 1 || profiles.length !== 1 || profile.auth_user_id !== userId ||
            profile.role !== 'owner' || profile.is_active !== true || !validId(profile.owner_id)) return null;

        const ownerId = profile.owner_id;
        const { data: owners, count: links } = await rows(client.from('owners').select('id', { count: 'exact' }).eq('id', ownerId).limit(2));
        if (links !== 1 || owners.length !== 1 || owners[0].id !== ownerId) return null;

        // Stable pages, including servers with a lower row cap. Never display partial results.
        async function children(table, columns, foreignKey, parents) {
            const ids = [...parents.keys()];
            const result = new Map();
            for (let i = 0; i < ids.length; i += 25) {
                const batch = ids.slice(i, i + 25);
                let offset = 0;
                let total;
                do {
                    const query = client.from(table).select(columns, { count: 'exact' });
                    const scoped = batch.length === 1 ? query.eq(foreignKey, batch[0]) : query.in(foreignKey, batch);
                    const { data: page, count } = await rows(scoped.order('id').range(offset, offset + 199));
                    total ??= count;
                    requireData(count === total && offset + page.length <= total && (page.length || !total));
                    for (const row of page) {
                        requireData(validId(row.id) && !result.has(row.id) && batch.includes(row[foreignKey]));
                        result.set(row.id, row);
                    }
                    offset += page.length;
                } while (offset < total);
            }
            return result;
        }

        const properties = await children('properties',
            'id,owner_id,property_name,property_code,district,locality,property_type,status',
            'owner_id', new Map([[ownerId, true]]));
        const floors = await children('floors', 'id,property_id,floor_number,floor_name',
            'property_id', properties);
        const rooms = await children('rooms',
            'id,floor_id,room_code,room_type,monthly_rent,security_deposit,availability_status,furnishing_status,is_listed',
            'floor_id', floors);
        for (const property of properties.values()) property.floors = [];
        for (const floor of floors.values()) {
            floor.rooms = [];
            properties.get(floor.property_id).floors.push(floor);
        }
        for (const room of rooms.values()) floors.get(room.floor_id).rooms.push(room);
        return [...properties.values()];
    }

    // Only invoked from a verified portfolio. Do not rely on client checks for authorization.
    function ownerActions(client, userId, signal) {
        const controls = [];
        let pending = false;
        let closed = false;
        function lock(value) {
            pending = value;
            inventory.setAttribute('aria-busy', String(value));
            for (const control of controls) control.disabled = value;
        }
        function track(...elements) { controls.push(...elements); }
        function notify(message) {
            operation.textContent = message;
            operation.focus();
        }
        async function submit(property, room, gender, area) {
            if (!OWNER_READS_ENABLED || !OWNER_PUBLISHING_ENABLED || pending || closed || signal.aborted) return;
            if (!uuid(property.id)) return;
            let name, params;
            if (room) {
                if (!uuid(room.id) || typeof room.is_listed !== 'boolean') return;
                const publish = !room.is_listed;
                if (publish && (!window.AponNestRooms.available(room.availability_status) ||
                    String(property.status).trim().toLowerCase() !== 'active' ||
                    !['any', 'men', 'women'].includes(gender))) return;
                name = 'apon_set_room_listing';
                params = { p_room_id: room.id, p_listed: publish, p_gender: publish ? gender : null };
            } else {
                if (!area) return;
                name = 'apon_set_property_area';
                params = { p_property_id: property.id, p_lat: area.lat, p_lon: area.lon };
            }
            lock(true);
            notify('Verifying your account and saving…');
            const request = new AbortController();
            const abort = () => request.abort();
            signal.addEventListener('abort', abort, { once: true });
            const timer = setTimeout(abort, 20000);
            const stop = new Promise((_, reject) => request.signal.addEventListener('abort', () => reject(), { once: true }));
            try {
                const auth = await Promise.race([client.auth.getUser(), stop]);
                request.signal.throwIfAborted();
                requireData(!auth.error && auth.data?.user?.id === userId);
                const result = await Promise.race([client.rpc(name, params).abortSignal(request.signal), stop]);
                request.signal.throwIfAborted();
                requireData(result?.error === null && result.data === true);
                // Replace the whole inventory, especially after an area change. Never
                // optimistically toggle a room or automatically restore earlier listings.
                const fresh = await Promise.race([readPortfolio(client, userId, request.signal), stop]);
                request.signal.throwIfAborted();
                const updated = fresh?.find(item => item.id === property.id);
                requireData(updated);
                const rooms = updated.floors.flatMap(floor => floor.rooms);
                if (room) {
                    const saved = rooms.find(item => item.id === room.id);
                    requireData(saved && saved.is_listed === params.p_listed);
                    if (params.p_listed) requireData(window.AponNestRooms.available(saved.availability_status) &&
                        String(updated.status).trim().toLowerCase() === 'active');
                } else {
                    requireData(rooms.every(item => item.is_listed === false));
                }
                closed = true;
                renderInventory(fresh, ownerActions(client, userId, signal));
                notify(room ? (params.p_listed ? 'Room published.' : 'Room unpublished.') :
                    'Area saved. Review availability and explicitly republish each eligible room.');
            } catch {
                if (signal.aborted) return;
                closed = true;
                operation.textContent = '';
                byId('ownerProperties').replaceChildren();
                inventory.hidden = true;
                show('Change not confirmed', 'Reload your inventory to check the current state before trying again.',
                    { signedIn: true, canRetry: true });
            } finally {
                clearTimeout(timer);
                signal.removeEventListener('abort', abort);
                if (!signal.aborted) lock(false);
            }
        }
        return { track, submit, signal };
    }

    function addAreaControls(card, node, property, actions) {
        const panel = node('div', '', 'publication-controls');
        const hint = node('p', 'At the property? Use its approximate area. Changing area removes existing listings.');
        hint.setAttribute('role', 'status');
        const button = node('button', 'Choose current area', 'btn soft');
        button.type = 'button';
        const cancel = node('button', 'Cancel area change', 'btn ghost');
        cancel.type = 'button';
        cancel.hidden = true;
        let area = null;
        let locating = false;
        let version = 0;
        function reset(message) {
            version++;
            area = null;
            locating = false;
            hint.textContent = message;
            button.textContent = 'Choose current area';
            cancel.hidden = true;
        }
        cancel.addEventListener('click', () => reset('No area change submitted.'));
        button.addEventListener('click', () => {
            if (actions.signal.aborted || locating) return;
            if (area) return actions.submit(property, null, null, area);
            const id = ++version;
            locating = true;
            cancel.hidden = false;
            button.textContent = 'Locating…';
            const fail = () => {
                if (id === version && !actions.signal.aborted) reset('Location unavailable. Check permission and retry.');
            };
            try {
                navigator.geolocation.getCurrentPosition(({ coords }) => {
                    if (actions.signal.aborted || id !== version) return;
                    const { latitude, longitude } = coords;
                    if (!Number.isFinite(latitude) || Math.abs(latitude) > 90 ||
                        !Number.isFinite(longitude) || Math.abs(longitude) > 180) return fail();
                    area = { lat: Number(latitude.toFixed(2)), lon: Number(longitude.toFixed(2)) };
                    locating = false;
                    hint.textContent = 'Confirm only at this property. Saving the rounded area unlists its rooms. You must relist manually.';
                    button.textContent = 'Save area and unlist rooms';
                }, fail, { enableHighAccuracy: false, maximumAge: 0, timeout: 10000 });
            } catch { fail(); }
        });
        actions.track(button, cancel);
        panel.append(hint, button, cancel);
        card.append(panel);
    }

    function addListingControls(tile, node, property, room, actions) {
        const panel = node('div', '', 'publication-controls');
        const gender = node('select', '');
        if (!room.is_listed) {
            const label = node('label', 'Gender preference');
            for (const [value, text] of [['any','Any gender'], ['men','Men'], ['women','Women']]) {
                const option = node('option', text);
                option.value = value;
                gender.append(option);
            }
            label.append(gender);
            panel.append(label);
        }
        const button = node('button', room.is_listed ? 'Unpublish room' : 'Publish room', 'btn primary');
        button.type = 'button';
        button.addEventListener('click', () => actions.submit(property, room, gender.value));
        actions.track(button, gender);
        panel.append(button);
        tile.append(panel);
    }

    function renderInventory(properties, actions) {
        const node = (tag, text, style) => {
            const el = document.createElement(tag);
            if (style) el.className = style;
            el.textContent = text;
            return el;
        };
        const fragment = document.createDocumentFragment();
        for (const property of properties) {
            const card = node('article', '', 'card');
            card.append(node('h3', property.property_name || property.property_code || 'Property'),
                node('p', [property.property_type, property.locality, property.district, property.status]
                    .filter(Boolean).join(' · ')));
            if (actions && uuid(property.id)) addAreaControls(card, node, property, actions);
            if (!property.floors.length) card.append(node('p', 'No floors visible.'));
            for (const floor of property.floors) {
                const group = node('details', '');
                group.append(node('summary', floor.floor_name || ('Floor ' + floor.floor_number)));
                if (!floor.rooms.length) group.append(node('p', 'No rooms visible.'));
                for (const room of floor.rooms) {
                    const tile = node('section', '', 'room-tile');
                    const eligible = window.AponNestRooms?.available(room.availability_status) &&
                        String(property.status).trim().toLowerCase() === 'active';
                    const listing = !eligible ? 'Not eligible for search' :
                        room.is_listed === true ? 'Listed' : room.is_listed === false ? 'Unlisted' : 'Listing unknown';
                    tile.append(node('h4', room.room_code || 'Room'),
                        node('p', [room.room_type, room.furnishing_status, room.availability_status, listing]
                            .filter(Boolean).join(' · ')),
                        node('p', 'Monthly rent: ' + (room.monthly_rent ?? '—') +
                            ' · Deposit: ' + (room.security_deposit ?? '—'), 'room-rent'));
                    if (actions) {
                        if (uuid(property.id) && uuid(room.id) && (room.is_listed === true ||
                            (eligible && room.is_listed === false))) {
                            addListingControls(tile, node, property, room, actions);
                        }
                    } else if (eligible && typeof room.is_listed === 'boolean') {
                        // Existing draft preview stays local when publishing is disabled.
                        const toggle = node('button', '', 'btn soft');
                        toggle.type = 'button';
                        const message = node('p', '', 'muted');
                        message.setAttribute('role', 'status');
                        let draft = room.is_listed;
                        function refresh() {
                            toggle.textContent = draft ? 'Unlist room (draft)' : 'List room (draft)';
                            toggle.setAttribute('aria-pressed', String(draft));
                            message.textContent = draft === room.is_listed ? 'No pending change.' :
                                (draft ? 'Listed' : 'Unlisted') + ' in preview only. Not saved or published.';
                        }
                        toggle.addEventListener('click', () => { draft = !draft; refresh(); });
                        refresh();
                        tile.append(toggle, message);
                    }
                    group.append(tile);
                }
                card.append(group);
            }
            fragment.append(card);
        }
        byId('ownerProperties').replaceChildren(fragment);
        inventory.hidden = false;
    }

    function signedOut() {
        show('Sign in required', 'Sign in to AponNest to check your account. Owner permissions are checked separately.');
    }

    function unavailable() {
        show('Workspace unavailable', 'Check your connection and permissions, then try again. No records are displayed.', { canRetry: true });
    }

    async function checkAccess() {
        const config = window.ROOMKHOJO_AUTH_CONFIG;
        if (!config?.origin || !config.basePath || !config.supabaseUrl || !config.supabasePublishableKey) {
            show('Configuration unavailable', 'AponNest authentication is not configured.', { canRetry: true });
            return;
        }
        if (location.protocol !== 'https:' || location.origin !== config.origin ||
            !location.pathname.startsWith(config.basePath)) {
            show('Preview environment', 'Use the published AponNest HTTPS site to check sign-in.');
            account.hidden = true;
            return;
        }

        show('Checking sign-in…', 'Verifying your session with Supabase.', { pending: true });
        await loadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2/dist/umd/supabase.js');
        const client = window.supabase.createClient(config.supabaseUrl, config.supabasePublishableKey, {
            auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
        });

        const { auth } = client;
        let current;
        let queued;
        function clearAccess() {
            clearTimeout(queued);
            current?.abort();
            operation.textContent = '';
            inventory.setAttribute('aria-busy', 'false');
            inventory.hidden = true;
            byId('ownerProperties').replaceChildren();
        }

        async function verify() {
            clearAccess();
            current = new AbortController();
            const { signal } = current;
            show('Checking sign-in…', 'Verifying your session with Supabase.', { pending: true });
            const timer = setTimeout(() => {
                clearAccess();
                unavailable();
            }, 15000);
            signal.addEventListener('abort', () => clearTimeout(timer), { once: true });
            try {
                const { data, error } = await auth.getUser();
                if (signal.aborted) return;
                if (error?.name === 'AuthSessionMissingError' || (!error && !data?.user)) {
                    signedOut();
                } else if (error || !validId(data?.user?.id)) {
                    unavailable();
                } else if (!OWNER_READS_ENABLED) {
                    show('Sign-in verified', 'Owner access is not enabled yet. Property records, editing and publishing are unavailable.', { signedIn: true });
                } else {
                    show('Checking owner access…', 'Loading your property workspace.', { pending: true });
                    const properties = await readPortfolio(client, data.user.id, signal);
                    if (signal.aborted) return;
                    if (!properties) {
                        show('Owner access unavailable', 'An active, linked owner account is required. Contact support to review your account.', { signedIn: true });
                    } else if (!properties.length) {
                        show('No properties visible', 'No properties are visible to this owner account. Creation is not enabled.', { signedIn: true });
                    } else {
                        const actions = OWNER_PUBLISHING_ENABLED ? ownerActions(client, data.user.id, signal) : null;
                        renderInventory(properties, actions);
                        show('Owner access verified', actions ? 'Manage room publication and approximate property areas.' :
                            'Read only · Listing previews are temporary. Publishing is disabled.', { signedIn: true });
                    }
                }
            } catch {
                if (!signal.aborted) unavailable();
            } finally {
                clearTimeout(timer);
            }
        }

        // Clear before yielding: no previous owner's data during an account change.
        function recheck() {
            clearAccess();
            show('Checking sign-in…', 'Rechecking your account.', { pending: true });
            queued = setTimeout(verify, 0);
        }
        auth.onAuthStateChange(event => {
            if (event === 'SIGNED_OUT') {
                clearAccess();
                signedOut();
            } else if (event !== 'INITIAL_SESSION') {
                recheck();
            }
        });
        window.addEventListener('pagehide', () => {
            clearAccess();
            show('Checking sign-in…', 'Rechecking your account.', { pending: true });
        });
        window.addEventListener('pageshow', event => { if (event.persisted) recheck(); });
        await verify();
    }

    if (new URLSearchParams(location.search).get('demo') === '1') {
        preview();
    } else {
        byId('ownerDemo').remove();
        checkAccess().catch(unavailable);
    }
})();
