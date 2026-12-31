/* =====================================
   AponNest PREMIUM+
   DASHBOARD JAVASCRIPT

   PART 1 OF 20

   OWNER + TENANT MANAGEMENT

   DEMONSTRATION VERSION
===================================== */

"use strict";


/* =====================================
   MAIN DASHBOARD CONFIGURATION
===================================== */

const RK = {

    appName: "AponNest",

    version: "Premium+",

    mode: "demo",

    currentPage: "overview",

    selectedBuilding: null,

    selectedFloor: null,

    selectedRoom: null,

    selectedMonth: "2027-03",

    // Fictional date for testing

    demoDate: "2027-03-12",

    // Data added in next parts

    buildings: [],
  // Buildings added through the demo form
newBuildings: [],

    tenants: [],

    tenancies: [],

    payments: [],

    bills: [],

    invoices: [],

    expenses: [],

    maintenance: [],

    deposits: []

};


/* =====================================
   OWNER DASHBOARD SECTIONS
===================================== */

RK.sections = {

    overview: "Overview",

    buildings: "Buildings & Rooms",

    rent: "Rent Ledger",

    tenants: "Tenants & History",

    invoices: "Invoices & Bills",

    expenses: "Expenses",

    maintenance: "Maintenance",

    reports: "Reports",

    settings: "Settings"

};


/* =====================================
   FIND HTML ELEMENT
===================================== */

/** @param {string} id */
function rkGet(id) {

    return document.getElementById(id);

}


/* =====================================
   FORMAT INDIAN CURRENCY
===================================== */

/** @param {number|string|null|undefined} amount */
function rkMoney(amount) {

    return "₹" + Number(amount || 0)
        .toLocaleString("en-IN", {

            maximumFractionDigits: 2

        });

}


/* =====================================
   FORMAT DATE
===================================== */

/** @param {string|null|undefined} value */
function rkDate(value) {

    if (!value) {

        return "Not available";

    }

    const date = new Date(
        value + "T00:00:00"
    );

    if (Number.isNaN(date.getTime())) {

        return "Invalid date";

    }

    return date.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

}


/* =====================================
   FORMAT MONTH
===================================== */

/** @param {string} value */
function rkMonth(value) {

    const date = new Date(
        value + "-01T00:00:00"
    );

    if (Number.isNaN(date.getTime())) {

        return "Invalid month";

    }

    return date.toLocaleDateString(
        "en-IN",
        {
            month: "long",
            year: "numeric"
        }
    );

}


/* =====================================
   SAFE TEXT DISPLAY
===================================== */

/** @param {unknown} value */
function rkEscape(value) {
    return String(value ?? "")
        .replace(/[&<>"']/g, function(char) {

            return {

                "&": "&amp;",

                "<": "&lt;",

                ">": "&gt;",

                '"': "&quot;",

                "'": "&#39;"

            }[char];

        });

}


/* =====================================
   END OF PART 1

   PART 2 WILL CONTINUE BELOW
===================================== */
/* =====================================
   AponNest PREMIUM+
   JAVASCRIPT PART 2 OF 20

   BUILDING, FLOOR & ROOM RECORDS

   FICTIONAL DEMO DATA
===================================== */


/* =====================================
   PROPERTY BUILDINGS
===================================== */

RK.buildings = [

    /* =================================
       BUILDING 1
    ================================= */

    {

        id: "p1",

        code: "RK-P-001",

        name: "Brahmaputra Residency",

        district: "Kamrup Metropolitan",

        locality: "Bhangagarh",

        address: "Bhangagarh, Guwahati, Assam",

        propertyType: "Residential Building",

        status: "pending",

        floors: [

            /* =========================
               GROUND FLOOR
            ========================= */

            {

                id: "p1-f0",

                number: 0,

                name: "Ground Floor",

                rooms: [

                    {

                        id: "p1-g1",

                        code: "G1",

                        type: "Single Room",

                        capacity: 1,

                        monthlyRent: 6500,

                        deposit: 7000,

                        rentBasis: "whole_room",

                        furnishing: "Semi-furnished",

                        notes: "Electricity billed separately",

                        isListed: false

                    },

                    {

                        id: "p1-g2",

                        code: "G2",

                        type: "PG Sharing",

                        capacity: 2,

                        monthlyRent: 4500,

                        deposit: 5000,

                        rentBasis: "per_occupant",

                        furnishing: "Furnished",

                        notes: "Two tenants can share",

                        isListed: false

                    },

                    {

                        id: "p1-g3",

                        code: "G3",

                        type: "PG Sharing",

                        capacity: 3,

                        monthlyRent: 4000,

                        deposit: 4500,

                        rentBasis: "per_occupant",

                        furnishing: "Furnished",

                        notes: "Three sharing beds",

                        isListed: false

                    }

                ]

            },


            /* =========================
               FIRST FLOOR
            ========================= */

            {

                id: "p1-f1",

                number: 1,

                name: "First Floor",

                rooms: [

                    {

                        id: "p1-101",

                        code: "101",

                        type: "1 RK",

                        capacity: 2,

                        monthlyRent: 9500,

                        deposit: 10000,

                        rentBasis: "whole_room",

                        furnishing: "Semi-furnished",

                        notes: "Attached bathroom",

                        isListed: false

                    },

                    {

                        id: "p1-102",

                        code: "102",

                        type: "Single Room",

                        capacity: 1,

                        monthlyRent: 7000,

                        deposit: 7500,

                        rentBasis: "whole_room",

                        furnishing: "Furnished",

                        notes: "Balcony available",

                        isListed: false

                    }

                ]

            },


            /* =========================
               SECOND FLOOR
            ========================= */

            {

                id: "p1-f2",

                number: 2,

                name: "Second Floor",

                rooms: [

                    {

                        id: "p1-201",

                        code: "201",

                        type: "1 BHK",

                        capacity: 3,

                        monthlyRent: 12500,

                        deposit: 15000,

                        rentBasis: "whole_room",

                        furnishing: "Semi-furnished",

                        notes: "Kitchen included",

                        isListed: false

                    },

                    {

                        id: "p1-202",

                        code: "202",

                        type: "2 BHK",

                        capacity: 4,

                        monthlyRent: 18000,

                        deposit: 20000,

                        rentBasis: "whole_room",

                        furnishing: "Unfurnished",

                        notes: "Family accommodation",

                        isListed: false

                    }

                ]

            }

        ]

    },


    /* =================================
       BUILDING 2
    ================================= */

    {

        id: "p2",

        code: "RK-P-002",

        name: "Uzan Heights",

        district: "Kamrup Metropolitan",

        locality: "Uzan Bazar",

        address: "Uzan Bazar, Guwahati, Assam",

        propertyType: "PG Accommodation",

        status: "pending",

        floors: [

            {

                id: "p2-f0",

                number: 0,

                name: "Ground Floor",

                rooms: [

                    {

                        id: "p2-g1",

                        code: "G1",

                        type: "PG Sharing",

                        capacity: 3,

                        monthlyRent: 5000,

                        deposit: 5000,

                        rentBasis: "per_occupant",

                        furnishing: "Furnished",

                        notes: "Wi-Fi included",

                        isListed: false

                    },

                    {

                        id: "p2-g2",

                        code: "G2",

                        type: "PG Sharing",

                        capacity: 2,

                        monthlyRent: 5500,

                        deposit: 5500,

                        rentBasis: "per_occupant",

                        furnishing: "Furnished",

                        notes: "Two sharing beds",

                        isListed: false

                    }

                ]

            }

        ]

    }

];


/* =====================================
   SELECT DEFAULT BUILDING
===================================== */

RK.selectedBuilding = "p1";

RK.selectedFloor = "p1-f0";


/* =====================================
   END OF JAVASCRIPT PART 2

   PART 3 WILL CONTINUE BELOW
===================================== */
/* =====================================
   AponNest PREMIUM+
   JAVASCRIPT PART 3 OF 20

   TENANT PROFILES
   MULTIPLE OCCUPANTS
   TENANCY HISTORY

   FICTIONAL DEMO RECORDS
===================================== */


/* =====================================
   TENANT PROFILES
===================================== */

RK.tenants = [

    {
        id: "T001",
        name: "Asha D.",
        type: "Individual",
        status: "active"
    },

    {
        id: "T002",
        name: "Rahul B.",
        type: "PG Tenant",
        status: "active"
    },

    {
        id: "T003",
        name: "Nayan R.",
        type: "PG Tenant",
        status: "active"
    },

    {
        id: "T004",
        name: "Riya S.",
        type: "PG Tenant",
        status: "active"
    },

    {
        id: "T005",
        name: "Priya K.",
        type: "PG Tenant",
        status: "active"
    },

    {
        id: "T006",
        name: "Abir N.",
        type: "PG Tenant",
        status: "active"
    },

    {
        id: "T007",
        name: "Farhan A.",
        type: "Primary Tenant",
        status: "active"
    },

    {
        id: "T008",
        name: "Mira P.",
        type: "Co-occupant",
        status: "active"
    },

    {
        id: "T009",
        name: "Nishant K.",
        type: "Individual",
        status: "active"
    },

    {
        id: "T010",
        name: "Zoya H.",
        type: "Individual",
        status: "active"
    },

    {
        id: "T011",
        name: "Ananya M.",
        type: "PG Tenant",
        status: "active"
    },

    {
        id: "T012",
        name: "Rohan G.",
        type: "PG Tenant",
        status: "active"
    },

    {
        id: "T013",
        name: "Karan S.",
        type: "Former Tenant",
        status: "inactive"
    }

];


/* =====================================
   TENANCY RECORDS

   monthlyRent:
   Amount charged to this tenancy.

   For whole-room rentals,
   only the primary payer is billed.

   Co-occupants are not charged
   the full room rent again.
===================================== */

RK.tenancies = [

    /* GROUND FLOOR - ROOM G1 */

    {
        id: "L001",
        tenantId: "T001",
        roomId: "p1-g1",
        startDate: "2027-01-01",
        endDate: null,
        status: "active",
        role: "primary",
        monthlyRent: 6500,
        deposit: 7000
    },


    /* ROOM G2 - TWO TENANTS */

    {
        id: "L002",
        tenantId: "T002",
        roomId: "p1-g2",
        startDate: "2027-01-05",
        endDate: null,
        status: "active",
        role: "individual",
        monthlyRent: 4500,
        deposit: 5000
    },

    {
        id: "L003",
        tenantId: "T003",
        roomId: "p1-g2",
        startDate: "2027-01-08",
        endDate: null,
        status: "active",
        role: "individual",
        monthlyRent: 4500,
        deposit: 5000
    },


    /* ROOM G3 - THREE TENANTS */

    {
        id: "L004",
        tenantId: "T004",
        roomId: "p1-g3",
        startDate: "2027-01-10",
        endDate: null,
        status: "active",
        role: "individual",
        monthlyRent: 4000,
        deposit: 4500
    },

    {
        id: "L005",
        tenantId: "T005",
        roomId: "p1-g3",
        startDate: "2027-01-11",
        endDate: null,
        status: "active",
        role: "individual",
        monthlyRent: 4000,
        deposit: 4500
    },

    {
        id: "L006",
        tenantId: "T006",
        roomId: "p1-g3",
        startDate: "2027-01-12",
        endDate: null,
        status: "active",
        role: "individual",
        monthlyRent: 4000,
        deposit: 4500
    },


    /* FIRST FLOOR - ROOM 101 */

    {
        id: "L007",
        tenantId: "T007",
        roomId: "p1-101",
        startDate: "2027-01-01",
        endDate: null,
        status: "active",
        role: "primary",
        monthlyRent: 9500,
        deposit: 10000
    },

    {
        id: "L008",
        tenantId: "T008",
        roomId: "p1-101",
        startDate: "2027-01-01",
        endDate: null,
        status: "active",
        role: "co_occupant",
        monthlyRent: 0,
        deposit: 0
    },


    /* FIRST FLOOR - ROOM 102 */

    {
        id: "L009",
        tenantId: "T009",
        roomId: "p1-102",
        startDate: "2027-01-15",
        endDate: null,
        status: "active",
        role: "primary",
        monthlyRent: 7000,
        deposit: 7500
    },


    /* SECOND FLOOR - ROOM 201 */

    {
        id: "L010",
        tenantId: "T010",
        roomId: "p1-201",
        startDate: "2027-02-01",
        endDate: null,
        status: "active",
        role: "primary",
        monthlyRent: 12500,
        deposit: 15000
    },


    /* SECOND BUILDING - G1 */

    {
        id: "L011",
        tenantId: "T011",
        roomId: "p2-g1",
        startDate: "2027-01-15",
        endDate: null,
        status: "active",
        role: "individual",
        monthlyRent: 5000,
        deposit: 5000
    },

    {
        id: "L012",
        tenantId: "T012",
        roomId: "p2-g1",
        startDate: "2027-02-01",
        endDate: null,
        status: "active",
        role: "individual",
        monthlyRent: 5000,
        deposit: 5000
    },


    /* PREVIOUS TENANT HISTORY */

    {
        id: "L013",
        tenantId: "T013",
        roomId: "p1-g1",
        startDate: "2026-06-01",
        endDate: "2026-12-15",
        status: "ended",
        role: "primary",
        monthlyRent: 6000,
        deposit: 6000
    }

];


/* =====================================
   FIND TENANT BY ID
===================================== */

/** @param {string} tenantId */
function rkFindTenant(tenantId) {

    return RK.tenants.find(
        tenant => tenant.id === tenantId
    ) || null;

}


/* =====================================
   FIND ROOM BY UNIQUE ID
===================================== */

/** @param {string} roomId */
function rkFindRoom(roomId) {

    for (const building of RK.buildings) {

        for (const floor of building.floors) {

            const room = floor.rooms.find(
                (/** @type {{id: string}} */ item) => item.id === roomId
            );

            if (room) {

                return {
                    building,
                    floor,
                    room
                };

            }

        }

    }

    return null;

}


/* =====================================
   GET CURRENT ROOM TENANTS
===================================== */

/** @param {string} roomId */
function rkCurrentTenancies(roomId) {
    return RK.tenancies.filter(
        tenancy =>
            tenancy.roomId === roomId &&
            tenancy.status === "active"
    );

}


/* =====================================
   GET COMPLETE TENANCY HISTORY
===================================== */

/** @param {string} roomId */
function rkRoomHistory(roomId) {

    return RK.tenancies.filter(
        tenancy =>
            tenancy.roomId === roomId
    );

}


/* =====================================
   GET ROOM OCCUPANCY
===================================== */

/** @param {string} roomId */
function rkRoomOccupancy(roomId) {

    const result = rkFindRoom(roomId);

    if (!result) {

        return {
            occupied: 0,
            capacity: 0,
            available: 0
        };

    }

    const occupied =
        rkCurrentTenancies(roomId).length;

    const capacity =
        Number(result.room.capacity || 1);

    // Older fictional rooms have no explicit status. Never override an active tenancy.
    const status = result.room.availabilityStatus || result.room.status || "Vacant";
    const maintenance = status === "Maintenance";
    const reserved = status === "Reserved";
    const markedOccupied = status === "Occupied";
    const available = window.AponNestRooms.available(status) ? Math.max(0, capacity - occupied) : 0;
    return {
        occupied, capacity, maintenance, reserved, markedOccupied, available,
        listable: occupied === 0 && available > 0
    };

}


/* =====================================
   END OF JAVASCRIPT PART 3

   PART 4 WILL CONTINUE BELOW
===================================== */
/* =====================================
   AponNest PREMIUM+
   JAVASCRIPT PART 4 OF 20

   MONTHLY RENT LEDGER
   PAYMENT HISTORY
   ADVANCE RENT CALCULATION

   FICTIONAL DEMO RECORDS
===================================== */


/* =====================================
   RENT BILLING PERIODS
===================================== */

RK.rentMonths = [

    "2027-01",
    "2027-02",
    "2027-03",
    "2027-04",
    "2027-05",
    "2027-06"

];


/* =====================================
   SAMPLE PAYMENT HISTORY

   These are fictional offline records.

   No bank transaction has occurred.
===================================== */

RK.payments = [

    {
        id: "PAY001",
        tenancyId: "L001",
        period: "2027-01",
        amount: 6500,
        date: "2027-01-05",
        method: "Cash",
        reference: "DEMO-PAY001",
        status: "recorded"
    },

    {
        id: "PAY002",
        tenancyId: "L001",
        period: "2027-02",
        amount: 6500,
        date: "2027-02-05",
        method: "UPI - Offline Record",
        reference: "DEMO-PAY002",
        status: "recorded"
    },

    {
        id: "PAY003",
        tenancyId: "L002",
        period: "2027-01",
        amount: 4500,
        date: "2027-01-06",
        method: "Cash",
        reference: "DEMO-PAY003",
        status: "recorded"
    },

    {
        id: "PAY004",
        tenancyId: "L002",
        period: "2027-02",
        amount: 2000,
        date: "2027-02-10",
        method: "Cash",
        reference: "DEMO-PAY004",
        status: "recorded"
    },

    {
        id: "PAY005",
        tenancyId: "L003",
        period: "2027-01",
        amount: 4500,
        date: "2027-01-08",
        method: "Bank Transfer",
        reference: "DEMO-PAY005",
        status: "recorded"
    },

    {
        id: "PAY006",
        tenancyId: "L007",
        period: "2027-04",
        amount: 9500,
        date: "2027-03-10",
        method: "Bank Transfer",
        reference: "DEMO-PAY006",
        status: "recorded"
    },

    {
        id: "PAY007",
        tenancyId: "L007",
        period: "2027-05",
        amount: 9500,
        date: "2027-03-10",
        method: "Bank Transfer",
        reference: "DEMO-PAY007",
        status: "recorded"
    }

];


/* =====================================
   FIND TENANCY
===================================== */

/** @param {string} tenancyId */
function rkFindTenancy(tenancyId) {
    return RK.tenancies.find(
        tenancy => tenancy.id === tenancyId
    ) || null;

}


/* =====================================
   GET PAYMENTS FOR ONE MONTH
===================================== */

/**
 * @param {string} tenancyId
 * @param {string} period
 */
function rkMonthlyPayments(tenancyId, period) {
    return RK.payments.filter(payment =>

        payment.tenancyId === tenancyId &&

        payment.period === period &&

        payment.status === "recorded"

    );

}


/* =====================================
   CALCULATE MONTHLY RENT
===================================== */

/** @param {string} tenancyId */
function rkMonthlyRent(tenancyId) {

    const tenancy = rkFindTenancy(tenancyId);

    if (!tenancy) {
        return 0;
    }

    return Number(tenancy.monthlyRent || 0);

}


/* =====================================
   CALCULATE TOTAL PAID
===================================== */
/**
 * @param {string} tenancyId
 * @param {string} period
 */
function rkMonthlyPaid(tenancyId, period) {
    return rkMonthlyPayments(
        tenancyId,
        period
    ).reduce(

        (total, payment) =>

            total + Number(payment.amount || 0),

        0

    );

}


/* =====================================
   CALCULATE REMAINING RENT
===================================== */

/**
 * @param {string} tenancyId
 * @param {string} period
 */
function rkMonthlyBalance(tenancyId, period) {
    if (!rkTenancyInMonth(tenancyId, period)) return 0;

    const rent = rkMonthlyRent(tenancyId);

    const paid = rkMonthlyPaid(
        tenancyId,
        period
    );

    return Math.max(0, rent - paid);

}


/* =====================================
   CHECK TENANCY DURING A MONTH
===================================== */

/**
 * @param {string} tenancyId
 * @param {string} period
 */
function rkTenancyInMonth(tenancyId, period) {

    const tenancy = rkFindTenancy(tenancyId);

    if (!tenancy) {
        return false;
    }

    const firstDay = period + "-01";

    const lastDay = new Date(
        Number(period.slice(0, 4)),
        Number(period.slice(5, 7)),
        0
    ).toLocaleDateString("en-CA");

    const monthEnd =
        /^\d{4}-\d{2}-\d{2}$/.test(lastDay)
            ? lastDay
            : new Date(
                Date.UTC(
                    Number(period.slice(0, 4)),
                    Number(period.slice(5, 7)),
                    0
                )
            ).toISOString().slice(0, 10);

    return (

        tenancy.startDate <= monthEnd &&

        (
            !tenancy.endDate ||
            tenancy.endDate >= firstDay
        )

    );

}


/* =====================================
   CALCULATE PAYMENT STATUS
===================================== */

/**
 * @param {string} tenancyId
 * @param {string} period
 */
function rkRentStatus(tenancyId, period) {

    if (!rkTenancyInMonth(tenancyId, period)) {
        return "not_applicable";
    }

    const rent = rkMonthlyRent(tenancyId);

    const paid = rkMonthlyPaid(
        tenancyId,
        period
    );

    if (rent <= 0) {
        return "not_billed";
    }

    if (paid >= rent) {
        return "paid";
    }

    if (paid > 0) {
        return "partial";
    }

    const currentMonth =
        RK.demoDate.slice(0, 7);

    if (period > currentMonth) {
        return "upcoming";
    }

    if (period < currentMonth) {
        return "overdue";
    }

    return "pending";

}


/* =====================================
   GENERATE MONTHLY LEDGER
===================================== */

/** @param {string} tenancyId */
function rkRentLedger(tenancyId) {

    return RK.rentMonths.map((/** @type {string} */ period) => {
        return {

            tenancyId: tenancyId,

            period: period,

            month: rkMonth(period),

            rent: rkMonthlyRent(tenancyId),

            paid: rkMonthlyPaid(
                tenancyId,
                period
            ),

            balance: rkMonthlyBalance(
                tenancyId,
                period
            ),

            status: rkRentStatus(
                tenancyId,
                period
            )

        };

    });

}


/* =====================================
   CALCULATE ADVANCE RENT

   Supports 1, 2 or 3 months.

   Calculates outstanding rent only.
   Does not process payments.
===================================== */

/**
 * @param {string} tenancyId
 * @param {string} startPeriod
 * @param {number} months
 */
function rkAdvanceRent(tenancyId, startPeriod, months) {
    const count = Math.min(
        3,
        Math.max(1, Number(months) || 1)
    );

    const details = [];

    const year = Number(startPeriod.slice(0, 4));

    const month = Number(startPeriod.slice(5, 7));

    for (let i = 0; i < count; i++) {

        const date = new Date(
            Date.UTC(year, month - 1 + i, 1)
        );

        const period =
            date.toISOString().slice(0, 7);

        const balance = rkMonthlyBalance(
            tenancyId,
            period
        );

        details.push({

            period: period,

            month: rkMonth(period),

            amount: balance

        });

    }

    return {

        months: count,

        details: details,

        total: details.reduce(
            (sum, item) => sum + item.amount,
            0
        )

    };

}


/* =====================================
   END OF JAVASCRIPT PART 4

   PART 5 WILL CONTINUE BELOW
===================================== */
/* =====================================
   AponNest PREMIUM+
   JAVASCRIPT PART 5 OF 20

   ELECTRICITY, WATER, WIFI,
   PARKING AND OTHER BILLS

   FICTIONAL DEMO DATA
===================================== */


/* =====================================
   SAMPLE UTILITY BILL RECORDS
===================================== */

RK.bills = [

    /* ROOM G1 - JANUARY */

    {
        id: "B001",
        tenancyId: "L001",
        period: "2027-01",
        type: "Electricity",
        amount: 420,
        units: 60,
        rate: 7,
        note: "60 units × ₹7"
    },

    {
        id: "B002",
        tenancyId: "L001",
        period: "2027-01",
        type: "Water",
        amount: 150,
        note: "Monthly water charge"
    },


    /* ROOM G1 - FEBRUARY */

    {
        id: "B003",
        tenancyId: "L001",
        period: "2027-02",
        type: "Electricity",
        amount: 455,
        units: 65,
        rate: 7,
        note: "65 units × ₹7"
    },

    {
        id: "B004",
        tenancyId: "L001",
        period: "2027-02",
        type: "Water",
        amount: 150,
        note: "Monthly water charge"
    },


    /* ROOM G1 - MARCH */

    {
        id: "B005",
        tenancyId: "L001",
        period: "2027-03",
        type: "Electricity",
        amount: 490,
        units: 70,
        rate: 7,
        note: "70 units × ₹7"
    },

    {
        id: "B006",
        tenancyId: "L001",
        period: "2027-03",
        type: "Water",
        amount: 150,
        note: "Monthly water charge"
    },


    /* ROOM G2 - FIRST TENANT */

    {
        id: "B007",
        tenancyId: "L002",
        period: "2027-03",
        type: "Wi-Fi",
        amount: 200,
        note: "Internet charge"
    },

    {
        id: "B008",
        tenancyId: "L002",
        period: "2027-03",
        type: "Water",
        amount: 100,
        note: "Water charge"
    },


    /* ROOM 101 - PRIMARY TENANT */

    {
        id: "B009",
        tenancyId: "L007",
        period: "2027-03",
        type: "Parking",
        amount: 500,
        note: "Monthly parking"
    },

    {
        id: "B010",
        tenancyId: "L007",
        period: "2027-03",
        type: "Other",
        amount: 250,
        note: "Additional cleaning charge"
    }

];


/* =====================================
   SEPARATE UTILITY PAYMENTS

   RENT PAYMENTS ARE STORED IN
   RK.payments FROM PART 4.

   THIS ARRAY IS ONLY FOR UTILITIES.
===================================== */

RK.utilityPayments = [

    {
        id: "UP001",
        tenancyId: "L001",
        period: "2027-01",
        amount: 570,
        date: "2027-01-06",
        method: "Cash",
        reference: "DEMO-UP001",
        status: "recorded"
    },

    {
        id: "UP002",
        tenancyId: "L001",
        period: "2027-02",
        amount: 605,
        date: "2027-02-06",
        method: "Bank Transfer",
        reference: "DEMO-UP002",
        status: "recorded"
    }

];


/* =====================================
   FIND MONTHLY UTILITY BILLS
===================================== */

/**
 * @param {string} tenancyId
 * @param {string} period
 */
function rkUtilityBills(tenancyId, period) {
    return RK.bills.filter(bill =>

        bill.tenancyId === tenancyId &&

        bill.period === period

    );

}


/* =====================================
   CALCULATE TOTAL UTILITY CHARGES
===================================== */

/**
 * @param {string} tenancyId
 * @param {string} period
 */
function rkUtilityTotal(tenancyId, period) {
    return rkUtilityBills(
        tenancyId,
        period
    ).reduce(

        (total, bill) =>

            total + Number(bill.amount || 0),

        0

    );

}


/* =====================================
   CALCULATE UTILITY PAYMENTS
===================================== */

/**
 * @param {string} tenancyId
 * @param {string} period
 */
function rkUtilityPaid(tenancyId, period) {

    return RK.utilityPayments.filter(
    (/** @type {{tenancyId: string, period: string, status: string, amount: number|string}} */ payment) =>
        payment.tenancyId === tenancyId &&

        payment.period === period &&

        payment.status === "recorded"

    ).reduce(

        (
    /** @type {number} */ total,
    /** @type {{amount: number|string}} */ payment
) =>

            total + Number(payment.amount || 0),

        0

    );

}


/* =====================================
   CALCULATE OUTSTANDING UTILITY BILLS
===================================== */

/**
 * @param {string} tenancyId
 * @param {string} period
 */
function rkUtilityBalance(tenancyId, period) {

    const total = rkUtilityTotal(
        tenancyId,
        period
    );

    const paid = rkUtilityPaid(
        tenancyId,
        period
    );

    return Math.max(0, total - paid);

}


/* =====================================
   CHECK UTILITY PAYMENT STATUS
===================================== */

/**
 * @param {string} tenancyId
 * @param {string} period
 */
function rkUtilityStatus(tenancyId, period) {

    const total = rkUtilityTotal(
        tenancyId,
        period
    );

    const paid = rkUtilityPaid(
        tenancyId,
        period
    );

    if (total <= 0) {

        return "not_billed";

    }

    if (paid >= total) {

        return "paid";

    }

    if (paid > 0) {

        return "partial";

    }

    const currentMonth =
        RK.demoDate.slice(0, 7);

    if (period > currentMonth) {

        return "upcoming";

    }

    if (period < currentMonth) {

        return "overdue";

    }

    return "pending";

}


/* =====================================
   CALCULATE COMBINED MONTHLY DUES

   RENT + UTILITY BILLS

   RENT AND UTILITY PAYMENTS
   ARE CALCULATED SEPARATELY.
===================================== */
/**
 * @param {string} tenancyId
 * @param {string} period
 */
function rkCombinedMonthBalance(
    tenancyId,
    period
) {

    const rentDue = rkMonthlyBalance(
        tenancyId,
        period
    );

    const utilityDue = rkUtilityBalance(
        tenancyId,
        period
    );

    return {

        rentDue: rentDue,

        utilityDue: utilityDue,

        totalDue: rentDue + utilityDue

    };

}


/* =====================================
   END OF JAVASCRIPT PART 5

   PART 6 WILL CONTINUE BELOW
===================================== */
/* =====================================
   AponNest PREMIUM+
   JAVASCRIPT PART 6 OF 20

   SECURITY DEPOSITS
   DEPOSIT REFUNDS
   MOVE-OUT HISTORY
   PROPERTY EXPENSES

   FICTIONAL DEMO RECORDS
===================================== */


/* =====================================
   SECURITY DEPOSIT TRANSACTIONS

   received = Deposit collected
   refund = Money returned
   deduction = Agreed adjustment

   All transactions are fictional.
===================================== */

RK.deposits = [

    {
        id: "DEP001",
        tenancyId: "L001",
        type: "received",
        amount: 7000,
        date: "2027-01-01",
        method: "Cash",
        note: "Security deposit received"
    },

    {
        id: "DEP002",
        tenancyId: "L002",
        type: "received",
        amount: 5000,
        date: "2027-01-05",
        method: "Bank Transfer",
        note: "Security deposit received"
    },

    {
        id: "DEP003",
        tenancyId: "L007",
        type: "received",
        amount: 10000,
        date: "2027-01-01",
        method: "Cash",
        note: "Security deposit received"
    },

    /* PREVIOUS TENANT */

    {
        id: "DEP004",
        tenancyId: "L013",
        type: "received",
        amount: 6000,
        date: "2026-06-01",
        method: "Cash",
        note: "Original deposit"
    },

    {
        id: "DEP005",
        tenancyId: "L013",
        type: "deduction",
        amount: 1000,
        date: "2026-12-15",
        method: "Adjustment",
        note: "Agreed repair deduction"
    },

    {
        id: "DEP006",
        tenancyId: "L013",
        type: "refund",
        amount: 5000,
        date: "2026-12-15",
        method: "Bank Transfer",
        note: "Deposit refund completed"
    }

];


/* =====================================
   FIND DEPOSIT TRANSACTIONS
===================================== */

/** @param {string} tenancyId */
function rkDepositHistory(tenancyId) {

    return RK.deposits.filter(
        item => item.tenancyId === tenancyId
    );

}


/* =====================================
   CALCULATE DEPOSIT TOTAL BY TYPE
===================================== */

/**
 * @param {string} tenancyId
 * @param {string} type
 */
function rkDepositTotal(tenancyId, type) {

    return rkDepositHistory(
        tenancyId
    )
    .filter(item => item.type === type)
    .reduce(
        (total, item) =>
            total + Number(item.amount || 0),
        0
    );

}


/* =====================================
   SECURITY DEPOSIT SUMMARY
===================================== */

/** @param {string} tenancyId */
function rkDepositSummary(tenancyId) {

    const tenancy = rkFindTenancy(
        tenancyId
    );

    if (!tenancy) {
        return null;
    }

    const agreed = Number(
        tenancy.deposit || 0
    );

    const received = rkDepositTotal(
        tenancyId,
        "received"
    );

    const refunded = rkDepositTotal(
        tenancyId,
        "refund"
    );

    const deductions = rkDepositTotal(
        tenancyId,
        "deduction"
    );

    return {

        agreed: agreed,

        received: received,

        refunded: refunded,

        deductions: deductions,

        collectionPending: Math.max(
            0,
            agreed - received
        ),

        balanceHeld: Math.max(
            0,
            received - refunded - deductions
        )

    };

}


/* =====================================
   PREVIOUS TENANT HISTORY
===================================== */

/** @param {string} roomId */
function rkMoveOutHistory(roomId) {

    return RK.tenancies
        .filter(tenancy =>

            tenancy.roomId === roomId &&

            tenancy.status === "ended"

        )
        .sort((a, b) =>

            String(b.endDate).localeCompare(
                String(a.endDate)
            )

        );

}


/* =====================================
   PROPERTY EXPENSE RECORDS

   These expenses belong to the owner.

   They are not automatically
   charged to individual tenants.
===================================== */

RK.expenses = [

    {
        id: "EXP001",
        buildingId: "p1",
        category: "Maintenance",
        description: "Lift servicing",
        amount: 1800,
        date: "2027-03-05",
        method: "Cash"
    },

    {
        id: "EXP002",
        buildingId: "p1",
        category: "Electricity",
        description: "Common area electricity",
        amount: 1100,
        date: "2027-03-06",
        method: "UPI - Offline Record"
    },

    {
        id: "EXP003",
        buildingId: "p1",
        category: "Cleaning",
        description: "Cleaning supplies",
        amount: 650,
        date: "2027-03-07",
        method: "Cash"
    },

    {
        id: "EXP004",
        buildingId: "p2",
        category: "Maintenance",
        description: "Water pump servicing",
        amount: 950,
        date: "2027-03-08",
        method: "Cash"
    }

];


/* =====================================
   GET BUILDING EXPENSES
===================================== */

function rkBuildingExpenses(buildingId) {

    return RK.expenses.filter(
        expense =>
            expense.buildingId === buildingId
    );

}


/* =====================================
   MONTHLY EXPENSE CALCULATION
===================================== */

function rkMonthlyExpenses(buildingId, period) {

    return RK.expenses
        .filter(expense =>

            expense.buildingId === buildingId &&

            expense.date.slice(0, 7) === period

        )
        .reduce(

            (total, expense) =>

                total + Number(
                    expense.amount || 0
                ),

            0

        );

}


/* =====================================
   TOTAL PROPERTY EXPENSES
===================================== */

function rkTotalExpenses(buildingId) {

    return rkBuildingExpenses(
        buildingId
    ).reduce(

        (total, expense) =>

            total + Number(
                expense.amount || 0
            ),

        0

    );

}


/* =====================================
   END OF JAVASCRIPT PART 6

   PART 7 WILL CONTINUE BELOW
===================================== */
/* =====================================
   AponNest PREMIUM+
   JAVASCRIPT PART 7 OF 20

   MAINTENANCE REQUESTS
   ROOM REPAIR HISTORY
   TENANT COMPLAINTS

   FICTIONAL DEMO RECORDS
===================================== */


/* =====================================
   MAINTENANCE REQUESTS
===================================== */

RK.maintenance = [

    {
        id: "M001",
        roomId: "p1-g1",
        tenantId: "T001",

        category: "Plumbing",

        title: "Bathroom tap leakage",

        description:
            "Water leaking from bathroom tap.",

        priority: "medium",

        status: "open",

        reportedDate: "2027-03-08",

        resolvedDate: null,

        estimatedCost: 500,

        actualCost: 0,

        assignedTo: "Not assigned",

        notes: "Plumber inspection required."
    },


    {
        id: "M002",
        roomId: "p1-g2",
        tenantId: "T002",

        category: "Electrical",

        title: "Ceiling fan not working",

        description:
            "Fan stopped working in Room G2.",

        priority: "high",

        status: "in_progress",

        reportedDate: "2027-03-09",

        resolvedDate: null,

        estimatedCost: 800,

        actualCost: 0,

        assignedTo: "Electrician",

        notes: "Repair inspection scheduled."
    },


    {
        id: "M003",
        roomId: "p1-101",
        tenantId: "T007",

        category: "Electrical",

        title: "Light switch replacement",

        description:
            "Damaged electrical switch replaced.",

        priority: "medium",

        status: "resolved",

        reportedDate: "2027-02-12",

        resolvedDate: "2027-02-13",

        estimatedCost: 300,

        actualCost: 250,

        assignedTo: "Electrician",

        notes: "Repair completed."
    },


    {
        id: "M004",
        roomId: "p1-201",
        tenantId: "T010",

        category: "Plumbing",

        title: "Kitchen sink blockage",

        description:
            "Kitchen sink drainage blocked.",

        priority: "high",

        status: "resolved",

        reportedDate: "2027-02-20",

        resolvedDate: "2027-02-21",

        estimatedCost: 700,

        actualCost: 600,

        assignedTo: "Plumber",

        notes: "Drain cleaned successfully."
    },


    {
        id: "M005",
        roomId: "p2-g1",
        tenantId: "T011",

        category: "Internet",

        title: "Wi-Fi connection problem",

        description:
            "Internet connection is unstable.",

        priority: "low",

        status: "open",

        reportedDate: "2027-03-10",

        resolvedDate: null,

        estimatedCost: 0,

        actualCost: 0,

        assignedTo: "Not assigned",

        notes: "Contact internet provider."
    }

];


/* =====================================
   TENANT COMPLAINT RECORDS
===================================== */

RK.complaints = [

    {
        id: "C001",

        tenantId: "T001",

        roomId: "p1-g1",

        category: "Water Supply",

        subject: "Low water pressure",

        description:
            "Water pressure is low in the morning.",

        status: "open",

        date: "2027-03-09",

        response: "Inspection pending."
    },


    {
        id: "C002",

        tenantId: "T003",

        roomId: "p1-g2",

        category: "Cleanliness",

        subject: "Common bathroom cleaning",

        description:
            "Common bathroom needs additional cleaning.",

        status: "resolved",

        date: "2027-02-18",

        response:
            "Cleaning completed on 19 February."
    },


    {
        id: "C003",

        tenantId: "T004",

        roomId: "p1-g3",

        category: "Facilities",

        subject: "Additional storage space",

        description:
            "Requested an additional storage shelf.",

        status: "in_progress",

        date: "2027-03-07",

        response: "Owner reviewing request."
    }

];


/* =====================================
   GET ROOM MAINTENANCE HISTORY
===================================== */

function rkRoomMaintenance(roomId) {

    return RK.maintenance

        .filter(item =>
            item.roomId === roomId
        )

        .sort((a, b) =>
            b.reportedDate.localeCompare(
                a.reportedDate
            )
        );

}


/* =====================================
   GET TENANT MAINTENANCE REQUESTS
===================================== */

function rkTenantMaintenance(tenantId) {

    return RK.maintenance.filter(
        item => item.tenantId === tenantId
    );

}


/* =====================================
   GET BUILDING MAINTENANCE REQUESTS
===================================== */

function rkBuildingMaintenance(buildingId) {

    return RK.maintenance.filter(item => {

        const result = rkFindRoom(item.roomId);

        return result &&
            result.building.id === buildingId;

    });

}


/* =====================================
   COUNT OPEN MAINTENANCE REQUESTS
===================================== */

function rkOpenMaintenanceCount(buildingId) {

    return rkBuildingMaintenance(
        buildingId
    ).filter(item =>

        item.status === "open" ||

        item.status === "in_progress"

    ).length;

}


/* =====================================
   GET COMPLETED REPAIR HISTORY
===================================== */

function rkCompletedRepairs(roomId) {

    return rkRoomMaintenance(
        roomId
    ).filter(item =>

        item.status === "resolved"

    );

}


/* =====================================
   GET ROOM COMPLAINTS
===================================== */

function rkRoomComplaints(roomId) {

    return RK.complaints.filter(
        item => item.roomId === roomId
    );

}


/* =====================================
   GET TENANT COMPLAINTS
===================================== */

function rkTenantComplaints(tenantId) {

    return RK.complaints.filter(
        item => item.tenantId === tenantId
    );

}


/* =====================================
   CALCULATE COMPLETED REPAIR COSTS
===================================== */

function rkRepairCosts(buildingId) {

    return rkBuildingMaintenance(
        buildingId
    )

    .filter(item =>
        item.status === "resolved"
    )

    .reduce(

        (total, item) =>

            total + Number(
                item.actualCost || 0
            ),

        0

    );

}


/* =====================================
   END OF JAVASCRIPT PART 7

   PART 8 WILL CONTINUE BELOW
===================================== */
/* =====================================
   AponNest PREMIUM+
   JAVASCRIPT PART 8 OF 20

   OWNER DASHBOARD SUMMARY
   PROPERTY STATISTICS
   RENT COLLECTION OVERVIEW

   FICTIONAL DEMO RECORDS
===================================== */


/* =====================================
   GET ALL BUILDING ROOMS
===================================== */

function rkBuildingRooms(buildingId = null) {

    const buildings = RK.buildings.filter(
        building =>
            !buildingId ||
            building.id === buildingId
    );

    return buildings.flatMap(building =>

        building.floors.flatMap(floor =>

            floor.rooms.map(room => ({

                building: building,

                floor: floor,

                room: room

            }))

        )

    );

}


/* =====================================
   COUNT PROPERTY OCCUPANCY
===================================== */

function rkOccupancySummary(buildingId = null) {

    const rooms = rkBuildingRooms(buildingId);

    let occupiedRooms = 0;

    let vacantRooms = 0;
    let availableSpaces = 0;

    let partiallyOccupied = 0;

    let fullyOccupied = 0;

    let totalCapacity = 0;

    let totalResidents = 0;


    rooms.forEach(item => {

        const result = rkRoomOccupancy(
            item.room.id
        );

        totalCapacity += result.capacity;

        totalResidents += result.occupied;


        availableSpaces += result.available;
        if (result.maintenance || result.reserved) return;

        if (result.listable) {

            vacantRooms++;

        } else {

            occupiedRooms++;

        }


        if (
            !result.markedOccupied && result.occupied > 0 && result.occupied < result.capacity
        ) {

            partiallyOccupied++;

        }


        if (
            result.markedOccupied || (result.capacity > 0 && result.occupied >= result.capacity)
        ) {

            fullyOccupied++;

        }

    });


    return {

        totalRooms: rooms.length,

        occupiedRooms: occupiedRooms,

        vacantRooms: vacantRooms,

        partiallyOccupied: partiallyOccupied,

        fullyOccupied: fullyOccupied,

        totalCapacity: totalCapacity,

        totalResidents: totalResidents,

        availableSpaces

    };

}


/* =====================================
   MONTHLY RENT COLLECTION SUMMARY
===================================== */

function rkRentCollectionSummary(
    buildingId = null,
    period = RK.selectedMonth
) {

    const rooms = rkBuildingRooms(buildingId);

    const roomIds = new Set(
        rooms.map(item => item.room.id)
    );


    const activeTenancies = RK.tenancies.filter(
        tenancy =>

            roomIds.has(tenancy.roomId) &&

            rkTenancyInMonth(
                tenancy.id,
                period
            )
    );


    let expectedRent = 0;

    let collectedRent = 0;

    let pendingRent = 0;


    activeTenancies.forEach(tenancy => {

        const rent = rkMonthlyRent(
            tenancy.id
        );

        const paid = rkMonthlyPaid(
            tenancy.id,
            period
        );


        expectedRent += rent;

        collectedRent += paid;

        pendingRent += Math.max(
            0,
            rent - paid
        );

    });


    return {

        period: period,

        expectedRent: expectedRent,

        collectedRent: collectedRent,

        pendingRent: pendingRent,

        collectionPercentage:
            expectedRent > 0
                ? Math.min(
                    100,
                    Math.round(
                        collectedRent /
                        expectedRent * 100
                    )
                )
                : 0

    };

}


/* =====================================
   PREVIOUS UNPAID RENT
===================================== */

function rkPreviousUnpaidRent(
    buildingId = null,
    currentPeriod = RK.selectedMonth
) {

    const roomIds = new Set(

        rkBuildingRooms(buildingId)
            .map(item => item.room.id)

    );


    let overdueAmount = 0;


    RK.tenancies.forEach(tenancy => {

        if (!roomIds.has(tenancy.roomId)) {
            return;
        }


        RK.rentMonths.forEach(period => {

            if (
                period < currentPeriod &&
                rkTenancyInMonth(
                    tenancy.id,
                    period
                )
            ) {

                overdueAmount += rkMonthlyBalance(
                    tenancy.id,
                    period
                );

            }

        });

    });


    return overdueAmount;

}


/* =====================================
   UTILITY BILL SUMMARY
===================================== */

function rkUtilitySummary(
    buildingId = null,
    period = RK.selectedMonth
) {

    const roomIds = new Set(

        rkBuildingRooms(buildingId)
            .map(item => item.room.id)

    );


    const tenancies = RK.tenancies.filter(
        tenancy =>

            roomIds.has(tenancy.roomId) &&

            rkTenancyInMonth(
                tenancy.id,
                period
            )
    );


    let billed = 0;

    let paid = 0;

    let pending = 0;


    tenancies.forEach(tenancy => {

        billed += rkUtilityTotal(
            tenancy.id,
            period
        );

        paid += rkUtilityPaid(
            tenancy.id,
            period
        );

        pending += rkUtilityBalance(
            tenancy.id,
            period
        );

    });


    return {

        billed: billed,

        paid: paid,

        pending: pending

    };

}


/* =====================================
   COMPLETE OWNER DASHBOARD SUMMARY
===================================== */

function rkOwnerSummary(
    buildingId = null,
    period = RK.selectedMonth
) {

    const buildings = RK.buildings.filter(
        building =>

            !buildingId ||
            building.id === buildingId

    );


    const occupancy = rkOccupancySummary(
        buildingId
    );


    const rent = rkRentCollectionSummary(
        buildingId,
        period
    );


    const utilities = rkUtilitySummary(
        buildingId,
        period
    );


    const roomIds = new Set(

        rkBuildingRooms(buildingId)
            .map(item => item.room.id)

    );


    const pendingMaintenance =
        RK.maintenance.filter(item =>

            roomIds.has(item.roomId) &&

            (
                item.status === "open" ||
                item.status === "in_progress"
            )

        ).length;


    const pendingComplaints =
        RK.complaints.filter(item =>

            roomIds.has(item.roomId) &&

            item.status !== "resolved"

        ).length;


    const monthlyExpenses =
        RK.expenses

            .filter(item =>

                (
                    !buildingId ||
                    item.buildingId === buildingId
                ) &&

                item.date.slice(0, 7) === period

            )

            .reduce(

                (total, item) =>
                    total + Number(
                        item.amount || 0
                    ),

                0

            );


    return {

        buildings: buildings.length,

        rooms: occupancy.totalRooms,

        occupiedRooms:
            occupancy.occupiedRooms,

        vacantRooms:
            occupancy.vacantRooms,

        partiallyOccupied:
            occupancy.partiallyOccupied,

        totalResidents:
            occupancy.totalResidents,

        availableSpaces:
            occupancy.availableSpaces,

        expectedRent:
            rent.expectedRent,

        collectedRent:
            rent.collectedRent,

        pendingRent:
            rent.pendingRent,

        previousUnpaidRent:
            rkPreviousUnpaidRent(
                buildingId,
                period
            ),

        utilityPending:
            utilities.pending,

        collectionPercentage:
            rent.collectionPercentage,

        pendingMaintenance:
            pendingMaintenance,

        pendingComplaints:
            pendingComplaints,

        monthlyExpenses:
            monthlyExpenses

    };

}


/* =====================================
   END OF JAVASCRIPT PART 8

   PART 9 WILL CONTINUE BELOW
===================================== */
/* =====================================
   AponNest PREMIUM+
   JAVASCRIPT PART 9 OF 20

   OWNER DASHBOARD HOME SCREEN

   PREMIUM+ DESIGN
===================================== */


/* =====================================
   SUMMARY CARD COMPONENT
===================================== */

function rkSummaryCard(
    icon,
    title,
    value,
    description,
    premium = false
) {

    return `

        <div class="stat-card
            ${premium ? "emphasis" : ""}">

            <div class="stat-meta">

                <span class="stat-icon">
                    ${icon}
                </span>

                <span>
                    ${rkEscape(title)}
                </span>

            </div>

            <div class="stat-number">

                ${rkEscape(value)}

            </div>

            <div class="stat-foot">

                ${rkEscape(description)}

            </div>

        </div>

    `;

}


/* =====================================
   BUILDING OVERVIEW CARD
===================================== */

function rkBuildingOverviewCard(building) {

    const occupancy =
        rkOccupancySummary(building.id);

    const rent =
        rkRentCollectionSummary(
            building.id,
            RK.selectedMonth
        );

    return `

        <article class="building-card">

            <div class="building-cover">

                <span class="badge pending">
                    Demo Property
                </span>

                <span class="cover-symbol">
                    🏢
                </span>

            </div>

            <div class="building-body">

                <h3>
                    ${rkEscape(building.name)}
                </h3>

                <p>
                    📍 ${rkEscape(building.locality)},
                    ${rkEscape(building.district)}
                </p>

                <div class="building-stats">

                    <div>

                        <strong>
                            ${occupancy.totalRooms}
                        </strong>

                        Total Rooms

                    </div>

                    <div>

                        <strong>
                            ${occupancy.occupiedRooms}
                        </strong>

                        Occupied

                    </div>

                    <div>

                        <strong>
                            ${occupancy.vacantRooms}
                        </strong>

                        Vacant

                    </div>

                </div>

                <div class="detail-row">

                    <span>
                        Monthly Rent
                    </span>

                    <strong>
                        ${rkMoney(rent.expectedRent)}
                    </strong>

                </div>

                <button
                    type="button"
                    class="btn primary building-cta"
                    data-action="open-building"
                    data-building="${rkEscape(building.id)}"
                >

                    🏢 Manage Building →

                </button>

            </div>

        </article>

    `;

}


/* =====================================
   RENT COLLECTION PROGRESS
===================================== */

function rkRentProgressCard(summary) {

    const percentage = Math.max(
        0,
        Math.min(
            100,
            Number(
                summary.collectionPercentage || 0
            )
        )
    );

    return `

        <section class="card">

            <div class="card-header">

                <h2>
                    💰 Rent Collection
                </h2>

                <span class="badge pending">

                    ${rkMonth(RK.selectedMonth)}

                </span>

            </div>

            <div class="detail-row">

                <span>
                    Expected Rent
                </span>

                <strong>
                    ${rkMoney(summary.expectedRent)}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Collected Rent
                </span>

                <strong>
                    ${rkMoney(summary.collectedRent)}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Pending Rent
                </span>

                <strong>
                    ${rkMoney(summary.pendingRent)}
                </strong>

            </div>

            <div class="meter">

                <div class="meter-head">

                    <span>
                        Collection Progress
                    </span>

                    <strong>
                        ${percentage}%
                    </strong>

                </div>

                <div class="progress-track">

                    <div
                        class="progress-fill"
                        style="width:${percentage}%">
                    </div>

                </div>

            </div>

            <button
                type="button"
                class="btn ghost"
                data-nav="rent"
            >

                View Rent Ledger →

            </button>

        </section>

    `;

}


/* =====================================
   OWNER QUICK ACTIONS
===================================== */

function rkQuickActions() {

    return `

        <section class="card">

            <div class="card-header">

                <h2>
                    ⚡ Quick Actions
                </h2>

            </div>

            <div class="feature-grid">

                <button
                    class="feature-action"
                    data-action="add-building"
                    type="button"
                >

                    <span>🏢</span>

                    Add Building

                </button>

                <button
                    class="feature-action"
                    data-nav="buildings"
                    type="button"
                >

                    <span>🚪</span>

                    Manage Rooms

                </button>

                <button
                    class="feature-action"
                    data-nav="tenants"
                    type="button"
                >

                    <span>👥</span>

                    Tenant Records

                </button>

                <button
                    class="feature-action"
                    data-nav="rent"
                    type="button"
                >

                    <span>💰</span>

                    Rent Ledger

                </button>

                <button
                    class="feature-action"
                    data-nav="invoices"
                    type="button"
                >

                    <span>🧾</span>

                    Invoices

                </button>

                <button
                    class="feature-action"
                    data-nav="expenses"
                    type="button"
                >

                    <span>📊</span>

                    Expenses

                </button>

                <button
                    class="feature-action"
                    data-nav="maintenance"
                    type="button"
                >

                    <span>🔧</span>

                    Maintenance

                </button>

                <button
                    class="feature-action"
                    data-nav="reports"
                    type="button"
                >

                    <span>📈</span>

                    Reports

                </button>

            </div>

        </section>

    `;

}


/* =====================================
   MAINTENANCE SUMMARY CARD
===================================== */

function rkMaintenanceOverview() {

    const pending = RK.maintenance.filter(
        item =>
            item.status === "open" ||
            item.status === "in_progress"
    );

    const recent = pending.slice(0, 3);

    let records = "";

    if (recent.length === 0) {

        records = `

            <div class="empty-state">

                <p>
                    No pending maintenance
                    requests.
                </p>

            </div>

        `;

    } else {

        records = recent.map(item => {

            const location = rkFindRoom(
                item.roomId
            );

            return `

                <div class="detail-row">

                    <div>

                        <strong>
                            ${rkEscape(item.title)}
                        </strong>

                        <p class="muted">

                            ${rkEscape(
                                location?.building.name ||
                                "Property"
                            )}

                            · Room

                            ${rkEscape(
                                location?.room.code ||
                                "-"
                            )}

                        </p>

                    </div>

                    <span class="badge pending">

                        ${rkEscape(item.status)}

                    </span>

                </div>

            `;

        }).join("");

    }

    return `

        <section class="card">

            <div class="card-header">

                <h2>
                    🔧 Maintenance
                </h2>

                <span class="badge pending">

                    ${pending.length} Pending

                </span>

            </div>

            ${records}

            <button
                type="button"
                class="btn ghost"
                data-nav="maintenance"
            >

                View Maintenance →

            </button>

        </section>

    `;

}


/* =====================================
   RENDER OWNER DASHBOARD HOME
===================================== */

function rkRenderOverview() {

    const main = rkGet("mainContent");

    if (!main) {
        return;
    }

    const summary = rkOwnerSummary();

    const buildingCards =
        RK.buildings.map(
            rkBuildingOverviewCard
        ).join("");

    main.innerHTML = `

        <!-- DASHBOARD HEADING -->

        <div class="page-heading">

            <div>

                <div class="overline">
                    AponNest PREMIUM+
                </div>

                <h1>
                    🏠 Owner Dashboard
                </h1>

                <p>
                    Manage your entire property
                    portfolio in one place.
                </p>

            </div>

            <button
                class="btn primary"
                type="button"
                data-action="add-building"
            >

                + Add Property

            </button>

        </div>


        <!-- DEMO INFORMATION -->

        <div class="demo-banner">

            ⚠️ Interactive demonstration.

            Records are fictional.

            No live payments or customer data.

        </div>


        <!-- PREMIUM WELCOME BANNER -->

        <section class="hero-panel">

            <h2>
                Welcome to AponNest Premium+ ✨
            </h2>

            <p>

                Your buildings, floors, rooms,
                tenants, rent payments and
                bills — all in one workspace.

            </p>

            <button
                class="btn primary"
                type="button"
                data-nav="buildings"
            >

                🏢 Explore Buildings →

            </button>

        </section>


        <!-- DASHBOARD SUMMARY CARDS -->

        <section class="stats-grid">

            ${rkSummaryCard(
                "🏢",
                "Total Buildings",
                summary.buildings,
                "Properties in your workspace",
                true
            )}

            ${rkSummaryCard(
                "🚪",
                "Total Rooms",
                summary.rooms,
                "Rooms across all buildings"
            )}

            ${rkSummaryCard(
                "👥",
                "Occupied Rooms",
                summary.occupiedRooms,
                "Active room occupancy"
            )}

            ${rkSummaryCard(
                "🟢",
                "Vacant Rooms",
                summary.vacantRooms,
                "Rooms without occupants"
            )}

            ${rkSummaryCard(
                "💰",
                "Expected Rent",
                rkMoney(summary.expectedRent),
                rkMonth(RK.selectedMonth)
            )}

            ${rkSummaryCard(
                "✅",
                "Rent Collected",
                rkMoney(summary.collectedRent),
                "Recorded rent payments"
            )}

            ${rkSummaryCard(
                "🟡",
                "Pending Rent",
                rkMoney(summary.pendingRent),
                "Current month outstanding"
            )}

            ${rkSummaryCard(
                "⚡",
                "Utility Dues",
                rkMoney(summary.utilityPending),
                "Unpaid utility charges"
            )}

        </section>


        <!-- BUILDING OVERVIEW -->

        <section class="card">

            <div class="card-header">

                <div>

                    <h2>
                        🏢 My Buildings
                    </h2>

                    <p class="card-sub">

                        Select a building to view
                        floors and individual rooms.

                    </p>

                </div>

                <button
                    class="btn ghost"
                    data-nav="buildings"
                    type="button"
                >

                    View All →

                </button>

            </div>

            <div class="buildings-grid">

                ${buildingCards}

            </div>

        </section>


        <!-- RENT AND MAINTENANCE -->

        <div class="grid-two">

            ${rkRentProgressCard(summary)}

            ${rkMaintenanceOverview()}

        </div>


        <!-- QUICK MANAGEMENT ACTIONS -->

        ${rkQuickActions()}


        <!-- ADDITIONAL SUMMARY -->

        <section class="card">

            <div class="card-header">

                <h2>
                    📊 Property Insights
                </h2>

            </div>

            <div class="detail-row">

                <span>
                    Total Residents
                </span>

                <strong>
                    ${summary.totalResidents}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Available Occupancy Spaces
                </span>

                <strong>
                    ${summary.availableSpaces}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Previous Unpaid Rent
                </span>

                <strong>
                    ${rkMoney(
                        summary.previousUnpaidRent
                    )}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Pending Complaints
                </span>

                <strong>
                    ${summary.pendingComplaints}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Monthly Property Expenses
                </span>

                <strong>
                    ${rkMoney(
                        summary.monthlyExpenses
                    )}
                </strong>

            </div>

        </section>

    `;

    RK.currentPage = "overview";

    const trail = rkGet("sectionTrail");

    if (trail) {
        trail.textContent = "Overview";
    }

}


/* =====================================
   END OF JAVASCRIPT PART 9

   PART 10 WILL CONTINUE BELOW
===================================== */
/* =====================================
   AponNest PREMIUM+
   JAVASCRIPT PART 10 OF 20

   BUILDING SELECTION
   FLOOR NAVIGATION
   ROOM-WISE RECORDS

   FICTIONAL DEMO VERSION
===================================== */


/* =====================================
   DISPLAY ALL BUILDINGS
===================================== */

function rkRenderBuildings() {

    const main = rkGet("mainContent");

    if (!main) {
        return;
    }
const allBuildings = RK.buildings;

const buildingCards = allBuildings
    .map(rkBuildingOverviewCard)
    .join("");

    main.innerHTML = `

        <div class="page-heading">

            <div>

                <div class="overline">
                    PROPERTY MANAGEMENT
                </div>

                <h1>
                    🏢 My Buildings
                </h1>

                <p>
                    Select a building to manage
                    floors, rooms and tenants.
                </p>

            </div>

            <button
                type="button"
                class="btn primary"
                data-action="add-building">

                + Add Building

            </button>

        </div>

        <div class="demo-banner">

            ⚠️ Fictional demonstration
            properties. No real data.

        </div>

        <div class="buildings-grid">

            ${buildingCards}

        </div>

    `;

    RK.currentPage = "buildings";

    const trail = rkGet("sectionTrail");

    if (trail) {
        trail.textContent = "Buildings & Rooms";
    }

}


/* =====================================
   OPEN SELECTED BUILDING
===================================== */

function rkOpenBuilding(buildingId) {

    const building = RK.buildings.find(
    item => item.id === buildingId
);

    if (!building) {
        return;
    }

    RK.selectedBuilding = building.id;

    RK.selectedFloor =
    building.floors?.[0]?.id || null;

    rkRenderBuildingDetail();

}


/* =====================================
   SELECT FLOOR
===================================== */

function rkOpenFloor(floorId) {

const building = RK.buildings.find(
    item => item.id === RK.selectedBuilding
);
    if (!building) {
        return;
    }

    const floor = building.floors.find(
        item => item.id === floorId
    );

    if (!floor) {
        return;
    }

    RK.selectedFloor = floor.id;

    rkRenderBuildingDetail();

}


/* =====================================
   RENDER BUILDING DETAILS
===================================== */

function rkRenderBuildingDetail() {

    const main = rkGet("mainContent");

    if (!main) {
        return;
    }

    const building = RK.buildings.find(
    item => item.id === RK.selectedBuilding
);

    if (!building) {
        rkRenderBuildings();
        return;
    }

    const summary = rkOwnerSummary(
        building.id
    );

    const floor = building.floors.find(
        item => item.id === RK.selectedFloor
    ) || building.floors[0];

    if (!floor) {

        main.innerHTML = `

            <section class="card">

                <h2>
                    No floors added
                </h2>

                <p>
                    This building has no floor
                    records yet.
                </p>
                <button
                type="button"
                class="btn primary"
               onclick="rkAddFloor()"
               >
               + Add Floor
              </button>
            </section>

        `;

        return;

    }

    RK.selectedFloor = floor.id;


    /* =================================
       GENERATE FLOOR BUTTONS
    ================================= */

    const floorButtons = building.floors
        .map(item => `

            <button
                type="button"
                class="tab
                ${
                    item.id === floor.id
                        ? "active"
                        : ""
                }"
                data-action="open-floor"
                data-floor="${rkEscape(item.id)}">

                🏢 ${rkEscape(item.name)}

            </button>

        `)
        .join("");


    /* =================================
       GENERATE ROOM CARDS
    ================================= */

    const roomCards = floor.rooms
        .map(room => {

            const occupancy =
                rkRoomOccupancy(room.id);

            let status = "Available";

            let statusClass = "available";

            if (occupancy.maintenance) {
                status = "Maintenance";
                statusClass = "pending";
            } else if (occupancy.reserved) {
                status = "Reserved";
                statusClass = "pending";
            } else if (occupancy.markedOccupied || (occupancy.capacity > 0 && occupancy.occupied >= occupancy.capacity)) {

                status = "Occupied";
                statusClass = "occupied";

            } else if (
                occupancy.occupied > 0
            ) {

                status = "Partial";
                statusClass = "partial";

            }

            return `

                <button
                    type="button"
                    class="room-tile"
                    data-action="open-room"
                    data-room="${rkEscape(room.id)}">

                    <div class="room-tile-top">

                        <strong>
                            🚪 ${rkEscape(room.code)}
                        </strong>

                        <span class="badge ${statusClass}">

                            ${status}

                        </span>

                    </div>

                    <p>

                        ${rkEscape(room.type)}

                    </p>

                    <p>

                        👥 ${occupancy.occupied}
                        / ${occupancy.capacity}
                        Occupants

                   </p>

                    <p class="room-rent">

                        ${rkMoney(room.monthlyRent)}

                        ${
                            room.rentBasis === "per_occupant"
                                ? "/person"
                                : "/room"
                        }

                    </p>

                    <span class="room-open">

                        ${room.isListed && occupancy.listable ? "Listed · " : ""}View Room Details →

                    </span>

                </button>

            `;

        })
        .join("");


    /* =================================
       BUILDING MANAGEMENT PAGE
    ================================= */

    main.innerHTML = `

        <div class="page-heading">

            <div>

                <div class="overline">

                    BUILDING MANAGEMENT

                </div>

                <h1>

                    🏢 ${rkEscape(building.name)}

                </h1>

                <p>

                    📍 ${rkEscape(building.address)}

                </p>

            </div>

            <button
                type="button"
                class="btn ghost"
                data-action="show-buildings">

                ← All Buildings

            </button>

        </div>


        <div class="demo-banner">

            ⚠️ Sample building records.
            No real tenants or payments.

        </div>

 <!-- BUILDING SUMMARY -->

        <section class="stats-grid">

            ${rkSummaryCard(
                "🏢",
                "Total Floors",
                building.floors.length,
                "Floors in this building"
            )}

            ${rkSummaryCard(
                "🚪",
                "Total Rooms",
                summary.rooms,
                "Registered rooms"
            )}

            ${rkSummaryCard(
                "👥",
                "Occupied",
                summary.occupiedRooms,
                "Rooms with tenants"
            )}

            ${rkSummaryCard(
                "💰",
                "Monthly Rent",
                rkMoney(summary.expectedRent),
                "Expected collection",
                true
            )}

        </section>


        <!-- BUILDING INFORMATION -->

        <div class="info-strip">

            <span class="info-chip">

                Property:
                <strong>
                    ${rkEscape(building.code)}
                </strong>

            </span>

            <span class="info-chip">

                Type:
                <strong>
                    ${rkEscape(building.propertyType)}
                </strong>

            </span>

            <span class="info-chip">

                Available Spaces:
                <strong>
                    ${summary.availableSpaces}
                </strong>

            </span>

        </div>


        <!-- FLOOR NAVIGATION -->

        <section class="card">

            <div class="card-header">

                <div>

                    <h2>
                        🏢 Floors & Rooms
                    </h2>

                    <p class="card-sub">

                        Select a floor to see
                        all its rooms.

                    </p>

                </div>

            </div>

            <div class="floor-tabs">

                ${floorButtons}

            </div>


            <!-- SELECTED FLOOR -->

            <div class="card-header">

                <h2>

                    ${rkEscape(floor.name)}

                </h2>

                <span class="badge available">

                    ${floor.rooms.length} Rooms

                </span>

            </div>
            <!-- ADD ANOTHER FLOOR -->

<div class="floor-actions">

    <button
        type="button"
        class="btn primary"
        onclick="rkAddFloor()"
    >
        + Add Another Floor
    </button>

</div>


            <!-- ROOM GRID -->

            <div class="rooms-grid">

                ${roomCards || `

                    <div class="empty-state">

                        <h3>
                            No rooms added yet
                        </h3>

                    </div>

                `}

            </div>
            <button
    type="button"
    class="btn primary"
    onclick="rkOpenRoomModal()"
>
    + Add Room
</button>

        </section>


        <section class="card">
            <h2>Listing preview</h2>
            <p class="muted">Only available rooms marked as listed. Not published.</p>
            ${rkPreviewRooms(building)}
        </section>

        <!-- BUILDING MANAGEMENT HELP -->

        <section class="card">

            <h2>
                📋 Room Management
            </h2>

            <p class="muted">

                Open an individual room to
                view its occupants, tenancy
                history, rent records,
                bills and invoices.

            </p>

        </section>

    `;

    RK.currentPage = "buildings";

    const trail = rkGet("sectionTrail");

    if (trail) {

        trail.textContent =
            "Buildings / " + building.name;

    }

}

/* =====================================
   END OF JAVASCRIPT PART 10

   PART 11 WILL CONTINUE BELOW
===================================== */
/* =====================================
   AponNest PREMIUM+
   JAVASCRIPT PART 11 OF 20

   INDIVIDUAL ROOM DETAILS
   MULTIPLE TENANTS
   PAYMENT HISTORY
   SECURITY DEPOSITS
   PREVIOUS TENANTS

   DEMONSTRATION VERSION
===================================== */


/* =====================================
   OPEN ROOM DETAILS
===================================== */

function rkOpenRoom(roomId) {

    const result = rkFindRoom(roomId);

    if (!result) {
        return;
    }

    RK.selectedRoom = roomId;

    rkRenderRoomDrawer(roomId);

}


/* =====================================
   CURRENT TENANT CARD
===================================== */

function rkRoomTenantCard(tenancy) {

    const tenant = rkFindTenant(
        tenancy.tenantId
    );

    if (!tenant) {
        return "";
    }

    const deposit = rkDepositSummary(
        tenancy.id
    );

    const rent = rkMonthlyRent(
        tenancy.id
    );

    const balance = rkMonthlyBalance(
        tenancy.id,
        RK.selectedMonth
    );

    return `

        <div class="tenant-card">

            <div class="tenant-card-header">

                <div class="tenant-avatar">
                    👤
                </div>

                <div>

                    <div class="tenant-name">

                        ${rkEscape(tenant.name)}

                    </div>

                    <div class="tenant-info">

                        ${rkEscape(tenant.type)}

                    </div>

                </div>

            </div>


            <div class="details-table">

                <div class="detail-row">

                    <span>Tenant ID</span>

                    <strong>
                        ${rkEscape(tenant.id)}
                    </strong>

                </div>

                <div class="detail-row">

                    <span>Move-in Date</span>

                    <strong>
                        ${rkDate(tenancy.startDate)}
                    </strong>

                </div>

                <div class="detail-row">

                    <span>Monthly Rent</span>

                    <strong>
                        ${rkMoney(rent)}
                    </strong>

                </div>

                <div class="detail-row">

                    <span>Current Rent Due</span>

                    <strong>
                        ${rkMoney(balance)}
                    </strong>

                </div>

                <div class="detail-row">

                    <span>Deposit Received</span>

                    <strong>
                        ${rkMoney(
                            deposit?.received || 0
                        )}
                    </strong>

                </div>

                <div class="detail-row">

                    <span>Deposit Held</span>

                    <strong>
                        ${rkMoney(
                            deposit?.balanceHeld || 0
                        )}
                    </strong>

                </div>

            </div>

            <p class="muted"
               style="font-size:11px;
                      margin-top:10px;">

                ${
                    rent === 0
                    ? "Co-occupant: rent is billed to the primary tenant."
                    : "Individual tenancy and rent record."
                }

            </p>

        </div>

    `;

}


/* =====================================
   ROOM RENT LEDGER
===================================== */

function rkRoomRentHistory(roomId) {

    const tenancies = rkCurrentTenancies(
        roomId
    );

    if (tenancies.length === 0) {

        return `

            <div class="empty-state">

                <p>
                    No active tenant rent records.
                </p>

            </div>

        `;

    }

    let rows = "";

    tenancies.forEach(tenancy => {

        const tenant = rkFindTenant(
            tenancy.tenantId
        );

        if (rkMonthlyRent(tenancy.id) <= 0) {
            return;
        }

        const ledger = rkRentLedger(
            tenancy.id
        );

        ledger.forEach(record => {

            if (!rkTenancyInMonth(
                tenancy.id,
                record.period
            )) {
                return;
            }

            rows += `

                <tr>

                    <td>
                        ${rkEscape(
                            tenant?.name || "Tenant"
                        )}
                    </td>

                    <td>
                        ${rkEscape(record.month)}
                    </td>

                    <td>
                        ${rkMoney(record.rent)}
                    </td>

                    <td>
                        ${rkMoney(record.paid)}
                    </td>

                    <td>

                        <span class="badge
                            ${rkEscape(record.status)}">

                            ${rkEscape(record.status)}

                        </span>

                    </td>

                </tr>

            `;

        });

    });

    return `

        <div class="table-wrap">

            <table>

                <thead>

                    <tr>
                        <th>Tenant</th>
                        <th>Month</th>
                        <th>Rent</th>
                        <th>Paid</th>
                        <th>Status</th>
                    </tr>

                </thead>

                <tbody>

                    ${rows || `

                        <tr>
                            <td colspan="5">
                                No rent records.
                            </td>
                        </tr>

                    `}

                </tbody>

            </table>

        </div>

    `;

}


/* =====================================
   PREVIOUS TENANT HISTORY
===================================== */

function rkPreviousTenantCards(roomId) {

    const history = rkMoveOutHistory(
        roomId
    );

    if (history.length === 0) {

        return `

            <p class="muted">
                No previous tenants recorded.
            </p>

        `;

    }

    return history.map(tenancy => {

        const tenant = rkFindTenant(
            tenancy.tenantId
        );

        const deposit = rkDepositSummary(
            tenancy.id
        );

        return `

            <div class="tenant-card">

                <h3>
                    👤 ${rkEscape(
                        tenant?.name || "Former Tenant"
                    )}
                </h3>

                <div class="detail-row">

                    <span>Move-in</span>

                    <strong>
                        ${rkDate(tenancy.startDate)}
                    </strong>

                </div>

                <div class="detail-row">

                    <span>Move-out</span>

                    <strong>
                        ${rkDate(tenancy.endDate)}
                    </strong>

                </div>

                <div class="detail-row">

                    <span>Deposit Refunded</span>

                    <strong>
                        ${rkMoney(
                            deposit?.refunded || 0
                        )}
                    </strong>

                </div>

                <div class="detail-row">

                    <span>Deposit Deductions</span>

                    <strong>
                        ${rkMoney(
                            deposit?.deductions || 0
                        )}
                    </strong>

                </div>

            </div>

        `;

    }).join("");

}


/* =====================================
   ROOM MAINTENANCE RECORDS
===================================== */

function rkRoomMaintenanceCards(roomId) {

    const records = rkRoomMaintenance(
        roomId
    );

    if (records.length === 0) {

        return `

            <p class="muted">
                No maintenance records.
            </p>

        `;

    }

    return records.map(item => `

        <div class="detail-row">

            <div>

                <strong>
                    ${rkEscape(item.title)}
                </strong>

                <p class="muted">

                    ${rkDate(item.reportedDate)}

                </p>

            </div>

            <span class="badge
                ${
                    item.status === "resolved"
                    ? "paid"
                    : "pending"
                }">

                ${rkEscape(item.status)}

            </span>

        </div>

    `).join("");

}


/* =====================================
   RENDER COMPLETE ROOM PANEL
===================================== */

function rkPreviewRooms(building) {
    // Pass only the preview fields to the same filter used on the website.
    const property = { property_name: building.name, property_type: building.propertyType,
        locality: building.locality };
    const rooms = building.floors.flatMap(floor => floor.rooms.map(room => ({
        property,
        room: {
            room_type: room.type, monthly_rent: room.monthlyRent,
            security_deposit: room.securityDeposit ?? room.deposit,
            furnishing_status: room.furnishing,
            availability_status: rkRoomOccupancy(room.id).listable ? "Available" : null,
            is_listed: room.isListed
        }
    })));
    const matches = window.AponNestRooms.filter(rooms);
    return "<strong>Listed rooms: " + matches.length + "</strong>" + matches.map(({ room }) =>
        "<p>" + rkEscape(room.room_type) + " · " + rkMoney(room.monthly_rent) +
        " / month · " + rkEscape(room.furnishing_status) + "</p>"
    ).join("");
}

function rkUpdateListing(roomId, status) {
    const result = rkFindRoom(roomId);
    if (!result || RK.mode !== "demo") return;
    const { room } = result;
    const occupancy = rkRoomOccupancy(roomId);
    if (status !== undefined) {
        if (occupancy.occupied || !["Vacant", "Occupied", "Reserved", "Maintenance"].includes(status)) return;
        room.status = room.availabilityStatus = status;
        room.isListed = false; // Reopening must not silently publish a room.
    } else {
        room.isListed = occupancy.listable && !room.isListed;
    }
    rkRenderBuildingDetail();
    rkRenderRoomDrawer(roomId);
    rkGet(status === undefined ? "toggleRoomListing" : "previewStatus")?.focus();
}

function rkRenderRoomDrawer(roomId) {

    const result = rkFindRoom(roomId);

    const drawer = rkGet("detailDrawer");

    const backdrop = rkGet("drawerBackdrop");

    if (!result || !drawer) {
        return;
    }

    const { building, floor, room } = result;

    const occupancy = rkRoomOccupancy(
        roomId
    );

    const currentTenants = rkCurrentTenancies(
        roomId
    );

    const tenantCards = currentTenants
        .map(rkRoomTenantCard)
        .join("");

    drawer.innerHTML = `

        <!-- ROOM HEADER -->

        <div class="drawer-header">

            <button
                type="button"
                class="drawer-close"
                data-action="close-room"
                aria-label="Close room details">

                ✕

            </button>

            <p>
                ${rkEscape(building.name)}
            </p>

            <h2>

                🚪 Room ${rkEscape(room.code)}

            </h2>

            <p>
                ${rkEscape(floor.name)}
            </p>

        </div>


        <!-- ROOM INFORMATION -->

        <div class="drawer-body">

            <h3>
                🏠 Room Information
            </h3>

            <div class="details-table">

                <div class="detail-row">

                    <span>Room Type</span>

                    <strong>
                        ${rkEscape(room.type)}
                    </strong>

                </div>

                <div class="detail-row">

                    <span>Monthly Rent</span>

                    <strong>
                        ${rkMoney(room.monthlyRent)}

                        ${
                            room.rentBasis === "per_occupant"
                            ? "/person"
                            : "/room"
                        }

                    </strong>

                </div>

                <div class="detail-row">

                    <span>Capacity</span>

                    <strong>
                        ${occupancy.capacity}
                    </strong>

                </div>

                <div class="detail-row">

                    <span>Current Occupants</span>

                    <strong>
                        ${occupancy.occupied}
                    </strong>

                </div>

                <div class="detail-row">

                    <span>Available Spaces</span>

                    <strong>
                        ${occupancy.available}
                    </strong>

                </div>

                <div class="detail-row">

                    <span>Furnishing</span>

                    <strong>
                        ${rkEscape(room.furnishing)}
                    </strong>

                </div>

            </div>


            <div class="divider"></div>


            <h3>Listing controls</h3>
            <p class="muted">Preview only · not saved or published.</p>
            <div class="rk-form-group">
                <label for="previewStatus">Room status</label>
                <select id="previewStatus" ${occupancy.occupied ? "disabled" : ""}>
                    ${["Vacant", "Occupied", "Reserved", "Maintenance"].map(value => {
                        const current = occupancy.occupied ? "Occupied" : room.availabilityStatus || room.status || "Vacant";
                        return `<option value="${value}" ${current === value ? "selected" : ""}>${value === "Vacant" ? "Available" : value}</option>`;
                    }).join("")}
                </select>
            </div>
            <button id="toggleRoomListing" type="button" class="btn primary"
                data-action="toggle-room-listing" data-room="${rkEscape(roomId)}"
                aria-pressed="${Boolean(occupancy.listable && room.isListed)}"
                ${occupancy.listable ? "" : "disabled"}>
                ${!occupancy.listable ? "Not available for listing" : room.isListed ? "Unlist room" : "List room"}
            </button>
            <div class="divider"></div>

            <!-- CURRENT TENANTS -->

            <h3>
                👥 Current Tenants
                (${currentTenants.length})
            </h3>

            ${tenantCards || `

                <div class="empty-state">

                    <p>
                        No active tenants.
                    </p>

                </div>

            `}


            <div class="divider"></div>


            <!-- RENT RECORDS -->

            <h3>
                💰 Monthly Rent History
            </h3>

            ${rkRoomRentHistory(roomId)}


            <div class="divider"></div>


            <!-- PREVIOUS TENANTS -->

            <h3>
                📜 Previous Tenant History
            </h3>

            ${rkPreviousTenantCards(roomId)}


            <div class="divider"></div>


            <!-- MAINTENANCE -->

            <h3>
                🔧 Maintenance Records
            </h3>

            ${rkRoomMaintenanceCards(roomId)}


            <div class="divider"></div>


            <!-- INVOICES -->

            <h3>
                🧾 Bills & Invoices
            </h3>

            <div class="note-box">

                Detailed electricity,
                water and other bills
                will be added in Part 12.

                Printable sample invoices
                will follow in later parts.

            </div>


            <div class="divider"></div>


            <p class="muted"
               style="font-size:11px;">

                AponNest Premium+ Demo.

                Fictional records only.
                No live banking transactions.

            </p>

        </div>

    `;

    rkGet("previewStatus").addEventListener("change", event => rkUpdateListing(roomId, event.target.value));
    drawer.hidden = false;

    if (backdrop) {
        backdrop.hidden = false;
    }

    document.body.style.overflow = "hidden";

}


/* =====================================
   CLOSE ROOM DETAILS
===================================== */

function rkCloseRoomDrawer() {

    const drawer = rkGet("detailDrawer");

    const backdrop = rkGet("drawerBackdrop");

    if (drawer) {
        drawer.hidden = true;
    }

    if (backdrop) {
        backdrop.hidden = true;
    }

    document.body.style.overflow = "";

    RK.selectedRoom = null;

}


/* =====================================
   END OF JAVASCRIPT PART 11

   PART 12 WILL CONTINUE BELOW
===================================== */
/* =====================================
   AponNest PREMIUM+
   JAVASCRIPT PART 12 OF 20

   ROOM-WISE BILLS
   MONTHLY STATEMENTS
   ELECTRICITY, WATER, WIFI
   ADDITIONAL CHARGES

   FICTIONAL DEMO RECORDS
===================================== */


/* =====================================
   FIND ROOM BILL RECORDS
===================================== */

function rkRoomBillRecords(roomId) {

    const tenancies = RK.tenancies.filter(
        item => item.roomId === roomId
    );

    const records = [];

    tenancies.forEach(tenancy => {

        RK.rentMonths.forEach(period => {

            const charges = rkUtilityBills(
                tenancy.id,
                period
            );

            if (charges.length === 0) {
                return;
            }

            records.push({

                tenancy: tenancy,

                period: period,

                charges: charges

            });

        });

    });

    return records.sort(
        (a, b) =>
            b.period.localeCompare(a.period)
    );

}


/* =====================================
   COMPLETE MONTHLY STATEMENT

   RENT + UTILITY CHARGES

   PAYMENTS ARE KEPT SEPARATE.
===================================== */

function rkMonthlyStatement(
    tenancyId,
    period
) {

    const rent = rkTenancyInMonth(tenancyId, period) ? rkMonthlyRent(tenancyId) : 0;

    const utility = rkUtilityTotal(
        tenancyId,
        period
    );

    const rentPaid = rkMonthlyPaid(
        tenancyId,
        period
    );

    const utilityPaid = rkUtilityPaid(
        tenancyId,
        period
    );

    return {

        tenancyId: tenancyId,

        period: period,

        rent: rent,

        utility: utility,

        total: rent + utility,

        rentPaid: rentPaid,

        utilityPaid: utilityPaid,

        totalPaid: rentPaid + utilityPaid,

        rentDue: rkMonthlyBalance(
            tenancyId,
            period
        ),

        utilityDue: rkUtilityBalance(
            tenancyId,
            period
        ),

        totalDue:
            rkMonthlyBalance(
                tenancyId,
                period
            ) +
            rkUtilityBalance(
                tenancyId,
                period
            )

    };

}


/* =====================================
   DISPLAY UTILITY CHARGES
===================================== */

function rkUtilityChargeRows(charges) {

    if (!charges.length) {

        return `

            <p class="muted">
                No utility charges recorded.
            </p>

        `;

    }

    return charges.map(bill => `

        <div class="utility-item">

            <div>

                <strong>
                    ${rkEscape(bill.type)}
                </strong>

                <small>
                    ${rkEscape(
                        bill.note || "Monthly charge"
                    )}
                </small>

            </div>

            <strong>
                ${rkMoney(bill.amount)}
            </strong>

        </div>

    `).join("");

}


/* =====================================
   MONTHLY BILL CARD
===================================== */

function rkMonthlyBillCard(record) {

    const tenancy = record.tenancy;

    const tenant = rkFindTenant(
        tenancy.tenantId
    );

    const period = record.period;

    const summary = rkMonthlyStatement(
        tenancy.id,
        period
    );

    const status = rkUtilityStatus(
        tenancy.id,
        period
    );

    return `

        <article class="bill-card">

            <!-- BILL HEADER -->

            <div class="bill-header">

                <div>

                    <strong class="bill-title">

                        🧾 ${rkMonth(period)}

                    </strong>

                    <p class="bill-description">

                        Tenant:
                        ${rkEscape(
                            tenant?.name || "Tenant"
                        )}

                    </p>

                </div>

                <span class="badge
                    ${rkEscape(status)}">

                    ${rkEscape(status)}

                </span>

            </div>


            <!-- UTILITY CHARGES -->

            <h3>
                ⚡ Utility Charges
            </h3>

            <div class="utility-list">

                ${rkUtilityChargeRows(
                    record.charges
                )}

            </div>


            <!-- MONTHLY TOTALS -->

            <div class="divider"></div>

            <div class="detail-row">

                <span>
                    Monthly Rent
                </span>

                <strong>
                    ${rkMoney(summary.rent)}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Utility Charges
                </span>

                <strong>
                    ${rkMoney(summary.utility)}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Total Monthly Bill
                </span>

                <strong>
                    ${rkMoney(summary.total)}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Rent Paid
                </span>

                <strong>
                    ${rkMoney(summary.rentPaid)}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Utilities Paid
                </span>

                <strong>
                    ${rkMoney(summary.utilityPaid)}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Total Outstanding
                </span>

                <strong>
                    ${rkMoney(summary.totalDue)}
                </strong>

            </div>


            <!-- INVOICE NOTICE -->

            <div class="note-box"
                 style="margin-top:15px;">

                🧾 Monthly statement preview.

                Printable demo invoices will
                be added in a later part.

            </div>

        </article>

    `;

}


/* =====================================
   ROOM-WISE BILL HISTORY
===================================== */

function rkRoomBillsHtml(roomId) {

    const records = rkRoomBillRecords(
        roomId
    );

    if (records.length === 0) {

        return `

            <div class="empty-state">

                <div class="empty-icon">
                    🧾
                </div>

                <h3>
                    No Bills Recorded
                </h3>

                <p>
                    Electricity, water and
                    additional bills will
                    appear here.
                </p>

            </div>

        `;

    }

    return `

        <div class="note-box">

            ⚠️ Sample monthly statements.

            Amounts are fictional.
            No real payments have occurred.

        </div>

        <div style="margin-top:15px;">

            ${records.map(
                rkMonthlyBillCard
            ).join("")}

        </div>

    `;

}


/* =====================================
   ADD BILLS TO ROOM DETAIL DRAWER

   This extends Part 11 without
   deleting or editing earlier code.
===================================== */

const rkOriginalRoomDrawer =
    rkRenderRoomDrawer;


rkRenderRoomDrawer = function(roomId) {

    rkOriginalRoomDrawer(roomId);

    const drawer = rkGet(
        "detailDrawer"
    );

    if (!drawer) {
        return;
    }

    const placeholder = Array.from(
        drawer.querySelectorAll(".note-box")
    ).find(element =>

        element.textContent.includes(
            "Detailed electricity"
        )

    );

    if (!placeholder) {
        return;
    }

    placeholder.outerHTML =
        rkRoomBillsHtml(roomId);

};


/* =====================================
   END OF JAVASCRIPT PART 12

   PART 13 WILL CONTINUE BELOW
===================================== */
/* =====================================
   AponNest PREMIUM+
   JAVASCRIPT PART 13 OF 20

   COMPLETE OWNER RENT LEDGER
   TENANT PAYMENT HISTORY
   ADVANCE RENT PREVIEW

   FICTIONAL DEMONSTRATION
===================================== */


/* =====================================
   RENT STATUS DISPLAY NAMES
===================================== */

function rkRentStatusName(status) {

    const names = {

        paid: "Paid",

        pending: "Pending",

        partial: "Partial",

        overdue: "Overdue",

        upcoming: "Upcoming",

        not_billed: "Not Billed",

        not_applicable: "N/A"

    };

    return names[status] || status;

}


/* =====================================
   GET MONTHLY TENANT RENT RECORDS
===================================== */

function rkRentRecords(period) {

    const records = [];

    RK.tenancies.forEach(tenancy => {

        if (!rkTenancyInMonth(
            tenancy.id,
            period
        )) {
            return;
        }

        if (Number(tenancy.monthlyRent) <= 0) {
            return;
        }

        const tenant = rkFindTenant(
            tenancy.tenantId
        );

        const location = rkFindRoom(
            tenancy.roomId
        );

        if (!tenant || !location) {
            return;
        }

        records.push({

            tenancy: tenancy,

            tenant: tenant,

            building: location.building,

            floor: location.floor,

            room: location.room,

            rent: rkMonthlyRent(
                tenancy.id
            ),

            paid: rkMonthlyPaid(
                tenancy.id,
                period
            ),

            balance: rkMonthlyBalance(
                tenancy.id,
                period
            ),

            status: rkRentStatus(
                tenancy.id,
                period
            )

        });

    });

    return records;

}


/* =====================================
   RENT LEDGER TABLE ROWS
===================================== */

function rkRentLedgerRows(period) {

    const records = rkRentRecords(
        period
    );

    if (!records.length) {

        return `

            <tr>

                <td colspan="7">

                    No rent records available.

                </td>

            </tr>

        `;

    }

    return records.map(item => `

        <tr>

            <td>

                <strong>
                    ${rkEscape(item.tenant.name)}
                </strong>

            </td>

            <td>

                ${rkEscape(item.building.name)}

            </td>

            <td>

                ${rkEscape(item.room.code)}

            </td>

            <td>

                ${rkMoney(item.rent)}

            </td>

            <td>

                ${rkMoney(item.paid)}

            </td>

            <td>

                <span class="badge
                    ${rkEscape(item.status)}">

                    ${rkRentStatusName(
                        item.status
                    )}

                </span>

            </td>

            <td>

                <button
                    type="button"
                    class="t-link"
                    data-action="open-tenancy-rent"
                    data-tenancy="${rkEscape(
                        item.tenancy.id
                    )}">

                    View History →

                </button>

            </td>

        </tr>

    `).join("");

}


/* =====================================
   RENDER COMPLETE RENT LEDGER PAGE
===================================== */

function rkRenderRentLedger() {

    const main = rkGet("mainContent");

    if (!main) {
        return;
    }

    const period = RK.selectedMonth;

    const summary = rkRentCollectionSummary(
        null,
        period
    );

    const monthButtons = RK.rentMonths
        .map(month => `

            <button
                type="button"
                class="tab
                    ${
                        month === period
                        ? "active"
                        : ""
                    }"
                data-action="rent-month"
                data-period="${rkEscape(month)}">

                ${rkMonth(month)}

            </button>

        `).join("");

    main.innerHTML = `

        <div class="page-heading">

            <div>

                <div class="overline">
                    RENT MANAGEMENT
                </div>

                <h1>
                    💰 Rent Ledger
                </h1>

                <p>

                    Tenant-wise monthly
                    rental payment records.

                </p>

            </div>

        </div>


        <div class="demo-banner">

            ⚠️ Demonstration records only.

            No real payments have occurred.

        </div>


        <!-- RENT SUMMARY -->

        <section class="stats-grid">

            ${rkSummaryCard(
                "🏠",
                "Expected Rent",
                rkMoney(summary.expectedRent),
                rkMonth(period),
                true
            )}

            ${rkSummaryCard(
                "✅",
                "Rent Collected",
                rkMoney(summary.collectedRent),
                "Recorded payments"
            )}

            ${rkSummaryCard(
                "🟡",
                "Pending Collection",
                rkMoney(summary.pendingRent),
                "Outstanding rent"
            )}

            ${rkSummaryCard(
                "📊",
                "Collection Rate",
                summary.collectionPercentage + "%",
                "Monthly collection"
            )}

        </section>


        <!-- MONTH SELECTION -->

        <section class="card">

            <h2>
                📅 Select Rent Month
            </h2>

            <div class="floor-tabs">

                ${monthButtons}

            </div>

        </section>


        <!-- TENANT RENT LEDGER -->

        <section class="card">

            <div class="card-header">

                <div>

                    <h2>
                        📋 Monthly Rent Records
                    </h2>

                    <p class="card-sub">

                        ${rkMonth(period)}

                    </p>

                </div>

            </div>

            <div class="table-wrap">

                <table>

                    <thead>

                        <tr>
                            <th>Tenant</th>
                            <th>Building</th>
                            <th>Room</th>
                            <th>Rent</th>
                            <th>Paid</th>
                            <th>Status</th>
                            <th>History</th>
                        </tr>

                    </thead>

                    <tbody>

                        ${rkRentLedgerRows(period)}

                    </tbody>

                </table>

            </div>

        </section>


        <div class="note-box">

            💡 Select View History
            to see a tenant's complete
            monthly rent records.

        </div>

    `;

    RK.currentPage = "rent";

    const trail = rkGet("sectionTrail");

    if (trail) {
        trail.textContent = "Rent Ledger";
    }

}


/* =====================================
   INDIVIDUAL TENANT RENT HISTORY
===================================== */

function rkRenderTenantRentHistory(
    tenancyId
) {

    const tenancy = rkFindTenancy(
        tenancyId
    );

    const main = rkGet("mainContent");

    if (!tenancy || !main) {
        return;
    }

    const tenant = rkFindTenant(
        tenancy.tenantId
    );

    const location = rkFindRoom(
        tenancy.roomId
    );

    if (!tenant || !location) {
        return;
    }


    /* MONTHLY HISTORY ROWS */

    const historyRows = rkRentLedger(
        tenancyId
    )
    .filter(item =>
        rkTenancyInMonth(
            tenancyId,
            item.period
        )
    )
    .map(item => `

        <tr>

            <td>
                ${rkEscape(item.month)}
            </td>

            <td>
                ${rkMoney(item.rent)}
            </td>

            <td>
                ${rkMoney(item.paid)}
            </td>

            <td>
                ${rkMoney(item.balance)}
            </td>

            <td>

                <span class="badge
                    ${rkEscape(item.status)}">

                    ${rkRentStatusName(
                        item.status
                    )}

                </span>

            </td>

        </tr>

    `).join("");


    /* ADVANCE RENT PREVIEW */

    const advance = rkAdvanceRent(
        tenancyId,
        RK.selectedMonth,
        3
    );

    const advanceRows = advance.details
        .map(item => `

            <div class="detail-row">

                <span>
                    ${rkEscape(item.month)}
                </span>

                <strong>
                    ${rkMoney(item.amount)}
                </strong>

            </div>

        `).join("");


    /* RENDER TENANT RENT PAGE */

    main.innerHTML = `

        <div class="page-heading">

            <div>

                <div class="overline">
                    TENANT RENT HISTORY
                </div>

                <h1>

                    👤 ${rkEscape(tenant.name)}

                </h1>

                <p>

                    ${rkEscape(
                        location.building.name
                    )}

                    · Room

                    ${rkEscape(
                        location.room.code
                    )}

                </p>

            </div>

            <button
                type="button"
                class="btn ghost"
                data-nav="rent">

                ← Rent Ledger

            </button>

        </div>


        <div class="demo-banner">

            ⚠️ Fictional payment history.

        </div>


        <!-- TENANT INFORMATION -->

        <section class="card">

            <h2>
                👤 Tenant Information
            </h2>

            <div class="detail-row">

                <span>Tenant ID</span>

                <strong>
                    ${rkEscape(tenant.id)}
                </strong>

            </div>

            <div class="detail-row">

                <span>Room Number</span>

                <strong>
                    ${rkEscape(
                        location.room.code
                    )}
                </strong>

            </div>

            <div class="detail-row">

                <span>Monthly Rent</span>

                <strong>
                    ${rkMoney(
                        tenancy.monthlyRent
                    )}
                </strong>

            </div>

            <div class="detail-row">

                <span>Move-in Date</span>

                <strong>
                    ${rkDate(
                        tenancy.startDate
                    )}
                </strong>

            </div>

        </section>


        <!-- MONTHLY PAYMENT HISTORY -->

        <section class="card">

            <h2>
                💰 Monthly Rent History
            </h2>

            <div class="table-wrap">

                <table>

                    <thead>

                        <tr>
                            <th>Month</th>
                            <th>Rent</th>
                            <th>Paid</th>
                            <th>Balance</th>
                            <th>Status</th>
                        </tr>

                    </thead>

                    <tbody>

                        ${historyRows || `

                            <tr>
                                <td colspan="5">
                                    No records.
                                </td>
                            </tr>

                        `}

                    </tbody>

                </table>

            </div>

        </section>


        <!-- ADVANCE RENT PREVIEW -->

        <section class="card">

            <h2>
                💳 Advance Rent Preview
            </h2>

            <p class="muted">

                Example calculation for
                three months, starting

                ${rkMonth(RK.selectedMonth)}.

            </p>

            ${advanceRows}

            <div class="pay-summary">

                <span>
                    Three-Month Total
                </span>

                <strong>
                    ${rkMoney(advance.total)}
                </strong>

            </div>

            <div class="note-box">

                Advance payment calculations
                are for demonstration only.

                No payment can be made yet.

            </div>

        </section>

    `;

    RK.currentPage = "rent";

    const trail = rkGet("sectionTrail");

    if (trail) {
        trail.textContent = "Tenant Rent History";
    }

}


/* =====================================
   END OF JAVASCRIPT PART 13

   PART 14 WILL CONTINUE BELOW
===================================== */
/* =====================================
   AponNest PREMIUM+
   JAVASCRIPT PART 14 OF 20

   COMPLETE TENANT MANAGEMENT
   CURRENT TENANTS
   PREVIOUS TENANTS
   ROOM ASSIGNMENTS
   TENANT PAYMENT HISTORY

   FICTIONAL DEMO VERSION
===================================== */


/* =====================================
   GET TENANT ROOM DETAILS
===================================== */

function rkTenantRoomDetails(tenancy) {

    const result = rkFindRoom(
        tenancy.roomId
    );

    if (!result) {
        return null;
    }

    return {

        building: result.building,

        floor: result.floor,

        room: result.room

    };

}


/* =====================================
   CURRENT TENANT RECORDS
===================================== */

function rkActiveTenants() {

    return RK.tenancies.filter(
        tenancy =>
            tenancy.status === "active"
    );

}


/* =====================================
   PREVIOUS TENANT RECORDS
===================================== */

function rkPreviousTenants() {

    return RK.tenancies.filter(
        tenancy =>
            tenancy.status === "ended"
    );

}


/* =====================================
   TENANT DISPLAY CARD
===================================== */

function rkTenantManagementCard(tenancy) {

    const tenant = rkFindTenant(
        tenancy.tenantId
    );

    const location = rkTenantRoomDetails(
        tenancy
    );

    if (!tenant || !location) {
        return "";
    }

    const deposit = rkDepositSummary(
        tenancy.id
    );

    const isActive =
        tenancy.status === "active";

    const balance = isActive
        ? rkMonthlyBalance(
            tenancy.id,
            RK.selectedMonth
        )
        : 0;

    return `

        <article class="tenant-card">

            <div class="tenant-card-header">

                <div class="tenant-avatar">
                    👤
                </div>

                <div>

                    <div class="tenant-name">
                        ${rkEscape(tenant.name)}
                    </div>

                    <div class="tenant-info">

                        ${rkEscape(tenant.type)}

                        · ${rkEscape(tenant.id)}

                    </div>

                </div>

            </div>


            <div class="details-table">

                <div class="detail-row">

                    <span>Building</span>

                    <strong>
                        ${rkEscape(
                            location.building.name
                        )}
                    </strong>

                </div>

                <div class="detail-row">

                    <span>Floor</span>

                    <strong>
                        ${rkEscape(
                            location.floor.name
                        )}
                    </strong>

                </div>

                <div class="detail-row">

                    <span>Room Number</span>

                    <strong>
                        ${rkEscape(
                            location.room.code
                        )}
                    </strong>

                </div>

                <div class="detail-row">

                    <span>Monthly Rent</span>

                    <strong>
                        ${rkMoney(
                            tenancy.monthlyRent
                        )}
                    </strong>

                </div>

                <div class="detail-row">

                    <span>Move-in Date</span>

                    <strong>
                        ${rkDate(
                            tenancy.startDate
                        )}
                    </strong>

                </div>

                <div class="detail-row">

                    <span>
                        ${
                            isActive
                                ? "Current Rent Due"
                                : "Move-out Date"
                        }
                    </span>

                    <strong>

                        ${
                            isActive
                                ? rkMoney(balance)
                                : rkDate(
                                    tenancy.endDate
                                )
                        }

                    </strong>

                </div>

                <div class="detail-row">

                    <span>Deposit Held</span>

                    <strong>
                        ${rkMoney(
                            deposit?.balanceHeld || 0
                        )}
                    </strong>

                </div>

                <div class="detail-row">

                    <span>Status</span>

                    <span class="badge
                        ${
                            isActive
                                ? "paid"
                                : "upcoming"
                        }">

                        ${
                            isActive
                                ? "Active"
                                : "Moved Out"
                        }

                    </span>

                </div>

            </div>


            <button
                type="button"
                class="btn primary w-full"
                style="margin-top:15px;
                       width:100%;"
                data-action="tenant-profile"
                data-tenancy="${rkEscape(
                    tenancy.id
                )}">

                👤 View Complete Record →

            </button>

        </article>

    `;

}


/* =====================================
   RENDER ALL TENANTS PAGE
===================================== */

function rkRenderTenants() {

    const main = rkGet("mainContent");

    if (!main) {
        return;
    }

    const active = rkActiveTenants();

    const previous = rkPreviousTenants();

    main.innerHTML = `

        <div class="page-heading">

            <div>

                <div class="overline">
                    TENANT MANAGEMENT
                </div>

                <h1>
                    👥 My Tenants
                </h1>

                <p>
                    View active occupants,
                    rental agreements
                    and previous tenants.
                </p>

            </div>

        </div>


        <div class="demo-banner">

            ⚠️ Sample tenant profiles.

            All names and records
            are fictional.

        </div>


        <!-- TENANT SUMMARY -->

        <section class="stats-grid">

            ${rkSummaryCard(
                "👥",
                "Current Occupants",
                active.length,
                "Active tenant records",
                true
            )}

            ${rkSummaryCard(
                "🏠",
                "Previous Tenants",
                previous.length,
                "Completed tenancies"
            )}

        </section>


        <!-- ACTIVE TENANTS -->

        <section class="card">

            <div class="card-header">

                <h2>
                    ✅ Current Tenants
                </h2>

                <span class="badge paid">
                    ${active.length} Active
                </span>

            </div>

            <div class="buildings-grid">

                ${
                    active.length
                        ? active.map(
                            rkTenantManagementCard
                        ).join("")
                        : `<p class="muted">
                             No active tenants.
                           </p>`
                }

            </div>

        </section>


        <!-- PREVIOUS TENANTS -->

        <section class="card">

            <div class="card-header">

                <h2>
                    📜 Previous Tenant History
                </h2>

                <span class="badge upcoming">
                    ${previous.length} Records
                </span>

            </div>

            <div class="buildings-grid">

                ${
                    previous.length
                        ? previous.map(
                            rkTenantManagementCard
                        ).join("")
                        : `<p class="muted">
                             No previous records.
                           </p>`
                }

            </div>

        </section>

    `;

    RK.currentPage = "tenants";

    const trail = rkGet("sectionTrail");

    if (trail) {
        trail.textContent = "Tenants & History";
    }

}


/* =====================================
   INDIVIDUAL TENANT PROFILE
===================================== */

function rkRenderTenantProfile(tenancyId) {

    const main = rkGet("mainContent");

    const tenancy = rkFindTenancy(
        tenancyId
    );

    if (!main || !tenancy) {
        return;
    }

    const tenant = rkFindTenant(
        tenancy.tenantId
    );

    const location = rkTenantRoomDetails(
        tenancy
    );

    if (!tenant || !location) {
        return;
    }

    const deposit = rkDepositSummary(
        tenancyId
    );

    const rentHistory = rkRentLedger(
        tenancyId
    )
    .filter(item =>
        rkTenancyInMonth(
            tenancyId,
            item.period
        )
    )
    .map(item => `

        <tr>

            <td>
                ${rkEscape(item.month)}
            </td>

            <td>
                ${rkMoney(item.rent)}
            </td>

            <td>
                ${rkMoney(item.paid)}
            </td>

            <td>
                ${rkMoney(item.balance)}
            </td>

            <td>
                <span class="badge
                    ${rkEscape(item.status)}">

                    ${rkRentStatusName(
                        item.status
                    )}

                </span>
            </td>

        </tr>

    `).join("");


    main.innerHTML = `

        <div class="page-heading">

            <div>

                <div class="overline">
                    TENANT PROFILE
                </div>

                <h1>
                    👤 ${rkEscape(tenant.name)}
                </h1>

                <p>
                    ${rkEscape(
                        location.building.name
                    )}
                    · Room
                    ${rkEscape(
                        location.room.code
                    )}
                </p>

            </div>

            <button
                class="btn ghost"
                type="button"
                data-nav="tenants">

                ← All Tenants

            </button>

        </div>


        <div class="demo-banner">
            ⚠️ Fictional tenant information.
        </div>


        <!-- TENANT DETAILS -->

        <section class="card">

            <h2>👤 Tenant Information</h2>

            <div class="detail-row">
                <span>Tenant ID</span>
                <strong>
                    ${rkEscape(tenant.id)}
                </strong>
            </div>

            <div class="detail-row">
                <span>Building</span>
                <strong>
                    ${rkEscape(
                        location.building.name
                    )}
                </strong>
            </div>

            <div class="detail-row">
                <span>Floor</span>
                <strong>
                    ${rkEscape(
                        location.floor.name
                    )}
                </strong>
            </div>

            <div class="detail-row">
                <span>Room</span>
                <strong>
                    ${rkEscape(
                        location.room.code
                    )}
                </strong>
            </div>

            <div class="detail-row">
                <span>Move-in</span>
                <strong>
                    ${rkDate(tenancy.startDate)}
                </strong>
            </div>

            <div class="detail-row">
                <span>Move-out</span>
                <strong>
                    ${
                        tenancy.endDate
                            ? rkDate(tenancy.endDate)
                            : "Currently Staying"
                    }
                </strong>
            </div>

        </section>


        <!-- FINANCIAL RECORDS -->

        <section class="card">

            <h2>💰 Financial Summary</h2>

            <div class="detail-row">
                <span>Monthly Rent</span>
                <strong>
                    ${rkMoney(
                        tenancy.monthlyRent
                    )}
                </strong>
            </div>

            <div class="detail-row">
                <span>Agreed Deposit</span>
                <strong>
                    ${rkMoney(
                        deposit?.agreed || 0
                    )}
                </strong>
            </div>

            <div class="detail-row">
                <span>Deposit Received</span>
                <strong>
                    ${rkMoney(
                        deposit?.received || 0
                    )}
                </strong>
            </div>

            <div class="detail-row">
                <span>Deposit Refunded</span>
                <strong>
                    ${rkMoney(
                        deposit?.refunded || 0
                    )}
                </strong>
            </div>

            <div class="detail-row">
                <span>Deposit Held</span>
                <strong>
                    ${rkMoney(
                        deposit?.balanceHeld || 0
                    )}
                </strong>
            </div>

        </section>


        <!-- PAYMENT HISTORY -->

        <section class="card">

            <h2>🧾 Monthly Rent History</h2>

            <div class="table-wrap">

                <table>

                    <thead>
                        <tr>
                            <th>Month</th>
                            <th>Rent</th>
                            <th>Paid</th>
                            <th>Balance</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>

                        ${rentHistory || `

                            <tr>
                                <td colspan="5">
                                    No rent records.
                                </td>
                            </tr>

                        `}

                    </tbody>

                </table>

            </div>

        </section>


        <!-- FUTURE INVOICE ACCESS -->

        <section class="card">

            <h2>🧾 Bills & Invoices</h2>

            <p class="muted">

                Rent invoices, utility bills
                and payment receipts will
                appear here after we complete
                the invoice interface.

            </p>

            <div class="note-box">

                Online payments are not
                active in this demo.

            </div>

        </section>

    `;

    RK.currentPage = "tenants";

    const trail = rkGet("sectionTrail");

    if (trail) {
        trail.textContent = "Tenant Profile";
    }

}


/* =====================================
   END OF JAVASCRIPT PART 14

   PART 15 WILL CONTINUE BELOW
===================================== */
/* =====================================
   AponNest PREMIUM+
   JAVASCRIPT PART 15 OF 20

   RENT INVOICES
   UTILITY BILLS
   PAYMENT RECEIPTS
   PRINTABLE STATEMENTS

   FICTIONAL DEMO VERSION
===================================== */


/* =====================================
   INVOICE STATUS
===================================== */

function rkInvoiceStatus(statement, period) {

    if (statement.total <= 0) {
        return "not_billed";
    }

    if (statement.totalDue === 0) {
        return "paid";
    }

    if (statement.totalPaid > 0) {
        return "partial";
    }

    const currentMonth =
        RK.demoDate.slice(0, 7);

    if (period > currentMonth) {
        return "upcoming";
    }

    if (period < currentMonth) {
        return "overdue";
    }

    return "pending";

}


/* =====================================
   GENERATE DEMO INVOICE NUMBER
===================================== */

function rkInvoiceNumber(tenancyId, period) {

    return "DEMO-INV-" +
        tenancyId + "-" +
        period.replace("-", "");

}


/* =====================================
   CREATE INVOICE DOCUMENT
===================================== */

function rkInvoiceDocument(tenancyId, period) {

    const tenancy = rkFindTenancy(
        tenancyId
    );

    if (!tenancy) {
        return "";
    }

    const tenant = rkFindTenant(
        tenancy.tenantId
    );

    const location = rkFindRoom(
        tenancy.roomId
    );

    if (!tenant || !location) {
        return "";
    }

    const statement = rkMonthlyStatement(
        tenancyId,
        period
    );

    const charges = rkUtilityBills(
        tenancyId,
        period
    );

    const utilityRows = charges.map(bill => `

        <tr>

            <td>
                ${rkEscape(bill.type)}
            </td>

            <td>
                ${rkEscape(bill.note || "-")}
            </td>

            <td>
                ${rkMoney(bill.amount)}
            </td>

        </tr>

    `).join("");


    return `

        <article class="invoice-sheet">

            <div class="invoice-head">

                <div>

                    <h1>
                        🏠 AponNest
                    </h1>

                    <strong>
                        PREMIUM+ PROPERTY OS
                    </strong>

                    <p>
                        Rental Statement
                    </p>

                </div>

                <div style="text-align:right">

                    <strong class="invoice-watermark">
                        DEMO ONLY
                    </strong>

                    <p>
                        Not a Tax Invoice
                    </p>

                </div>

            </div>


            <div class="invoice-grid">

                <div>

                    <strong>
                        BILL TO
                    </strong>

                    <p>
                        ${rkEscape(tenant.name)}
                    </p>

                    <p>
                        Tenant ID:
                        ${rkEscape(tenant.id)}
                    </p>

                </div>

                <div>

                    <strong>
                        PROPERTY
                    </strong>

                    <p>
                        ${rkEscape(
                            location.building.name
                        )}
                    </p>

                    <p>
                        Floor:
                        ${rkEscape(
                            location.floor.name
                        )}
                    </p>

                    <p>
                        Room:
                        ${rkEscape(
                            location.room.code
                        )}
                    </p>

                </div>

            </div>


            <div class="detail-row">

                <span>
                    Statement Number
                </span>

                <strong>
                    ${rkEscape(
                        rkInvoiceNumber(
                            tenancyId,
                            period
                        )
                    )}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Billing Month
                </span>

                <strong>
                    ${rkMonth(period)}
                </strong>

            </div>


            <h3 style="margin-top:20px">
                Billing Details
            </h3>


            <div class="table-wrap">

                <table>

                    <thead>

                        <tr>
                            <th>Description</th>
                            <th>Details</th>
                            <th>Amount</th>
                        </tr>

                    </thead>

                    <tbody>

                        <tr>

                            <td>
                                Monthly Rent
                            </td>

                            <td>
                                ${rkMonth(period)}
                            </td>

                            <td>
                                ${rkMoney(
                                    statement.rent
                                )}
                            </td>

                        </tr>

                        ${utilityRows}

                    </tbody>

                </table>

            </div>


            <div class="detail-row">

                <span>
                    Total Bill
                </span>

                <strong>
                    ${rkMoney(
                        statement.total
                    )}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Rent Paid
                </span>

                <strong>
                    ${rkMoney(
                        statement.rentPaid
                    )}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Utilities Paid
                </span>

                <strong>
                    ${rkMoney(
                        statement.utilityPaid
                    )}
                </strong>

            </div>


            <div class="invoice-total">

                Outstanding:
                ${rkMoney(
                    statement.totalDue
                )}

            </div>


            <div class="note-box"
                 style="margin-top:20px">

                DEMONSTRATION STATEMENT

                All figures are fictional.

                No payment has been verified
                by a payment gateway.

            </div>

        </article>

    `;

}


/* =====================================
   CREATE PAYMENT RECEIPT
===================================== */

function rkReceiptDocument(payment, type) {

    if (!payment) {
        return "";
    }

    const tenancy = rkFindTenancy(
        payment.tenancyId
    );

    if (!tenancy) {
        return "";
    }

    const tenant = rkFindTenant(
        tenancy.tenantId
    );

    const location = rkFindRoom(
        tenancy.roomId
    );

    return `

        <article class="invoice-sheet">

            <div class="invoice-head">

                <div>

                    <h1>
                        🏠 AponNest
                    </h1>

                    <p>
                        Payment Record
                    </p>

                </div>

                <strong class="invoice-watermark">
                    DEMO ONLY
                </strong>

            </div>


            <h2>
                🧾 Sample Payment Receipt
            </h2>


            <div class="detail-row">

                <span>
                    Receipt Number
                </span>

                <strong>
                    ${rkEscape(payment.reference)}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Tenant
                </span>

                <strong>
                    ${rkEscape(
                        tenant?.name || "Tenant"
                    )}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Property
                </span>

                <strong>
                    ${rkEscape(
                        location?.building.name || "-"
                    )}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Room
                </span>

                <strong>
                    ${rkEscape(
                        location?.room.code || "-"
                    )}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Payment For
                </span>

                <strong>
                    ${rkEscape(type)}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Billing Month
                </span>

                <strong>
                    ${rkMonth(payment.period)}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Recorded Date
                </span>

                <strong>
                    ${rkDate(payment.date)}
                </strong>

            </div>

            <div class="detail-row">

                <span>
                    Payment Method
                </span>

                <strong>
                    ${rkEscape(payment.method)}
                </strong>

            </div>


            <div class="invoice-total">

                ${rkMoney(payment.amount)}

            </div>


            <div class="note-box">

                Fictional payment record.

                This is not evidence of
                an actual bank transaction.

            </div>

        </article>

    `;

}


/* =====================================
   DISPLAY INVOICE HISTORY
===================================== */

function rkRenderInvoices() {

    const main = rkGet("mainContent");

    if (!main) {
        return;
    }

    let invoiceRows = "";

    RK.tenancies.forEach(tenancy => {

        RK.rentMonths.forEach(period => {

            if (!rkTenancyInMonth(
                tenancy.id,
                period
            )) {
                return;
            }

            const statement =
                rkMonthlyStatement(
                    tenancy.id,
                    period
                );

            if (statement.total <= 0) {
                return;
            }

            const tenant = rkFindTenant(
                tenancy.tenantId
            );

            const location = rkFindRoom(
                tenancy.roomId
            );

            const status = rkInvoiceStatus(
                statement,
                period
            );


            invoiceRows += `

                <tr>

                    <td>
                        ${rkEscape(
                            tenant?.name || "-"
                        )}
                    </td>

                    <td>
                        ${rkEscape(
                            location?.room.code || "-"
                        )}
                    </td>

                    <td>
                        ${rkMonth(period)}
                    </td>

                    <td>
                        ${rkMoney(
                            statement.total
                        )}
                    </td>

                    <td>

                        <span class="badge
                            ${rkEscape(status)}">

                            ${rkRentStatusName(
                                status
                            )}

                        </span>

                    </td>

                    <td>

                        <button
                            type="button"
                            class="t-link"
                            data-action="print-invoice"
                            data-tenancy="${rkEscape(
                                tenancy.id
                            )}"
                            data-period="${rkEscape(period)}">

                            View / Print

                        </button>

                    </td>

                </tr>

            `;

        });

    });


    /* =================================
       PAYMENT RECEIPT HISTORY
    ================================= */

    const receipts = [

        ...RK.payments.map(item => ({
            ...item,
            kind: "Rent"
        })),

        ...RK.utilityPayments.map(item => ({
            ...item,
            kind: "Utilities"
        }))

    ];


    const receiptRows = receipts.map(item => `

        <tr>

            <td>
                ${rkEscape(item.reference)}
            </td>

            <td>
                ${rkMonth(item.period)}
            </td>

            <td>
                ${rkEscape(item.kind)}
            </td>

            <td>
                ${rkMoney(item.amount)}
            </td>

            <td>

                <button
                    type="button"
                    class="t-link"
                    data-action="print-receipt"
                    data-payment="${rkEscape(item.id)}"
                    data-kind="${rkEscape(item.kind)}">

                    View / Print

                </button>

            </td>

        </tr>

    `).join("");


    main.innerHTML = `

        <div class="page-heading">

            <div>

                <div class="overline">
                    BILLING MANAGEMENT
                </div>

                <h1>
                    🧾 Invoices & Receipts
                </h1>

                <p>
                    Monthly statements and
                    payment record history.
                </p>

            </div>

        </div>


        <div class="demo-banner">

            ⚠️ All invoices and receipts
            below are fictional examples.

        </div>


        <section class="card">

            <h2>
                📅 Monthly Statements
            </h2>

            <div class="table-wrap">

                <table>

                    <thead>

                        <tr>
                            <th>Tenant</th>
                            <th>Room</th>
                            <th>Month</th>
                            <th>Total</th>
                            <th>Status</th>
                            <th>Invoice</th>
                        </tr>

                    </thead>

                    <tbody>

                        ${invoiceRows || `

                            <tr>
                                <td colspan="6">
                                    No statements.
                                </td>
                            </tr>

                        `}

                    </tbody>

                </table>

            </div>

        </section>


        <section class="card">

            <h2>
                ✅ Payment Record Receipts
            </h2>

            <div class="table-wrap">

                <table>

                    <thead>

                        <tr>
                            <th>Reference</th>
                            <th>Month</th>
                            <th>Type</th>
                            <th>Amount</th>
                            <th>Receipt</th>
                        </tr>

                    </thead>

                    <tbody>

                        ${receiptRows || `

                            <tr>
                                <td colspan="5">
                                    No payment records.
                                </td>
                            </tr>

                        `}

                    </tbody>

                </table>

            </div>

        </section>


        <section class="card">

            <h2>
                💳 Online Payment Options
            </h2>

            <p class="muted">
                Payment gateway integration
                will be added later.
            </p>

            <div class="payment-options">

                <button class="pay-option" disabled>
                    <span>📱</span>
                    <b>UPI</b>
                    <small>Coming Soon</small>
                </button>

                <button class="pay-option" disabled>
                    <span>💳</span>
                    <b>Cards</b>
                    <small>Coming Soon</small>
                </button>

                <button class="pay-option" disabled>
                    <span>🏦</span>
                    <b>Netbanking</b>
                    <small>Coming Soon</small>
                </button>

            </div>

        </section>

    `;


    RK.currentPage = "invoices";

    const trail = rkGet("sectionTrail");

    if (trail) {
        trail.textContent = "Invoices & Bills";
    }

}


/* =====================================
   PREPARE PRINTABLE INVOICE
===================================== */

function rkPrintDemoInvoice(tenancyId, period) {

    const host = rkGet("printHost");

    if (!host) {
        return;
    }

    host.innerHTML = rkInvoiceDocument(
        tenancyId,
        period
    );

    if (!host.innerHTML) {
        return;
    }

    setTimeout(() => {
        window.print();
    }, 150);

}


/* =====================================
   PREPARE PRINTABLE RECEIPT
===================================== */

function rkPrintDemoReceipt(paymentId, kind) {

    const source = kind === "Utilities"
        ? RK.utilityPayments
        : RK.payments;

    const payment = source.find(
        item => item.id === paymentId
    );

    const host = rkGet("printHost");

    if (!host || !payment) {
        return;
    }

    host.innerHTML = rkReceiptDocument(
        payment,
        kind
    );

    setTimeout(() => {
        window.print();
    }, 150);

}


/* =====================================
   END OF JAVASCRIPT PART 15

   PART 16 WILL CONTINUE BELOW
===================================== */
/* =====================================
   AponNest PREMIUM+
   JAVASCRIPT PART 16 OF 20

   PROPERTY EXPENSES
   FINANCIAL REPORTS
   RENT COLLECTION
   MONTHLY CASH OVERVIEW

   FICTIONAL DEMO VERSION
===================================== */


/* =====================================
   MONTHLY EXPENSE RECORDS
===================================== */

function rkExpenseRecords(period) {

    return RK.expenses.filter(
        expense =>
            expense.date.slice(0, 7) === period
    );

}


/* =====================================
   TOTAL MONTHLY EXPENSES
===================================== */

function rkAllMonthlyExpenses(period) {

    return rkExpenseRecords(period)
        .reduce(

            (total, expense) =>
                total + Number(
                    expense.amount || 0
                ),

            0

        );

}


/* =====================================
   MONTHLY UTILITY COLLECTION
===================================== */

function rkUtilityCollection(period) {

    return RK.utilityPayments
        .filter(payment =>

            payment.period === period &&

            payment.status === "recorded"

        )
        .reduce(

            (total, payment) =>
                total + Number(
                    payment.amount || 0
                ),

            0

        );

}


/* =====================================
   MONTHLY FINANCIAL SUMMARY

   Operational cash snapshot only.

   Security deposits and taxes
   are excluded.

   Not an accounting profit figure.
===================================== */

function rkFinancialSummary(period) {

    const rent = rkRentCollectionSummary(
        null,
        period
    );

    const utilities = rkUtilityCollection(
        period
    );

    const expenses = rkAllMonthlyExpenses(
        period
    );

    const totalCollected =
        rent.collectedRent + utilities;

    return {

        period: period,

        expectedRent: rent.expectedRent,

        rentCollected: rent.collectedRent,

        rentPending: rent.pendingRent,

        utilityCollected: utilities,

        totalCollected: totalCollected,

        expenses: expenses,

        operatingCash:
            totalCollected - expenses

    };

}


/* =====================================
   EXPENSE HISTORY TABLE
===================================== */

function rkExpenseTableRows(period) {

    const records = rkExpenseRecords(
        period
    );

    if (!records.length) {

        return `

            <tr>

                <td colspan="5">

                    No expenses recorded
                    for this month.

                </td>

            </tr>

        `;

    }

    return records.map(expense => {

        const building = RK.buildings.find(
            item =>
                item.id === expense.buildingId
        );

        return `

            <tr>

                <td>
                    ${rkDate(expense.date)}
                </td>

                <td>
                    ${rkEscape(
                        building?.name || "Property"
                    )}
                </td>

                <td>
                    ${rkEscape(expense.category)}
                </td>

                <td>
                    ${rkEscape(expense.description)}
                </td>

                <td>
                    <strong>
                        ${rkMoney(expense.amount)}
                    </strong>
                </td>

            </tr>

        `;

    }).join("");

}


/* =====================================
   RENDER PROPERTY EXPENSES
===================================== */

function rkRenderExpenses() {

    const main = rkGet("mainContent");

    if (!main) {
        return;
    }

    const period = RK.selectedMonth;

    const summary = rkFinancialSummary(
        period
    );

    main.innerHTML = `

        <div class="page-heading">

            <div>

                <div class="overline">
                    PROPERTY FINANCES
                </div>

                <h1>
                    💸 Property Expenses
                </h1>

                <p>
                    Track building operating
                    expenses and monthly spending.
                </p>

            </div>

        </div>


        <div class="demo-banner">

            ⚠️ Fictional expense records.

            No actual transactions.

        </div>


        <section class="stats-grid">

            ${rkSummaryCard(
                "💸",
                "Monthly Expenses",
                rkMoney(summary.expenses),
                rkMonth(period),
                true
            )}

            ${rkSummaryCard(
                "💰",
                "Rent Collected",
                rkMoney(summary.rentCollected),
                "Sample rent records"
            )}

            ${rkSummaryCard(
                "⚡",
                "Utilities Collected",
                rkMoney(summary.utilityCollected),
                "Recorded utility payments"
            )}

            ${rkSummaryCard(
                "📊",
                "Operating Cash",
                rkMoney(summary.operatingCash),
                "Collections minus expenses"
            )}

        </section>


        <section class="card">

            <div class="card-header">

                <h2>
                    🧾 Expense History
                </h2>

                <span class="badge upcoming">
                    ${rkMonth(period)}
                </span>

            </div>


            <div class="table-wrap">

                <table>

                    <thead>

                        <tr>
                            <th>Date</th>
                            <th>Building</th>
                            <th>Category</th>
                            <th>Description</th>
                            <th>Amount</th>
                        </tr>

                    </thead>

                    <tbody>

                        ${rkExpenseTableRows(period)}

                    </tbody>

                </table>

            </div>

        </section>


        <div class="note-box">

            💡 Maintenance expenses are
            counted only when entered
            into property expense records.

            Repair estimates are not
            automatically treated as
            completed expenses.

        </div>

    `;

    RK.currentPage = "expenses";

    const trail = rkGet("sectionTrail");

    if (trail) {

        trail.textContent = "Expenses";

    }

}


/* =====================================
   BUILDING FINANCIAL REPORT ROWS
===================================== */

function rkBuildingReportRows(period) {

    return RK.buildings.map(building => {

        const rent = rkRentCollectionSummary(
            building.id,
            period
        );

        const expenses = rkMonthlyExpenses(
            building.id,
            period
        );

        const occupancy = rkOccupancySummary(
            building.id
        );

        return `

            <tr>

                <td>

                    <strong>
                        ${rkEscape(building.name)}
                    </strong>

                </td>

                <td>
                    ${occupancy.occupiedRooms}
                    /
                    ${occupancy.totalRooms}
                </td>

                <td>
                    ${rkMoney(rent.expectedRent)}
                </td>

                <td>
                    ${rkMoney(rent.collectedRent)}
                </td>

                <td>
                    ${rkMoney(rent.pendingRent)}
                </td>

                <td>
                    ${rkMoney(expenses)}
                </td>

            </tr>

        `;

    }).join("");

}


/* =====================================
   RENT COLLECTION PROGRESS REPORT
===================================== */

function rkCollectionReport(period) {

    const rent = rkRentCollectionSummary(
        null,
        period
    );

    const percentage = Math.max(
        0,
        Math.min(
            100,
            rent.collectionPercentage
        )
    );

    return `

        <section class="card">

            <div class="card-header">

                <h2>
                    📈 Rent Collection Progress
                </h2>

                <span class="badge paid">

                    ${percentage}%

                </span>

            </div>


            <div class="meter">

                <div class="meter-head">

                    <span>
                        Collection Rate
                    </span>

                    <strong>
                        ${percentage}%
                    </strong>

                </div>


                <div class="progress-track">

                    <div
                        class="progress-fill"
                        style="width:${percentage}%">

                    </div>

                </div>

            </div>


            <div class="detail-row">

                <span>
                    Expected Rent
                </span>

                <strong>
                    ${rkMoney(rent.expectedRent)}
                </strong>

            </div>


            <div class="detail-row">

                <span>
                    Rent Collected
                </span>

                <strong>
                    ${rkMoney(rent.collectedRent)}
                </strong>

            </div>


            <div class="detail-row">

                <span>
                    Outstanding Rent
                </span>

                <strong>
                    ${rkMoney(rent.pendingRent)}
                </strong>

            </div>

        </section>

    `;

}


/* =====================================
   RENDER OWNER REPORTS
===================================== */

function rkRenderReports() {

    const main = rkGet("mainContent");

    if (!main) {
        return;
    }

    const period = RK.selectedMonth;

    const summary = rkFinancialSummary(
        period
    );

    main.innerHTML = `

        <div class="page-heading">

            <div>

                <div class="overline">
                    PROPERTY ANALYTICS
                </div>

                <h1>
                    📊 Financial Reports
                </h1>

                <p>
                    Property performance,
                    rent collection and
                    operating expenses.
                </p>

            </div>

        </div>


        <div class="demo-banner">

            ⚠️ Sample financial reports.

            All amounts are fictional.

        </div>


        <!-- FINANCIAL SUMMARY -->

        <section class="stats-grid">

            ${rkSummaryCard(
                "💰",
                "Total Collected",
                rkMoney(summary.totalCollected),
                rkMonth(period),
                true
            )}

            ${rkSummaryCard(
                "💸",
                "Property Expenses",
                rkMoney(summary.expenses),
                "Recorded expenses"
            )}

            ${rkSummaryCard(
                "📊",
                "Operating Cash",
                rkMoney(summary.operatingCash),
                "Collections minus expenses"
            )}

            ${rkSummaryCard(
                "🟡",
                "Pending Rent",
                rkMoney(summary.rentPending),
                "Outstanding rent"
            )}

        </section>


        <!-- COLLECTION PROGRESS -->

        ${rkCollectionReport(period)}


        <!-- BUILDING REPORT -->

        <section class="card">

            <div class="card-header">

                <h2>
                    🏢 Building-Wise Report
                </h2>

                <span class="badge upcoming">

                    ${rkMonth(period)}

                </span>

            </div>


            <div class="table-wrap">

                <table>

                    <thead>

                        <tr>
                            <th>Building</th>
                            <th>Occupied</th>
                            <th>Expected</th>
                            <th>Collected</th>
                            <th>Pending</th>
                            <th>Expenses</th>
                        </tr>

                    </thead>

                    <tbody>

                        ${rkBuildingReportRows(period)}

                    </tbody>

                </table>

            </div>

        </section>


        <!-- FINANCIAL NOTICE -->

        <div class="note-box">

            📌 Operating cash is a simple
            demonstration calculation.

            It excludes security deposits,
            taxes and other accounting
            adjustments.

            It is not a net profit figure.

        </div>

    `;

    RK.currentPage = "reports";

    const trail = rkGet("sectionTrail");

    if (trail) {

        trail.textContent = "Reports";

    }

}


/* =====================================
   END OF JAVASCRIPT PART 16

   PART 17 WILL CONTINUE BELOW
===================================== */
/* =====================================
   AponNest PREMIUM+
   JAVASCRIPT PART 17 OF 20

   MAINTENANCE MANAGEMENT
   TENANT COMPLAINTS
   REPAIR TRACKING
   SERVICE HISTORY

   FICTIONAL DEMO VERSION
===================================== */


/* =====================================
   MAINTENANCE STATUS BADGE
===================================== */

function rkMaintenanceBadge(status) {

    const names = {

        open: "Open",

        in_progress: "In Progress",

        resolved: "Resolved"

    };

    const cssClass =
        status === "resolved"
            ? "paid"
            : "pending";

    return `

        <span class="badge ${cssClass}">

            ${rkEscape(
                names[status] || status
            )}

        </span>

    `;

}


/* =====================================
   MAINTENANCE SUMMARY
===================================== */

function rkMaintenanceSummary() {

    return {

        total: RK.maintenance.length,

        open: RK.maintenance.filter(
            item => item.status === "open"
        ).length,

        inProgress: RK.maintenance.filter(
            item =>
                item.status === "in_progress"
        ).length,

        resolved: RK.maintenance.filter(
            item => item.status === "resolved"
        ).length

    };

}


/* =====================================
   MAINTENANCE TABLE ROWS
===================================== */

function rkMaintenanceTableRows() {

    if (!RK.maintenance.length) {

        return `

            <tr>

                <td colspan="7">

                    No maintenance
                    requests recorded.

                </td>

            </tr>

        `;

    }

    return RK.maintenance.map(item => {

        const location = rkFindRoom(
            item.roomId
        );

        const tenant = rkFindTenant(
            item.tenantId
        );

        return `

            <tr>

                <td>

                    <strong>
                        ${rkEscape(item.title)}
                    </strong>

                </td>

                <td>

                    ${rkEscape(
                        location?.building.name || "-"
                    )}

                </td>

                <td>

                    ${rkEscape(
                        location?.room.code || "-"
                    )}

                </td>

                <td>

                    ${rkEscape(
                        tenant?.name || "-"
                    )}

                </td>

                <td>

                    ${rkEscape(item.priority)}

                </td>

                <td>

                    ${rkMaintenanceBadge(
                        item.status
                    )}

                </td>

                <td>

                    <button
                        type="button"
                        class="t-link"
                        data-action="open-room"
                        data-room="${rkEscape(
                            item.roomId
                        )}">

                        View Room →

                    </button>

                </td>

            </tr>

        `;

    }).join("");

}


/* =====================================
   REPAIR HISTORY RECORDS
===================================== */

function rkRepairHistoryRows() {

    const completed = RK.maintenance.filter(
        item => item.status === "resolved"
    );

    if (!completed.length) {

        return `

            <tr>

                <td colspan="5">

                    No completed repairs.

                </td>

            </tr>

        `;

    }

    return completed.map(item => {

        const location = rkFindRoom(
            item.roomId
        );

        return `

            <tr>

                <td>

                    ${rkEscape(
                        location?.building.name || "-"
                    )}

                </td>

                <td>

                    ${rkEscape(
                        location?.room.code || "-"
                    )}

                </td>

                <td>

                    ${rkEscape(item.title)}

                </td>

                <td>

                    ${rkDate(item.resolvedDate)}

                </td>

                <td>

                    ${rkMoney(item.actualCost)}

                </td>

            </tr>

        `;

    }).join("");

}


/* =====================================
   TENANT COMPLAINT TABLE
===================================== */

function rkComplaintTableRows() {

    if (!RK.complaints.length) {

        return `

            <tr>

                <td colspan="6">

                    No complaints recorded.

                </td>

            </tr>

        `;

    }

    return RK.complaints.map(item => {

        const tenant = rkFindTenant(
            item.tenantId
        );

        const location = rkFindRoom(
            item.roomId
        );

        return `

            <tr>

                <td>

                    ${rkEscape(
                        tenant?.name || "-"
                    )}

                </td>

                <td>

                    ${rkEscape(
                        location?.room.code || "-"
                    )}

                </td>

                <td>

                    ${rkEscape(item.subject)}

                </td>

                <td>

                    ${rkDate(item.date)}

                </td>

                <td>

                    ${rkMaintenanceBadge(
                        item.status
                    )}

                </td>

                <td>

                    ${rkEscape(
                        item.response || "Pending"
                    )}

                </td>

            </tr>

        `;

    }).join("");

}


/* =====================================
   TOTAL COMPLETED REPAIR COST
===================================== */

function rkTotalRepairCost() {

    return RK.maintenance

        .filter(
            item => item.status === "resolved"
        )

        .reduce(

            (total, item) =>

                total + Number(
                    item.actualCost || 0
                ),

            0

        );

}


/* =====================================
   RENDER MAINTENANCE DASHBOARD
===================================== */

function rkRenderMaintenance() {

    const main = rkGet("mainContent");

    if (!main) {
        return;
    }

    const summary = rkMaintenanceSummary();

    main.innerHTML = `

        <!-- PAGE HEADING -->

        <div class="page-heading">

            <div>

                <div class="overline">

                    PROPERTY MAINTENANCE

                </div>

                <h1>

                    🔧 Maintenance Management

                </h1>

                <p>

                    Monitor repairs,
                    service requests
                    and tenant complaints.

                </p>

            </div>

        </div>


        <!-- DEMO WARNING -->

        <div class="demo-banner">

            ⚠️ Fictional maintenance
            and complaint records.

            No real service requests
            have been submitted.

        </div>


        <!-- MAINTENANCE SUMMARY -->

        <section class="stats-grid">

            ${rkSummaryCard(
                "🔧",
                "Total Requests",
                summary.total,
                "Recorded service requests",
                true
            )}

            ${rkSummaryCard(
                "🔴",
                "Open Requests",
                summary.open,
                "Awaiting action"
            )}

            ${rkSummaryCard(
                "🟡",
                "In Progress",
                summary.inProgress,
                "Repairs being handled"
            )}

            ${rkSummaryCard(
                "✅",
                "Completed",
                summary.resolved,
                "Resolved maintenance"
            )}

        </section>


        <!-- MAINTENANCE RECORDS -->

        <section class="card">

            <div class="card-header">

                <div>

                    <h2>

                        🛠️ Maintenance Requests

                    </h2>

                    <p class="card-sub">

                        Building-wise and
                        room-wise repair records.

                    </p>

                </div>

            </div>


            <div class="table-wrap">

                <table>

                    <thead>

                        <tr>

                            <th>Issue</th>

                            <th>Building</th>

                            <th>Room</th>

                            <th>Tenant</th>

                            <th>Priority</th>

                            <th>Status</th>

                            <th>Details</th>

                        </tr>

                    </thead>

                    <tbody>

                        ${rkMaintenanceTableRows()}

                    </tbody>

                </table>

            </div>

        </section>


        <!-- TENANT COMPLAINTS -->

        <section class="card">

            <div class="card-header">

                <h2>

                    👥 Tenant Complaints

                </h2>

                <span class="badge pending">

                    ${RK.complaints.length}
                    Records

                </span>

            </div>


            <div class="table-wrap">

                <table>

                    <thead>

                        <tr>

                            <th>Tenant</th>

                            <th>Room</th>

                            <th>Complaint</th>

                            <th>Date</th>

                            <th>Status</th>

                            <th>Owner Response</th>

                        </tr>

                    </thead>

                    <tbody>

                        ${rkComplaintTableRows()}

                    </tbody>

                </table>

            </div>

        </section>


        <!-- COMPLETED REPAIRS -->

        <section class="card">

            <div class="card-header">

                <h2>

                    ✅ Completed Repair History

                </h2>

            </div>


            <div class="table-wrap">

                <table>

                    <thead>

                        <tr>

                            <th>Building</th>

                            <th>Room</th>

                            <th>Repair</th>

                            <th>Completed</th>

                            <th>Repair Cost</th>

                        </tr>

                    </thead>

                    <tbody>

                        ${rkRepairHistoryRows()}

                    </tbody>

                </table>

            </div>


            <div class="pay-summary">

                <span>

                    Total Completed
                    Repair Costs

                </span>

                <strong>

                    ${rkMoney(
                        rkTotalRepairCost()
                    )}

                </strong>

            </div>

        </section>


        <!-- INFORMATION -->

        <div class="note-box">

            💡 In the real AponNest app,
            authorized owners will be able
            to update repair status,
            respond to complaints and
            record maintenance expenses.

            Those editing functions
            are not active in this demo.

        </div>

    `;


    RK.currentPage = "maintenance";

    const trail = rkGet("sectionTrail");

    if (trail) {

        trail.textContent =
            "Maintenance";

    }

}


/* =====================================
   END OF JAVASCRIPT PART 17

   PART 18 WILL CONTINUE BELOW
===================================== */
/* =====================================
   AponNest PREMIUM+
   JAVASCRIPT PART 18 OF 20

   OWNER SETTINGS
   PROPERTY MANAGEMENT
   DASHBOARD PREFERENCES

   FICTIONAL DEMO VERSION
===================================== */


/* =====================================
   DEMO OWNER PROFILE
===================================== */

RK.ownerProfile = {

    name: "Demo Property Owner",

    accountType: "Property Owner",

    membership: "Premium+ Demo",

    verification: "Demo Account",

    location: "Guwahati, Assam"

};


/* =====================================
   PROPERTY MANAGEMENT SETTINGS CARD
===================================== */

function rkPropertySettingsCard(building) {

    const occupancy = rkOccupancySummary(
        building.id
    );

    const totalFloors =
        building.floors.length;

    const listedRooms = building.floors
        .flatMap(floor => floor.rooms)
        .filter(room => room.isListed && rkRoomOccupancy(room.id).listable)
        .length;

    return `

        <article class="card">

            <div class="card-header">

                <div>

                    <h3>
                        🏢 ${rkEscape(building.name)}
                    </h3>

                    <p class="muted">
                        ${rkEscape(building.locality)}
                    </p>

                </div>

            </div>


            <div class="detail-row">

                <span>Property Code</span>

                <strong>
                    ${rkEscape(building.code)}
                </strong>

            </div>


            <div class="detail-row">

                <span>Total Floors</span>

                <strong>
                    ${totalFloors}
                </strong>

            </div>


            <div class="detail-row">

                <span>Total Rooms</span>

                <strong>
                    ${occupancy.totalRooms}
                </strong>

            </div>


            <div class="detail-row">

                <span>Occupied Rooms</span>

                <strong>
                    ${occupancy.occupiedRooms}
                </strong>

            </div>


            <div class="detail-row">

                <span>Vacant Rooms</span>

                <strong>
                    ${occupancy.vacantRooms}
                </strong>

            </div>


            <div class="detail-row">

                <span>Rooms Marked Listed</span>

                <strong>
                    ${listedRooms}
                </strong>

            </div>


            <button
                type="button"
                class="btn primary"
                style="width:100%;margin-top:15px;"
                data-action="open-building"
                data-building="${rkEscape(building.id)}">

                🏢 View Property →

            </button>

        </article>

    `;

}


/* =====================================
   BILLING MONTH OPTIONS
===================================== */

function rkSettingsMonthOptions() {

    return RK.rentMonths.map(period => `

        <button
            type="button"
            class="tab ${
                period === RK.selectedMonth
                    ? "active"
                    : ""
            }"
            data-action="settings-month"
            data-period="${rkEscape(period)}">

            ${rkMonth(period)}

        </button>

    `).join("");

}


/* =====================================
   CHANGE DASHBOARD BILLING MONTH
===================================== */

function rkSetDashboardMonth(period) {

    if (!RK.rentMonths.includes(period)) {
        return;
    }

    RK.selectedMonth = period;

    rkRenderSettings();

}


/* =====================================
   DEMO-ONLY ACTION NOTICE
===================================== */

function rkDemoActionNotice() {

    window.alert(

        "AponNest Premium+ Demo\n\n" +

        "This action is not available yet.\n\n" +

        "Real property editing and saving " +
        "will be enabled after secure " +
        "Supabase integration."

    );

}


/* =====================================
   RENDER OWNER SETTINGS
===================================== */

function rkRenderSettings() {

    const main = rkGet("mainContent");

    if (!main) {
        return;
    }

    const owner = RK.ownerProfile;

    const propertyCards = RK.buildings
        .map(rkPropertySettingsCard)
        .join("");


    main.innerHTML = `

        <!-- SETTINGS HEADER -->

        <div class="page-heading">

            <div>

                <div class="overline">
                    OWNER ACCOUNT
                </div>

                <h1>
                    ⚙️ Dashboard Settings
                </h1>

                <p>
                    Account information,
                    properties and preferences.
                </p>

            </div>

        </div>


        <!-- DEMO NOTICE -->

        <div class="demo-banner">

            ⚠️ Demonstration account.

            Settings are not connected
            to a real owner profile.

        </div>


        <!-- OWNER PROFILE -->

        <section class="card">

            <div class="card-header">

                <h2>
                    👤 Owner Profile
                </h2>

                <span class="badge pending">
                    Demo Account
                </span>

            </div>


            <div class="detail-row">

                <span>Owner Name</span>

                <strong>
                    ${rkEscape(owner.name)}
                </strong>

            </div>


            <div class="detail-row">

                <span>Account Type</span>

                <strong>
                    ${rkEscape(owner.accountType)}
                </strong>

            </div>


            <div class="detail-row">

                <span>Membership</span>

                <strong>
                    ${rkEscape(owner.membership)}
                </strong>

            </div>


            <div class="detail-row">

                <span>Location</span>

                <strong>
                    ${rkEscape(owner.location)}
                </strong>

            </div>


            <div class="detail-row">

                <span>Verification</span>

                <strong>
                    ${rkEscape(owner.verification)}
                </strong>

            </div>


            <div class="note-box">

                Real owner details will
                be loaded after authenticated
                Supabase account integration.

            </div>

        </section>


        <!-- PROPERTY SETTINGS -->

        <section class="card">

            <div class="card-header">

                <div>

                    <h2>
                        🏢 Property Management
                    </h2>

                    <p class="card-sub">

                        Review your demonstration
                        property records.

                    </p>

                </div>

            </div>


            <div class="buildings-grid">

                ${propertyCards}

            </div>


            <button
                type="button"
                class="btn ghost"
                data-action="add-building"
                style="margin-top:15px;">

                + Add Another Property

            </button>

        </section>


        <!-- BILLING PREFERENCES -->

        <section class="card">

            <div class="card-header">

                <h2>
                    📅 Dashboard Billing Month
                </h2>

            </div>


            <p class="muted">

                Select the demonstration
                month used for rent summaries
                and financial reports.

            </p>


            <div class="floor-tabs">

                ${rkSettingsMonthOptions()}

            </div>


            <div class="detail-row">

                <span>Selected Month</span>

                <strong>
                    ${rkMonth(RK.selectedMonth)}
                </strong>

            </div>


            <div class="note-box">

                This preference applies
                to the current demo session.

                It is not saved to Supabase.

            </div>

        </section>


        <!-- ACCOUNT SECURITY -->

        <section class="card">

            <div class="card-header">

                <h2>
                    🔐 Account Security
                </h2>

            </div>


            <div class="detail-row">

                <span>Account Authentication</span>

                <strong>
                    Not connected in demo
                </strong>

            </div>


            <div class="detail-row">

                <span>Property Access Control</span>

                <strong>
                    Production setup pending
                </strong>

            </div>


            <div class="detail-row">

                <span>Document Verification</span>

                <strong>
                    Not enabled
                </strong>

            </div>


            <div class="note-box">

                Before real owners use
                AponNest, we must enforce
                secure login, ownership
                permissions and Supabase
                Row Level Security policies.

            </div>

        </section>


        <!-- MANAGEMENT FEATURES -->

        <section class="card">

            <div class="card-header">

                <h2>
                    🛠️ Management Tools
                </h2>

            </div>


            <div class="feature-grid">

                <button
                    type="button"
                    class="feature-action"
                    data-nav="buildings">

                    <span>🏢</span>

                    My Properties

                </button>


                <button
                    type="button"
                    class="feature-action"
                    data-nav="tenants">

                    <span>👥</span>

                    Tenant Records

                </button>


                <button
                    type="button"
                    class="feature-action"
                    data-nav="rent">

                    <span>💰</span>

                    Rent Ledger

                </button>


                <button
                    type="button"
                    class="feature-action"
                    data-nav="reports">

                    <span>📊</span>

                    Financial Reports

                </button>

            </div>

        </section>


        <!-- FOOTER -->

        <section class="card">

            <h3>
                🏠 AponNest Premium+
            </h3>

            <p class="muted">

                Property Management
                Dashboard Demonstration

            </p>

            <p class="muted">

                Version:
                ${rkEscape(RK.version)}

            </p>

            <p class="muted">

                All account and property
                information is fictional.

            </p>

        </section>

    `;


    RK.currentPage = "settings";

    const trail = rkGet("sectionTrail");

    if (trail) {

        trail.textContent = "Settings";

    }

}


/* =====================================
   END OF JAVASCRIPT PART 18

   PART 19 WILL CONTINUE BELOW
===================================== */
/* =====================================
   AponNest PREMIUM+
   JAVASCRIPT PART 19 OF 20

   COMPLETE DASHBOARD NAVIGATION
   BUTTON EVENT HANDLERS
   MOBILE MENU CONTROLS
===================================== */


/* =====================================
   UPDATE ACTIVE NAVIGATION BUTTON
===================================== */

function rkUpdateActiveNavigation(page) {

    const buttons = document.querySelectorAll(
        "#sidebar [data-nav], " +
        ".bottom-nav [data-nav]"
    );

    buttons.forEach(button => {

        const isActive =
            button.dataset.nav === page;

        button.classList.toggle(
            "active",
            isActive
        );

        if (isActive) {

            button.setAttribute(
                "aria-current",
                "page"
            );

        } else {

            button.removeAttribute(
                "aria-current"
            );

        }

    });

}


/* =====================================
   CLOSE MOBILE SIDEBAR
===================================== */

function rkCloseSidebar() {

    const sidebar = rkGet("sidebar");

    const menuButton = rkGet("menuButton");

    if (sidebar) {

        sidebar.classList.remove(
            "open",
            "is-open"
        );

    }

    document.body.classList.remove(
        "sidebar-open"
    );

    if (menuButton) {

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

    }

}


/* =====================================
   TOGGLE MOBILE SIDEBAR
===================================== */

function rkToggleSidebar() {

    const sidebar = rkGet("sidebar");

    const menuButton = rkGet("menuButton");

    if (!sidebar) {
        return;
    }

    const shouldOpen =
        !sidebar.classList.contains("open");

    sidebar.classList.toggle(
        "open",
        shouldOpen
    );

    sidebar.classList.toggle(
        "is-open",
        shouldOpen
    );

    document.body.classList.toggle(
        "sidebar-open",
        shouldOpen
    );

    if (menuButton) {

        menuButton.setAttribute(
            "aria-expanded",
            String(shouldOpen)
        );

    }

}


/* =====================================
   NAVIGATE TO DASHBOARD SECTION
===================================== */

function rkNavigate(page) {

    const pages = {

        overview: rkRenderOverview,

        buildings: rkRenderBuildings,

        rent: rkRenderRentLedger,

        tenants: rkRenderTenants,

        invoices: rkRenderInvoices,

        expenses: rkRenderExpenses,

        maintenance: rkRenderMaintenance,

        reports: rkRenderReports,

        settings: rkRenderSettings

    };

    const renderPage = pages[page];

    if (!renderPage) {
        return;
    }

    rkCloseRoomDrawer();

    renderPage();

    rkUpdateActiveNavigation(page);

    rkCloseSidebar();

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


/* =====================================
   HANDLE DASHBOARD ACTION BUTTONS
===================================== */

function rkHandleDashboardAction(button) {

    const action = button.dataset.action;

    const buildingId = button.dataset.building;

    const floorId = button.dataset.floor;

    const roomId = button.dataset.room;

    const tenancyId = button.dataset.tenancy;

    const period = button.dataset.period;


    /* OPEN BUILDING */

    if (action === "open-building") {

        rkOpenBuilding(buildingId);

        rkUpdateActiveNavigation("buildings");

        rkCloseSidebar();

        window.scrollTo(0, 0);

        return;

    }


    /* SHOW ALL BUILDINGS */

    if (action === "show-buildings") {

        rkNavigate("buildings");

        return;

    }


    /* SELECT BUILDING FLOOR */

    if (action === "open-floor") {

        rkOpenFloor(floorId);

        return;

    }


    if (action === "toggle-room-listing") {
        rkUpdateListing(roomId);
        return;
    }

    /* OPEN INDIVIDUAL ROOM */

    if (action === "open-room") {

        rkOpenRoom(roomId);

        return;

    }


    /* CLOSE ROOM DETAILS */

    if (action === "close-room") {

        rkCloseRoomDrawer();

        return;

    }


    /* OPEN TENANT PROFILE */

    if (action === "tenant-profile") {

        rkRenderTenantProfile(tenancyId);

        rkUpdateActiveNavigation("tenants");

        window.scrollTo(0, 0);

        return;

    }


    /* OPEN TENANT RENT HISTORY */

    if (action === "open-tenancy-rent") {

        rkRenderTenantRentHistory(
            tenancyId
        );

        rkUpdateActiveNavigation("rent");

        window.scrollTo(0, 0);

        return;

    }


    /* CHANGE RENT LEDGER MONTH */

    if (action === "rent-month") {

        if (RK.rentMonths.includes(period)) {

            RK.selectedMonth = period;

            rkRenderRentLedger();

        }

        return;

    }


    /* CHANGE SETTINGS BILLING MONTH */

    if (action === "settings-month") {

        rkSetDashboardMonth(period);

        return;

    }


    /* PRINT MONTHLY INVOICE */

    if (action === "print-invoice") {

        rkPrintDemoInvoice(
            tenancyId,
            period
        );

        return;

    }


    /* PRINT PAYMENT RECEIPT */

    if (action === "print-receipt") {

        const paymentId =
            button.dataset.payment;

        const kind =
            button.dataset.kind;

        rkPrintDemoReceipt(
            paymentId,
            kind
        );

        return;

    }


    /* ADD BUILDING - DEMO NOTICE */

    if (action === "add-building") {
        rkOpenAddBuildingForm();
        return;

    }


    /* CLOSE FUTURE MODAL */

    if (action === "close-modal") {

        const modalHost = rkGet(
            "modalHost"
        );

        if (modalHost) {

            modalHost.innerHTML = "";

        }

        return;

    }

}


/* =====================================
   GLOBAL DASHBOARD CLICK HANDLER

   EVENT DELEGATION ALLOWS BUTTONS
   ADDED BY JAVASCRIPT TO WORK.
===================================== */

function rkDashboardClickHandler(event) {

    const target = event.target;

    if (!(target instanceof Element)) {
        return;
    }


    if (target.closest("#sidebarBackdrop")) {
        rkCloseSidebar();
        rkGet("menuButton")?.focus();
        return;
    }
    if (target.closest('[data-modal="notifications"]')) {
        window.alert("No live notifications are available in this demo.");
        return;
    }

    /* MOBILE MENU BUTTON */

    const menuButton = target.closest(
        "#menuButton"
    );

    if (menuButton) {

        event.preventDefault();

        rkToggleSidebar();

        return;

    }


    /* ACTION BUTTONS */

    const actionButton = target.closest(
        "[data-action]"
    );

    if (actionButton) {

        event.preventDefault();

        rkHandleDashboardAction(
            actionButton
        );

        return;

    }


    /* NAVIGATION BUTTONS */

    const navigationButton = target.closest(
        "[data-nav]"
    );

    if (navigationButton) {

        event.preventDefault();

        rkNavigate(
            navigationButton.dataset.nav
        );

        return;

    }


    /* CLOSE DRAWER WHEN BACKDROP CLICKED */

    const backdrop = rkGet(
        "drawerBackdrop"
    );

    if (
        backdrop &&
        target === backdrop
    ) {

        rkCloseRoomDrawer();

    }

}


/* =====================================
   KEYBOARD SHORTCUTS
===================================== */

function rkDashboardKeyboardHandler(event) {

    if (event.key !== "Escape") {
        return;
    }

    const drawer = rkGet(
        "detailDrawer"
    );

    if (
        drawer &&
        !drawer.hidden
    ) {

        rkCloseRoomDrawer();

    }

    rkCloseSidebar();

}


/* =====================================
   CONNECT DASHBOARD EVENTS

   CALLED DURING PART 20
   INITIALIZATION.
===================================== */

let rkEventsConnected = false;

function rkConnectDashboardEvents() {

    if (rkEventsConnected) {
        return;
    }

    document.addEventListener(
        "click",
        rkDashboardClickHandler
    );

    document.addEventListener(
        "keydown",
        rkDashboardKeyboardHandler
    );

    rkEventsConnected = true;

}


/* =====================================
   END OF JAVASCRIPT PART 19

   PART 20 WILL CONTINUE BELOW
===================================== */
/* =====================================
   AponNest PREMIUM+
   JAVASCRIPT PART 20 OF 20

   FINAL INITIALIZATION
   DASHBOARD STARTUP
   DEMO DATA CHECKS
   MOBILE READY
===================================== */


/* =====================================
   CHECK DEMONSTRATION DATA
===================================== */

function rkCheckDemoData() {

    const results = [];

    function check(name, test) {

        try {

            results.push({
                name: name,
                passed: Boolean(test())
            });

        } catch (error) {

            results.push({
                name: name,
                passed: false
            });

            console.error(name, error);

        }

    }


    check("Buildings loaded", () =>
        RK.buildings.length > 0
    );


    check("Rooms loaded", () =>
        rkBuildingRooms().length > 0
    );


    check("Tenants loaded", () =>
        RK.tenancies.length > 0
    );


    check("Rent records loaded", () =>
        Array.isArray(RK.payments)
    );


    check("Maintenance loaded", () =>
        Array.isArray(RK.maintenance)
    );


    check("Room lookup working", () =>
        Boolean(rkFindRoom("p1-g1"))
    );


    check("Financial summary working", () => {

        const summary = rkOwnerSummary();

        return Number.isFinite(
            summary.expectedRent
        );

    });


    check("Monthly statements working", () => {

        const statement = rkMonthlyStatement(
            "L001",
            RK.selectedMonth
        );

        return Number.isFinite(
            statement.total
        );

    });


    return results;

}


/* =====================================
   DISPLAY DEMO STARTUP STATUS
===================================== */

function rkShowDemoStatus() {

    const main = rkGet("mainContent");

    if (!main) {
        return;
    }

    const results = rkCheckDemoData();

    const failed = results.filter(
        item => !item.passed
    );

    const message = document.createElement(
        "div"
    );

    message.className = "note-box";

    message.id = "rkDemoStatus";

    if (failed.length === 0) {

        message.textContent =
            "✅ Demo loaded successfully. " +
            "Open My Buildings to explore " +
            "floors, rooms and tenant records.";

    } else {

        message.textContent =
            "⚠️ Demo check found " +
            failed.length +
            " issue(s): " +
            failed.map(
                item => item.name
            ).join(", ");

    }

    const banner = main.querySelector(
        ".demo-banner"
    );

    if (banner) {

        banner.insertAdjacentElement(
            "afterend",
            message
        );

    } else {

        main.prepend(message);

    }

    console.table(results);

}


/* =====================================
   PREPARE PRINTABLE DOCUMENTS
===================================== */

function rkPreparePrinting() {

    if (rkGet("rkPrintStyle")) {
        return;
    }

    const style = document.createElement(
        "style"
    );

    style.id = "rkPrintStyle";

    style.textContent = `

        @media print {

            @page {
                margin: 12mm;
            }

            body {
                background: white !important;
                color: black !important;
            }

            body * {
                visibility: hidden !important;
            }

            #printHost,
            #printHost * {
                visibility: visible !important;
            }

            #printHost {
                display: block !important;
                position: absolute !important;
                top: 0 !important;
                left: 0 !important;
                width: 100% !important;
                padding: 0 !important;
                background: white !important;
            }

            #printHost .invoice-sheet {
                display: block !important;
                box-shadow: none !important;
                border: none !important;
                color: black !important;
                background: white !important;
            }

        }

    `;

    document.head.appendChild(style);

}


/* =====================================
   HANDLE DASHBOARD STARTUP ERRORS
===================================== */

function rkShowStartupError(error) {

    console.error(
        "AponNest Dashboard Error:",
        error
    );

    const main = rkGet("mainContent");

    if (!main) {
        return;
    }

    main.innerHTML = `

        <section class="card">

            <h2>
                ⚠️ Dashboard Could Not Start
            </h2>

            <p>
                A JavaScript error prevented
                the dashboard from loading.
            </p>

            <div class="note-box">

                ${rkEscape(
                    error?.message ||
                    "Unknown JavaScript error"
                )}

            </div>

            <p class="muted">

                Check your dashboard.js file.

                Make sure all 20 parts
                were pasted in order.

            </p>

        </section>

    `;

}


/* =====================================
   INITIALIZE OWNER DASHBOARD
===================================== */

let rkDashboardInitialized = false;

function rkInitializeOwnerDashboard() {

    if (rkDashboardInitialized) {
        return;
    }

    if (
        !document.body ||
        document.body.dataset.dashboard !== "owner"
    ) {
        return;
    }

    try {

        /* REQUIRED HTML ELEMENTS */

        const requiredIds = [
            "mainContent",
            "sidebar",
            "detailDrawer",
            "drawerBackdrop",
            "printHost"
        ];

        const missing = requiredIds.filter(
            id => !rkGet(id)
        );

        if (missing.length) {

            throw new Error(
                "Missing HTML elements: " +
                missing.join(", ")
            );

        }


        /* CLOSE ROOM PANEL */

        rkGet("detailDrawer").hidden = true;

        rkGet("drawerBackdrop").hidden = true;


        /* CLEAR PRINT DOCUMENT */

        rkGet("printHost").innerHTML = "";


        /* CONNECT NAVIGATION */

        rkConnectDashboardEvents();


        /* ENABLE PRINT STYLES */

        rkPreparePrinting();


        /* SHOW DASHBOARD HOME */

        rkRenderOverview();


        /* SELECT OVERVIEW MENU */

        rkUpdateActiveNavigation(
            "overview"
        );


        /* CHECK DEMO RECORDS */

        rkShowDemoStatus();


        /* MARK STARTUP COMPLETE */

        rkDashboardInitialized = true;


        console.log(
            "AponNest Premium+ Owner " +
            "Dashboard initialized."
        );

    } catch (error) {

        rkShowStartupError(error);

    }

}


/* =====================================
   AUTOMATIC DASHBOARD STARTUP
===================================== */

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        rkInitializeOwnerDashboard,

        { once: true }

    );

} else {

    rkInitializeOwnerDashboard();

}
/* AponNest - ADD BUILDING FORM */

function rkOpenAddBuildingForm() {
 const modalHost = document.getElementById("modalHost");
    if (!modalHost) {
        alert("Modal container not found.");
        return;
    }

    modalHost.innerHTML = `
        <div class="rk-modal-overlay">
            <div class="rk-modal-box">

                <h2>🏢 Add New Building</h2>

                <p>Register your property with AponNest.</p>

                <form id="rkAddBuildingForm" onsubmit="rkSaveBuildingDemo(event)">

                    <label for="rkBuilding_building_name">Building Name</label>
                    <input
                        id="rkBuilding_building_name"
                        type="text"
                        name="building_name"
                        placeholder="Enter building name"
                        required
                    >

                    <label for="rkBuilding_district">District</label>
                    <input
                        id="rkBuilding_district"
                        type="text"
                        name="district"
                        placeholder="Enter district"
                        required
                    >

                    <label for="rkBuilding_locality">Locality</label>
                    <input
                        id="rkBuilding_locality"
                        type="text"
                        name="locality"
                        placeholder="Enter locality"
                        required
                    >

                    <button type="submit">
                        Save Building
                    </button>

                    <button type="button"
                            data-action="close-modal">
                        Cancel
                    </button>

                    </form>
                    </div>
                    </div>
                    `;
                     }
/* AponNest - SAVE BUILDING DEMO */

function rkSaveBuildingDemo(event) {
    event.preventDefault();

    const form = event.target;

    const buildingName =
        form.elements["building_name"].value.trim();

    const district =
        form.elements["district"].value.trim();

    const locality =
        form.elements["locality"].value.trim();

    if (!buildingName || !district || !locality) {
        alert("Please complete all fields.");
        return;
    }
    const newBuilding = {
        id: "RK-" + Date.now(),
        name: buildingName,
        district: district,
        locality: locality,
        floors: [],
        rooms: [],
        status: "Pending"
    };

    RK.buildings.push(newBuilding);
  rkRenderBuildings();

const modalHost = document.getElementById("modalHost");

if (modalHost) {
    modalHost.innerHTML = "";
}
    alert(
        "Building details received!\n\n" +
        "Building: " + buildingName + "\n" +
        "District: " + district + "\n" +
        "Locality: " + locality + "\n\n" +
        "Demo mode: Not saved to database."
    );
}
/* ADD FLOOR TO SELECTED BUILDING */

function rkAddFloor() {
    const building = RK.buildings.find(item => item.id === RK.selectedBuilding);

    if (!building) {
        alert("Building not found.");
        return;
    }

    const floorName = prompt(
        "Enter floor name (e.g. Ground Floor):"
    );

    if (!floorName || !floorName.trim()) {
        return;
    }

    const newFloor = {
        id: "FL-" + Date.now(),
        name: floorName.trim(),
        rooms: []
    };

    building.floors = building.floors || [];
    building.floors.push(newFloor);

    RK.selectedFloor = newFloor.id;

    rkRenderBuildingDetail();
}
/* ADD ROOM TO SELECTED FLOOR */

function rkAddRoom() {

    const building = RK.buildings.find(item => item.id === RK.selectedBuilding);

    if (!building) {
        alert("Building not found.");
        return;
    }

    const floor = building.floors.find(
        item => item.id === RK.selectedFloor
    );

    if (!floor) {
        alert("Please select a floor first.");
        return;
    }
  const roomCode = prompt(
    "Enter room number (Example: G1, G2, 101):"
);

if (!roomCode || !roomCode.trim()) {
    return;
}

const roomType = prompt(
    "Enter room type (Single Room, Double Room, PG Sharing):",
    "Single Room"
);

if (!roomType || !roomType.trim()) {
    return;
}
const rentInput = prompt(
    "Enter monthly rent in ₹:",
    "5000"
);

if (rentInput === null) {
    return;
}

const monthlyRent = Number(rentInput);

if (!Number.isFinite(monthlyRent) || monthlyRent <= 0) {
    alert("Please enter a valid monthly rent.");
    return;
}

const capacityInput = prompt(
    "Enter room capacity (number of occupants):",
    "1"
);

if (capacityInput === null) {
    return;
}

const capacity = Number(capacityInput);

if (!Number.isInteger(capacity) || capacity < 1) {
    alert("Please enter a valid room capacity.");
    return;
}

const furnishing = prompt(
    "Enter furnishing (Furnished, Semi-furnished, Unfurnished):",
    "Unfurnished"
);

if (!furnishing || !furnishing.trim()) {
    return;
}
  const newRoom = {
    id: "RM-" + Date.now(),
    code: roomCode.trim(),
    type: roomType.trim(),
    monthlyRent: monthlyRent,
    capacity: capacity,
    furnishing: furnishing.trim(),
    rentBasis: "per_room",
    status: "Vacant",
    tenants: [],
    rentHistory: [],
    previousTenants: [],
    maintenance: [],
    invoices: []
};

floor.rooms = floor.rooms || [];

floor.rooms.push(newRoom);
  RK.selectedFloor = floor.id;

rkRenderBuildingDetail();

alert(
    "Room " + newRoom.code +
    " added successfully!\n\n" +
    "Building: " + building.name + "\n" +
    "Floor: " + floor.name + "\n" +
    "Monthly Rent: ₹" + newRoom.monthlyRent
);
}
/* =====================================
   PREMIUM+ ROOM MODAL CONTROLS
===================================== */

function rkOpenRoomModal() {

    const modal = document.getElementById(
        "rkAddRoomModal"
    );

    if (!modal) {
        alert("Room form not found.");
        return;
    }

    modal.hidden = false;

    document.body.style.overflow = "hidden";
}

function rkCloseRoomModal() {

    const modal = document.getElementById(
        "rkAddRoomModal"
    );

    if (!modal) return;

    modal.hidden = true;

    document.body.style.overflow = "";
}
/* PREMIUM+ ADD ROOM FORM SUBMISSION */

const rkRoomForm = document.getElementById(
    "rkPremiumRoomForm"
);

if (rkRoomForm) {

    rkRoomForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const roomCode = document.getElementById(
                "rkRoomCode"
            ).value.trim();

            const roomType = document.getElementById(
                "rkRoomType"
            ).value;

            const monthlyRent = Number(
                document.getElementById(
                    "rkMonthlyRent"
                ).value
            );
          /* SECURITY DEPOSIT */

const securityDeposit = Number(
    document.getElementById(
        "rkSecurityDeposit"
    ).value
);

/* MAXIMUM OCCUPANTS */

const capacity = Number(
    document.getElementById(
        "rkRoomCapacity"
    ).value
);

/* FURNISHING STATUS */

const furnishing = document.getElementById(
    "rkRoomFurnishing"
).value;

/* ROOM AVAILABILITY */

const availability = document.getElementById(
    "rkRoomAvailability"
).value;

/* ROOM DESCRIPTION */

const description = document.getElementById(
    "rkRoomDescription"
).value.trim();
      /* FIND SELECTED BUILDING */

const building = RK.buildings.find(
    item => item.id === RK.selectedBuilding
);

if (!building) {
    alert("Please select a building first.");
    return;
}

/* FIND SELECTED FLOOR */

const floor = (building.floors || []).find(
    item => item.id === RK.selectedFloor
);

if (!floor) {
    alert("Please select a floor first.");
    return;
}
          /* VALIDATE ROOM DETAILS */

if (!roomCode || !roomType) {
    alert("Please enter room number and type.");
    return;
}

if (!Number.isFinite(monthlyRent) ||
    monthlyRent <= 0) {
    alert("Enter a valid monthly rent.");
    return;
}

if (!Number.isFinite(securityDeposit) ||
    securityDeposit < 0) {
    alert("Enter a valid security deposit.");
    return;
}

if (!Number.isInteger(capacity) ||
    capacity < 1) {
    alert("Enter a valid room capacity.");
    return;
}
          /* PREVENT DUPLICATE ROOM NUMBERS */

const duplicateRoom = (floor.rooms || []).some(
    room =>
        String(room.code || "").toLowerCase() ===
        roomCode.toLowerCase()
);

if (duplicateRoom) {
    alert(
        "Room " + roomCode +
        " already exists on this floor."
    );
    return;
}
          /* CREATE PREMIUM+ ROOM */

const newRoom = {
    id: "RM-" + Date.now(),
    code: roomCode,
    type: roomType,
    monthlyRent: monthlyRent,
    securityDeposit: securityDeposit,
    capacity: capacity,
    furnishing: furnishing,
    status: availability,
    availabilityStatus: availability,
    description: description,
    rentBasis: "per_room",
    tenants: [],
    rentHistory: [],
    previousTenants: [],
    maintenance: [],
    invoices: []
};

/* ADD ROOM TO SELECTED FLOOR */

floor.rooms = floor.rooms || [];

floor.rooms.push(newRoom);
          /* REFRESH ROOM DISPLAY */

RK.selectedFloor = floor.id;

rkRenderBuildingDetail();

/* CLOSE PREMIUM+ FORM */

rkCloseRoomModal();

/* CLEAR FORM FOR NEXT ROOM */

rkRoomForm.reset();

/* SHOW SUCCESS MESSAGE */

alert(
    "Room " + newRoom.code +
    " added successfully!\n\n" +
    "Floor: " + floor.name + "\n" +
    "Monthly Rent: ₹" + newRoom.monthlyRent
);


        }
    );

}
/* =====================================
   END OF PART 20 OF 20

   AponNest PREMIUM+
   OWNER DASHBOARD DEMO

   JAVASCRIPT SETUP COMPLETE
===================================== */