import {
    m as e
} from "./App-CHVCvLfn.js";
var t = e(`chevron-down`, [
        [`path`, {
            d: `m6 9 6 6 6-6`,
            key: `qrunsl`
        }]
    ]),
    n = e(`chevron-up`, [
        [`path`, {
            d: `m18 15-6-6-6 6`,
            key: `153udz`
        }]
    ]),
    r = e(`rotate-ccw`, [
        [`path`, {
            d: `M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,
            key: `1357e3`
        }],
        [`path`, {
            d: `M3 3v5h5`,
            key: `1xhq8a`
        }]
    ]),
    i = {
        plush_cat: {
            kind: `decor`
        },
        plush_duck: {
            kind: `decor`
        },
        plush_turtle: {
            kind: `decor`
        },
        plush_gull: {
            kind: `decor`
        },
        plush_fish: {
            kind: `decor`
        },
        giant_cat: {
            kind: `decor`
        },
        giant_duck: {
            kind: `decor`
        },
        giant_turtle: {
            kind: `decor`
        },
        giant_gull: {
            kind: `decor`
        },
        giant_fish: {
            kind: `decor`
        }
    },
    a = {
        "hat:jester": {
            kind: `wearable`
        },
        "scarf:jester": {
            kind: `wearable`
        },
        "top:jester": {
            kind: `wearable`
        },
        "pants:jester": {
            kind: `wearable`
        }
    },
    o = {
        "hat:lake_beanie": {
            kind: `wearable`
        },
        harbor_lantern: {
            kind: `decor`
        },
        golden_duck_trophy: {
            kind: `decor`
        },
        ship_wheel: {
            kind: `decor`
        },
        ...i,
        ...a,
        "pet:reindeer": {
            kind: `pet`
        },
        "scarf:lights": {
            kind: `wearable`
        }
    },
    s = Object.keys(o),
    c = e => typeof e == `string` && Object.hasOwn(o, e),
    l = s.filter(e => o[e].kind === `decor`),
    u = Object.keys(a),
    d = [...Object.keys(i), ...u],
    f = d.filter(e => e.startsWith(`giant_`)),
    p = e => d.includes(e),
    m = e => `giant_${e}`;
export {
    p as a, n as c, m as i, t as l, u as n, c as o, l as r, r as s, f as t
};