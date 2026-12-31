/* Shared listing policy and website search. Never send private owner portfolios
   to this page. A public provider must authorize publication on the server. */
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const norm = value => String(value ?? '').normalize('NFKC').toLowerCase()
    .replace(/[,_\s-]+/g, ' ').trim();
  const available = status => ['available', 'vacant'].includes(norm(status));
  const listed = room => room?.is_listed === true && available(room.availability_status);
  const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 });
  const money = value => value == null || value === '' || !Number.isFinite(Number(value))
    ? 'Not specified' : currency.format(value);
  const furnishing = value => norm(value) === 'furnished' ? 'fully furnished' : norm(value);
  const coordinate = point => point && Number.isFinite(point.latitude) && Math.abs(point.latitude) <= 90 &&
    Number.isFinite(point.longitude) && Math.abs(point.longitude) <= 180;

  function distance(a, b) {
    if (!coordinate(a) || !coordinate(b)) return Infinity;
    const rad = Math.PI / 180;
    const h = Math.sin((b.latitude - a.latitude) * rad / 2) ** 2 +
      Math.cos(a.latitude * rad) * Math.cos(b.latitude * rad) *
      Math.sin((b.longitude - a.longitude) * rad / 2) ** 2;
    return 12742 * Math.asin(Math.sqrt(Math.min(1, h)));
  }

  function typeMatches(selected, property, room) {
    const wanted = norm(selected);
    const types = [norm(property.property_type), norm(room.room_type)];
    if (!wanted || types.includes(wanted)) return true;
    if (/^\d+\s*rk$/.test(wanted)) return types.some(value => value.replace(/ /g, '') === wanted.replace(/ /g, ''));
    if (wanted === 'room') return types.some(type => /^(single|double) room$/.test(type));
    if (wanted === 'flat') return types.some(type => /^(apartment|\d+\s*(bhk|rk))$/.test(type));
    if (wanted === 'pg') return types.some(type => /^(pg|paying guest)( |$)/.test(type));
    return false;
  }

  // property and room use the existing owner-access.js column names. Preference
  // and approximate locality centre are optional UI inputs, not database columns.
  function filter(records, query = {}) {
    const words = norm(query.place).split(' ');
    return records.filter(({ property, room, preference, areaCenter }) => {
      if (!property || !listed(room)) return false;
      if (property.status != null && norm(property.status) !== 'active') return false;
      const rent = Number(room.monthly_rent);
      if (!norm(room.monthly_rent) || !Number.isFinite(rent) || rent < 0 ||
          rent < (query.min ?? 0) || rent > (query.max ?? Infinity)) return false;
      const text = norm([property.property_name, property.locality, property.district].join(' '));
      return words.every(word => text.includes(word)) && typeMatches(query.propertyType, property, room) &&
        typeMatches(query.type, property, room) &&
        (!query.gender || norm(query.gender) === norm(preference)) &&
        (!query.furnishing || furnishing(query.furnishing) === furnishing(room.furnishing_status)) &&
        (!query.origin || distance(query.origin, areaCenter) <= 10);
    });
  }

  // Explicit opt-in only: the example already featured on the homepage.
  const example = {
    property: { property_name: 'Comfortable Single Room', locality: 'Bhangagarh', district: 'Guwahati', property_type: 'Room' },
    room: { room_type: 'Single Room', monthly_rent: 4000, furnishing_status: 'Semi-Furnished', availability_status: 'Available', is_listed: true },
    areaCenter: { latitude: 26.16, longitude: 91.78 }
  };

  function element(tag, text, style) {
    const node = document.createElement(tag);
    if (style) node.className = style;
    node.textContent = text;
    return node;
  }

  function describe(record) {
    const { property, room, preference } = record;
    return {
      name: property.property_name || 'Rental property',
      area: [property.locality, property.district].filter(Boolean).join(', ') || 'Locality not specified',
      type: [...new Set([property.property_type, room.room_type].filter(Boolean))].join(' · '),
      rent: money(room.monthly_rent) + ' / month',
      deposit: 'Deposit: ' + money(room.security_deposit),
      furnishing: room.furnishing_status || 'Furnishing not specified',
      preference: 'Preference: ' + (preference || 'Not specified'),
      status: record === example ? 'Example · Not bookable' : 'Available',
      distance: record.km == null ? '' : 'Approx. ' + record.km.toFixed(1) + ' km away'
    };
  }

  function card(record) {
    const info = describe(record);
    const item = element('article', '', 'property-card');
    const open = element('button', 'View details');
    open.type = 'button';
    open.setAttribute('aria-label', 'View details: ' + info.name);
    open.addEventListener('click', () => {
      byId('roomTitle').textContent = info.name;
      byId('roomFacts').replaceChildren(...[info.status, info.area, info.distance, info.type, info.rent,
        info.deposit, info.furnishing, info.preference, 'Exact address protected.']
        .filter(Boolean).map(value => element('p', value)));
      byId('roomDetails').showModal();
    });
    item.append(element('span', info.status, 'availability-badge'), element('h3', info.name),
      element('p', [info.area, info.distance].filter(Boolean).join(' · ')), element('p', info.type), element('strong', info.rent, 'property-price'),
      element('p', info.deposit), element('p', info.furnishing), open);
    return item;
  }

  const form = byId('roomSearch');
  const policy = { available, listed, filter };
  if (!form || !byId('roomPages')) {
    window.AponNestRooms = Object.freeze(policy);
    return;
  }

  // Build-time release gate. No storage, URL or runtime override.
  const PUBLIC_SEARCH_ENABLED = false;
  const PAGE_SIZE = 24;
  const MAX_OFFSET = 10000;
  const place = byId('searchLocation');
  const pages = byId('roomPages');
  const previous = byId('previousRooms');
  const next = byId('nextRooms');
  const results = byId('searchResults');
  let offset = 0;
  let clientPromise;
  let pending;
  let debounce;
  let revision = 0;

  async function publicClient() {
    const config = window.ROOMKHOJO_AUTH_CONFIG;
    if (!PUBLIC_SEARCH_ENABLED || !config?.origin || !config.basePath || !config.supabaseUrl ||
        !config.supabasePublishableKey || location.protocol !== 'https:' || location.origin !== config.origin ||
        !location.pathname.startsWith(config.basePath)) throw new Error('Search unavailable');
    if (!window.supabase?.createClient) {
      await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        const timer = setTimeout(() => { script.remove(); reject(); }, 12000);
        script.onload = () => { clearTimeout(timer); resolve(); };
        script.onerror = () => { clearTimeout(timer); script.remove(); reject(); };
        script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2/dist/umd/supabase.js';
        document.head.append(script);
      });
    }
    // Do not read, refresh or overwrite the dashboard login for anonymous browsing.
    return window.supabase.createClient(config.supabaseUrl, config.supabasePublishableKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false,
        storageKey: 'apon-public-search' }
    });
  }

  function required(ok) {
    if (!ok) throw new Error('Invalid listing response');
  }
  function numeric(value) {
    required((typeof value === 'number' || (typeof value === 'string' && value.trim())) &&
      Number.isFinite(Number(value)) && Number(value) >= 0);
    return Number(value);
  }

  function publicPage(rows, params) {
    required(Array.isArray(rows) && rows.length <= PAGE_SIZE);
    if (!rows.length) return { total: 0, items: [] };
    const total = numeric(rows[0].total_matches);
    required(Number.isSafeInteger(total) && total >= params.p_offset + rows.length &&
      rows.length === Math.min(PAGE_SIZE, total - params.p_offset));
    const ids = new Set();
    const items = rows.map(row => {
      required(numeric(row.total_matches) === total && typeof row.room_id === 'string' &&
        row.room_id && !ids.has(row.room_id) && typeof row.property_id === 'string' && row.property_id);
      ids.add(row.room_id);
      const { property_name, property_type, district, locality, room_type, furnishing_status, gender_preference } = row;
      required([property_name, property_type, district, locality, room_type, furnishing_status].every(
        value => value == null || typeof value === 'string'));
      required(gender_preference == null || ['men','women','any'].includes(gender_preference));
      const km = row.approx_distance_km == null ? null : numeric(row.approx_distance_km);
      required(params.p_lat == null || (km !== null && km <= 10));
      // The reviewed RPC enforces availability and visibility. Neither flag is
      // returned. Drop IDs and area coordinates before handing data to the UI.
      return {
        property: { property_name, property_type, district, locality },
        room: { room_type, furnishing_status, monthly_rent: numeric(row.monthly_rent),
          security_deposit: row.security_deposit == null ? null : numeric(row.security_deposit) },
        preference: gender_preference, km
      };
    });
    return { total, items };
  }

  const gps = byId('useGps');
  const gpsHint = byId('gpsStatus');
  const count = byId('resultCount');
  const cards = byId('roomCards');
  const notice = byId('catalogNotice');
  const tryExample = byId('tryExample');
  const retry = byId('retryRooms');
  let provider = null;
  let records = null;
  let origin = null;
  let gpsRequest = 0;
  let loadRequest = 0;
  let sample = false;

  function clearCards(message) {
    if (byId('roomDetails').open) byId('roomDetails').close();
    pages.hidden = true;
    cards.replaceChildren();
    count.textContent = message;
  }

  function busy(active) {
    results.setAttribute('aria-busy', String(active));
    byId('submitSearch').disabled = active;
  }

  function display({ items, total }) {
    clearCards(total ? total + (sample ? ' example' : ' available') + (total === 1 ? ' room' : ' rooms') :
      '0 matches. Try another area or clear the filters.');
    cards.replaceChildren(...items.map(card));
    pages.hidden = total <= PAGE_SIZE;
    previous.disabled = offset === 0;
    const remaining = offset + items.length < total;
    next.disabled = !remaining || offset + PAGE_SIZE > MAX_OFFSET;
    byId('pageNumber').textContent = (offset + 1) + '–' + (offset + items.length) + ' of ' + total;
    if (remaining && next.disabled) count.textContent += ' · Refine your filters to see more.';
  }

  function cancelSearch() {
    clearTimeout(debounce);
    revision++;
    pending?.controller.abort();
    pending = null;
    busy(false);
  }

  async function requestPage(params) {
    if (!PUBLIC_SEARCH_ENABLED) return;
    const signature = JSON.stringify(params);
    if (pending?.signature === signature) return;
    cancelSearch();
    const id = revision;
    const controller = new AbortController();
    pending = { controller, signature };
    busy(true);
    clearCards('Loading available rooms…');
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      clientPromise ??= publicClient().catch(error => { clientPromise = null; throw error; });
      const client = await clientPromise;
      if (id !== revision) return;
      controller.signal.throwIfAborted();
      const response = await client.rpc('apon_search_rooms', params).abortSignal(controller.signal);
      if (id !== revision) return;
      controller.signal.throwIfAborted();
      required(response?.error === null);
      const page = publicPage(response.data, params);
      if (offset && !page.items.length) return search(); // inventory shrank; restart at page one
      display(page);
    } catch {
      if (id !== revision) return;
      clearCards('Could not verify listings. Please try again.');
      retry.hidden = false;
    } finally {
      clearTimeout(timer);
      if (id === revision) { pending = null; busy(false); }
    }
  }

  function search(start = 0) {
    clearTimeout(debounce);
    if (!Number.isInteger(start) || start < 0 || start > MAX_OFFSET) return;
    offset = start;
    const rent = id => byId(id).value === '' ? null : byId(id).valueAsNumber;
    const min = rent('minRent');
    const max = rent('maxRent');
    const gender = byId('gender').value || null;
    if (!form.checkValidity() || [min, max].some(value => value != null && (!Number.isFinite(value) || value < 0)) ||
        (min ?? 0) > (max ?? Infinity)) {
      cancelSearch();
      clearCards('Enter non-negative rents. Maximum rent must be at least the minimum.');
      return;
    }
    const query = { place: place.value.trim(), propertyType: byId('propertyType').value,
      type: byId('accommodationType').value, min, max, gender,
      furnishing: byId('furnishing').value, origin };
    if (PUBLIC_SEARCH_ENABLED) {
      retry.hidden = true;
      return requestPage({ p_location: query.place || null, p_property_type: query.propertyType || null,
        p_room_type: query.type || null, p_min_rent: min, p_max_rent: max, p_gender: gender,
        p_furnishing: query.furnishing || null, p_lat: origin?.latitude ?? null,
        p_lon: origin?.longitude ?? null, p_limit: PAGE_SIZE, p_offset: offset });
    }
    if (!records) {
      if (!provider && !sample) clearCards('Live listings are not connected. You can test the filters with the example listing.');
      return;
    }
    const matches = filter(records, query);
    display({ total: matches.length, items: matches.slice(offset, offset + PAGE_SIZE) });
  }

  async function load() {
    retry.hidden = true;
    tryExample.hidden = PUBLIC_SEARCH_ENABLED || Boolean(provider);
    if (PUBLIC_SEARCH_ENABLED) return search(offset);
    const request = ++loadRequest;
    records = null;
    tryExample.textContent = sample ? 'Exit example' : 'Try the example listing';
    notice.textContent = sample ? 'Example only. This room cannot be booked.' : '';
    clearCards('Loading listings…');
    if (!provider && !sample) {
      clearCards('Live listings are not connected. You can test the filters with the example listing.');
      return;
    }
    try {
      const rows = sample ? [example] : await provider();
      if (request !== loadRequest) return;
      if (!Array.isArray(rows) || rows.some(row => !row?.property || !row?.room)) throw new Error();
      records = rows;
      search();
    } catch {
      if (request !== loadRequest) return;
      records = null;
      clearCards('Could not load listings. Please try again.');
      retry.hidden = false;
    }
  }

  function resetGps(message) {
    gpsRequest++;
    origin = null;
    gps.setAttribute('aria-pressed', 'false');
    gps.textContent = 'Near me';
    gpsHint.textContent = message || 'Search within 10 km using GPS, or type a location.';
  }
  gps.addEventListener('click', () => {
    if (origin || gps.textContent === 'Cancel') {
      resetGps();
      search();
      return;
    }
    const request = ++gpsRequest;
    gps.textContent = 'Cancel';
    gpsHint.textContent = 'Finding your location…';
    const fail = error => {
      if (gpsRequest !== request) return;
      const reason = error?.code === 1 ? 'Permission denied.' : error?.code === 3 ? 'Location timed out.' : 'Location unavailable.';
      resetGps(reason + ' Type your locality instead.');
      search();
    };
    try {
      navigator.geolocation.getCurrentPosition(({ coords }) => {
        if (gpsRequest !== request) return;
        if (!coordinate(coords)) return fail();
        origin = { latitude: Number(coords.latitude.toFixed(2)), longitude: Number(coords.longitude.toFixed(2)) };
        place.value = '';
        gps.textContent = 'Remove GPS';
        gps.setAttribute('aria-pressed', 'true');
        gpsHint.textContent = 'Within 10 km of you • approximate areas only. Listings without area coordinates are excluded.';
        search();
      }, fail, { timeout: 10000, maximumAge: 60000, enableHighAccuracy: false });
    } catch { fail(); }
  });
  form.addEventListener('input', event => {
    if (event.target === place) resetGps();
    if (!PUBLIC_SEARCH_ENABLED) return search();
    cancelSearch();
    retry.hidden = true;
    clearCards('Updating filters…');
    debounce = setTimeout(search, 320);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    search();
    byId('searchResults').focus();
  });
  form.addEventListener('reset', () => { resetGps(); cancelSearch(); queueMicrotask(search); });
  previous.addEventListener('click', () => { if (!previous.disabled && !pending) { search(offset - PAGE_SIZE); results.focus(); } });
  next.addEventListener('click', () => { if (!next.disabled && !pending) { search(offset + PAGE_SIZE); results.focus(); } });
  window.addEventListener('pagehide', () => { cancelSearch(); resetGps(); });
  window.addEventListener('pageshow', event => { if (event.persisted) search(); });
  retry.addEventListener('click', load);
  tryExample.addEventListener('click', () => { sample = !sample; load(); });
  document.querySelectorAll('[data-room-type]').forEach(link => link.addEventListener('click', () => {
    byId('propertyType').value = link.dataset.roomType;
    byId('accommodationType').value = '';
    search();
  }));
  // Only connect a public, server-filtered feed. Never query owner tables as a visitor.
  window.AponNestRooms = Object.freeze({ ...policy, connectPublicListings(loader) {
    if (PUBLIC_SEARCH_ENABLED) throw new Error('Cannot replace the public feed');
    if (typeof loader !== 'function') throw new TypeError('Public listing loader required');
    sample = false;
    provider = loader;
    return load();
  } });
  load();
})();
