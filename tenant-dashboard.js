/* ========================================
   AponNest PREMIUM+ TENANT DASHBOARD
   JAVASCRIPT DEVELOPMENT
======================================== */

(() => {
    "use strict";
    /* GLOBAL CONFIGURATION */
    const CONFIG = Object.freeze({
        appName: "AponNest",
        version: "1.0.0-demo",
        mode: "demo",
        currency: "INR",
        locale: "en-IN",
        mobileBreakpoint: 900,
        defaultTheme: "system",
        defaultLanguage: "en",
        toastDuration: 4000,
        maxUploadSize: 5 * 1024 * 1024,
        maxMaintenancePhotos: 5,
        maxVideoSize: 20 * 1024 * 1024

    });

    /* GLOBAL HELPER FUNCTIONS */

    /** @param {string} id */
const $ = id => document.getElementById(id);

    /**
 * @param {string} selector
 * @param {Document | Element} [root]
 */
const all = (selector, root = document) =>
    Array.from(root.querySelectorAll(selector));
    /**
 * @param {string} id
 * @param {any} value
 */
const setText = (id, value) => {
    const el = $(id);
    if (el) el.textContent = String(value);
};

    /**
 * @param {string} id
 * @param {boolean} [visible]
 */
const show = (id, visible = true) => {
    const el = $(id);
    if (el) el.hidden = !visible;
};

    /**
 * @param {string} id
 * @param {boolean} [enabled]
 */
const enable = (id, enabled = true) => {
    const el = $(id);
    if (el) el.disabled = !enabled;
};
      /* DASHBOARD STATE */

    const state = {

        currentPage: "overview",
        sidebarOpen: false,
        isOnline: navigator.onLine,
        isAuthenticated: false,
        currentUser: null,
        theme: "system",
        language: "en",
        tenantLocation: null,
        propertyLocation: null,
        isProcessing: false,
        toastTimer: null,
        popupAction: null

    };

    /* EVENT HANDLING HELPERS */

    const value = id => $(id)?.value || "";

    const checked = id =>
        Boolean($(id)?.checked);

    const on = (id, event, callback) => {

        const element = $(id);

        if (element) {
            element.addEventListener(event, callback);
        }

    };

    /* FINANCIAL CALCULATION HELPERS */

    const money = amount => {

        return new Intl.NumberFormat(CONFIG.locale, {
            style: "currency",
            currency: CONFIG.currency,
            maximumFractionDigits: 2
        }).format(Number(amount) || 0);

    };

    const parseMoney = text => {

        return Number(
            String(text || "").replace(/[^\d.-]/g, "")
        ) || 0;

    };

    const fieldAmount = id =>
        parseMoney($(id)?.textContent);
      /* DASHBOARD PAGE TITLES */

    const pageTitles = {
        overview: "Dashboard",
        "my-room": "My Room",
        rent: "My Rent",
        bills: "Bills & Utilities",
        payments: "Payments & Transactions",
        receipts: "Receipts & Invoices",
        deposit: "Security Deposit",
        verification: "Document Verification",
        maintenance: "Maintenance & Complaints",
        location: "Location & Navigation",
        notifications: "Notifications & Reminders",
        profile: "My Profile",
        settings: "Settings & Security"
    };

    /* MOBILE SIDEBAR MANAGEMENT */

    function toggleSidebar(open) {

        state.sidebarOpen =
            Boolean(open) &&
            window.innerWidth <= CONFIG.mobileBreakpoint;

        document.body.classList.toggle("menu-open", state.sidebarOpen);
    $("sidebar")?.classList.toggle(
            "open",
            state.sidebarOpen
        );

        $("sidebarOverlay")?.classList.toggle(
            "active",
            state.sidebarOpen
        );

        $("menuToggle")?.setAttribute(
            "aria-expanded",
            String(state.sidebarOpen)
        );

    }

    /* OPEN AND CLOSE SIDEBAR */

    function openSidebar() {
        toggleSidebar(true);
    }

    function closeSidebar() {
        toggleSidebar(false);
    }
      /* DASHBOARD PAGE SWITCHING */

    function navigateTo(page) {

        const targetPage = $(page);

        if (!Object.hasOwn(pageTitles, page) ||
            !targetPage ||
            !targetPage.classList.contains("dashboard-page")) {
            return;
        }

        state.currentPage = page;

        /* SWITCH DASHBOARD SECTIONS */

        all(".dashboard-page").forEach(section => {

            const isActive = section.id === page;

            section.classList.toggle("active", isActive);
            section.hidden = !isActive;

        });

        /* UPDATE ACTIVE NAVIGATION */

        all(".nav-item[data-page], .mobile-nav-item[data-page]")
            .forEach(button => {

                const isActive = button.dataset.page === page;

                button.classList.toggle("active", isActive);

                if (isActive) {
                    button.setAttribute("aria-current", "page");
                } else {
                    button.removeAttribute("aria-current");
                }

            });

        /* UPDATE DASHBOARD TITLE */

        setText("pageTitle", pageTitles[page]);

        /* CLOSE MOBILE SIDEBAR */

        closeSidebar();

        /* RETURN TO TOP */

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    }
      /* NAVIGATION EVENT HANDLING */

    function initializeNavigation() {

        /* DESKTOP AND MOBILE NAVIGATION */

        all(".nav-item[data-page], .mobile-nav-item[data-page]")
            .forEach(button => {

                button.addEventListener("click", event => {

                    event.preventDefault();

                    const page = button.dataset.page;

                    if (page) {
                        navigateTo(page);
                    }

                });

            });

        /* MOBILE MENU TOGGLE */

        on("menuToggle", "click", () => {

            toggleSidebar(!state.sidebarOpen);

        });

        

        /* SIDEBAR BACKGROUND OVERLAY */

        on("sidebarOverlay", "click", closeSidebar);

        /* NOTIFICATION BELL */

        on("notificationBtn", "click", () => {

            navigateTo("notifications");

        });

        /* ESCAPE KEY SUPPORT */

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeSidebar();
            }

        });

    }
      /* QUICK ACTION NAVIGATION */

    function initializeQuickActions() {

        all("[data-target-page], [data-page]:not(.nav-item):not(.mobile-nav-item)").forEach(button => {

            button.addEventListener("click", event => {

                event.preventDefault();

                const page = button.dataset.targetPage || button.dataset.page;

                if (page) {
                    navigateTo(page);
                }

            });

        });

        const quickActions = {
            quickRentBtn: "rent",
            quickPaymentBtn: "payments",
            quickReceiptBtn: "receipts",
            quickMaintenanceBtn: "maintenance",
            quickVerificationBtn: "verification",
            quickProfileBtn: "profile",
            quickLocationBtn: "location",
            quickBillsBtn: "bills",
            quickDepositBtn: "deposit"
        };

        Object.entries(quickActions).forEach(([id, page]) => {

            on(id, "click", () => navigateTo(page));

        });

    }

    /* RESPONSIVE SCREEN MANAGEMENT */

    function initializeResponsiveScreen() {

        window.addEventListener("resize", () => {

            if (window.innerWidth > CONFIG.mobileBreakpoint) {
                closeSidebar();
            }

        });

        window.addEventListener("orientationchange", () => {
            closeSidebar();
        });

    }
      /* TOAST NOTIFICATION ICONS */

    const toastIcons = {
        success: "✓",
        error: "✕",
        warning: "⚠",
        info: "ℹ"
    };

    /* SHOW TOAST NOTIFICATION */

    function showToast(title, message, type = "info") {

        const toast = $("tenantToast");

        if (!toast) return;

        clearTimeout(state.toastTimer);

        const safeType =
            Object.hasOwn(toastIcons, type) ? type : "info";

        toast.classList.remove(
            "success",
            "error",
            "warning",
            "info"
        );

        toast.classList.add(safeType);

        setText("tenantToastIcon", toastIcons[safeType]);
        setText("tenantToastTitle", title);
        setText("tenantToastMessage", message);

        toast.setAttribute("role", "status");

        show("tenantToast", true);

        state.toastTimer = setTimeout(() => {

            hideToast();

        }, CONFIG.toastDuration);

    }

    /* HIDE TOAST NOTIFICATION */

    function hideToast() {

        clearTimeout(state.toastTimer);

        show("tenantToast", false);

        state.toastTimer = null;

    }
      /* TOAST PROGRESS ANIMATION */

    function animateToastProgress() {

        const progress = $("tenantToastProgress");

        if (!progress) return;

        progress.getAnimations?.().forEach(animation => {

            animation.cancel();

        });

        if (window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) {
            return;
        }

        progress.animate?.(

            [
                {
                    transform: "scaleX(1)",
                    transformOrigin: "left"
                },
                {
                    transform: "scaleX(0)",
                    transformOrigin: "left"
                }
            ],

            {
                duration: CONFIG.toastDuration,
                easing: "linear",
                fill: "forwards"
            }

        );

    }

    /* TOAST EVENT INITIALIZATION */

    function initializeToast() {

        on("closeTenantToast", "click", hideToast);

        const toast = $("tenantToast");

        if (!toast) return;

        const observer = new MutationObserver(() => {

            if (!toast.hidden) {
                animateToastProgress();
            }

        });

        observer.observe(toast, {
            attributes: true,
            attributeFilter: ["hidden"]
        });

    }
      /* PREMIUM+ POPUP SYSTEM */

    function showPopup(
        title,
        message,
        type = "info",
        confirmAction = null
    ) {

        const overlay = $("tenantPopupOverlay");

        if (!overlay) {
            showToast(title, message, type);
            return;
        }

        const safeType =
            Object.hasOwn(toastIcons, type) ? type : "info";

        const card = overlay.querySelector(".popup-card");

        card?.classList.remove(
            "success", "error", "warning", "info"
        );

        card?.classList.add(safeType);

        setText("tenantPopupIcon", toastIcons[safeType]);
        setText("tenantPopupTitle", title);
        setText("tenantPopupMessage", message);

        state.popupAction =
            typeof confirmAction === "function"
                ? confirmAction : null;

        state.previousFocus = document.activeElement;

        show("tenantPopupCancel", Boolean(state.popupAction));

        setText(
            "tenantPopupConfirm",
            state.popupAction ? "Confirm" : "OK"
        );

        show("tenantPopupOverlay", true);

        $("tenantPopupConfirm")?.focus();

    }

    /* CLOSE POPUP */

    function closePopup() {

        show("tenantPopupOverlay", false);

        state.popupAction = null;

        state.previousFocus?.focus?.();

        state.previousFocus = null;

    }
      /* POPUP BUTTON EVENTS */

    function initializePopup() {

        on("tenantPopupConfirm", "click", () => {

            const action = state.popupAction;

            closePopup();

            if (typeof action === "function") {
                action();
            }

        });

        on("tenantPopupCancel", "click", closePopup);

        on("tenantPopupClose", "click", closePopup);

        document.addEventListener("keydown", event => {

            const overlay = $("tenantPopupOverlay");

            if (event.key === "Escape" &&
                overlay && !overlay.hidden) {
                closePopup();
            }

        });

    }

    /* PREMIUM+ LOADING SCREEN */

    function showLoading(
        message = "Processing your request...",
        progress = 0
    ) {

        state.isProcessing = true;

        setText("tenantLoadingMessage", message);

        const bar = $("tenantLoadingProgress");

        const safeProgress =
            Math.max(0, Math.min(100, Number(progress) || 0));

        if (bar) {
            bar.style.width = `${safeProgress}%`;
        }

        show("tenantLoadingOverlay", true);

    }

    /* HIDE LOADING SCREEN */

    function hideLoading() {

        state.isProcessing = false;

        show("tenantLoadingOverlay", false);

    }
      /* MONTHLY RENT CALCULATION */

    function calculateRentSummary() {

        const monthlyRent = Math.max(
            0, fieldAmount("monthlyRent")
        );

        const previousDue = Math.max(
            0, fieldAmount("previousDue")
        );

        const utilityCharges = Math.max(
            0, fieldAmount("utilityCharges")
        );

        const lateFee = Math.max(
            0, fieldAmount("lateFee")
        );

        const paidAmount = Math.max(
            0, fieldAmount("rentTotalPaid")
        );

        const totalAmount =
            monthlyRent +
            previousDue +
            utilityCharges +
            lateFee;

        const outstandingBalance = Math.max(
            0, totalAmount - paidAmount
        );

        setText("rentMonthlyAmount", money(totalAmount));

        setText(
            "outstandingBalance",
            money(outstandingBalance)
        );

        return {
            monthlyRent,
            previousDue,
            utilityCharges,
            lateFee,
            paidAmount,
            totalAmount,
            outstandingBalance
        };

    }
      /* RENT PAYMENT STATUS */

    function updateRentStatus() {

        const summary = calculateRentSummary();

        const dueDateText = value("nextRentDue") ||
            $("nextRentDue")?.textContent || "";

        // A display-only date like “05 Dec” has no year. Do not guess one.
    const dueDate = /\b\d{4}\b/.test(dueDateText)
        ? new Date(dueDateText) : new Date(NaN);

        const today = new Date();

        today.setHours(0, 0, 0, 0);

        const validDate =
            !Number.isNaN(dueDate.getTime());

        let status = "Unpaid";

        if (summary.outstandingBalance <= 0) {

            status = "Paid";

        } else if (validDate && dueDate < today) {

            status = "Overdue";

        } else if (summary.paidAmount > 0) {

            status = "Partial";

        }

        const badge = $("rentStatusBadge");

        if (badge) {

            badge.textContent = status;

            badge.classList.remove(
                "paid", "unpaid", "partial", "overdue"
            );

            badge.classList.add(
                status.toLowerCase()
            );

        }

        setText("rentPendingAmount", money(summary.outstandingBalance));

        return status;

    }
      /* PAYMENT AMOUNT VALIDATION */

    function validatePaymentAmount(amount) {

        const balance =
            calculateRentSummary().outstandingBalance;

        const paymentAmount = Number(amount);

        if (!Number.isFinite(paymentAmount) ||
            paymentAmount <= 0) {

            showToast(
                "Invalid Amount",
                "Please enter a valid payment amount.",
                "error"
            );

            return false;

        }

        if (paymentAmount > balance) {

            showToast(
                "Payment Limit Exceeded",
                "Payment cannot exceed " + money(balance),
                "warning"
            );

            return false;

        }

        return true;

    }

    /* FULL RENT PAYMENT SELECTION */

    function selectFullPayment() {

        const balance =
            calculateRentSummary().outstandingBalance;

        const input = $("paymentAmount");

        if (input) {

            input.value = balance.toFixed(2);

        }

        setText("selectedPaymentAmount", money(balance));

    }

    /* PARTIAL PAYMENT SELECTION */

    function selectPartialPayment() {

        const input = $("paymentAmount");

        if (input) {

            input.value = "";
            input.focus();

        }

    }
      /* AVAILABLE PAYMENT METHODS */

    const paymentMethods = {

        upi: "UPI Payment",
        debit_card: "Debit Card",
        credit_card: "Credit Card",
        net_banking: "Net Banking",
        wallet: "Digital Wallet"

    };

    /* SELECT PAYMENT METHOD */

    function selectPaymentMethod(method) {

        if (!Object.hasOwn(paymentMethods, method)) {

            showToast(
                "Invalid Payment Method",
                "Please select a valid payment method.",
                "warning"
            );

            return;

        }

        state.selectedPaymentMethod = method;

        all("[data-payment-method]").forEach(button => {

            const selected =
                button.dataset.paymentMethod === method;

            button.classList.toggle("selected", selected);

            button.setAttribute(
                "aria-pressed",
                String(selected)
            );

        });

        setText(
            "selectedPaymentMethod",
            paymentMethods[method]
        );

    }

    /* INITIALIZE PAYMENT OPTIONS */

    function initializePaymentMethods() {

        all("[data-payment-method]").forEach(button => {

            button.addEventListener("click", () => {

                selectPaymentMethod(
                    button.dataset.paymentMethod
                );

            });

        });

    }
      /* PAYMENT CONFIRMATION */

    function confirmRentPayment() {

        const amount = Number(value("paymentAmount"));

        if (!validatePaymentAmount(amount)) {
            return;
        }

        const method = state.selectedPaymentMethod;

        if (!Object.hasOwn(paymentMethods, method)) {

            showToast(
                "Select Payment Method",
                "Please select a payment method.",
                "warning"
            );

            return;

        }

        showPopup(
            "Confirm Rent Payment",
            "Amount: " + money(amount) +
            " | Method: " + paymentMethods[method],
            "info",
            () => preparePaymentGateway(amount, method)
        );

    }

    /* SECURE PAYMENT GATEWAY PREPARATION */

    function preparePaymentGateway(amount, method) {

        showPopup(
            "Payment Gateway Not Connected",
            "Online payments are currently unavailable.",
            "info"
        );

    }

    /* INITIALIZE RENT PAYMENT EVENTS */

    function initializeRentPayments() {

        on("fullPaymentBtn", "click", selectFullPayment);

        on("partialPaymentBtn", "click", selectPartialPayment);

        on("proceedPaymentBtn", "click", confirmRentPayment);

        initializePaymentMethods();

    const updatePreview = () => {
        const amount = Math.max(0, Number(value("paymentAmount")) || 0);
        setText("paymentBaseAmount", money(amount));
        setText("finalPaymentAmount", money(amount));
        setText("paymentMessage", "Preview only. Live payments are unavailable.");
    };
    on("paymentAmount", "input", updatePreview);
    on("payAdvanceRent", "click", () => {
        $("paymentCategory").value = "advance";
        $("paymentAmount").value = String(fieldAmount("advanceTotalAmount"));
        updatePreview();
    });
    updatePreview();

    }
    // Demo rows only. Never treat dashboard markup as proof of a payment.
    function initializeReceiptActions() {
        if (CONFIG.mode !== 'demo') return;
        const card = $('documentPreviewCard');
        const output = $('documentPreviewContent');
        const documents = new Map();
        let selected = null;
        let origin = null;

        // Only existing synthetic transactions and invoices may be previewed.
        const categories = ['rent', 'electricity', 'water', 'internet', 'maintenance', 'parking'];
        const receipts = new Map([
            ['DEMO-TXN-0001', ['DEMO-RCP-0001', 'rent']],
            ['DEMO-ELEC-001', ['DEMO-RCP-0002', 'electricity']],
            ['DEMO-DEP-TXN-001', ['DEMO-DEP-TXN-001', 'deposit']]
        ]);
        for (const body of ['receiptTableBody', 'invoiceTableBody', 'depositHistoryBody']) {
            const invoice = body === 'invoiceTableBody';
            const deposit = body === 'depositHistoryBody';
            for (const row of $(body).rows) {
                const button = row.querySelector(invoice ? '[data-invoice]' : '[data-receipt]');
                if (!button) continue;
                const key = invoice ? button.dataset.invoice : button.dataset.receipt;
                const fields = Array.from(row.cells, cell => cell.textContent.trim());
                const id = fields[deposit ? 1 : 0];
                const type = invoice ? 'invoice' : 'receipt';
                const receipt = receipts.get(key);
                if (invoice ? key !== id || !/^DEMO-INV-000[1-6]$/.test(id)
                            : !receipt || receipt[0] !== id) continue;
                const category = invoice ? categories[Number(id.slice(-1)) - 1] : receipt[1];
                const date = fields[invoice ? 2 : deposit ? 0 : 1];
                const parts = date.match(/([A-Za-z]{3})[A-Za-z]* (\d{4})$/);
                const number = parts && 'JanFebMarAprMayJunJulAugSepOctNovDec'.indexOf(parts[1]);
                const month = parts && number >= 0 && number % 3 === 0
                    ? parts[2] + '-' + String(number / 3 + 1).padStart(2, '0') : '';
                const lines = [
                    'AponNest Premium+ — DEMO ' + type.toUpperCase(),
                    'Not an official document or proof of payment.',
                    'Reference: ' + id,
                    'Category: ' + fields[invoice ? 1 : 2],
                    (invoice ? 'Billing month: ' : 'Date: ') + date,
                    'Amount: ' + fields[3],
                    ...(invoice ? ['Balance: ' + fields[4], 'Due: ' + fields[5]]
                                : ['Transaction: ' + key, 'Method: ' + fields[4]])
                ];
                documents.set(key, {id, key, type, category, month, row, deposit, text: lines.join('\n')});
            }
        }

        function closePreview(restoreFocus = true) {
            card.hidden = true;
            output.textContent = '';
            selected = null;
            if (restoreFocus && origin && !origin.closest('[hidden]')) origin.focus();
            else if (restoreFocus) $('receiptSearch').focus();
            origin = null;
        }

        const buttons = all('button[data-receipt], button[data-invoice]');
        for (const button of buttons) {
            const doc = documents.get(button.dataset.receipt || button.dataset.invoice);
            if (doc) button.setAttribute('aria-label', 'Preview demo ' + doc.type + ' ' + doc.id);
            button.addEventListener('click', () => {
                closePreview(false);
                const key = button.dataset.receipt || button.dataset.invoice;
                if (!doc || key !== doc.key || doc.type !== (button.hasAttribute('data-invoice') ? 'invoice' : 'receipt')) {
                    showToast('Unavailable', 'No matching demo document.', 'warning');
                    return;
                }
                origin = button;
                selected = doc;
                navigateTo('receipts');
                output.textContent = doc.text;
                card.hidden = false;
                output.focus();
                card.scrollIntoView({block: 'nearest'});
            });
        }
        on('closeDocumentPreview', 'click', () => closePreview());
        on('downloadDemoDocument', 'click', () => {
            if (!selected || card.hidden) return;
            const link = document.createElement('a');
            const blob = new Blob([selected.text], {type: 'text/plain;charset=utf-8'});
            const url = URL.createObjectURL(blob);
            link.href = url;
            link.download = 'AponNest-Demo-' + selected.id + '.txt';
            document.body.appendChild(link);
            link.click();
            link.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        });
        on('shareDemoDocument', 'click', async () => {
            if (!selected || card.hidden) return;
            try {
                if (navigator.share) {
                    await navigator.share({title: 'AponNest Demo ' + selected.type, text: selected.text});
                } else {
                    await navigator.clipboard.writeText(selected.text);
                    showToast('Copied', 'Demo document copied.', 'success');
                }
            } catch (error) {
                if (error.name !== 'AbortError') showToast('Unavailable', 'Unable to share.', 'warning');
            }
        });
        function filterRows() {
            closePreview(false);
            const query = $('receiptSearch').value.trim().toLowerCase();
            const category = $('receiptCategory').value;
            const type = $('documentType').value;
            const month = $('receiptMonth').value;
            let count = 0;
            for (const doc of documents.values()) {
                if (doc.deposit) continue; // Separate deposit page, not part of these tables.
                doc.row.hidden = ![doc.id, doc.key].some(id => id.toLowerCase().includes(query)) ||
                    (category !== 'all' && doc.category !== category) ||
                    (type !== 'all' && doc.type !== type) || (month && doc.month !== month);
                if (!doc.row.hidden) count++;
            }
            setText('documentFilterStatus', type === 'statement' ? 'Statements are unavailable in demo mode.' :
                count + ' matching demo documents in these tables. Deposit receipts are under Deposit.');
        }
        on('searchReceipts', 'click', filterRows);
        on('resetReceiptFilters', 'click', () => {
            $('receiptSearch').value = $('receiptMonth').value = '';
            $('receiptCategory').value = $('documentType').value = 'all';
            filterRows();
        });
    }

          /* SECURITY DEPOSIT CALCULATION */

    function calculateSecurityDeposit() {

        const totalDeposit = Math.max(
            0, fieldAmount("requiredDeposit")
        );

        const depositPaid = Math.max(
            0, fieldAmount("depositPaidAmount")
        );

        const depositDeduction = Math.max(
            0, fieldAmount("depositDeductions")
        );

        const depositRefunded = Math.max(
            0, fieldAmount("depositRefunded")
        );

        const pendingDeposit = Math.max(
            0, totalDeposit - depositPaid
        );

        const refundableAmount = Math.max(
            0,
            depositPaid -
            depositDeduction -
            depositRefunded
        );

        setText(
            "outstandingDeposit",
            money(pendingDeposit)
        );

        setText(
            "refundableDeposit",
            money(refundableAmount)
        );

        return {
            totalDeposit,
            depositPaid,
            depositDeduction,
            depositRefunded,
            pendingDeposit,
            refundableAmount
        };

    }
          /* SECURITY DEPOSIT REFUND REQUEST */

    function requestDepositRefund() {

        const deposit = calculateSecurityDeposit();

        if (deposit.refundableAmount <= 0) {

            showToast(
                "Refund Unavailable",
                "No refundable deposit balance is available.",
                "warning"
            );

            return;

        }

        showPopup(
            "Security Deposit Refund",
            "Potential refundable balance: " +
            money(deposit.refundableAmount) +
            ". Refund eligibility requires owner approval and verification.",
            "info",
            prepareRefundRequest
        );

    }

    /* REFUND REQUEST PREPARATION */

    function prepareRefundRequest() {

        showPopup(
            "Refund Service Unavailable",
            "Refund requests require secure backend integration.",
            "info"
        );

    }

    /* REFUND STATUS DISPLAY */

    function viewRefundStatus() {

        const status =
            $("depositRefundTrackingStatus")?.textContent ||
            "Not available";

        showPopup(
            "Security Deposit Refund Status",
            "Current Status: " + status,
            "info"
        );

    }
          /* SECURITY DEPOSIT HISTORY */

    function viewDepositHistory() {

        const deposit = calculateSecurityDeposit();

        const history = [

            "SECURITY DEPOSIT SUMMARY",
            "",
            "Total Deposit: " +
                money(deposit.totalDeposit),

            "Deposit Paid: " +
                money(deposit.depositPaid),

            "Pending Deposit: " +
                money(deposit.pendingDeposit),

            "Total Deductions: " +
                money(deposit.depositDeduction),

            "Amount Refunded: " +
                money(deposit.depositRefunded),

            "Refundable Balance: " +
                money(deposit.refundableAmount),

            "",
            "DEMO SUMMARY"

        ].join("\n");

        showPopup(
            "Security Deposit History",
            history,
            "info"
        );

    }

    /* SECURITY DEPOSIT BUTTON EVENTS */

    function initializeSecurityDeposit() {

        on(
            "requestRefundBtn",
            "click",
            requestDepositRefund
        );

        on("trackDepositRefund", "click", viewRefundStatus);

        on("depositHistoryBtn", "click", viewDepositHistory);

        calculateSecurityDeposit();

    }
          /* ALLOWED DOCUMENT TYPES */

    const allowedDocumentTypes = [
        "application/pdf",
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    /* DOCUMENT FILE VALIDATION */

    function validateDocumentFile(file) {

        if (!file) {

            showToast(
                "No Document Selected",
                "Please select a document.",
                "warning"
            );

            return false;

        }

        if (!allowedDocumentTypes.includes(file.type)) {

            showToast(
                "Invalid File Type",
                "Only PDF, JPG, PNG and WEBP files are allowed.",
                "error"
            );

            return false;

        }

        if (file.size > CONFIG.maxUploadSize) {

            showToast(
                "File Too Large",
                "Maximum document size is 5 MB.",
                "error"
            );

            return false;

        }

        if (file.size === 0) {

            showToast(
                "Empty Document",
                "Please select a valid document.",
                "error"
            );

            return false;

        }

        return true;

    }
          /* DOCUMENT SELECTION */

    function selectTenantDocument(event) {

        const input = event.target;

        const file = input.files?.[0];

        state.selectedDocument = null;

        setText("selectedDocumentName", "No file selected");

        if (!validateDocumentFile(file)) {

            input.value = "";

            return;

        }

        state.selectedDocument = file;

        setText("selectedDocumentName", file.name);

        setText(
            "selectedDocumentSize",
            (file.size / 1024).toFixed(2) + " KB"
        );

        setText("selectedDocumentType", file.type);

        showToast(
            "Document Selected",
            "Document is ready for review.",
            "success"
        );

    }

    /* DOCUMENT PREVIEW INFORMATION */

    function previewTenantDocument() {

        const file = state.selectedDocument;

        if (!file) {

            showToast(
                "No Document",
                "Please select a document first.",
                "warning"
            );

            return;

        }

        showPopup(
            "Document Information",
            "File: " + file.name +
            "\nSize: " +
            (file.size / 1024).toFixed(2) + " KB",
            "info"
        );

    }
          /* DOCUMENT UPLOAD PREPARATION */

    function uploadTenantDocument() {

        const file = state.selectedDocument;

        if (!validateDocumentFile(file)) {
            return;
        }

        showPopup(
            "Document Upload Unavailable",
            "Secure document storage is not connected yet.",
            "info"
        );

    }

    /* DOCUMENT VERIFICATION STATUS */

    function viewVerificationStatus() {

        const status =
            $("tenantVerificationStatus")?.textContent ||
            "Not submitted";

        showPopup(
            "Document Verification Status",
            "Current Status: " + status,
            "info"
        );

    }

    /* REMOVE SELECTED DOCUMENT */

    function removeTenantDocument() {

        state.selectedDocument = null;

        const input = $("identityDocumentFront");

        if (input) {
            input.value = "";
        }

        setText("selectedDocumentName", "No file selected");
        setText("selectedDocumentSize", "0 KB");
        setText("selectedDocumentType", "-");

        showToast(
            "Document Removed",
            "Selected document has been removed.",
            "info"
        );

    }

    /* DOCUMENT VERIFICATION EVENTS */

    function initializeDocumentVerification() {

        on("identityDocumentFront", "change", selectTenantDocument);
        on("previewDocumentBtn", "click", previewTenantDocument);
        on("uploadDocumentBtn", "click", uploadTenantDocument);
        on("removeDocumentBtn", "click", removeTenantDocument);
        on("verificationStatusBtn", "click", viewVerificationStatus);

    }
          /* MAINTENANCE REQUEST VALIDATION */

    function validateMaintenanceRequest() {

        const category =
            value("maintenanceCategory").trim();

        const priority =
            value("maintenancePriority").trim();

        const title =
            value("maintenanceTitle").trim();

        const description =
            value("maintenanceDescription").trim();

        if (!category) {

            showToast(
                "Category Required",
                "Please select a maintenance category.",
                "warning"
            );

            return false;

        }

        if (!priority) {

            showToast(
                "Priority Required",
                "Please select the issue priority.",
                "warning"
            );

            return false;

        }

        if (title.length < 5 || title.length > 100) {

            showToast(
                "Invalid Title",
                "Enter a title between 5 and 100 characters.",
                "warning"
            );

            return false;

        }

        if (description.length < 10 ||
            description.length > 2000) {

            showToast(
                "Invalid Description",
                "Enter between 10 and 2000 characters.",
                "warning"
            );

            return false;

        }

        return true;

    }
          /* MAINTENANCE PHOTO VALIDATION */

    function selectMaintenancePhotos(event) {

        const input = event.target;

        const files = Array.from(input.files || []);

        state.maintenancePhotos = [];

        setText("maintenancePhotoCount", "0 / 5");

        if (files.length > CONFIG.maxMaintenancePhotos) {

            showToast(
                "Photo Limit Exceeded",
                "You can select a maximum of 5 photos.",
                "warning"
            );

            input.value = "";
            return;

        }

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        for (const file of files) {

            if (!allowedTypes.includes(file.type) ||
                file.size > CONFIG.maxUploadSize ||
                file.size === 0) {

                showToast(
                    "Invalid Photo",
                    "Select JPG, PNG or WEBP photos under 5 MB.",
                    "error"
                );

                input.value = "";
                return;

            }

        }

        state.maintenancePhotos = files;

        setText(
            "maintenancePhotoCount",
            files.length + " / 5"
        );

        if (files.length > 0) {

            showToast(
                "Photos Selected",
                files.length + " photos selected successfully.",
                "success"
            );

        }

    }
          /* MAINTENANCE PHOTO PREVIEW */

    function previewMaintenancePhotos() {

        const files = state.maintenancePhotos || [];

        if (files.length === 0) {

            showToast(
                "No Photos",
                "Please select maintenance photos first.",
                "warning"
            );

            return;

        }

        const preview = files.map((file, index) =>

            (index + 1) + ". " + file.name

        ).join("\n");

        showPopup("Selected Photos", preview, "info");

    }

    /* REMOVE MAINTENANCE PHOTOS */

    function removeMaintenancePhotos() {

        state.maintenancePhotos = [];

        const input = $("maintenancePhotos");

        if (input) input.value = "";

        setText("maintenancePhotoCount", "0 / 5");

        showToast("Photos Removed", "Selection cleared.", "info");

    }

    /* MAINTENANCE VIDEO VALIDATION */

    function selectMaintenanceVideo(event) {

        const input = event.target;
        const file = input.files?.[0];

        state.maintenanceVideo = null;

        setText("maintenanceVideoName", "No video selected");

        if (!file) return;

        if (!["video/mp4", "video/webm"].includes(file.type) ||
            file.size > CONFIG.maxVideoSize ||
            file.size === 0) {

            input.value = "";

            showToast(
                "Invalid Video",
                "Select an MP4 or WEBM video up to 20 MB.",
                "error"
            );

            return;

        }

        state.maintenanceVideo = file;

        setText("maintenanceVideoName", file.name);

        showToast("Video Selected", "Video is ready.", "success");

    }
          /* MAINTENANCE COMPLAINT SUBMISSION */

    function submitMaintenanceRequest(event) {

        event?.preventDefault();

        if (!validateMaintenanceRequest()) {
            return;
        }

        showPopup(
            "Maintenance Request",
            "Your form is ready. Complaint submission requires backend integration.",
            "info"
        );

    }

    /* MAINTENANCE STATUS */

    function viewMaintenanceStatus() {

        const status =
            $("maintenanceRequestStatus")?.textContent ||
            "No active maintenance request";

        showPopup(
            "Maintenance Request Status",
            status,
            "info"
        );

    }

    /* MAINTENANCE BUTTON EVENTS */

    function initializeMaintenance() {

        on("maintenancePhotos",
            "change", selectMaintenancePhotos);

        on("maintenanceVideo",
            "change", selectMaintenanceVideo);

        on("previewMaintenancePhotosBtn",
            "click", previewMaintenancePhotos);

        on("removeMaintenancePhotosBtn",
            "click", removeMaintenancePhotos);

        on("submitMaintenanceBtn",
            "click", submitMaintenanceRequest);

        on("maintenanceForm",
            "submit", submitMaintenanceRequest);

        on("maintenanceStatusBtn",
            "click", viewMaintenanceStatus);

    }
          /* TENANT GPS LOCATION DETECTION */

    let gpsRequest = 0;
    function detectTenantLocation() {
        if (!checked('allowTenantGPS')) {
            showToast('GPS disabled', 'Allow GPS in Settings → Location Privacy first.', 'warning');
            return;
        }
        const request = ++gpsRequest;

        if (!navigator.geolocation) {

            showToast(
                "GPS Unavailable",
                "Your browser does not support GPS.",
                "error"
            );

            return;

        }

        showLoading("Detecting your current location...", 30);

        navigator.geolocation.getCurrentPosition(

            position => {

                if (request !== gpsRequest || !checked('allowTenantGPS')) return;
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                state.tenantLocation = {
                    latitude,
                    longitude,
                    accuracy: position.coords.accuracy
                };

                setText("tenantLatitude", latitude.toFixed(6));

                setText("tenantLongitude", longitude.toFixed(6));

                setText(
                    "tenantLocationAccuracy",
                    Math.round(position.coords.accuracy) + " metres"
                );

                setText("tenantLocationPermission", "Granted");
            setText("tenantLocationStatus", "Location detected");

                hideLoading();

                showToast(
                    "Location Detected",
                    "Your current location has been detected.",
                    "success"
                );

            },

            error => {

                if (request !== gpsRequest) return;
                hideLoading();
                handleLocationError(error);

            },

            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0
            }

        );

    }
          /* GPS ERROR HANDLING */

    function handleLocationError(error) {

        const messages = {
            1: "Location permission denied. Please allow location access or enter your address manually.",
            2: "Your current location is unavailable.",
            3: "Location detection timed out. Please try again."
        };

        const message =
            messages[error.code] ||
            "Unable to detect your current location.";

        state.tenantLocation = null;

        setText("tenantLatitude", "-");
        setText("tenantLongitude", "-");
        setText("tenantLocationAccuracy", "-");
        setText("tenantLocationPermission", error.code === 1 ? "Denied" : "Unavailable");
    setText("tenantLocationStatus", "Location unavailable");

        showToast(
            "Location Error",
            message,
            "warning"
        );

    }

    /* MANUAL ADDRESS ENTRY */

    function saveManualLocation() {

        const address =
            value("tenantCurrentAddress").trim();

        if (address.length < 5 ||
            address.length > 500) {

            showToast(
                "Invalid Address",
                "Please enter a valid address.",
                "warning"
            );

            return;

        }

        state.manualLocation = address;

        state.tenantLocation = null;
    ["tenantLatitude", "tenantLongitude", "tenantLocationAccuracy"].forEach(id => setText(id, "—"));

        setText("tenantLocationStatus", "Manual address selected");

        showToast(
            "Address Selected",
            "Your manual address has been updated for this session.",
            "success"
        );

    }
          /* PROPERTY LOCATION ACCESS */

    function viewPropertyLocation() {

        showPopup(
            "Property Location Locked",
            "Complete the required service payment and verification to access the property location.",
            "info"
        );

    }

    /* PROPERTY NAVIGATION */

    function startPropertyNavigation() {

        showPopup(
            "Navigation Locked",
            "Property navigation requires verified access from the AponNest server.",
            "warning"
        );

    }

    /* CURRENT LOCATION ON GOOGLE MAPS */

    function viewCurrentLocationOnMap() {

        const location = state.tenantLocation;

        if (!location) {

            showToast(
                "Location Required",
                "Please detect your current location first.",
                "warning"
            );

            return;

        }

        const coordinates =
            location.latitude + "," + location.longitude;

        const mapURL =
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(coordinates);

        showPopup(
            "Open Google Maps",
            "Your current coordinates will be shared with Google Maps.",
            "info",
            () => window.open(
                mapURL, "_blank", "noopener,noreferrer"
            )
        );

    }
          /* RESET TENANT LOCATION */

    function resetTenantLocation() {
        gpsRequest++;
        hideLoading();

        state.tenantLocation = null;
        state.manualLocation = "";

        setText("tenantLatitude", "-");
        setText("tenantLongitude", "-");
        setText("tenantLocationAccuracy", "-");

        setText(
            "tenantLocationStatus",
            "Location not detected"
        );

        setText("tenantLocationPermission", "Not Requested");

        const input = $("tenantCurrentAddress");

        if (input) {
            input.value = "";
        }

        showToast(
            "Location Reset",
            "Your current location has been cleared.",
            "info"
        );

    }

    /* LOCATION BUTTON CONNECTIONS */

    function initializeLocation() {
        on('allowTenantGPS', 'change', () => {
            if (!checked('allowTenantGPS')) resetTenantLocation();
        });

        on("detectTenantLocation",
            "click", detectTenantLocation);

        on("updateTenantLocation",
            "click", saveManualLocation);

        on("unlockPropertyLocation",
            "click", viewPropertyLocation);

        on("startPropertyNavigation",
            "click", startPropertyNavigation);

        on("viewCurrentLocationBtn",
            "click", viewCurrentLocationOnMap);

        on("clearTenantLocation",
            "click", resetTenantLocation);

    }
          /* UNREAD NOTIFICATION COUNTER */

    function updateNotificationCount() {

        const unread = all(
            ".notification-item.unread"
        ).length;

        setText("notificationCount", unread);

        setText("unreadNotifications", unread);

        show("notificationCount", unread > 0);

        return unread;

    }

    /* MARK INDIVIDUAL NOTIFICATION AS READ */

    function markNotificationRead(notification) {

        if (!notification) return;

        notification.classList.remove("unread");

        notification.classList.add("read");

        notification.dataset.status = "read";

        updateNotificationCount();

    }

    /* MARK ALL NOTIFICATIONS AS READ */

    function markAllNotificationsRead() {

        all(".notification-item.unread")
            .forEach(notification => {

                markNotificationRead(notification);

            });

        updateNotificationCount();

        showToast(
            "Notifications Updated",
            "All notifications marked as read.",
            "success"
        );

    }

    /* INITIALIZE NOTIFICATION COUNTER */

    function initializeNotificationCount() {

        updateNotificationCount();

    }
          /* NOTIFICATION FILTER SYSTEM */

    function filterNotifications(filter = "all") {

        all(".notification-item").forEach(item => {

            const category = item.dataset.category || "";

            const visible =
                filter === "all" ||
                category === filter ||
                (filter === "unread" &&
                item.classList.contains("unread"));

            item.hidden = !visible;

        });

        all("[data-notification-filter]").forEach(button => {

            const active =
                button.dataset.notificationFilter === filter;

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

        });

    }

    /* RENT REMINDER */

    function viewRentReminder() {

        const summary = calculateRentSummary();

        showPopup(
            "Monthly Rent Reminder",
            "Outstanding balance: " +
            money(summary.outstandingBalance),
            "info"
        );

    }

    /* IMPORTANT ALERTS */

    function viewImportantAlerts() {

        filterNotifications("important");

    }

    /* PAYMENT NOTIFICATIONS */

    function viewPaymentNotifications() {

        filterNotifications("payment");

    }

    /* MAINTENANCE NOTIFICATIONS */

    function viewMaintenanceNotifications() {

        filterNotifications("maintenance");

    }
          /* NOTIFICATION PREFERENCES */

    function saveNotificationPreferences() {

        state.notificationPreferences = {

            rentReminders: checked("rentReminderToggle"),

            paymentAlerts: checked("paymentAlertToggle"),

            maintenanceAlerts: checked("maintenanceAlertToggle"),

            emailNotifications: checked("emailNotificationToggle"),

            smsNotifications: checked("smsNotificationToggle"),

            pushNotifications: checked("pushNotificationToggle")

        };

        showToast(
            "Preferences Updated",
            "Notification preferences updated for this session.",
            "success"
        );

    }

    /* NOTIFICATION EVENT CONNECTIONS */

    function initializeNotifications() {

        initializeNotificationCount();

        all(".notification-item").forEach(item => {

            item.addEventListener("click", () => {

                markNotificationRead(item);

            });

        });

        all("[data-notification-filter]").forEach(button => {

            button.addEventListener("click", () => {

                filterNotifications(
                    button.dataset.notificationFilter
                );

            });

        });

        on("markAllNotificationsRead", "click", markAllNotificationsRead);

        on("rentReminderBtn", "click", viewRentReminder);

        on("importantAlertsBtn", "click", viewImportantAlerts);

        on("paymentAlertsBtn", "click", viewPaymentNotifications);

        on("maintenanceAlertsBtn", "click", viewMaintenanceNotifications);

        on("saveNotificationPreferences",
            "click", saveNotificationPreferences);

    }
          /* TENANT PROFILE FIELDS */

    const personalProfileFields = [
        "profileFullName",
        "profileDateOfBirth",
        "profileGender"
    ];

    /* PROFILE EDITING CONTROL */

    function setProfileEditing(editing) {

        personalProfileFields.forEach(id => {

            const field = $(id);

            if (!field) return;

            if (field.tagName === "SELECT") {

                field.disabled = !editing;

            } else {

                field.readOnly = !editing;

            }

        });

        enable("editTenantProfile", !editing);
        enable("saveTenantProfile", editing);
        enable("cancelProfileEditing", editing);

        state.profileEditing = editing;

    }

    /* ENABLE PERSONAL PROFILE EDITING */

    function editPersonalProfile() {

        state.profileSnapshot = {};

        personalProfileFields.forEach(id => {

            state.profileSnapshot[id] = value(id);

        });

        setProfileEditing(true);

        setText(
            "profileUpdateMessage",
            "You can now edit your personal information."
        );

        $("profileFullName")?.focus();

    }
          /* SAVE PERSONAL PROFILE */

    function savePersonalProfile() {

        const fullName =
            value("profileFullName").trim();

        const dateOfBirth =
            value("profileDateOfBirth");

        if (fullName.length < 2 ||
            fullName.length > 100) {

            showToast(
                "Invalid Name",
                "Please enter a valid full name.",
                "warning"
            );

            return;

        }

        if (dateOfBirth &&
            new Date(dateOfBirth) > new Date()) {

            showToast(
                "Invalid Date",
                "Date of birth cannot be in the future.",
                "warning"
            );

            return;

        }

        state.personalProfile = {
            fullName,
            dateOfBirth,
            gender: value("profileGender")
        };

        setProfileEditing(false);

        setText("profileUpdateMessage",
            "Profile updated for this session.");

        showToast("Profile Updated",
            "Personal information updated locally.",
            "success");

    }

    /* CANCEL PROFILE EDITING */

    function cancelPersonalProfileEditing() {

        personalProfileFields.forEach(id => {

            if ($(id) && state.profileSnapshot) {
                $(id).value = state.profileSnapshot[id] || "";
            }

        });

        setProfileEditing(false);

        setText("profileUpdateMessage", "Editing cancelled.");

    }
          /* PHONE NUMBER VALIDATION */

    function validatePhoneNumber(phone) {

        return /^(?:\+91)?[6-9]\d{9}$/.test(
            phone.replace(/[\s-]/g, "")
        );

    }

    /* EMAIL ADDRESS VALIDATION */

    function validateEmailAddress(email) {

        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    }

    /* REQUEST PHONE NUMBER CHANGE */

    function requestPhoneChange() {

        const phone = value("newPhoneNumber").trim();

        if (!validatePhoneNumber(phone)) {

            showToast(
                "Invalid Phone Number",
                "Please enter a valid Indian mobile number.",
                "warning"
            );

            return;

        }

        showPopup(
            "Phone Verification Required",
            "Changing your registered phone number requires secure OTP verification.",
            "info"
        );

    }

    /* REQUEST EMAIL ADDRESS CHANGE */

    function requestEmailChange() {

        const email = value("newEmailAddress").trim();

        if (!validateEmailAddress(email)) {

            showToast(
                "Invalid Email",
                "Please enter a valid email address.",
                "warning"
            );

            return;

        }

        showPopup(
            "Email Verification Required",
            "Changing your email requires secure verification.",
            "info"
        );

    }
          /* ADDRESS AND EMERGENCY CONTACT FIELDS */

    const addressFields = [
        "profilePermanentAddress",
        "currentAddress",
        "emergencyContactName",
        "emergencyContactPhone",
        "emergencyContactRelation"
    ];

    /* ENABLE ADDRESS EDITING */

    function setAddressEditing(editing) {

        addressFields.forEach(id => {

            const field = $(id);

            if (!field) return;

            if (field.tagName === "SELECT") {
                field.disabled = !editing;
            } else {
                field.readOnly = !editing;
            }

        });

        enable("editAddressBtn", !editing);
        enable("saveAddressBtn", editing);
        enable("cancelAddressBtn", editing);

        state.addressEditing = editing;

    }

    /* EDIT ADDRESS INFORMATION */

    function editAddressInformation() {

        state.addressSnapshot = {};

        addressFields.forEach(id => {

            state.addressSnapshot[id] = value(id);

        });

        setAddressEditing(true);

        showToast(
            "Editing Enabled",
            "You can now edit your address and emergency contact.",
            "info"
        );

        $("profilePermanentAddress")?.focus();

    }
          /* SAVE ADDRESS INFORMATION */

    function saveAddressInformation() {

        const permanent = value("profilePermanentAddress").trim();
        const current = value("currentAddress").trim();
        const emergencyPhone = value("emergencyContactPhone").trim();

        if (permanent.length < 5 ||
            current.length < 5 ||
            permanent.length > 500 ||
            current.length > 500) {

            showToast("Invalid Address",
                "Please enter valid addresses.", "warning");

            return;
        }

        if (emergencyPhone &&
            !validatePhoneNumber(emergencyPhone)) {

            showToast("Invalid Contact",
                "Enter a valid emergency contact number.", "warning");

            return;
        }

        state.addressInformation = {};

        addressFields.forEach(id => {
            state.addressInformation[id] = value(id).trim();
        });

        setAddressEditing(false);

        showToast("Address Updated",
            "Information updated for this session.", "success");

    }

    /* CANCEL ADDRESS EDITING */

    function cancelAddressEditing() {

        addressFields.forEach(id => {

            if ($(id) && state.addressSnapshot) {
                $(id).value = state.addressSnapshot[id] || "";
            }

        });

        setAddressEditing(false);

    }

    /* PROFILE BUTTON CONNECTIONS */

    function initializeProfile() {

        on("editTenantProfile", "click", editPersonalProfile);
        on("saveTenantProfile", "click", savePersonalProfile);
        on("cancelProfileEditing", "click", cancelPersonalProfileEditing);

        on("changePhoneBtn", "click", requestPhoneChange);
        on("changeEmailBtn", "click", requestEmailChange);

        on("editAddressBtn", "click", editAddressInformation);
        on("saveAddressBtn", "click", saveAddressInformation);
        on("cancelAddressBtn", "click", cancelAddressEditing);

        setProfileEditing(false);
        setAddressEditing(false);

    }
          /* AVAILABLE DASHBOARD THEMES */

    const availableThemes = [
        "light",
        "dark",
        "system"
    ];

    /* APPLY DASHBOARD THEME */

    function applyDashboardTheme(theme) {

        if (!availableThemes.includes(theme)) {
            theme = "system";
        }

        state.theme = theme;

        const systemDark = window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches;

        const activeTheme =
            theme === "system"
                ? (systemDark ? "dark" : "light")
                : theme;

        document.body.dataset.theme = activeTheme;
    document.documentElement.dataset.theme =
            activeTheme;

        document.body.classList.toggle(
            "dark-mode",
            activeTheme === "dark"
        );

        document.body.classList.toggle(
            "light-mode",
            activeTheme === "light"
        );

        setText("currentTheme", theme);

    }

    /* THEME SELECTION */

    function selectDashboardTheme(theme) {

        applyDashboardTheme(theme);

        showToast(
            "Theme Updated",
            "Dashboard theme changed successfully.",
            "success"
        );

    }
          /* SAVE THEME PREFERENCE */

    function saveThemePreference(theme) {

        if (!availableThemes.includes(theme)) {
            return;
        }

        try {

            localStorage.setItem("roomkhojo_tenant_theme", theme);

        } catch (error) {

            console.warn("Theme storage unavailable.");

        }

        selectDashboardTheme(theme);

    }

    /* RESTORE SAVED THEME */

    function restoreThemePreference() {

        let theme = CONFIG.defaultTheme;

        try {

            theme = localStorage.getItem(
                "roomkhojo_tenant_theme"
            ) || CONFIG.defaultTheme;

        } catch (error) {

            console.warn("Unable to restore theme.");

        }

        applyDashboardTheme(theme);

    }

    /* INITIALIZE THEME BUTTONS */

    function initializeThemeSettings() {

        restoreThemePreference();

        $("tenantTheme").value = state.theme;
    on("saveTenantTheme", "click", () => saveThemePreference(value("tenantTheme")));

        window.matchMedia("(prefers-color-scheme: dark)")
            .addEventListener("change", () => {

                if (state.theme === "system") {
                    applyDashboardTheme("system");
                }

            });

    }
          /* FONT SIZE ADJUSTMENT */

    function applyFontSize(size) {

        const fontSizes = {
            small: "14px",
            normal: "16px",
            large: "18px",
            extra_large: "20px"
        };

        if (!Object.hasOwn(fontSizes, size)) {
            size = "normal";
        }

        state.fontSize = size;
    document.body.dataset.fontSize = size;

        document.documentElement.style.fontSize =
            fontSizes[size];

        setText("currentFontSize", size);

    }

    /* HIGH CONTRAST MODE */

    function applyHighContrast(enabled) {

        state.highContrast = Boolean(enabled);

        document.body.classList.toggle(
            "high-contrast",
            state.highContrast
        );

    }

    /* REDUCED MOTION MODE */

    function applyReducedMotion(enabled) {

        state.reducedMotion = Boolean(enabled);

        document.body.classList.toggle(
            "reduce-motion",
            state.reducedMotion
        );

    }

    /* RESET ACCESSIBILITY SETTINGS */

    function resetAccessibilitySettings() {

        applyFontSize("normal");
        applyHighContrast(false);
        applyReducedMotion(false);

        showToast(
            "Settings Reset",
            "Default accessibility settings restored.",
            "success"
        );

    }
          /* SAVE ACCESSIBILITY PREFERENCES */

    function saveAccessibilityPreferences() {

        const preferences = {
            fontSize: state.fontSize || "normal",
            highContrast: Boolean(state.highContrast),
            reducedMotion: Boolean(state.reducedMotion)
        };

        try {

            localStorage.setItem(
                "roomkhojo_tenant_accessibility",
                JSON.stringify(preferences)
            );

        } catch (error) {
            console.warn("Accessibility storage unavailable.");
        }

    }

    /* RESTORE ACCESSIBILITY PREFERENCES */

    function restoreAccessibilityPreferences() {

        try {

            const preferences = JSON.parse(
                localStorage.getItem(
                    "roomkhojo_tenant_accessibility"
                ) || "{}"
            );

            applyFontSize(preferences.fontSize || "normal");
            applyHighContrast(preferences.highContrast);
            applyReducedMotion(preferences.reducedMotion);

        } catch (error) {
            console.warn("Unable to restore preferences.");
        }

    }

    /* LANGUAGE SELECTION */

    function selectLanguage(language) {

        if (!["en", "hi", "as"].includes(language)) {
            return;
        }

        state.language = language;

        showToast("Language Selected",
            "Full translation support is not connected yet.",
            "info");

    }

    /* ACCESSIBILITY EVENT CONNECTIONS */

    function initializeAccessibility() {

        restoreAccessibilityPreferences();

        $("tenantFontSize").value = state.fontSize || "normal";
    $("enableHighContrast").checked = Boolean(state.highContrast);
    $("reduceDashboardAnimations").checked = Boolean(state.reducedMotion);
    on("saveAccessibilitySettings", "click", () => {
        applyFontSize(value("tenantFontSize"));
        applyHighContrast(checked("enableHighContrast"));
        applyReducedMotion(checked("reduceDashboardAnimations"));
        saveAccessibilityPreferences();
        setText("accessibilitySettingsMessage", "Accessibility settings applied.");
    });

    on("tenantPreferredLanguage", "change", event => {
            selectLanguage(event.target.value);
        });

        on("resetAccessibilityBtn", "click", () => {
            resetAccessibilitySettings();
            saveAccessibilityPreferences();
        });

    }
          /* AUTHENTICATION SESSION STATE */

    function initializeAuthSession() {

        state.isAuthenticated = false;
        state.currentUser = null;

        setText("sessionStatus", "Demo Session");

        setText("accountSecurityStatus",
            "Authentication integration pending");

    }

    /* AUTHENTICATION REQUIREMENT */

    function requireAuthentication() {

        showPopup(
            "Authentication Required",
            "Secure account authentication is not connected yet.",
            "warning"
        );

        return false;

    }

    /* CLEAR SESSION INFORMATION */

    function clearSessionInformation() {

        state.isAuthenticated = false;
        state.currentUser = null;
        state.selectedDocument = null;
        state.maintenancePhotos = [];
        state.maintenanceVideo = null;
        state.tenantLocation = null;
        state.propertyLocation = null;
        state.personalProfile = null;
        state.addressInformation = null;
        state.profileSnapshot = null;
        state.addressSnapshot = null;
        state.manualLocation = "";
        state.receiptPreview = "";
        state.invoicePreview = "";

    }

    /* LOGOUT CONFIRMATION */

    function requestLogout() {

        showPopup(
            "Exit tenant demo",
            "Leave this preview? This does not sign out a live account.",
            "warning",
            () => {

                clearSessionInformation();

                window.location.replace("login.html");

            }
        );

    }
          /* PASSWORD CHANGE SECURITY */

    function requestPasswordChange() {

        showPopup(
            "Change Password",
            "Password changes require secure authentication and identity verification.",
            "info"
        );

    }

    /* SECURITY PIN PREPARATION */

    function requestSecurityPin() {

        showPopup(
            "Security PIN",
            "Security PIN setup requires secure backend integration.",
            "info"
        );

    }

    /* TWO-FACTOR AUTHENTICATION */

    function requestTwoFactorAuthentication() {

        showPopup(
            "Two-Factor Authentication",
            "Two-factor authentication requires a verified account and secure MFA enrollment.",
            "info"
        );

    }

    /* SECURITY STATUS */

    function viewAccountSecurity() {

        const securityDetails = [
            "ACCOUNT SECURITY STATUS",
            "",
            "Authentication: Demo mode",
            "Password Protection: Integration pending",
            "Security PIN: Not configured",
            "Two-Factor Authentication: Not configured",
            "Session Protection: Integration pending"
        ].join("\n");

        showPopup(
            "Account Security",
            securityDetails,
            "info"
        );

    }
          /* LOGIN ACTIVITY */

    function viewLoginActivity() {

        showPopup(
            "Login Activity",
            "Verified login history requires secure authentication integration.",
            "info"
        );

    }

    /* ACTIVE DEVICE MANAGEMENT */

    function viewActiveDevices() {

        showPopup(
            "Active Devices",
            "Device and session information is unavailable in demo mode.",
            "info"
        );

    }

    /* LOGOUT FROM OTHER DEVICES */

    function logoutOtherDevices() {

        showPopup(
            "Manage Active Sessions",
            "Remote session termination requires secure backend integration.",
            "warning"
        );

    }

    /* ACCOUNT PRIVACY CONTROLS */

    function savePrivacyPreferences() {

        state.privacyPreferences = {

            profileVisibility:
                checked("profileVisibilityToggle"),

            locationSharing:
                checked("locationSharingToggle"),

            activitySharing:
                checked("activitySharingToggle")

        };

        showToast(
            "Privacy Preferences",
            "Preferences updated for this session only.",
            "success"
        );

    }
          /* ACCOUNT DATA EXPORT */

    function requestAccountDataExport() {

        showPopup(
            "Export Account Data",
            "Account data export requires secure identity verification.",
            "info"
        );

    }

    /* ACCOUNT DELETION REQUEST */

    function requestAccountDeletion() {

        showPopup(
            "Delete Account",
            "Account deletion requires identity verification and secure processing.",
            "warning"
        );

    }

    /* SECURITY BUTTON CONNECTIONS */

    function initializeAccountSecurity() {

        initializeAuthSession();

        on("changePasswordBtn",
            "click", requestPasswordChange);

        on("securityPinBtn",
            "click", requestSecurityPin);

        on("twoFactorAuthBtn",
            "click", requestTwoFactorAuthentication);

        on("accountSecurityBtn",
            "click", viewAccountSecurity);

        on("refreshTenantLoginHistory",
            "click", viewLoginActivity);

        on("refreshActiveDevices",
            "click", viewActiveDevices);

        on("logoutOtherDevices",
            "click", logoutOtherDevices);

        on("savePrivacyPreferencesBtn",
            "click", savePrivacyPreferences);

        on("exportAccountDataBtn",
            "click", requestAccountDataExport);

        on("deleteAccountBtn",
            "click", requestAccountDeletion);

        on("tenantSecureLogout",
            "click", requestLogout);

    }
          /* INTERNET CONNECTION MONITORING */

    function updateConnectionStatus(notify = false) {

        state.isOnline = navigator.onLine;

        show("tenantOfflineBanner", !state.isOnline);

        show("tenantOnlineBanner", state.isOnline && notify);

        setText(
            "connectionStatus",
            state.isOnline ? "Online" : "Offline"
        );

        clearTimeout(state.connectionTimer);

        if (state.isOnline && notify) {

            showToast(
                "Connection Restored",
                "Internet connection is available again.",
                "success"
            );

            state.connectionTimer = setTimeout(() => {

                show("tenantOnlineBanner", false);

            }, 3500);

        }

    }

    /* INTERNET CONNECTION EVENTS */

    function initializeConnectionMonitoring() {

        updateConnectionStatus();

        window.addEventListener("online", () => {

            updateConnectionStatus(true);

        });

        window.addEventListener("offline", () => {

            updateConnectionStatus();

            showToast(
                "Connection Lost",
                "Please check your internet connection.",
                "warning"
            );

        });

    }

    /* GLOBAL ERROR MONITORING */

    function initializeErrorMonitoring() {

        window.addEventListener("error", () => {

            console.warn("Dashboard runtime error detected.");

        });

        window.addEventListener("unhandledrejection", () => {

            console.warn("Dashboard operation failed.");

        });

    }
          /* MASTER DASHBOARD INITIALIZATION */

    function initializeTenantDashboard() {

        initializeErrorMonitoring();

        initializeNavigation();
        initializeQuickActions();
        initializeResponsiveScreen();

        initializeToast();
        initializePopup();

        initializeRentPayments();
        calculateRentSummary();
        updateRentStatus();

        initializeReceiptActions();
        initializeSecurityDeposit();

        initializeDocumentVerification();
        initializeMaintenance();

        initializeLocation();
        initializeNotifications();

        initializeProfile();

        initializeThemeSettings();
        initializeAccessibility();

        initializeAccountSecurity();
        initializeConnectionMonitoring();

        hideLoading();
        closeSidebar();

        navigateTo("overview");

        console.info(
            "AponNest Premium+ Tenant Dashboard initialized."
        );

        console.info(
            "Application mode: " + CONFIG.mode
        );

    }
          /* AUTOMATIC DASHBOARD STARTUP */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeTenantDashboard,
            { once: true }
        );

    } else {

        initializeTenantDashboard();

    }

    /* END OF AponNest PREMIUM+ TENANT DASHBOARD */

})();