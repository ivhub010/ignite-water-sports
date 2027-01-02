"use client";
import { Fragment, useState, useEffect, useRef } from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import "dirham/css";
import { DirhamIcon } from "dirham/react";

// Deploy the cart-aware changes in activitybook.php before using this form.
const PAYMENT_URL = process.env.NEXT_PUBLIC_BOOKING_PAYMENT_URL || "https://book.ignitewatersports.com/activitybook.php";
const PROMO_URL = "https://book.ignitewatersports.com/checkpromo.php";
const CART_KEY = "ignite-booking-cart-v1";
const CART_TTL = 2 * 60 * 60 * 1000;
const CART_MAX = 30;

function css(str) {
    return Object.fromEntries(
        str
            .split(";")
            .filter((x) => x.includes(":"))
            .map((x) => {
                const i = x.indexOf(":");
                return [
                    x
                        .slice(0, i)
                        .trim()
                        .replace(/-([a-z])/g, (_, c) => c.toUpperCase()),
                    x.slice(i + 1).trim(),
                ];
            }),
    );
}
function moneyText(value) {
    if (typeof value !== "string" || !value.includes("Ð")) return value;
    return value.split("Ð").map((part, i) => (
        <Fragment key={i}>
            {i > 0 && <DirhamIcon size="0.8em" />}
            {part}
        </Fragment>
    ));
}
function dubaiDate() {
    const [y, m, d] = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Dubai",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    })
        .formatToParts(new Date())
        .filter((p) => ["year", "month", "day"].includes(p.type))
        .sort(
            (a, b) =>
                ["year", "month", "day"].indexOf(a.type) -
                ["year", "month", "day"].indexOf(b.type),
        )
        .map((p) => Number(p.value));
    return new Date(y, m - 1, d);
}
function dubaiHour() {
    const p = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Dubai",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
    }).formatToParts(new Date());
    return (
        Number(p.find((x) => x.type === "hour").value) +
        Number(p.find((x) => x.type === "minute").value) / 60
    );
}
var CATS = [
    { id: "sup", name: "SUP" },
    { id: "kayak", name: "Kayak" },
    { id: "efoil", name: "E-Foil" },
    { id: "pedalo", name: "Pedalo" },
    { id: "park", name: "Water Park" },
];

const BOOKING_SECTION_MAP = {
    rentals: {
        "1": "sup",
        "2": "kayak",
        "3": "efoil",
        "4": "pedalo",
        "5": "park",
    },
    classes: {
        "1": "yoga",
        "2": "sound",
        "4": "soma",
        "6": "reset",
    },
};

var PRODUCTS = {
    sup: [
        {
            id: "sup1",
            name: "SUP Rental",
            dur: "1 hour",
            price: 75,
            unit: "boards",
            note: "Quick tutorial first, then paddle at your own pace",
        },
        {
            id: "sup5",
            name: "Monday Paddle Hour",
            dur: "1 hour",
            price: 60,
            unit: "boards",
            note: "SUP or single kayak, Mondays only",
            tag: "Save Ð 15",
            save: 15,
            days: [1],
        },
        {
            id: "sup8",
            name: "Mermen Tuesday",
            dur: "1 hour",
            price: 50,
            unit: "boards",
            note: "SUP rental for the boys, Tuesdays only",
            tag: "Save Ð 25",
            save: 25,
            days: [2],
        },
        {
            id: "sup9",
            name: "Mermaid Wednesday",
            dur: "1 hour",
            price: 50,
            unit: "boards",
            note: "Ladies day SUP rental, Wednesdays only",
            tag: "Save Ð 25",
            save: 25,
            days: [3],
        },
        {
            id: "sup6",
            name: "SUP + Coffee",
            dur: "1 hour",
            price: 85,
            unit: "guests",
            note: "SUP rental with a coffee",
            tag: "Offer",
        },
        {
            id: "sup7",
            name: "Flexi Pack",
            dur: "4 hours",
            price: 240,
            unit: "packs",
            note: "4 hours of SUP or single-seat kayak. Use across visits or share with friends",
            tag: "Save Ð 60",
            save: 60,
        },
        {
            id: "sup2",
            name: "SUP Lesson",
            dur: "1 hour",
            price: 250,
            unit: "guests",
            note: "Coached and supervised by an IGNITE instructor for the full hour",
        },
        {
            id: "sup3",
            name: "Giant SUP",
            dur: "1 hour",
            price: 250,
            unit: "boards",
            note: "One board for groups of up to 6",
        },
        {
            id: "sup4",
            name: "Transparent SUP",
            dur: "1 hour",
            price: 95,
            unit: "boards",
            note: "See-through board",
        },
    ],
    kayak: [
        {
            id: "k1",
            name: "Single Kayak",
            dur: "1 hour",
            price: 65,
            unit: "kayaks",
            note: "1 paddler",
        },
        {
            id: "k7",
            name: "Monday Paddle Hour",
            dur: "1 hour",
            price: 60,
            unit: "kayaks",
            note: "Single, double or triple kayak, Mondays only",
            tag: "Save up to Ð 35",
            days: [1],
            vLabel: "Kayak type",
            vPrompt: "Choose a kayak type to continue",
            variants: [
                { name: "Single", save: 5, std: 65, unit: "single kayaks" },
                { name: "Double", save: 20, std: 80, unit: "double kayaks" },
                { name: "Triple", save: 35, std: 95, unit: "triple kayaks" },
            ],
        },
        {
            id: "k8",
            name: "Mermen Tuesday",
            dur: "1 hour",
            price: 45,
            from: true,
            unit: "kayaks",
            note: "For the boys, Tuesdays only. Single Ð 45, double Ð 55, triple Ð 66",
            tag: "Save up to Ð 29",
            days: [2],
            vLabel: "Kayak type",
            vPrompt: "Choose a kayak type to continue",
            variants: [
                {
                    name: "Single",
                    price: 45,
                    save: 20,
                    std: 65,
                    unit: "single kayaks",
                },
                {
                    name: "Double",
                    price: 55,
                    save: 25,
                    std: 80,
                    unit: "double kayaks",
                },
                {
                    name: "Triple",
                    price: 66,
                    save: 29,
                    std: 95,
                    unit: "triple kayaks",
                },
            ],
        },
        {
            id: "k9",
            name: "Mermaid Wednesday",
            dur: "1 hour",
            price: 45,
            from: true,
            unit: "kayaks",
            note: "Ladies day, Wednesdays only. Single Ð 45, double Ð 55, triple Ð 66",
            tag: "Save up to Ð 29",
            days: [3],
            vLabel: "Kayak type",
            vPrompt: "Choose a kayak type to continue",
            variants: [
                {
                    name: "Single",
                    price: 45,
                    save: 20,
                    std: 65,
                    unit: "single kayaks",
                },
                {
                    name: "Double",
                    price: 55,
                    save: 25,
                    std: 80,
                    unit: "double kayaks",
                },
                {
                    name: "Triple",
                    price: 66,
                    save: 29,
                    std: 95,
                    unit: "triple kayaks",
                },
            ],
        },
        {
            id: "k2",
            name: "Double Kayak",
            dur: "1 hour",
            price: 80,
            unit: "kayaks",
            note: "2 paddlers",
        },
        {
            id: "k3",
            name: "Transparent Double",
            dur: "1 hour",
            price: 160,
            unit: "kayaks",
            note: "2 paddlers, see-through hull with balance beams",
        },
        {
            id: "k4",
            name: "Triple Kayak",
            dur: "1 hour",
            price: 95,
            unit: "kayaks",
            note: "2 adults and 1 child",
        },
        {
            id: "k5",
            name: "Kids Kayak",
            dur: "1 hour",
            price: 50,
            unit: "kayaks",
            note: "Ages 6-10, adult supervision required",
        },
        {
            id: "k6",
            name: "Flexi Pack",
            dur: "4 hours",
            price: 240,
            unit: "packs",
            note: "4 hours of SUP or single-seat kayak. Use across visits or share with friends",
            tag: "Save Ð 20",
            save: 20,
        },
    ],
    efoil: [
        {
            id: "e1",
            name: "E-Foil Quick Ride",
            dur: "20 min",
            price: 400,
            unit: "riders",
            note: "For experienced riders",
        },
        {
            id: "e2",
            name: "E-Foil Session",
            dur: "40 min",
            price: 700,
            unit: "riders",
            note: "Includes a lesson",
        },
        {
            id: "e3",
            name: "E-Foil Hour",
            dur: "60 min",
            price: 1000,
            unit: "riders",
            note: "Extended ride, lesson included",
        },
        {
            id: "e4",
            name: "Kids E-Foil",
            dur: "40 min",
            price: 350,
            unit: "riders",
            note: "Ages 8-16, lesson included",
            tag: "Save Ð 350",
            save: 350,
        },
        {
            id: "e5",
            name: "E-Foil Flexi Pack",
            dur: "4 x 40 min",
            price: 2400,
            unit: "packs",
            note: "Four 40-minute sessions, lesson included. Share between up to 4 riders",
            tag: "Save Ð 400",
            save: 400,
        },
        {
            id: "e6",
            name: "Mermen Tuesday",
            dur: "40 min",
            price: 350,
            unit: "riders",
            note: "Lesson included, Tuesdays only",
            tag: "Save Ð 350",
            save: 350,
            days: [2],
        },
        {
            id: "e7",
            name: "Mermaid Wednesday",
            dur: "40 min",
            price: 350,
            unit: "riders",
            note: "Ladies day, lesson included, Wednesdays only",
            tag: "Save Ð 350",
            save: 350,
            days: [3],
        },
        {
            id: "e8",
            name: "Thursday Half Hour",
            dur: "30 min",
            price: 300,
            unit: "riders",
            note: "Lesson included, Thursdays only",
            tag: "Offer",
            days: [4],
        },
        {
            id: "e9",
            name: "Duo Friday",
            dur: "40 min",
            price: 700,
            unit: "pairs",
            note: "2 riders together, lesson included, Fridays only",
            tag: "Save Ð 700",
            save: 700,
            days: [5],
        },
    ],
    pedalo: [
        {
            id: "p1",
            name: "Pedalo",
            dur: "1 hour",
            price: 280,
            unit: "pedalos",
            note: "4-seater",
        },
    ],
    park: [
        {
            id: "w3",
            name: "Family Pack",
            dur: "1 hour",
            price: 250,
            unit: "packs",
            note: "2 water park passes (ages 6 to 16, min. 110 cm) plus 2 SUPs, 2 single kayaks or a 2-seater kayak",
            tag: "Save up to Ð 100",
            vLabel: "Choose your paddle",
            vPrompt: "Choose your paddle to continue",
            variants: [
                {
                    name: "2 SUPs",
                    save: 100,
                    std: 350,
                    incl: "2 water park passes + 2 SUPs",
                },
                {
                    name: "2 single kayaks",
                    save: 80,
                    std: 330,
                    incl: "2 water park passes + 2 single kayaks",
                },
                {
                    name: "1 double kayak",
                    save: 30,
                    std: 280,
                    incl: "2 water park passes + 1 double kayak",
                },
            ],
        },
        {
            id: "w1",
            name: "Water Park",
            dur: "1 hour",
            price: 100,
            unit: "guests",
            note: "Ages 6 to 16, min. height 110 cm, life vest provided",
        },
        {
            id: "w2",
            name: "Family Fun Time",
            dur: "8-11 am",
            price: 100,
            unit: "kids",
            note: "Ages 3-5, parents can join. Sundays only, booking required",
            tag: "Sundays",
            days: [0],
            hours: [8],
            slotLabel: "8:00 - 11:00 am",
        },
    ],
};
var CLASS_CATS = [
  { id: 'yoga', name: 'Beach Yoga' },
  { id: 'sound', name: 'SUP Sound Healing' },
  { id: 'moon', name: 'Full Moon Series' },
  { id: 'supyoga', name: 'SUP Yoga' },
  { id: 'soma', name: 'SOMA Breath' },
  { id: 'reset', name: 'IGNITE Reset Club' }
];
var CLASS_INFO = {
  yoga: 'Saturdays at 6:30 am. Seasonal schedule.',
  sound: 'Saturdays at 6:30 am.',
  moon: 'Once a month, on the full moon. Next date to be confirmed.',
  supyoga: 'Private SUP yoga for groups. Pick your date and time.',
  soma: 'Saturdays at 8:00 am.',
  reset: 'Saturdays at 7:00 am.'
};
var NOPROD = { id: 'none', name: 'No class selected', dur: '', price: 0, unit: 'guests', note: '' };
function sched(list, extra) { return list.map(function (p) { for (var k in extra) { if (p[k] === undefined) p[k] = extra[k]; } return p; }); }
PRODUCTS.yoga = sched([
  { id: 'by1', name: 'Beach Yoga', price: 60, note: 'Yoga class on the beach' },
  { id: 'by2', name: 'Yoga and Paddle', price: 100, note: 'Beach yoga plus a paddle', tag: 'Save Ð 35', save: 35 },
  { id: 'by3', name: 'Yoga, Plunge and Coffee', price: 150, note: 'Beach yoga, ice plunge and a coffee', tag: 'Save Ð 15', save: 15 },
  { id: 'by4', name: 'Weekend Wellness Pack', price: 200, note: 'Yoga, plunge, paddle and coffee', tag: 'Save Ð 40', save: 40 },
  { id: 'by5', name: '4 Pack Yoga and Coffee', price: 250, unit: 'packs', note: 'Four yoga classes with coffee', tag: 'Save Ð 90', save: 90 }
], { dur: 'Sat 6:30 am', unit: 'guests', days: [6], hours: [6.5], slotLabel: '6:30 am' });
PRODUCTS.sound = sched([
    {
        id: 'ss1',
        name: 'SUP Sound Healing',
        price: 100,
        was: 200,
        note: 'Sound healing on a SUP board',
        tag: 'Save Ð 100',
        save: 100
    }
], {
    dur: 'Sat 6:30 am',
    unit: 'guests',
    days: [6],
    hours: [6.5],
    slotLabel: '6:30 am',

    allowedDates: [
        '2027-01-23',
        '2027-02-13',
        '2027-02-20',
        '2027-02-27',
        '2027-03-06',
        '2027-03-13',
        '2027-03-20',
        '2027-03-27'
    ]
});
PRODUCTS.moon = sched([
  { id: 'fm1', name: 'Yoga only', price: 100, dur: 'Starts 7 pm', note: 'Full Moon Yoga' },
  { id: 'fm2', name: 'Sound healing only', price: 200, dur: 'Starts 9 pm', note: 'SUP Sound Healing' },
  { id: 'fm3', name: 'SOMA Breath only', price: 200, dur: 'Starts 8 pm', note: 'Guided breathwork with music and headsets' },
  { id: 'fm4', name: 'Yoga and SOMA Breath', price: 250, dur: 'Starts 7 pm', note: 'Full Moon Yoga at 7 pm, then SOMA Breath at 8 pm', tag: 'Save Ð 50', save: 50 },
  { id: 'fm5', name: 'Yoga, sound healing and SOMA Breath', price: 300, dur: 'Starts 7 pm', note: 'The full evening', tag: 'Save Ð 200', save: 200 }
], { unit: 'guests', blocked: 'Next date to be confirmed' });
PRODUCTS.supyoga = [
  { id: 'sy1', name: 'Private group with instructor', dur: 'per person', price: 125, unit: 'people', note: 'Minimum 10 people', min: 10 },
  { id: 'sy2', name: 'Your own instructor, board hire', dur: 'per board', price: 70, unit: 'boards', note: 'Minimum 6 boards', min: 6 }
];
PRODUCTS.soma = sched([
  { id: 'sb1', name: 'Soma Breath', price: 150, note: 'Guided breathwork session' },
  { id: 'sb2', name: 'Soma and Coffee', price: 170, note: 'Breathwork plus a coffee', tag: 'Save Ð 5', save: 5 },
  { id: 'sb3', name: 'Soma and Ice Plunge', price: 210, note: 'Breathwork plus an ice plunge', tag: 'Save Ð 20', save: 20 },
  { id: 'sb4', name: 'Soma, Ice Plunge, Coffee', price: 230, note: 'Breathwork, ice plunge and a coffee', tag: 'Save Ð 25', save: 25 },
  { id: 'sb5', name: 'Soma, Ice Plunge, Paddle, Coffee', price: 270, note: 'Breathwork, ice plunge, paddle and coffee', tag: 'Save Ð 60', save: 60 }
], { dur: 'Sat 8:00 am', unit: 'guests', blocked: 'Not on at the moment' });
PRODUCTS.reset = sched([
  { id: 'rc1', name: 'IGNITE Reset Club', dur: 'Sat 7:00 am', price: 160, was: 275, note: '3 rotations: mobility, HIIT and ice plunge. Includes a SUP or single seat kayak rental', tag: 'Save Ð 115', save: 115 },
  { id: 'rc2', name: 'IGNITE Reset Club Flexi Pack', dur: '4 sessions', price: 500, was: 1100, unit: 'packs', note: 'Use yourself or with friends. 3 rotations (mobility, HIIT, ice plunge) plus a SUP or single seat kayak rental. Valid for one month', tag: 'Save Ð 600', save: 600 }
], { unit: 'guests', blocked: 'Coming soon' });
var MODES = [{ id: 'rentals', name: 'Rentals', sub: 'SUP, kayak, E-Foil, pedalo, water park' }, { id: 'classes', name: 'Classes', sub: 'Yoga, sound healing, breathwork' }];

var HOURS = [6.5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 16.5];
var GROUPS = [
    { label: "Morning", min: 0, max: 12 },
    { label: "Afternoon", min: 12, max: 16 },
    { label: "Sunset", min: 16, max: 24 },
];
var MNL = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];
var C_BASE =
    "height: 48px; border-radius: 10px; border: 0; font-size: 15px; font-weight: 600; display: flex; align-items: center; justify-content: center; font-family: inherit; ";
var C_ON = C_BASE + "background: #222E34; color: #FFFFFF; cursor: pointer";
var C_OFF = C_BASE + "background: #FFFFFF; color: #222E34; cursor: pointer";
var C_TODAY =
    C_BASE +
    "background: #FFFFFF; color: #222E34; cursor: pointer; box-shadow: inset 0 0 0 2px #54C8E8";
var C_DIS =
    C_BASE + "background: transparent; color: #A9B2B7; cursor: not-allowed";
var NAV =
    "width: 40px; height: 40px; border-radius: 10px; border: 0; background: #FFFFFF; color: #222E34; display: flex; align-items: center; justify-content: center; ";
var DN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
var MN = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
];

var CAT_BASE =
    "height: 44px; padding: 0 20px; border-radius: 10px; font-size: 14px; font-weight: 600; cursor: pointer; ";
var CAT_ON = CAT_BASE + "background: #222E34; color: #FFFFFF; border: 0";
var CAT_OFF = CAT_BASE + "background: #FFFFFF; color: #222E34; border: 0";
var P_BASE =
    "display: flex; flex-direction: column; align-items: flex-start; gap: 4px; min-height: 124px; padding: 14px; border-radius: 10px; cursor: pointer; color: #222E34; text-align: left; background: #FFFFFF; ";
var P_ON = P_BASE + "border: 2px solid #54C8E8";
var P_OFF = P_BASE + "border: 2px solid #FFFFFF";
var D_BASE =
    "flex: 0 0 64px; height: 80px; border-radius: 10px; display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; border: 0; ";
var D_ON = D_BASE + "background: #222E34; color: #FFFFFF";
var D_OFF = D_BASE + "background: #FFFFFF; color: #222E34";
var D_DIS = D_BASE + "background: #EEF0F2; color: #888888; cursor: not-allowed";
var S_BASE =
    "min-height: 56px; border-radius: 10px; padding: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0; font-size: 15px; font-weight: 600; border: 0; ";
var S_ON = S_BASE + "background: #222E34; color: #FFFFFF; cursor: pointer";
var S_OFF = S_BASE + "background: #FFFFFF; color: #222E34; cursor: pointer";
var S_DIS =
    S_BASE +
    "background: #EEF0F2; color: #888888; cursor: not-allowed; text-decoration: line-through";
var PAY_BASE =
    "width: 100%; padding: 14px 36px; border-radius: 10px; border: 0; font-size: 15px; font-weight: 600; ";
var PAY_ON = PAY_BASE + "background: #FF9015; color: #FFFFFF; cursor: pointer";
var PAY_OFF =
    PAY_BASE +
    "background: rgba(255,255,255,.12); color: rgba(255,255,255,.6); cursor: not-allowed";

function fmt(n) {
    return "Ð " + n.toLocaleString("en-US", { maximumFractionDigits: 2 });
}
function hourLabel(h) {
    var hr = Math.floor(h);
    var hh = hr > 12 ? hr - 12 : hr;
    return hh + ":" + (h % 1 ? "30" : "00") + " " + (hr >= 12 ? "pm" : "am");
}

function bookingMaxDays(product, base) {
    if (!Array.isArray(product?.allowedDates)) {
        return 75;
    }

    return Math.max(
        0,
        ...product.allowedDates
            .map(date => offsetForDate(base, date))
            .filter(Number.isFinite)
    );
}

function getValues(s, setState, base) {
    function isPast(day, h) {
        return day === 0 && h <= dubaiHour();
    }
    function isOpen(day, h) {
        return h !== null && h !== undefined && !isPast(day, h);
    }
    function allowed(p, d) {
        if (
            !Number.isInteger(d) ||
            d < 0 ||
            d > bookingMaxDays(p, base)
        ) {
            return false;
        }

        const selectedDate = new Date(
            base.getFullYear(),
            base.getMonth(),
            base.getDate() + d
        );

        if (p.days && !p.days.includes(selectedDate.getDay())) {
            return false;
        }

        if (
            Array.isArray(p.allowedDates) &&
            !p.allowedDates.includes(dateKey(base, d))
        ) {
            return false;
        }

        return true;
    }
    function hourOk(p, h) {
        return !p.hours || p.hours.indexOf(h) >= 0;
    }
    function monthOf(d) {
        var x = new Date(
            base.getFullYear(),
            base.getMonth(),
            base.getDate() + d,
        );
        return (
            (x.getFullYear() - base.getFullYear()) * 12 +
            x.getMonth() -
            base.getMonth()
        );
    }
    function firstAllowed(p) {
        const maxDays = bookingMaxDays(p, base);

        for (let d = 0; d <= maxDays; d++) {
            if (
                allowed(p, d) &&
                (!p.hours || p.hours.some(h => isOpen(d, h)))
            ) {
                return d;
            }
        }

        return 0;
    }

    var self = {
        setState: (patch) => setState((old) => ({ ...old, ...patch })),
    };
    var mode = s.mode || "rentals";
    var prods = PRODUCTS[s.cat];
    var selected = prods.find(p => p.id === s.pid && !p.blocked);
    var noProd = !selected;
    var prod = selected || NOPROD;
    function selectCategory(cat, nextMode) {
        var p = PRODUCTS[cat].find(p => !p.blocked);
        var day = p ? firstAllowed(p) : 0;
        if (p && p.hours && day === 0 && !isOpen(day, p.hours[0])) {
            for (var d = 1; d <= bookingMaxDays(p, base); d++) if (allowed(p, d)) { day = d; break; }
        }
        self.setState({ mode: nextMode, cat, pid: p?.id || null,
            qty: p?.min || 1, variant: null, resident: false, day,
            month: monthOf(day), slot: p?.hours && isOpen(day, p.hours[0]) ? p.hours[0] : null });
    }
    var modes = MODES.map(m => ({ ...m, on: m.id === mode,
        pick: () => { if (m.id !== mode) selectCategory((m.id === 'classes' ? CLASS_CATS : CATS)[0].id, m.id); } }));
    var cats = (mode === 'classes' ? CLASS_CATS : CATS).map(c => ({
        name: c.name, style: c.id === s.cat ? CAT_ON : CAT_OFF,
        pressed: c.id === s.cat, pick: () => { if (c.id !== s.cat) selectCategory(c.id, mode); }
    }));
    var products = prods.map(p => {
        var on = p.id === prod.id;
        return {...p, price: (p.from ? "From " : "") + fmt(p.price), was: p.was ? fmt(p.was) : '', on,
            hasTag: !!p.tag, pressed: on, style: p.blocked ? P_OFF + '; opacity: .82; cursor: not-allowed' : on ? P_ON : P_OFF,
            pick: () => {
                if (p.blocked) return;
                var nd = allowed(p, s.day) ? s.day : firstAllowed(p);
                var ns = p.hours ? p.hours[0] : isOpen(nd, s.slot) && hourOk(p, s.slot) ? s.slot : null;
                if (!isOpen(nd, ns)) ns = null;
                self.setState({ pid: p.id, qty: p.min || (prod.min ? 1 : s.qty), resident: false, variant: null, day: nd, month: monthOf(nd), slot: ns });
            }
        };
    });

    var MAXD = bookingMaxDays(prod, base);
    var mo = s.month || 0;
    var first = new Date(base.getFullYear(), base.getMonth() + mo, 1);
    var lead = (first.getDay() + 6) % 7;
    var dim = new Date(
        base.getFullYear(),
        base.getMonth() + mo + 1,
        0,
    ).getDate();
    var cells = [];
    for (var b = 0; b < lead; b++) cells.push({ blank: true, isDay: false });
    for (var dd = 1; dd <= dim; dd++) {
        (function (dd) {
            var rel = Math.round(
                (Date.UTC(base.getFullYear(), base.getMonth() + mo, dd) -
                    Date.UTC(
                        base.getFullYear(),
                        base.getMonth(),
                        base.getDate(),
                    )) /
                    86400000,
            );
            var ok = !noProd && rel >= 0 && rel <= MAXD && allowed(prod, rel);
            var on = ok && rel === s.day;
            var cd = new Date(
                base.getFullYear(),
                base.getMonth(),
                base.getDate() + rel,
            );
            cells.push({
                blank: false,
                isDay: true,
                num: dd,
                disabled: !ok,
                pressed: on ? "true" : "false",
                aria: DN[cd.getDay()] + " " + dd + " " + MN[cd.getMonth()],
                style: !ok ? C_DIS : on ? C_ON : rel === 0 ? C_TODAY : C_OFF,
                pick: function () {
                    if (!ok) return;
                    self.setState({
                        day: rel,
                        slot: isOpen(rel, s.slot) ? s.slot : null,
                    });
                },
            });
        })(dd);
    }
    var vIdx =
        prod.variants && s.variant !== null && s.variant !== undefined
            ? Math.min(s.variant, prod.variants.length - 1)
            : -1;
    var vSel = vIdx >= 0 ? prod.variants[vIdx] : null;
    var unitPrice = vSel?.price ?? prod.price;
    var needVar = !!prod.variants && !vSel;
    var saveUnit = vSel ? vSel.save : prod.save || 0;
    var variants = prod.variants
        ? prod.variants.map(function (v, i) {
              var on = i === vIdx;
              return {
                  name: v.price !== undefined
                    ? v.name + " " + fmt(v.price)
                    : v.name,
                  pressed: on ? "true" : "false",
                  style:
                      "height: 44px; padding: 0 16px; border-radius: 10px; border: 0; font-size: 14px; font-weight: 600; cursor: pointer; " +
                      (on
                          ? "background: #222E34; color: #FFFFFF"
                          : "background: #f8f9fa; color: #222E34"),
                  pick: function () {
                      self.setState({ variant: i });
                  },
              };
          })
        : [];
    var slotOk =
        allowed(prod, s.day) && isOpen(s.day, s.slot) && hourOk(prod, s.slot);
    var payOk = !noProd && slotOk && !needVar;
    var payPrompt = noProd ? "Choose a class to continue" : needVar ? prod.vPrompt : "Choose a time to continue";

    var LIST = noProd ? [] : prod.hours || HOURS;
    var groups = GROUPS.map(function (g) {
        var slots = [];
        for (var i = 0; i < LIST.length; i++) {
            (function (i) {
                var h = LIST[i];
                if (h < g.min || h >= g.max) return;
                var dis = isPast(s.day, h);
                var on = !dis && s.slot === h;
                slots.push({
                    time: prod.slotLabel || hourLabel(h),
                    disabled: dis,
                    pressed: on ? "true" : "false",
                    style: dis ? S_DIS : on ? S_ON : S_OFF,
                    pick: function () {
                        if (!dis) self.setState({ slot: h });
                    },
                });
            })(i);
        }
        return { label: g.label, slots: slots };
    });

    var dt = new Date(
        base.getFullYear(),
        base.getMonth(),
        base.getDate() + s.day,
    );
    var total = unitPrice * s.qty;

    return {
        selectCategory,
        modes, mode, catNote: mode === "classes" ? CLASS_INFO[s.cat] : "",
        cats: cats,
        products: products,
        isEfoil: s.cat === "efoil",
        qty: s.qty,
        qtyQuestion:
            "How many " + (vSel && vSel.unit ? vSel.unit : prod.unit) + "?" + (prod.min ? " (minimum " + prod.min + ")" : ""),
        inc: function () {
            self.setState({ qty: Math.min(prod.min ? 40 : 10, s.qty + 1) });
        },
        dec: function () {
            self.setState({ qty: Math.max(prod.min || 1, s.qty - 1) });
        },
        cells: cells,
        monthName: MNL[first.getMonth()] + " " + first.getFullYear(),
        noPrev: mo <= 0,
        noNext: mo >= monthOf(MAXD),
        prevStyle:
            NAV +
            (mo <= 0 ? "opacity: .35; cursor: not-allowed" : "cursor: pointer"),
        nextStyle:
            NAV +
            (mo >= monthOf(MAXD)
                ? "opacity: .35; cursor: not-allowed"
                : "cursor: pointer"),
        prevMonth: function () {
            if (mo > 0) self.setState({ month: mo - 1 });
        },
        nextMonth: function () {
            if (mo < monthOf(MAXD)) self.setState({ month: mo + 1 });
        },
        groups: groups.filter(function (g) {
            return g.slots.length > 0;
        }),
        sumProduct: vSel ? prod.name + " (" + vSel.name + ")" : prod.name,
        sumDur: prod.dur + ", " + fmt(unitPrice) + " each",
        sumDate: noProd ? "Choose a class" : DN[dt.getDay()] + " " + dt.getDate() + " " + MN[dt.getMonth()],
        sumTime: !noProd && slotOk ? prod.slotLabel || hourLabel(s.slot) : "Choose a time",
        sumQtyLabel: prod.unit.charAt(0).toUpperCase() + prod.unit.slice(1),
        sumQtyLine: s.qty + " x " + fmt(unitPrice),
        total: fmt(total),
        resEligible: ["e1", "e2", "e3"].indexOf(prod.id) >= 0,
        resident: !!s.resident,
        resOn: ["e1", "e2", "e3"].indexOf(prod.id) >= 0 && !!s.resident,
        toggleRes: function () {
            self.setState({ resident: !s.resident });
        },
        hasSave: saveUnit > 0,
        sumSave: "- " + fmt(saveUnit * s.qty),
        hasVariants: !!prod.variants,
        variantLabel: prod.vLabel || "Option",
        variantNote: vSel
            ? "Standard price " +
              fmt(vSel.std) +
              ". You save " +
              fmt(vSel.save) +
              " each."
            : "Pick one option to continue.",
        variants: variants,
        payDisabled: !payOk,
        payStyle: payOk ? PAY_ON : PAY_OFF,
        payText: payOk ? "Pay " + fmt(total) : payPrompt,
        hasIncl: !!(vSel && vSel.incl),
        sumIncl: vSel && vSel.incl ? vSel.incl : "",
    };
}

function dateKey(base, day) {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + day);
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
}
function offsetForDate(base, key) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key || "")) return NaN;
    const [y,m,d] = key.split("-").map(Number);
    const n = (Date.UTC(y,m-1,d) - Date.UTC(base.getFullYear(),base.getMonth(),base.getDate())) / 86400000;
    return dateKey(base,n) === key ? n : NaN;
}
function describeItem(item, base) {
    const categories = item.mode === "classes" ? CLASS_CATS : item.mode === "rentals" ? CATS : [];
    const p = categories.some(c => c.id === item.category) && PRODUCTS[item.category]?.find(x => x.id === item.product_id);
    const variant = p?.variants?.find(x => x.name === item.variant);
    const day = offsetForDate(base, item.booking_date);
    const date = new Date(base.getFullYear(),base.getMonth(),base.getDate()+day);
    const unit = variant?.unit || p?.unit;
    const qty = item.quantity;
    const valid = !!p && !p.blocked && (p.variants ? !!variant : !item.variant) &&
        Number.isInteger(qty) && qty >= (p.min || 1) && qty <= (p.min ? 40 : 10) &&
        Number.isInteger(item.participants) && item.participants >= 1 && item.participants <= 240 &&
        (!["guests","people","kids","riders"].includes(unit) || item.participants === qty) &&
        Number.isInteger(day) &&
        day >= 0 &&
        day <= bookingMaxDays(p, base) &&
        (!p.days || p.days.includes(date.getDay())) &&
        (!p.allowedDates || p.allowedDates.includes(item.booking_date)) &&
        (p.hours || HOURS).includes(item.slot) && (day !== 0 || item.slot > dubaiHour()) &&
        (!item.resident || ["e1","e2","e3"].includes(p.id));
    return {
        valid, title: p ? p.name + (variant ? " (" + variant.name + ")" : "") : "Unavailable service",
        unit: unit || "items", price: p && Number.isInteger(qty) && qty > 0
        ? (variant?.price ?? p.price) * qty
        : 0,
        time: p?.slotLabel || (Number.isFinite(item.slot) ? hourLabel(item.slot) : "Unknown time"),
        location: "RIVA Beach Club, Palm Jumeirah",
        date: Number.isFinite(day) ? new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short",year:"numeric"}).format(date) : item.booking_date,
    };
}
function loadBookingCart() {
    const raw = window.localStorage.getItem(CART_KEY);
    if (!raw) return { items: [], revision: "", expires: 0 };
    const saved = JSON.parse(raw);
    if (!saved || !Array.isArray(saved.items) || !Number.isFinite(saved.expires)) throw new Error("Invalid saved booking cart");
    if (saved.expires <= Date.now()) {
        window.localStorage.removeItem(CART_KEY);
        return { items: [], revision: "", expires: 0 };
    }
    return { items: saved.items.filter(x => x && typeof x.id === "string").slice(0,CART_MAX), revision: saved.revision || "", expires: saved.expires };
}
function newId() {
    return globalThis.crypto.randomUUID();
}

export function BookClient() {
    const [base, setBase] = useState(null);
    const [state, setState] = useState({
        mode: "rentals",
        cat: "sup",
        pid: "sup1",
        qty: 2,
        day: 1,
        month: 0,
        slot: 9,
    });
    const [agreed, setAgreed] = useState(false);
    const [notice, setNotice] = useState("");

    useEffect(() => {
        if (!notice) return;

        const timer = setTimeout(() => {
            setNotice("");
        }, 3000);

        return () => clearTimeout(timer);
    }, [notice]);

    const [submitting, setSubmitting] = useState(false);
    const paymentRef = useRef(false);

    useEffect(() => {
        function resetPayment() {
            paymentRef.current = false;
            setSubmitting(false);

            document
                .getElementById("ignite-payment-post")
                ?.remove();
        }

        window.addEventListener("pageshow", resetPayment);

        return () =>
            window.removeEventListener("pageshow", resetPayment);
    }, []);

    useEffect(() => {
        const today = dubaiDate();
        setBase(today);

        const tomorrow = new Date(
            today.getFullYear(),
            today.getMonth(),
            today.getDate() + 1
        );

        setState(old => ({
            ...old,
            month: (tomorrow.getFullYear() - today.getFullYear()) * 12
                + tomorrow.getMonth() - today.getMonth()
        }));

        const params = new URLSearchParams(window.location.search);

        const type = params.get("type");
        const section = params.get("section");

        if (type !== "rentals" && type !== "classes") return;

        const sections = BOOKING_SECTION_MAP[type];

        // Default category when section is not provided
        const category = !section
            ? sections["1"]
            : Object.hasOwn(sections, section)
                ? sections[section]
                : null;

        if (category) {
            const booking = getValues(state, setState, today);

            booking.selectCategory(category, type);
        }
    }, []);

    const [cart, setCart] = useState({ items: [], revision: "", expires: 0 });
    const [cartReady, setCartReady] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [participants, setParticipants] = useState("");
    const [draftNames, setDraftNames] = useState("");
    const [names, setNames] = useState({});
    const [mobileOpen, setMobileOpen] = useState(false);
    const [voucher, setVoucher] = useState("");
    const [appliedVoucher, setAppliedVoucher] = useState("");
    const [voucherMessage, setVoucherMessage] = useState("");
    const [checkingVoucher, setCheckingVoucher] = useState(false);
    const [discountPercent, setDiscountPercent] = useState(0);

    useEffect(() => {
        try {
            setCart(loadBookingCart());
        } catch {
            setNotice("Unable to restore the saved booking cart. Please check your browser storage.");
        }
        setCartReady(true);
    }, []);

    useEffect(() => {
        if (!cartReady || !cart.expires) return;
        const timer = window.setTimeout(() => {
            setCart({items: [], revision: "", expires: 0});
            setNames({});
            setEditingId(null);
            setDraftNames("");
            setParticipants("");
            try { window.localStorage.removeItem(CART_KEY); } catch {}
            setNotice("Your saved cart expired. Please select your services again.");
        }, Math.max(0, cart.expires - Date.now()));
        return () => window.clearTimeout(timer);
    }, [cartReady, cart.expires]);

    function commitCart(items) {
        if (items.length > CART_MAX) {
            setNotice("Please use a maximum of " + CART_MAX + " services per checkout.");
            return false;
        }
        const next = { items, revision: newId(), expires: Date.now() + CART_TTL };
        try {
            window.localStorage.setItem(CART_KEY, JSON.stringify(next));
        } catch {
            setNotice("Your browser could not save the booking cart. Please enable local storage.");
            return false;
        }
        setCart(next);
        return true;
    }

    function clearDraft() {
        setState(old => ({ ...old, pid: null, slot: null, qty: 1, variant: null, resident: false }));
        setParticipants("");
        setDraftNames("");
        setEditingId(null);
    }

    function scrollToSelector() {
        setMobileOpen(false);
        document.getElementById("booking-service-selector")?.scrollIntoView({behavior:"smooth", block:"start"});
    }

    function addService() {
        if (!cartReady || submitting || !base || payDisabled) return;
        if (cart.expires && cart.expires <= Date.now()) { setNotice("Your saved cart expired. Please add your services again."); return; }
        const product = PRODUCTS[state.cat]?.find(p => p.id === state.pid && !p.blocked);
        if (!product) return;
        const variant = product.variants?.[state.variant];
        const unit = variant?.unit || product.unit;
        const perGuest = ["guests","people","kids","riders"].includes(unit);
        const participantCount = perGuest ? state.qty : Number(participants || state.qty);
        const item = {
            id: editingId || newId(),
            mode: state.mode, category: state.cat, product_id: product.id,
            quantity: state.qty, participants: participantCount,
            booking_date: dateKey(base,state.day), slot: state.slot,
            variant: variant?.name || "", resident: resOn ? 1 : 0
        };
        const participantNames = draftNames.split("\n").map(s => s.trim()).filter(Boolean);
        if (!describeItem(item,dubaiDate()).valid || participantNames.length > participantCount || participantNames.some(n => n.length > 150)) {
            setNotice("Check the date, time, quantity and participant details before adding this service.");
            return;
        }
        const next = editingId ? cart.items.map(x => x.id === editingId ? item : x) : [...cart.items, item];
        if (!commitCart(next)) return;
        setNames(old => ({...old, [item.id]: participantNames}));
        setNotice(editingId ? "Service updated." : "Service added to your booking cart.");
        clearDraft();
    }

    function editService(item) {
        if (submitting) return;
        const day = offsetForDate(base,item.booking_date);
        const product = PRODUCTS[item.category]?.find(p => p.id === item.product_id && !p.blocked);
        if (!product || !Number.isFinite(day)) {
            setNotice("This service is no longer available. Please remove it and choose another.");
            return;
        }
        const chosenDay = Math.max(
            0,
            Math.min(bookingMaxDays(product, base), day)
        );
        const date = new Date(base.getFullYear(),base.getMonth(),base.getDate()+chosenDay);
        const index = product.variants?.findIndex(v => v.name === item.variant) ?? -1;
        setState({
            mode:item.mode, cat:item.category, pid:item.product_id, qty:item.quantity,
            day: chosenDay, month:(date.getFullYear()-base.getFullYear())*12+date.getMonth()-base.getMonth(),
            slot: item.slot, variant: index >= 0 ? index : null, resident: !!item.resident
        });
        setParticipants(String(item.participants));
        setDraftNames((names[item.id] || []).join("\n"));
        setEditingId(item.id);
        scrollToSelector();
    }

    function removeService(id) {
        if (submitting || !commitCart(cart.items.filter(x => x.id !== id))) return;
        setNames(old => { const copy = {...old}; delete copy[id]; return copy; });
        if (editingId === id) clearDraft();
        setNotice("Service removed.");
    }

    const lines = base ? cart.items.map(item => ({item, ...describeItem(item,base)})) : [];
    const subtotal = lines.reduce((sum,line) => sum + (Number.isFinite(line.price) ? line.price : 0),0);
    const invalidItems = lines.some(line => !line.valid);
    
    const subtotalFils = Math.round(subtotal * 100);

    const discountBasisPoints = appliedVoucher
    ? Math.round(discountPercent * 100)
    : 0;

    const discountFils = Math.floor(
    (subtotalFils * discountBasisPoints + 5000) / 10000
    );

    const discountAmount = discountFils / 100;

    const cartTotal = (subtotalFils - discountFils) / 100;

    const isFreeBooking =
    !!appliedVoucher &&
    discountPercent === 100 &&
    subtotalFils > 0 &&
    cartTotal === 0;

    function checkoutItems() {
        return cart.items.map(item => ({...item, participant_names: names[item.id] || []}));
    }

    async function handleApplyVoucher() {
        const code = voucher.trim();

        if (checkingVoucher) return;

        setAppliedVoucher("");
        setVoucherMessage("");
        setDiscountPercent(0);

        if (!code) {
            setVoucherMessage("Please enter a voucher code.");
            return;
        }

        setCheckingVoucher(true);

        try {
            const formData = new FormData();
            formData.append("voucher_code", code);

            const response = await fetch(PROMO_URL, {
            method: "POST",
            body: formData,
            });

            const data = await response.json();
            const percent = data.discount_percent;

            if (
            response.ok &&
            data.valid === true &&
            typeof percent === "number" &&
            Number.isFinite(percent) &&
            percent >= 0 &&
            percent <= 100
            ) {
            setAppliedVoucher(code);
            setDiscountPercent(percent);

            setVoucherMessage(
                percent > 0
                ? `Voucher applied! You get ${percent}% off.`
                : "Voucher code applied."
            );
            } else {
            setVoucher("");
            setVoucherMessage(
                data.message || "Invalid voucher code."
            );
            }
        } catch (error) {
            setVoucher("");
            setVoucherMessage(
            "Unable to check voucher code. Please try again."
            );
        } finally {
            setCheckingVoucher(false);
        }
        }

    function handlePay() {
        if (paymentRef.current || !cartReady || !cart.items.length) return;
        if (cart.expires <= Date.now()) { setNotice("Your cart has expired."); return; }
        if (editingId) { setNotice("Save or cancel the service you are editing before paying."); return; }
        if (cart.items.some(item => !describeItem(item,dubaiDate()).valid)) { setNotice("Please edit or remove expired or unavailable services."); return; }
        const fields = ["d-name","d-phone","d-email"].map(id => document.getElementById(id));
        for (const field of fields) {
            if (!field || !field.value.trim() || !field.checkValidity()) {
                setMobileOpen(false);
                field?.scrollIntoView({block:"center"});
                field?.reportValidity();
                field?.focus();
                return;
            }
        }
        if (!agreed) { setMobileOpen(false); setNotice("Please accept the safety rules and booking terms."); return; }
        if (checkingVoucher) {
        setNotice("Please wait while we check your voucher.");
        return;
        }

        if (cartTotal < 0 || (cartTotal === 0 && !isFreeBooking)) {
        setNotice("Invalid booking amount.");
        return;
        }

        if (voucher.trim() && appliedVoucher !== voucher.trim()) {
        setMobileOpen(false);
        setNotice("Please apply your voucher code or clear the field.");

        document.getElementById("d-voucher")?.focus();

        return;
        }
        if (!PAYMENT_URL) { setNotice("Multi-service checkout is not connected yet. Your booking cart is saved."); return; }
        const payload = {
            full_name:fields[0].value.trim(), mobile:fields[1].value.trim(), email:fields[2].value.trim(),
            items_json:JSON.stringify(checkoutItems()), cart_revision:cart.revision,
            voucher_code: appliedVoucher,
            terms_accepted:"1", displayed_total:cartTotal.toFixed(2)
        };
        const form = document.createElement("form");
        form.id = "ignite-payment-post";
        form.method = "POST";
        form.action = PAYMENT_URL;
        form.hidden = true;
        for (const [key,value] of Object.entries(payload)) {
            const input = document.createElement("input");
            input.type="hidden"; input.name=key; input.value=String(value);
            form.appendChild(input);
        }
        paymentRef.current = true; setSubmitting(true);
        document.body.appendChild(form);
        try { form.submit(); }
        catch {
            form.remove(); paymentRef.current=false; setSubmitting(false);
            setNotice("Unable to start payment. Please try again.");
        }
    }
    if (!base)
        return (
            <>
                <SiteHeader />
                <SiteFooter />
            </>
        );
    const {
        modes, mode, catNote,
        cats,
        products,
        isEfoil,
        qty,
        qtyQuestion,
        inc,
        dec,
        cells,
        monthName,
        noPrev,
        noNext,
        prevStyle,
        nextStyle,
        prevMonth,
        nextMonth,
        groups,
        sumProduct,
        sumDur,
        sumDate,
        sumTime,
        sumQtyLabel,
        sumQtyLine,
        total,
        resEligible,
        resident,
        resOn,
        toggleRes,
        hasSave,
        sumSave,
        hasVariants,
        variantLabel,
        variantNote,
        variants,
        payDisabled,
        payStyle,
        payText,
        hasIncl,
        sumIncl,
    } = getValues(state, setState, base);
    return (
        <>
            <SiteHeader />
            <div className="ignite-booking">
                <div
                    style={css(
                        "min-height: 100%; background: #FFFFFF; color: #222E34; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; font-size: 15px; line-height: 1.5",
                    )}
                >
                    <section style={css("background: #222E34; color: #FFFFFF")}>
                        <div
                            style={css(
                                "max-width: 1100px; margin: 0 auto; padding: 56px 40px; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px",
                            )}
                        >
                            <p
                                style={css(
                                    "margin: 0; font-size: 13px; font-weight: 600; color: #54C8E8",
                                )}
                            >
                                Rentals and classes
                            </p>
                            <h1
                                style={css(
                                    "margin: 0; font-size: 40px; font-weight: 700; line-height: 1.15",
                                )}
                            >
                                Book your session
                            </h1>
                            <p
                                style={css(
                                    "margin: 0; max-width: 620px; font-size: 16px; color: rgba(255,255,255,.7)",
                                )}
                            >
                                Choose your services, dates and times. Add them to one booking cart. No booking fees.
                            </p>
                            <div
                                style={css(
                                    "display: flex; flex-wrap: wrap; gap: 24px; margin-top: 10px; font-size: 13px; color: rgba(255,255,255,.7)",
                                )}
                            >
                                <span
                                    style={css(
                                        "display: flex; align-items: center; gap: 6px",
                                    )}
                                >
                                    <svg
                                        width="15"
                                        height="15"
                                        viewBox="0 0 24 24"
                                        fill="#FF9015"
                                        aria-hidden="true"
                                    >
                                        <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"></path>
                                    </svg>
                                    4.9 on Google, 141 reviews
                                </span>
                                <span
                                    style={css(
                                        "display: flex; align-items: center; gap: 6px",
                                    )}
                                >
                                    <svg
                                        width="15"
                                        height="15"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="#54C8E8"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"></path>
                                        <circle
                                            cx="12"
                                            cy="10"
                                            r="2.5"
                                        ></circle>
                                    </svg>
                                    RIVA Beach Club, Palm Jumeirah
                                </span>
                            </div>
                        </div>
                    </section>
                    <main
                        style={css(
                            "max-width: 1100px; margin: 0 auto; padding: 60px 40px; box-sizing: border-box",
                        )}
                        className="booking-main"
                    >
                        <div
                            style={css(
                                "display: flex; flex-wrap: wrap; align-items: flex-start; gap: 20px",
                            )}
                        >
                            <div
                                style={css(
                                    "flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 20px",
                                )}
                            >
                                <div id="booking-service-selector" role="tablist" aria-label="Booking type" style={css("display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); border-bottom: 1px solid #E3E8EB")}>
                                    {modes.map(m => (
                                        <button key={m.id} type="button" role="tab" aria-selected={m.on} onClick={m.pick}
                                            style={css("padding: 12px 4px; margin-bottom: -1px; background: transparent; border: 0; text-align: left; cursor: pointer; border-bottom: 3px solid " + (m.on ? "#54C8E8" : "transparent"))}>
                                            <span style={css("font-size: 24px; font-weight: 700; color: " + (m.on ? "#222E34" : "#6B777D"))}>{m.name}</span>
                                        </button>
                                    ))}
                                </div>
                                <section
                                    style={css(
                                        "background: #f8f9fa; border-radius: 16px; padding: 24px; display: flex; flex-direction: column; gap: 16px",
                                    )}
                                >
                                    <div
                                        style={css(
                                            "display: flex; align-items: center; gap: 12px",
                                        )}
                                    >
                                        <span
                                            style={css(
                                                "width: 28px; height: 28px; border-radius: 14px; background: #54C8E8; color: #222E34; font-weight: 700; font-size: 14px; display: flex; align-items: center; justify-content: center",
                                            )}
                                        >
                                            1
                                        </span>
                                        <h2
                                            style={css(
                                                "margin: 0; font-size: 22px; font-weight: 700",
                                            )}
                                        >
                                            {mode === "classes" ? "Choose your class" : "Choose your activity"}
                                        </h2>
                                    </div>
                                    <div
                                        role="group"
                                        aria-label="Activity type"
                                        style={css(
                                            "display: flex; flex-wrap: wrap; gap: 8px",
                                        )}
                                    >
                                        {cats.map((c, index) => (
                                            <Fragment key={index}>
                                                <button
                                                    type="button"
                                                    style={css(c.style)}
                                                    aria-pressed={c.pressed}
                                                    onClick={c.pick}
                                                >
                                                    {moneyText(c.name)}
                                                </button>
                                            </Fragment>
                                        ))}
                                    </div>
                                    {catNote && <div style={css("background: #FFFFFF; border-radius: 10px; padding: 12px 14px; font-size: 14px; color: #222E34")}>{catNote}</div>}
                                    {isEfoil && (
                                        <>
                                            <div
                                                style={css(
                                                    "background: #FFFFFF; border-radius: 10px; padding: 12px 14px; font-size: 14px; display: flex; gap: 10px; align-items: center",
                                                )}
                                            >
                                                <span
                                                    style={css(
                                                        "color: #FF9015; font-weight: 700",
                                                    )}
                                                >
                                                    UAE resident perk
                                                </span>
                                                <span>
                                                    Extra 10 minutes on any
                                                    full-price E-Foil session.
                                                    Not valid with other offers.
                                                </span>
                                            </div>
                                        </>
                                    )}
                                    <div
                                        style={css(
                                            "display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 10px",
                                        )}
                                    >
                                        {products.map((p, index) => (
                                            <Fragment key={index}>
                                                <button
                                                    type="button"
                                                    style={css(p.style)}
                                                    aria-pressed={p.pressed}
                                                    disabled={!!p.blocked}
                                                    onClick={p.pick}
                                                >
                                                    <span
                                                        style={css(
                                                            "display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; width: 100%",
                                                        )}
                                                    >
                                                        <span
                                                            style={css(
                                                                "font-size: 15px; font-weight: 700; text-align: left",
                                                            )}
                                                        >
                                                            {moneyText(p.name)}
                                                        </span>
                                                        {p.on && (
                                                            <>
                                                                <span
                                                                    style={css(
                                                                        "width: 20px; height: 20px; border-radius: 10px; background: #54C8E8; display: flex; align-items: center; justify-content: center; flex-shrink: 0",
                                                                    )}
                                                                >
                                                                    <svg
                                                                        width="11"
                                                                        height="11"
                                                                        viewBox="0 0 24 24"
                                                                        fill="none"
                                                                        stroke="#222E34"
                                                                        strokeWidth="4"
                                                                        strokeLinecap="round"
                                                                        strokeLinejoin="round"
                                                                        aria-hidden="true"
                                                                    >
                                                                        <path d="M5 12l5 5L20 7"></path>
                                                                    </svg>
                                                                </span>
                                                            </>
                                                        )}
                                                    </span>
                                                    {p.blocked && <span style={css("background: #E3F6FB; color: #222E34; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 6px")}>{p.blocked}</span>}
                                                    {p.hasTag && (
                                                        <>
                                                            <span
                                                                style={css(
                                                                    "background: #FF9015; color: #FFFFFF; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 6px",
                                                                )}
                                                            >
                                                                {moneyText(
                                                                    p.tag,
                                                                )}
                                                            </span>
                                                        </>
                                                    )}
                                                    <span
                                                        style={css(
                                                            "font-size: 13px; color: #6B777D; text-align: left",
                                                        )}
                                                    >
                                                        {moneyText(p.note)}
                                                    </span>
                                                    <span
                                                        style={css(
                                                            "display: flex; justify-content: space-between; align-items: baseline; width: 100%; margin-top: auto; padding-top: 8px",
                                                        )}
                                                    >
                                                        <span
                                                            style={css(
                                                                "font-size: 13px; color: #6B777D",
                                                            )}
                                                        >
                                                            {moneyText(p.dur)}
                                                        </span>
                                                        <span
                                                            style={css(
                                                                "font-size: 16px; font-weight: 700; color: #222E34",
                                                            )}
                                                        >
                                                            {p.was && <span style={css("font-size: 13px; color: #888888; text-decoration: line-through; margin-right: 6px")}>{moneyText(p.was)}</span>}{moneyText(p.price)}
                                                        </span>
                                                    </span>
                                                </button>
                                            </Fragment>
                                        ))}
                                    </div>
                                    {hasVariants && (
                                        <>
                                            <div
                                                style={css(
                                                    "display: flex; flex-direction: column; gap: 10px; background: #FFFFFF; border-radius: 10px; padding: 14px 16px",
                                                )}
                                            >
                                                <span
                                                    style={css(
                                                        "font-size: 15px; font-weight: 600",
                                                    )}
                                                >
                                                    {moneyText(variantLabel)}
                                                </span>
                                                <div
                                                    role="group"
                                                    aria-label={variantLabel}
                                                    style={css(
                                                        "display: flex; flex-wrap: wrap; gap: 6px",
                                                    )}
                                                >
                                                    {variants.map(
                                                        (v, index) => (
                                                            <Fragment
                                                                key={index}
                                                            >
                                                                <button
                                                                    type="button"
                                                                    style={css(
                                                                        v.style,
                                                                    )}
                                                                    aria-pressed={
                                                                        v.pressed
                                                                    }
                                                                    onClick={
                                                                        v.pick
                                                                    }
                                                                >
                                                                    {moneyText(
                                                                        v.name,
                                                                    )}
                                                                </button>
                                                            </Fragment>
                                                        ),
                                                    )}
                                                </div>
                                                <span
                                                    style={css(
                                                        "font-size: 13px; color: #6B777D",
                                                    )}
                                                >
                                                    {moneyText(variantNote)}
                                                </span>
                                            </div>
                                        </>
                                    )}
                                    <div
                                        style={css(
                                            "display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; background: #FFFFFF; border-radius: 10px; padding: 8px 8px 8px 16px",
                                        )}
                                    >
                                        <span
                                            style={css(
                                                "font-size: 15px; font-weight: 600",
                                            )}
                                        >
                                            {moneyText(qtyQuestion)}
                                        </span>
                                        <div
                                            style={css(
                                                "display: flex; align-items: center; gap: 4px",
                                            )}
                                        >
                                            <button
                                                type="button"
                                                aria-label="Decrease"
                                                onClick={dec}
                                                style={css(
                                                    "width: 44px; height: 44px; border: 0; border-radius: 10px; background: #f8f9fa; color: #222E34; cursor: pointer; display: flex; align-items: center; justify-content: center",
                                                )}
                                            >
                                                <span className="booking-control-icon">−</span>
                                            </button>
                                            <span
                                                aria-live="polite"
                                                style={css(
                                                    "min-width: 40px; text-align: center; font-size: 17px; font-weight: 700",
                                                )}
                                            >
                                                {moneyText(qty)}
                                            </span>
                                            <button
                                                type="button"
                                                aria-label="Increase"
                                                onClick={inc}
                                                style={css(
                                                    "width: 44px; height: 44px; border: 0; border-radius: 10px; background: #f8f9fa; color: #222E34; cursor: pointer; display: flex; align-items: center; justify-content: center",
                                                )}
                                            >
                                                <span className="booking-control-icon">+</span>
                                            </button>
                                        </div>
                                    </div>
                                </section>
                                <section
                                    style={css(
                                        "background: #f8f9fa; border-radius: 16px; padding: 24px; display: flex; flex-direction: column; gap: 16px",
                                    )}
                                >
                                    <div
                                        style={css(
                                            "display: flex; align-items: center; justify-content: space-between; gap: 12px",
                                        )}
                                    >
                                        <div
                                            style={css(
                                                "display: flex; align-items: center; gap: 12px",
                                            )}
                                        >
                                            <span
                                                style={css(
                                                    "width: 28px; height: 28px; border-radius: 14px; background: #54C8E8; color: #222E34; font-weight: 700; font-size: 14px; display: flex; align-items: center; justify-content: center",
                                                )}
                                            >
                                                2
                                            </span>
                                            <h2
                                                style={css(
                                                    "margin: 0; font-size: 22px; font-weight: 700",
                                                )}
                                            >
                                                Pick a date
                                            </h2>
                                        </div>
                                        <div
                                            style={css(
                                                "display: flex; align-items: center; gap: 6px",
                                            )}
                                        >
                                            <button
                                                type="button"
                                                aria-label="Previous month"
                                                disabled={noPrev}
                                                onClick={prevMonth}
                                                style={css(prevStyle)}
                                            >
                                                <span className="booking-control-icon">‹</span>
                                            </button>
                                            <span
                                                style={css(
                                                    "min-width: 120px; text-align: center; font-size: 15px; font-weight: 600",
                                                )}
                                            >
                                                {moneyText(monthName)}
                                            </span>
                                            <button
                                                type="button"
                                                aria-label="Next month"
                                                disabled={noNext}
                                                onClick={nextMonth}
                                                style={css(nextStyle)}
                                            >
                                                <span className="booking-control-icon">›</span>
                                            </button>
                                        </div>
                                    </div>
                                    <div
                                        style={css(
                                            "display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px",
                                        )}
                                    >
                                        <span
                                            style={css(
                                                "font-size: 12px; font-weight: 600; color: #6B777D; text-align: center; padding: 2px 0",
                                            )}
                                        >
                                            Mon
                                        </span>
                                        <span
                                            style={css(
                                                "font-size: 12px; font-weight: 600; color: #6B777D; text-align: center; padding: 2px 0",
                                            )}
                                        >
                                            Tue
                                        </span>
                                        <span
                                            style={css(
                                                "font-size: 12px; font-weight: 600; color: #6B777D; text-align: center; padding: 2px 0",
                                            )}
                                        >
                                            Wed
                                        </span>
                                        <span
                                            style={css(
                                                "font-size: 12px; font-weight: 600; color: #6B777D; text-align: center; padding: 2px 0",
                                            )}
                                        >
                                            Thu
                                        </span>
                                        <span
                                            style={css(
                                                "font-size: 12px; font-weight: 600; color: #6B777D; text-align: center; padding: 2px 0",
                                            )}
                                        >
                                            Fri
                                        </span>
                                        <span
                                            style={css(
                                                "font-size: 12px; font-weight: 600; color: #6B777D; text-align: center; padding: 2px 0",
                                            )}
                                        >
                                            Sat
                                        </span>
                                        <span
                                            style={css(
                                                "font-size: 12px; font-weight: 600; color: #6B777D; text-align: center; padding: 2px 0",
                                            )}
                                        >
                                            Sun
                                        </span>
                                        {cells.map((c, index) => (
                                            <Fragment key={index}>
                                                {c.blank && (
                                                    <>
                                                        <span aria-hidden="true"></span>
                                                    </>
                                                )}
                                                {c.isDay && (
                                                    <>
                                                        <button
                                                            type="button"
                                                            style={css(c.style)}
                                                            aria-pressed={
                                                                c.pressed
                                                            }
                                                            aria-label={c.aria}
                                                            disabled={
                                                                c.disabled
                                                            }
                                                            onClick={c.pick}
                                                        >
                                                            {moneyText(c.num)}
                                                        </button>
                                                    </>
                                                )}
                                            </Fragment>
                                        ))}
                                    </div>
                                </section>
                                <section
                                    style={css(
                                        "background: #f8f9fa; border-radius: 16px; padding: 24px; display: flex; flex-direction: column; gap: 16px",
                                    )}
                                >
                                    <div
                                        style={css(
                                            "display: flex; align-items: center; gap: 12px",
                                        )}
                                    >
                                        <span
                                            style={css(
                                                "width: 28px; height: 28px; border-radius: 14px; background: #54C8E8; color: #222E34; font-weight: 700; font-size: 14px; display: flex; align-items: center; justify-content: center",
                                            )}
                                        >
                                            3
                                        </span>
                                        <h2
                                            style={css(
                                                "margin: 0; font-size: 22px; font-weight: 700",
                                            )}
                                        >
                                            Pick a time
                                        </h2>
                                    </div>
                                    {groups.map((g, index) => (
                                        <Fragment key={index}>
                                            <div
                                                style={css(
                                                    "display: flex; flex-direction: column; gap: 8px",
                                                )}
                                            >
                                                <span
                                                    style={css(
                                                        "font-size: 13px; font-weight: 600; color: #6B777D",
                                                    )}
                                                >
                                                    {moneyText(g.label)}
                                                </span>
                                                <div
                                                    style={css(
                                                        "display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px",
                                                    )}
                                                >
                                                    {g.slots.map((t, index) => (
                                                        <Fragment key={index}>
                                                            <button
                                                                type="button"
                                                                style={css(
                                                                    t.style,
                                                                )}
                                                                aria-pressed={
                                                                    t.pressed
                                                                }
                                                                disabled={
                                                                    t.disabled
                                                                }
                                                                onClick={t.pick}
                                                            >
                                                                <span>
                                                                    {moneyText(
                                                                        t.time,
                                                                    )}
                                                                </span>
                                                            </button>
                                                        </Fragment>
                                                    ))}
                                                </div>
                                            </div>
                                        </Fragment>
                                    ))}
                                </section>
                                <section className="booking-add-service">
                                    <h2>{editingId ? "Edit service" : "Add service to your cart"}</h2>
                                    <p>{sumProduct} · {sumDate} · {sumTime}</p>
                                    <p>{moneyText(sumQtyLine)} · <strong>{moneyText(total)}</strong></p>
                                    {!payDisabled && !["guests","people","kids","riders"].includes((PRODUCTS[state.cat]?.find(p => p.id === state.pid)?.variants?.[state.variant]?.unit || PRODUCTS[state.cat]?.find(p => p.id === state.pid)?.unit)) && (
                                        <label className="booking-field">Participants
                                            <input type="number" min="1" max="240" step="1" value={participants} placeholder={String(qty)} onChange={e=>setParticipants(e.target.value)} />
                                            <small>Enter the number of people taking part if different from equipment quantity.</small>
                                        </label>
                                    )}
                                    <label className="booking-field">Participant names (optional, one per line)
                                        <textarea rows={2} value={draftNames} onChange={e=>setDraftNames(e.target.value)} placeholder="Participant names" />
                                    </label>
                                    {resEligible && (
                                        <>
                                            <label
                                                style={css(
                                                    "display: flex; align-items: flex-start; gap: 12px; background: #FFFFFF; border-radius: 10px; padding: 14px 16px; cursor: pointer",
                                                )}
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={resident}
                                                    onChange={toggleRes}
                                                    style={css(
                                                        "width: 18px; height: 18px; margin: 2px 0 0; accent-color: #222E34; flex-shrink: 0",
                                                    )}
                                                />
                                                <span
                                                    style={css(
                                                        "display: flex; flex-direction: column; gap: 2px",
                                                    )}
                                                >
                                                    <span
                                                        style={css(
                                                            "font-size: 14px; font-weight: 600",
                                                        )}
                                                    >
                                                        I'm a UAE resident{" "}
                                                        <span
                                                            style={css(
                                                                "color: #FF9015",
                                                            )}
                                                        >
                                                            +10 min free
                                                        </span>
                                                    </span>
                                                    <span
                                                        style={css(
                                                            "font-size: 13px; color: #6B777D",
                                                        )}
                                                    >
                                                        Bring your Emirates ID
                                                        to check-in. Not valid
                                                        with other offers.
                                                    </span>
                                                </span>
                                            </label>
                                        </>
                                    )}
                                    {editingId && <button type="button" className="booking-cart-secondary" onClick={clearDraft}>Cancel edit</button>}
                                    <button type="button" className="booking-cart-primary" disabled={payDisabled || !cartReady || submitting} onClick={addService}>
                                        {editingId ? "Save service" : "Add to booking cart"}
                                    </button>
                                </section>
                                <section id="booking-checkout-details"
                                    style={css(
                                        "background: #f8f9fa; border-radius: 16px; padding: 24px; display: flex; flex-direction: column; gap: 16px",
                                    )}
                                >
                                    <div
                                        style={css(
                                            "display: flex; align-items: center; gap: 12px",
                                        )}
                                    >
                                        <span
                                            style={css(
                                                "width: 28px; height: 28px; border-radius: 14px; background: #54C8E8; color: #222E34; font-weight: 700; font-size: 14px; display: flex; align-items: center; justify-content: center",
                                            )}
                                        >
                                            4
                                        </span>
                                        <h2
                                            style={css(
                                                "margin: 0; font-size: 22px; font-weight: 700",
                                            )}
                                        >
                                            Your details
                                        </h2>
                                    </div>
                                    <div
                                        style={css(
                                            "display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px",
                                        )}
                                    >
                                        <div
                                            style={css(
                                                "display: flex; flex-direction: column; gap: 6px",
                                            )}
                                        >
                                            <label
                                                htmlFor="d-name"
                                                style={css(
                                                    "font-size: 13px; font-weight: 600",
                                                )}
                                            >
                                                Full name
                                            </label>
                                            <input
                                                id="d-name"
                                                type="text"
                                                autoComplete="name"
                                                placeholder="As on your ID"
                                                style={css(
                                                    "height: 48px; border: 1px solid #E3E8EB; border-radius: 10px; padding: 0 14px; font-size: 15px; font-family: inherit; color: #222E34; background: #FFFFFF",
                                                )}
                                                required
                                            />
                                        </div>
                                        <div
                                            style={css(
                                                "display: flex; flex-direction: column; gap: 6px",
                                            )}
                                        >
                                            <label
                                                htmlFor="d-phone"
                                                style={css(
                                                    "font-size: 13px; font-weight: 600",
                                                )}
                                            >
                                                Mobile (WhatsApp)
                                            </label>
                                            <input
                                                id="d-phone"
                                                type="tel"
                                                autoComplete="tel"
                                                placeholder="+971 50 000 0000"
                                                style={css(
                                                    "height: 48px; border: 1px solid #E3E8EB; border-radius: 10px; padding: 0 14px; font-size: 15px; font-family: inherit; color: #222E34; background: #FFFFFF",
                                                )}
                                                required
                                            />
                                        </div>
                                        <div
                                            style={css(
                                                "display: flex; flex-direction: column; gap: 6px",
                                            )}
                                        >
                                            <label
                                                htmlFor="d-email"
                                                style={css(
                                                    "font-size: 13px; font-weight: 600",
                                                )}
                                            >
                                                Email
                                            </label>
                                            <input
                                                id="d-email"
                                                type="email"
                                                autoComplete="email"
                                                placeholder="you@email.com"
                                                style={css(
                                                    "height: 48px; border: 1px solid #E3E8EB; border-radius: 10px; padding: 0 14px; font-size: 15px; font-family: inherit; color: #222E34; background: #FFFFFF",
                                                )}
                                                required
                                            />
                                        </div>
                                        <div
                                        style={{
                                            display: "flex",
                                            flexDirection: "column",
                                            gap: 6,
                                        }}
                                        >
                                        <label
                                            htmlFor="d-voucher"
                                            style={css("font-size: 13px; font-weight: 600")}
                                        >
                                            Voucher code
                                        </label>

                                        <div style={{ display: "flex", gap: 8 }}>
                                            <input
                                            id="d-voucher"
                                            type="text"
                                            value={voucher}
                                            maxLength={100}
                                            disabled={checkingVoucher}
                                            placeholder="Enter code"
                                            onChange={(e) => {
                                                setVoucher(e.target.value);
                                                setAppliedVoucher("");
                                                setVoucherMessage("");
                                                setDiscountPercent(0);
                                                }}
                                            style={css(
                                                "width: 100%; min-width: 0; height: 48px; border: 1px solid #E3E8EB; border-radius: 10px; padding: 0 14px; font-size: 15px; font-family: inherit; color: #222E34; background: #FFFFFF"
                                            )}
                                            />

                                            <button
                                            type="button"
                                            onClick={handleApplyVoucher}
                                            disabled={checkingVoucher || !!appliedVoucher}
                                            style={{
                                                height: 48,
                                                padding: "0 18px",
                                                border: "none",
                                                borderRadius: 10,
                                                background: appliedVoucher ? "#238636" : "#222E34",
                                                color: "#fff",
                                                fontSize: 14,
                                                fontWeight: 600,
                                                flexShrink: 0,
                                                cursor:
                                                checkingVoucher || appliedVoucher
                                                    ? "default"
                                                    : "pointer",
                                                opacity: checkingVoucher ? 0.7 : 1,
                                            }}
                                            >
                                            {checkingVoucher
                                                ? "Checking..."
                                                : appliedVoucher
                                                ? "Applied ✓"
                                                : "Apply"}
                                            </button>
                                        </div>

                                        {voucherMessage && (
                                            <small
                                            role="status"
                                            style={{
                                                fontSize: 12,
                                                fontWeight: 500,
                                                color: appliedVoucher ? "#238636" : "#dc2626",
                                            }}
                                            >
                                            {voucherMessage}
                                            </small>
                                        )}
                                        </div>
                                    </div>
                                    <label
                                        style={css(
                                            "display: flex; align-items: flex-start; gap: 10px; font-size: 13px; color: #6B777D",
                                        )}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={agreed}
                                            onChange={(e) =>
                                                setAgreed(e.target.checked)
                                            }
                                            required
                                            style={css(
                                                "width: 18px; height: 18px; margin: 1px 0 0; accent-color: #222E34; flex-shrink: 0",
                                            )}
                                        />
                                        <span>
                                        I agree to the{" "}
                                        <a
                                            href="/safety-rules"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            safety rules
                                        </a>{" "}
                                        and{" "}
                                        <a
                                            href="/booking-terms"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            booking terms
                                        </a>.
                                        </span>
                                    </label>
                                </section>
                            </div>
                            <aside className={"booking-aside booking-cart-panel" + (mobileOpen ? " booking-cart-open" : "")}>
                                <div className="booking-cart-heading">
                                    <h2>Your booking cart</h2>
                                    <button type="button" className="booking-cart-close" onClick={() => setMobileOpen(false)} aria-label="Close cart">×</button>
                                </div>
                                {!cartReady ? <p>Loading your cart…</p> : !lines.length ? <p className="booking-cart-empty">Choose an activity, date and time, then add it to your cart.</p> : (
                                    <div className="booking-cart-lines">
                                        {lines.map(line => (
                                            <article key={line.item.id} className="booking-cart-line">
                                                <div className="booking-cart-row"><strong>{line.title}</strong><strong>{moneyText(fmt(line.price))}</strong></div>
                                                <p>{line.date} · {line.time}</p>
                                                <p>{line.item.quantity} {line.unit} · {line.item.participants} participant{line.item.participants !== 1 ? "s" : ""}</p>
                                                <p>{line.location}</p>
                                                {!!line.item.resident && <p>UAE resident bonus: +10 min</p>}
                                                {!!names[line.item.id]?.length && <p>{names[line.item.id].length} participant name(s) added</p>}
                                                {!line.valid && <p className="booking-cart-invalid">Please edit or remove this service.</p>}
                                                <div className="booking-cart-actions">
                                                    <button type="button" disabled={submitting} onClick={() => editService(line.item)}>Edit</button>
                                                    <button type="button" disabled={submitting} onClick={() => removeService(line.item.id)}>Remove</button>
                                                </div>
                                            </article>
                                        ))}
                                    </div>
                                )}
                                <button type="button" className="booking-cart-secondary" onClick={() => { if (!editingId) clearDraft(); scrollToSelector(); }}>+ Add another service</button>
                                <div
                                    className="booking-cart-row"
                                    style={{ fontSize: 14 }}
                                    >
                                    <span>Subtotal</span>
                                    <strong>{moneyText(fmt(subtotal))}</strong>
                                    </div>

                                    {appliedVoucher && discountPercent > 0 && (
                                    <div
                                        className="booking-cart-row"
                                        style={{
                                        color: "#86efac",
                                        fontSize: 14,
                                        }}
                                    >
                                        <span>Voucher discount ({discountPercent}%)</span>

                                        <strong>
                                        - {moneyText(fmt(discountAmount))}
                                        </strong>
                                    </div>
                                    )}

                                    <div className="booking-cart-total">
                                    <span>Total</span>
                                    <strong>{moneyText(fmt(cartTotal))}</strong>
                                    </div>
                                {editingId && <p className="booking-cart-invalid">Save or cancel your edit before checkout.</p>}
                                <button type="button" className="booking-cart-primary" disabled={!cartReady || !lines.length || invalidItems || !!editingId || submitting} onClick={handlePay}>
                                    {submitting
                                    ? isFreeBooking
                                        ? "Confirming booking..."
                                        : "Redirecting to payment..."
                                    : isFreeBooking
                                        ? "Confirm booking"
                                        : <>Pay {moneyText(fmt(cartTotal))}</>
                                    }
                                </button>
                                <p className="booking-cart-empty">Apple Pay, Google Pay, Visa and Mastercard accepted through CCAvenue.</p>
                            </aside>
                            <div className="booking-cart-mobile-bar">
                                <div><strong>{cart.items.length} service{cart.items.length !== 1 ? "s" : ""}</strong><span>{moneyText(fmt(cartTotal))}</span></div>
                                <button type="button" className="booking-cart-primary" aria-expanded={mobileOpen} onClick={() => setMobileOpen(v=>!v)}>{mobileOpen ? "Close cart" : "Review cart"}</button>
                            </div>
                        </div>
                    </main>
                </div>
                {notice && (
                    <div role="status" className="booking-notice">
                        {notice}
                    </div>
                )}
            </div>
            <SiteFooter />
            <style jsx global>{`
 .ignite-booking *{box-sizing:border-box}
 .ignite-booking button{font-family:inherit;text-transform:none;letter-spacing:normal;line-height:1.3;box-shadow:none}
 .ignite-booking input{max-width:100%;min-width:0}
 .ignite-booking h1,.ignite-booking h2{color:inherit;letter-spacing:normal}
 .ignite-booking a{color:#0b6e8a;text-decoration:underline}
 .ignite-booking .booking-aside{top:var(--booking-sticky-top,100px)!important}
 .ignite-booking .booking-notice{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#222e34;color:white;padding:16px 24px;border-radius:10px;z-index:9999;max-width:90vw}
 @media(max-width:767px){.ignite-booking .booking-main{padding:30px 15px!important}.ignite-booking .booking-aside{position:static!important;flex-basis:100%!important}.ignite-booking section>div:first-child{flex-wrap:wrap}.ignite-booking section[style*="background: rgb(34"]>div{padding:35px 15px!important}}

 .ignite-booking #booking-service-selector,.ignite-booking #booking-checkout-details{scroll-margin-top:120px}
 .ignite-booking .booking-add-service{background:#f8f9fa;padding:24px;border-radius:16px;display:flex;flex-direction:column;gap:12px}
 .ignite-booking .booking-add-service h2{margin:0;font-size:20px}
 .ignite-booking .booking-add-service p{margin:0;color:#556369}
 .ignite-booking .booking-field{display:flex;flex-direction:column;gap:5px;font-size:14px;font-weight:600}
 .ignite-booking .booking-field input,.ignite-booking .booking-field textarea{border:1px solid #e3e8eb;border-radius:10px;padding:12px;background:white;color:#222e34;font:inherit;width:100%}
 .ignite-booking .booking-field small{font-weight:400;color:#647177}
 .ignite-booking .booking-cart-panel{flex:1 1 320px;min-width:0;position:sticky;top:var(--booking-sticky-top,100px);background:#222e34;color:white;border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:14px;max-height:calc(100dvh - var(--booking-sticky-top,100px) - 20px);overflow:auto}
 .ignite-booking .booking-cart-heading,.ignite-booking .booking-cart-row,.ignite-booking .booking-cart-total{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
 .ignite-booking .booking-cart-heading h2{font-size:22px;margin:0}
 .ignite-booking .booking-cart-lines{display:flex;flex-direction:column;gap:12px}
 .ignite-booking .booking-cart-line{padding:0 0 12px;border-bottom:1px solid #ffffff26}
 .ignite-booking .booking-cart-line p{margin:4px 0;color:#c3cdd1;font-size:13px;overflow-wrap:anywhere}
 .ignite-booking .booking-cart-actions{display:flex;gap:10px;margin-top:8px}
 .ignite-booking .booking-cart-actions button{background:transparent;border:0;color:#54c8e8;padding:5px 0;text-decoration:underline;cursor:pointer;font-size:13px}
 .ignite-booking .booking-cart-total{border-top:1px solid #ffffff26;padding-top:14px;align-items:center;font-size:16px}
 .ignite-booking .booking-cart-total strong{font-size:25px}
 .ignite-booking .booking-cart-primary,.ignite-booking .booking-cart-secondary{border:0;border-radius:10px;padding:14px 16px;font-size:15px;font-weight:700;cursor:pointer;min-height:44px;width:100%}
 .ignite-booking .booking-cart-primary{background:#ff9015;color:#222e34}
 .ignite-booking .booking-cart-secondary{background:transparent;border:1px solid currentColor;color:inherit}
 .ignite-booking .booking-cart-primary:disabled,.ignite-booking .booking-cart-secondary:disabled{opacity:.45;cursor:not-allowed}
 .ignite-booking .booking-cart-empty{margin:0;color:#b9c5ca;font-size:13px}
 .ignite-booking .booking-cart-invalid{color:#ffd3a2!important;font-size:13px;margin:0}
 .ignite-booking .booking-cart-mobile-bar,.ignite-booking .booking-cart-close{display:none}
 @media(max-width:1000px){
   .ignite-booking .booking-main{padding-bottom:105px!important}
   .ignite-booking .booking-cart-panel{display:none}
   .ignite-booking .booking-cart-panel.booking-cart-open{display:flex!important;position:fixed!important;top:auto!important;left:10px;right:10px;bottom:82px;max-height:calc(100dvh - 110px);z-index:9001;box-shadow:0 8px 40px #0005}
   .ignite-booking .booking-cart-mobile-bar{position:fixed;bottom:0;left:0;right:0;padding:10px 16px max(80px,env(safe-area-inset-bottom));background:#222e34;color:white;display:flex;align-items:center;justify-content:space-between;gap:12px;z-index:9002;box-shadow:0 -3px 18px #0002}
   .ignite-booking .booking-cart-mobile-bar>div{display:flex;flex-direction:column;gap:2px}
   .ignite-booking .booking-cart-mobile-bar button{width:auto}
   .ignite-booking .booking-cart-close{display:block;background:transparent;color:white;border:0;padding:0;font-size:28px;cursor:pointer}
   .ignite-booking .booking-notice{bottom:90px!important}
 }

 .booking-control-icon {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  font-family: Arial, sans-serif !important;
  font-size: 24px !important;
  font-weight: 600;
  line-height: 1 !important;
  color: #222e34 !important;
  visibility: visible !important;
  opacity: 1 !important;
  flex-shrink: 0;
}

button[aria-label="Previous month"] .booking-control-icon,
button[aria-label="Next month"] .booking-control-icon {
  font-size: 28px !important;
}

button:disabled .booking-control-icon {
  opacity: 0.4 !important;
}
 `}</style>
        </>
    );
}
