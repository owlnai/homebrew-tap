import {
    C as e,
    E as t,
    h as n
} from "./index-DVIvpw4x.js";
import {
    A as r,
    B as i,
    Bt as a,
    Ct as o,
    D as s,
    Dn as c,
    En as l,
    F as u,
    Ft as d,
    Ht as f,
    I as p,
    It as m,
    J as ee,
    L as te,
    Q as ne,
    Qt as re,
    R as ie,
    Rt as h,
    St as ae,
    Tn as oe,
    V as se,
    Wt as ce,
    Y as le,
    a as ue,
    bt as de,
    c as fe,
    hn as pe,
    i as me,
    kt as he,
    nn as ge,
    nt as _e,
    o as ve,
    ot as ye,
    qt as be,
    r as g,
    rn as xe,
    t as Se,
    un as Ce,
    vt as we,
    wn as Te,
    wt as Ee,
    y as et,
    zt as tt
} from "./useAvatarLook-BoFWHE3p.js";
import {
    $ as nt,
    $n as rt,
    B as it,
    Br as at,
    Bt as ot,
    C as st,
    Cr as ct,
    Ct as lt,
    Dn as ut,
    Dt as dt,
    En as ft,
    F as pt,
    Fn as _,
    Ft as mt,
    Gr as ht,
    Gt as gt,
    H as _t,
    Hr as vt,
    Ht as v,
    I as yt,
    It as bt,
    J as xt,
    Jt as y,
    Kr as St,
    Kt as b,
    L as Ct,
    Lt as wt,
    M as Tt,
    Mn as Et,
    Nr as en,
    On as tn,
    Or as nn,
    Ot as rn,
    P as an,
    Pn as on,
    Pr as sn,
    Pt as cn,
    Qt as ln,
    R as un,
    Rt as dn,
    Sn as fn,
    Sr as pn,
    St as mn,
    Tn as hn,
    Tr as gn,
    Tt as _n,
    U as vn,
    Ut as x,
    V as yn,
    Vt as bn,
    W as xn,
    Wt as Sn,
    Xt as Cn,
    Yt as wn,
    Zt as Tn,
    _n as En,
    _r as er,
    _t as tr,
    an as S,
    ar as nr,
    at as rr,
    bn as ir,
    br as ar,
    cr as or,
    ct as C,
    dn as sr,
    dr as cr,
    dt as lr,
    en as ur,
    er as dr,
    et as fr,
    fn as pr,
    fr as mr,
    ft as hr,
    gn as gr,
    gr as _r,
    gt as vr,
    hn as w,
    hr as yr,
    ht as br,
    ir as xr,
    it as Sr,
    jr as T,
    jt as Cr,
    kn as wr,
    ln as Tr,
    lt as Er,
    mr as ei,
    nn as E,
    nt as ti,
    on as ni,
    ot as ri,
    pn as ii,
    pr as ai,
    pt as oi,
    qt as D,
    rn as si,
    rr as ci,
    rt as li,
    sn as ui,
    st as di,
    tr as fi,
    tt as pi,
    un as mi,
    ur as hi,
    ut as O,
    vt as gi,
    w as _i,
    wn as vi,
    wt as yi,
    xn as k,
    xr as bi,
    xt as xi,
    y as A,
    yr as Si,
    yt as Ci,
    z as j,
    zr as wi,
    zt as Ti
} from "./clock-CE7Y6ORZ.js";
var M = t(e(), 1),
    Ei = [4, 7, 12, 16, 56],
    ea = [
        [0, 1, 3, 0, 2, 1, 0, 4, 3, 1, 2, 0],
        [3, 0, 2, 1, 0, 4, 1, 2, 0, 3, 0, 1],
        [1, 0, 3, 2, 0, 1, 4, 0, 2, 1, 0, 3]
    ],
    ta = [1, 0, -1],
    na = ta.length,
    ra = 2 * Math.PI / ea[0].length;

function ia(e) {
    if (e.length !== ea.length || ea.some((t, n) => !Number.isInteger(e[n]) || e[n] < 0 || e[n] >= t.length)) throw RangeError(`Invalid stops`);
    let t = ta.map(t => {
        let n = ea.map((n, r) => n[(e[r] + t + n.length) % n.length]),
            [r, i, a] = n;
        return {
            row: t,
            cells: n,
            paid: r === i && i === a ? Ei[r] : +(r === i || i === a || r === a)
        }
    });
    return {
        stops: [...e],
        lines: t,
        payout: t.reduce((e, t) => e + t.paid, 0)
    }
}
var aa = [`cat`, `duck`, `turtle`, `gull`, `fish`],
    oa = {
        x: -.375,
        z: .246
    },
    sa = {
        x: .406,
        z: .267
    },
    ca = .118,
    la = .9;

function ua() {
    return [
        [-.384, -.247, 3, .42, -.19],
        [-.133, -.236, 0, -.28, .2],
        [.12, -.245, 4, .28, -.11],
        [.376, -.227, 1, -.47, .24],
        [-.36, -.012, 1, .38, -.16],
        [-.104, .011, 2, .15, .08],
        [.155, -.008, 0, -.3, -.24],
        [.39, .025, 3, -.4, .15],
        [-.102, .242, 0, .24, .14],
        [.145, .227, 1, -.18, .15],
        [.39, .249, 2, -.44, -.16]
    ].map(([e, t, n, r, i], a) => ({
        id: a,
        kind: aa[n],
        x: e,
        z: t,
        yaw: r,
        tilt: i
    }))
}

function da(e, t) {
    let n, r = ca;
    for (let i of t) {
        let t = Math.hypot(e.x - i.x, e.z - i.z);
        t < r && (n = i, r = t)
    }
    return {
        target: n,
        chance: la * (1 - r / ca)
    }
}
var fa = [8, 0, 2, 1, 3, 0, 5, 1, 2, 0, 3, 1],
    pa = Math.PI * 2 / fa.length;
1 / fa.length;
var ma = (e, t = 0, n = 1) => Math.max(t, Math.min(n, e));

function ha(e, t, n = 5) {
    let r = 2 * Math.PI;
    return t + r * (n + Math.ceil((e - t) / r))
}

function ga(e) {
    if (!Number.isFinite(e) || e < 0) throw RangeError(`invalidHold`);
    let t = ma(e / 900),
        n = 1 - Math.abs((Math.max(0, e) + 150) % 2400 / 1200 - 1),
        r = 1 - (2 * n - 1) ** 2,
        i = 100 * t * (.16 + .84 * r ** 3),
        a = i >= 98,
        o = a ? 100 : Math.round(i);
    return {
        force: t,
        needle: n,
        score: o,
        bell: a,
        prize: a ? 5 : +(o >= 60)
    }
}
var _a = [`roulette`, `blackjack`, `slot`, `claw`, `wheel`, `toss`, `striker`],
    va = e => _a.includes(e),
    ya = e => Math.round(e * 1e3) / 1e3,
    ba = e => e.map(({
        x: e,
        y: t,
        z: n,
        tilt: r,
        yaw: i,
        roll: a,
        down: o
    }) => [ya(e), ya(t), ya(n), ya(r), ya(i), ya(a), +!!o]),
    xa = ({
        cans: e,
        throws: t
    }) => ({
        throws: t,
        cans: e.map(([e, t, n, r, i, a, o]) => ({
            x: e,
            y: t,
            z: n,
            tilt: r,
            yaw: i,
            roll: a,
            down: o === 1,
            vx: 0,
            vy: 0,
            vz: 0
        }))
    }),
    Sa = ({
        x: e,
        y: t,
        power: n
    }) => ({
        x: e,
        y: t,
        power: n
    }),
    Ca = (e, t) => Array.from({
        length: 3
    }, (n, r) => {
        let i = e ? .[r];
        return i ? {
            kind: i[0],
            since: t - i[1]
        } : null
    }),
    wa = (e, t) => e && {
        u: e.u,
        beds: e.b.map(e => e && {
            crop: e[0],
            at: t - e[1]
        }),
        herd: Ca(e.h, t)
    },
    Ta = (e, t) => Array.from({
        length: mi
    }, (n, r) => wa(e[r] ? ? null, t)),
    Ea = [`island`, `lluvia_en_el_tejado`, `sobremesa`, `codigo_de_madrugada`, `fiesta_en_casa`, `none`],
    eo = 45e3,
    to = 3e5,
    no = {
        x: 6.4,
        z: 34.9,
        h: -.6
    },
    ro = 1.15,
    io = e => {
        for (let t of e)
            if (t.pose === `drive`) return t;
        return null
    },
    ao = ({
        m: e
    }, t, n) => e === `idle` && n - t >= 3e4,
    oo = .3,
    so = 30,
    co = (e, t) => Math.atan2(Math.sin(t - e), Math.cos(t - e));

function lo(e, t, n) {
    let r = xd[e.m] * Math.min(t, so),
        i = Math.ceil(r / oo),
        a = Math.sin(e.h) * r / i,
        o = Math.cos(e.h) * r / i,
        s = e.m === `drive` ? ro : void 0;
    for (let t = 0; t < i; t++) {
        let [t, r] = n(e.x + a, e.z + o, s), i = Math.abs(t - e.x) + Math.abs(r - e.z) < 1e-4;
        if (e.x = t, e.z = r, i) return
    }
}
var uo = 80,
    fo = .12,
    po = .6,
    mo = 250,
    ho = 16,
    go = 1.2,
    _o = .06,
    vo = class {
        resolve;
        predicted;
        reportedAt = -1 / 0;
        last;
        velocity = {
            x: 0,
            z: 0
        };
        constructor(e, t, n) {
            this.resolve = n, this.predicted = { ...e
            }, this.last = {
                x: e.x,
                z: e.z,
                at: t
            }
        }
        update(e, t) {
            lo(this.predicted, Math.max(0, e - this.last.at) / 1e3, this.resolve);
            let n = t.x - this.last.x,
                r = t.z - this.last.z,
                i = Math.hypot(n, r) < .002,
                a = (e - this.last.at) / 1e3;
            if (a > 0) {
                let e = Math.hypot(n, r) / a > xd.run * 1.5;
                this.velocity = e ? {
                    x: 0,
                    z: 0
                } : {
                    x: n / a,
                    z: r / a
                }
            }
            if (this.last = {
                    x: t.x,
                    z: t.z,
                    at: e
                }, e - this.reportedAt < uo) return null;
            let o = Math.hypot(t.x - this.predicted.x, t.z - this.predicted.z),
                s = t.m === `idle` ? i && o > _o : o > go,
                c = Math.abs(co(this.predicted.h, t.h)),
                l = c > po || c > fo && e - this.reportedAt >= mo;
            if (t.m === this.predicted.m && !l && !s) return null;
            if (t.m !== `idle` || i || !this.velocity.x && !this.velocity.z) return this.report(e, t);
            let [u, d] = this.resolve(t.x + this.velocity.x / ho, t.z + this.velocity.z / ho);
            return this.report(e, { ...t,
                x: u,
                z: d
            })
        }
        report(e, t) {
            let n = e => Math.round(e * 1e3) / 1e3;
            return this.predicted = {
                x: n(t.x),
                z: n(t.z),
                h: n(t.h),
                m: t.m
            }, this.reportedAt = e, { ...this.predicted
            }
        }
    },
    yo = {
        range: 14,
        toss: 9,
        cone: Math.PI / 6,
        release: .46,
        cooldownMs: 1300,
        burst: 2,
        perSecond: 1 / 1.2
    },
    bo = e => e !== null && !wd(e),
    xo = e => Math.round(e * 100) / 100 + 0,
    So = e => .35 + e * .06;

function Co(e, t, n) {
    let {
        x: r,
        z: i,
        h: a
    } = e, o = null, s = 1 / 0;
    for (let {
            id: e,
            pose: c,
            target: l
        } of t) {
        if (bo(c)) continue;
        let t = Math.hypot(l.x - r, l.z - i),
            u = Math.abs(co(a, Math.atan2(l.x - r, l.z - i))),
            d = t + u * 5;
        if (t < .9 || t > yo.range || u > yo.cone || d >= s) continue;
        let f = { ...l
        };
        lo(f, yo.release + So(t), n), Math.hypot(f.x - r, f.z - i) > yo.range - .1 || (o = {
            id: e,
            x: f.x,
            z: f.z
        }, s = d)
    }
    return {
        x: xo(r),
        z: xo(i),
        hit: o ? .id ? ? null,
        tx: xo(o ? .x ? ? r + Math.sin(a) * yo.toss),
        tz: xo(o ? .z ? ? i + Math.cos(a) * yo.toss)
    }
}
var N = {
        x: 120.8,
        z: -13.4,
        yaw: 45 * Math.PI / 180,
        halfX: 5.5,
        halfZ: 4.5,
        door: 1.3
    },
    wo = (e, t) => e > 100 && t < 10 && gt(N, e, t),
    To = (e, t) => wo(e, t) ? ot : 0,
    Eo = (e, t) => v(N, e, t),
    P = {
        left: .2,
        middle: 2.77,
        right: N.halfX - .16,
        front: -1.15,
        doors: [
            [.5, 2.67],
            [3.07, 5.24]
        ]
    },
    es = [0, 1];

function ts(e, t) {
    if (!wo(e, t)) return null;
    let [n, r] = ni(N, e, t);
    return r >= P.front || n <= P.left ? null : n < P.middle ? 0 : 1
}
var ns = {
        width: 2.4,
        height: 1.6,
        middle: 2
    },
    rs = 1.15;

function is(e, t, n, r, i) {
    let a = e => n === `back` ? v(t, -r, -e) : n === `right` ? v(t, e, -r) : v(t, -e, r),
        [o, s] = a(i),
        [c, l] = a(i + rs),
        u = Math.atan2(c - o, l - s);
    return {
        island: e,
        x: o,
        z: s,
        yaw: u,
        spot: {
            x: c,
            z: l,
            h: u > 0 ? u - Math.PI : u + Math.PI
        }
    }
}
var as = { ...w,
        yaw: 0
    },
    os = {
        town_left: is(null, vn, `left`, 0, 4.1),
        town_right: is(null, vn, `right`, 0, 4.1),
        town_back: is(null, vn, `back`, 0, 3),
        station_back: is(`east`, N, `back`, .5, 4.66),
        station_right: is(`east`, N, `right`, -3.2, 5.66),
        cafe_back: is(`hub`, x, `back`, 0, 5.16),
        cafe_right: is(`hub`, x, `right`, .8, 6.56),
        cowork_right: is(`hub`, b, `right`, 2.6, 7.36),
        hall_back: is(`hub`, y, `back`, 0, 7.66),
        museum_back: is(`hub`, E, `back`, 0, 8.16),
        gallery_back: is(`hub`, D, `back`, 0, 6.66),
        barn_back: is(`farm`, as, `back`, 0, 4.77)
    },
    ss = Object.keys(os),
    cs = 1.6;

function ls(e, t, n = cs) {
    let r = null,
        i = n;
    for (let n of ss) {
        let {
            spot: a
        } = os[n], o = Math.hypot(a.x - e, a.z - t);
        o < i && ([r, i] = [n, o])
    }
    return r
}
var us = {
        price: 25,
        ms: 6e5,
        wait: .5,
        fight: .6
    },
    ds = 45e3,
    fs = [`isla`, `crown`, `fish`, `flake`, `libre`, `cat`, `wave`, `star`],
    ps = {
        dealer: `offer_dust`,
        vandal: `spray`
    },
    ms = e => e === ps.dealer || e === ps.vandal,
    hs = {
        hat: `police`,
        hatColor: `navy`,
        scarf: `police`,
        scarfColor: `navy`,
        top: `police`,
        topColor: `navy`,
        topAccent: `mustard`,
        pants: `police`,
        pantsColor: `navy`,
        shoesColor: `ink`,
        gloves: `bare`,
        glovesColor: `navy`
    },
    gs = {
        hat: `seer`,
        hatColor: `crimson`,
        scarf: `seer`,
        scarfColor: `navy`,
        top: `seer`,
        topColor: `plum`,
        topAccent: `mustard`,
        pants: `seer`,
        pantsColor: `plum`,
        shoesColor: `mustard`,
        gloves: `bare`,
        glovesColor: `plum`
    },
    _s = [{
        trade: `police`,
        words: [`policia`, `policias`, `poli`, `police`, `policeman`, `policewoman`, `cop`, `sheriff`, `sherif`, `comisario`, `comisaria`, `guardia`],
        wears: hs
    }, {
        trade: `seer`,
        words: [`pitonisa`, `pitoniso`, `vidente`, `adivina`, `adivino`, `tarotista`, `tarot`, `echadora`, `echador`, `seer`, `fortune`],
        wears: gs
    }, {
        trade: `mayor`,
        words: [`alcalde`, `alcaldesa`, `mayor`, `mayoress`],
        wears: {
            hat: `mayor`,
            hatColor: `ink`,
            scarf: `mayor`,
            scarfColor: `crimson`,
            top: `mayor`,
            topColor: `ink`,
            topAccent: `crimson`,
            pants: `mayor`,
            pantsColor: `ink`,
            shoesColor: `ink`,
            gloves: `bare`,
            glovesColor: `ink`
        }
    }, {
        trade: `santa`,
        words: [`santa`, `claus`, `noel`],
        wears: {
            hat: `noel`,
            hatColor: `crimson`,
            scarf: `noel`,
            scarfColor: `crimson`,
            top: `noel`,
            topColor: `crimson`,
            topAccent: `snow`,
            pants: `noel`,
            pantsColor: `crimson`,
            shoesColor: `ink`,
            gloves: `mittens`,
            glovesColor: `snow`,
            beard: `none`
        }
    }],
    vs = e => e.normalize(`NFD`).replace(/\p{M}/gu, ``).toLowerCase().split(/[^\p{L}]+/u),
    ys = e => {
        if (!e) return;
        let t = vs(e);
        return _s.find(({
            words: e
        }) => t.some(t => e.includes(t)))
    },
    bs = e => ys(e) ? .trade ? ? null,
    xs = e => bs(e) === `police`,
    Ss = e => bs(e) === `santa`,
    Cs = e => ys(e) ? .wears ? ? null;

function ws(e, t) {
    let n = Cs(t);
    return n ? { ...e,
        ...n
    } : e
}

function Ts(e, t) {
    let n = Cs(t) && ht(e);
    return n ? St(ws(n, t)) : e
}
var Es = e => Cs(e) === gs,
    ec = [`hug`, `five`, `rose`, `fine`, `cuff`, `gift`],
    tc = {
        hug: `offer_hug`,
        five: `offer_five`,
        rose: `offer_rose`,
        fine: `offer_fine`,
        cuff: `offer_cuffs`,
        gift: `offer_gift`
    },
    nc = 3e4,
    rc = e => e === `fine` || e === `cuff`,
    ic = (e, t) => e === `gift` ? Ss(t) : !rc(e) || xs(t),
    ac = [`1`, `2`, `3`, `4`, `5`, `6`],
    oc = e => `h${e}`,
    sc = e => function(e) {
        let t = Number(/^h(\d{1,3})$/.exec(e) ? .[1] ? ? NaN);
        return t < 60 && oc(t) === e ? t : null
    }(e) !== null,
    cc = .62,
    lc = 1.3,
    uc = [100, 38, 0, -38, -100].map(e => e * Math.PI / 180);

function dc(e, t) {
    let n = uc[e];
    return [Math.sign(Math.round(n * 100)) * cc + t * Math.sin(n), t * Math.cos(n)]
}
var fc = e => uc[e] + Math.PI,
    pc = uc.length,
    mc = .36,
    hc = .6,
    gc = {
        z: -.12,
        step: .205
    },
    _c = .86,
    vc = .56,
    yc = -1.24,
    bc = [1, 2],
    xc = 100,
    Sc = e => xc + e,
    Cc = e => e >= xc ? e - xc : null,
    wc = e => bc.includes(e),
    Tc = e => wc(e) || Number.isInteger(e) && e >= xc && e < xc + 60,
    Ec = e => ({
        table: bc[Math.floor(e / pc)],
        place: e % pc
    }),
    el = `poker`,
    tl = e => e === 1 ? el : `${el}-${e}`;

function nl(e) {
    let t = e === `poker` ? 1 : Number(/^poker-(\d{1,3})$/.exec(e) ? .[1]);
    return Tc(t) && tl(t) === e ? t : null
}
var rl = `roulette`,
    il = e => `table-${e}`,
    al = 3e4,
    ol = 12288,
    sl = `#fffdf4.#f4e3bf.#c3c9cc.#87909a.#4b5261.#22202b.#4a2d1f.#7d4e2d.#b97f4b.#f3c29a.#cf8f63.#f7a8b8.#e2557f.#d3313b.#8c1f35.#ef6a32.#f79b34.#ffd24a.#fff2a0.#b7d94c.#62ad3f.#2f7a45.#1d4a3a.#1f8f8a.#6fd6cf.#bfe8f7.#6fb7ec.#3a76d0.#27417f.#4b2f74.#8551b5.#c39ae6`.split(`.`),
    cl = () => new Uint8Array(ol),
    ll = e => e.every(e => e === 0),
    ul = 0,
    dl = 1,
    fl = ol * 5 / 8,
    pl = 7,
    ml = 263;

function hl(e) {
    let t = [dl];
    for (let n = 0; n < ol;) {
        let r = e[n],
            i = 1;
        for (; i < ml && n + i < 12288 && e[n + i] === r;) i++;
        i <= pl ? t.push(r << 3 | i - 1) : t.push(r << 3 | pl, i - pl - 1), n += i
    }
    return t
}

function gl(e) {
    let t = [ul],
        n = 0,
        r = 0;
    for (let i of e) n = n << 5 | i, (r += 5) >= 8 && (r -= 8, t.push(n >> r & 255), n &= (1 << r) - 1);
    return t
}

function _l(e) {
    let t = hl(e),
        n = t.length <= fl ? t : gl(e),
        r = ``;
    for (let e of n) r += String.fromCharCode(e);
    return btoa(r)
}

function vl(e) {
    if (typeof e != `string` || !e || e.length > 10244) return null;
    let t;
    try {
        t = atob(e)
    } catch {
        return null
    }
    let n = cl(),
        r = 0;
    if (t.charCodeAt(0) === dl) {
        for (let e = 1; e < t.length; e++) {
            let i = t.charCodeAt(e),
                a = i & 7;
            if (a === pl && ++e >= t.length) return null;
            let o = a === pl ? t.charCodeAt(e) + pl + 1 : a + 1;
            if (r + o > 12288) return null;
            n.fill(i >> 3, r, r += o)
        }
        return r === 12288 ? n : null
    }
    if (t.charCodeAt(0) !== ul || t.length !== 7681) return null;
    let i = 0,
        a = 0;
    for (let e = 1; e < t.length; e++)
        for (i = i << 8 | t.charCodeAt(e), a += 8; a >= 5;) a -= 5, n[r++] = i >> a & 31, i &= (1 << a) - 1;
    return n
}
var yl = {
        bed: {
            fit: `floor`,
            price: 320
        },
        sofa: {
            fit: `floor`,
            price: 260
        },
        bookshelf: {
            fit: `floor`,
            price: 180
        },
        dev_desk: {
            fit: `floor`,
            price: 380
        },
        kitchen: {
            fit: `floor`,
            price: 340
        },
        aquarium: {
            fit: `floor`,
            price: 420
        },
        wardrobe: {
            fit: `floor`,
            price: 160
        },
        armchair: {
            fit: `floor`,
            price: 140
        },
        jukebox: {
            fit: `floor`,
            price: 480
        },
        piano: {
            fit: `floor`,
            price: 700
        },
        drum_kit: {
            fit: `floor`,
            price: 360
        },
        tv_console: {
            fit: `floor`,
            price: 420
        },
        hammock: {
            fit: `floor`,
            price: 230
        },
        round_table: {
            fit: `middle`,
            price: 200
        },
        coffee_table: {
            fit: `middle`,
            price: 150
        },
        poker_table: {
            fit: `middle`,
            price: 900
        },
        pool_table: {
            fit: `middle`,
            price: 950
        },
        foosball: {
            fit: `middle`,
            price: 380
        },
        dj_booth: {
            fit: `floor`,
            price: 650
        },
        potted_plant: {
            fit: `small`,
            price: 60
        },
        floor_lamp: {
            fit: `small`,
            price: 90
        },
        guitar: {
            fit: `small`,
            price: 130
        },
        globe: {
            fit: `small`,
            price: 110
        },
        server_rack: {
            fit: `small`,
            price: 300
        },
        log_basket: {
            fit: `small`,
            price: 50
        },
        disco_ball: {
            fit: `small`,
            price: 350
        },
        disco_speaker: {
            fit: `small`,
            price: 180
        },
        arcade_cabinet: {
            fit: `small`,
            price: 450
        },
        robot_butler: {
            fit: `small`,
            price: 500
        },
        printer_3d: {
            fit: `small`,
            price: 320
        },
        grandfather_clock: {
            fit: `small`,
            price: 260
        },
        telescope: {
            fit: `small`,
            price: 240
        },
        gramophone: {
            fit: `small`,
            price: 170
        },
        cat_tree: {
            fit: `small`,
            price: 140
        },
        bonsai: {
            fit: `small`,
            price: 120
        },
        lava_lamp: {
            fit: `small`,
            price: 95
        },
        bean_bag: {
            fit: `small`,
            price: 90
        },
        mountain_painting: {
            fit: `wall`,
            price: 80
        },
        cuckoo_clock: {
            fit: `wall`,
            price: 140
        },
        wall_shelf: {
            fit: `wall`,
            price: 70
        },
        fish_plaque: {
            fit: `wall`,
            price: 220
        },
        neon_sign: {
            fit: `wall`,
            price: 280
        },
        disco_lights: {
            fit: `wall`,
            price: 240
        },
        ship_wheel: {
            fit: `wall`,
            price: 130
        },
        dartboard: {
            fit: `wall`,
            price: 110
        },
        hanging_plants: {
            fit: `wall`,
            price: 75
        },
        string_lights: {
            fit: `wall`,
            price: 60
        },
        round_rug: {
            fit: `rug`,
            price: 70
        },
        woven_rug: {
            fit: `rug`,
            price: 90
        },
        snowflake_rug: {
            fit: `rug`,
            price: 120
        },
        disco_floor: {
            fit: `rug`,
            price: 400
        },
        fish_rug: {
            fit: `rug`,
            price: 130
        },
        pixel_rug: {
            fit: `rug`,
            price: 110
        },
        patchwork_rug: {
            fit: `rug`,
            price: 65
        },
        leaf_rug: {
            fit: `rug`,
            price: 80
        },
        donut_rug: {
            fit: `rug`,
            price: 90
        },
        cat_rug: {
            fit: `rug`,
            price: 105
        },
        sun_rug: {
            fit: `rug`,
            price: 115
        },
        rainbow_rug: {
            fit: `rug`,
            price: 120
        },
        pizza_rug: {
            fit: `rug`,
            price: 125
        },
        cow_rug: {
            fit: `rug`,
            price: 135
        },
        terminal_rug: {
            fit: `rug`,
            price: 140
        },
        vinyl_rug: {
            fit: `rug`,
            price: 145
        },
        road_rug: {
            fit: `rug`,
            price: 150
        },
        keyboard_rug: {
            fit: `rug`,
            price: 180
        },
        pond_rug: {
            fit: `rug`,
            price: 220
        },
        galaxy_rug: {
            fit: `rug`,
            price: 260
        },
        persian_rug: {
            fit: `rug`,
            price: 360
        },
        bathtub: {
            fit: `floor`,
            with: `bath`
        },
        toilet: {
            fit: `small`,
            with: `bath`
        },
        washbasin: {
            fit: `floor`,
            with: `bath`
        },
        towel_rack: {
            fit: `wall`,
            price: 70
        },
        bath_mat: {
            fit: `rug`,
            price: 60
        },
        duck_rug: {
            fit: `rug`,
            price: 55
        },
        sauna: {
            fit: `floor`,
            price: 750
        },
        shower: {
            fit: `floor`,
            price: 340
        },
        washing_machine: {
            fit: `small`,
            price: 230
        },
        laundry_basket: {
            fit: `small`,
            price: 55
        },
        porthole_mirror: {
            fit: `wall`,
            price: 120
        },
        sink_counter: {
            fit: `floor`,
            with: `kitchen`
        },
        fridge: {
            fit: `small`,
            with: `kitchen`
        },
        kitchen_island: {
            fit: `middle`,
            price: 240
        },
        coffee_bar: {
            fit: `floor`,
            price: 280
        },
        pan_rack: {
            fit: `wall`,
            price: 110
        },
        pizza_oven: {
            fit: `floor`,
            price: 480
        },
        vending_machine: {
            fit: `small`,
            price: 460
        },
        popcorn_cart: {
            fit: `small`,
            price: 270
        },
        cat_clock: {
            fit: `wall`,
            price: 115
        },
        checkered_rug: {
            fit: `rug`,
            price: 75
        },
        simple_bed: {
            fit: `floor`,
            with: `bedroom`
        },
        nightstand: {
            fit: `small`,
            price: 80
        },
        dresser: {
            fit: `floor`,
            price: 200
        },
        canopy_bed: {
            fit: `floor`,
            price: 620
        },
        vanity: {
            fit: `floor`,
            price: 280
        },
        giant_teddy: {
            fit: `small`,
            price: 150
        },
        dreamcatcher: {
            fit: `wall`,
            price: 85
        },
        moon_rug: {
            fit: `rug`,
            price: 95
        }
    },
    bl = Object.keys(yl),
    xl = e => typeof e == `string` && Object.hasOwn(yl, e),
    Sl = e => `price` in yl[e],
    Cl = bl.filter(Sl),
    wl = e => {
        let t = yl[e];
        return `with` in t ? t.with : null
    },
    Tl = e => {
        let t = yl[e];
        return `price` in t ? t.price : 0
    },
    El = {
        common: 0,
        uncommon: 100,
        rare: 200,
        epic: 350,
        legendary: 600
    },
    eu = e => at.filter(t => Tl(e) >= El[t]).at(-1),
    tu = [...bl].sort((e, t) => Tl(e) - Tl(t)),
    nu = [`bed`, `simple_bed`, `canopy_bed`],
    ru = [`poker_table`, `pool_table`],
    iu = e => ru.includes(e),
    au = (e, {
        fit: t,
        room: n
    }) => t === `bed` ? nu.includes(e) : yl[e].fit === t && (n === `living` || !iu(e)),
    ou = e => `home:${e}`,
    {
        PI: su
    } = Math,
    cu = .65,
    lu = .5,
    uu = 2.45,
    du = 2.1,
    fu = e => e.includes(`living`),
    pu = (e, t, n) => fu(e) ? [-.44, 1.81, -2.69][n] : (e.includes(t) ? [-.33, 1.81, 0] : [-.9, 1.7, 0])[n],
    F = (e, t, n) => ({
        fit: e,
        room: `living`,
        needs: n,
        at: e => {
            let n = nr(`living`, e);
            return t(e, xr(n), n.halfX)
        }
    }),
    mu = (e, t, n) => F(`floor`, (n, r, i) => ({
        u: e * (i - cu),
        v: pu(n, e < 0 ? `bedroom` : `kitchen`, t),
        yaw: -e * su / 2
    }), n),
    hu = (e, t, n) => F(`wall`, (n, r, i) => ({
        u: e * i,
        v: pu(n, e < 0 ? `bedroom` : `kitchen`, t),
        yaw: -e * su / 2,
        y: uu
    }), n),
    I = (e, t, n, r) => ({
        fit: t,
        room: e,
        needs: e,
        first: r,
        at(t) {
            let {
                x: r,
                z: i,
                halfX: a,
                halfZ: o
            } = nr(e, t), {
                u: s,
                v: c,
                ...l
            } = n(a, o);
            return { ...l,
                u: r + s,
                v: i + c
            }
        }
    }),
    gu = (e, t) => {
        let n = -t * su / 2;
        return {
            back: (n, r) => I(e, `floor`, (e, r) => ({
                u: t * n,
                v: -r + cu,
                yaw: 0
            }), r),
            backSmall: (n, r) => I(e, `small`, (e, r) => ({
                u: t * n,
                v: -r + lu,
                yaw: 0
            }), r),
            side: r => I(e, `floor`, e => ({
                u: t * (e - cu),
                v: r,
                yaw: n
            })),
            corner: () => I(e, `small`, (e, r) => ({
                u: t * (e - lu),
                v: r - .55,
                yaw: n
            })),
            backWall: n => I(e, `wall`, (e, r) => ({
                u: t * n,
                v: -r,
                yaw: 0,
                y: uu
            })),
            sideWall: r => I(e, `wall`, e => ({
                u: t * e,
                v: r,
                yaw: n,
                y: uu
            })),
            middle: (n, r, i) => I(e, n, () => ({
                u: t * r,
                v: i,
                yaw: 0
            }))
        }
    },
    _u = gu(`kitchen`, 1),
    vu = gu(`bedroom`, -1),
    yu = [F(`floor`, (e, t) => ({
        u: -3.1,
        v: t + cu,
        yaw: 0
    })), F(`floor`, (e, t) => ({
        u: 3.1,
        v: t + cu,
        yaw: 0
    })), mu(-1, 0), mu(-1, 1), mu(1, 0), mu(1, 1), F(`middle`, e => ({
        u: 0,
        v: fu(e) ? -2.25 : .2,
        yaw: 0
    })), F(`small`, (e, t) => ({
        u: -1.52,
        v: t + lu,
        yaw: 0
    })), F(`small`, (e, t) => ({
        u: 1.52,
        v: t + lu,
        yaw: 0
    })), F(`small`, () => ({
        u: -1.84,
        v: 3.5,
        yaw: su / 2
    })), F(`small`, (e, t, n) => ({
        u: n - .55,
        v: 3.45,
        yaw: -su / 2
    })), F(`wall`, (e, t) => ({
        u: 0,
        v: t + .5,
        yaw: 0,
        y: uu
    })), hu(-1, 0), hu(-1, 1), hu(1, 0), hu(1, 1), F(`rug`, e => ({
        u: 0,
        v: fu(e) ? -2.25 : .2,
        yaw: 0
    })), mu(-1, 2, `living`), mu(1, 2, `living`), F(`small`, (e, t) => ({
        u: -4.9,
        v: t + lu,
        yaw: 0
    }), `living`), F(`small`, (e, t) => ({
        u: 4.9,
        v: t + lu,
        yaw: 0
    }), `living`), F(`middle`, () => ({
        u: 0,
        v: 1.25,
        yaw: 0
    }), `living`), hu(-1, 2, `living`), hu(1, 2, `living`), F(`rug`, () => ({
        u: 0,
        v: 1.25,
        yaw: 0
    }), `living`), _u.back(-1.5, `sink_counter`), _u.back(.65), _u.backSmall(2.2, `fridge`), _u.side(.62), _u.corner(), _u.middle(`middle`, -.64, .8), _u.backWall(.65), _u.sideWall(.62), _u.middle(`rug`, -.45, .8), vu.back(-1.55), vu.backSmall(-.05), vu.back(1.5), vu.side(.62), vu.corner(), vu.backWall(1.5), vu.sideWall(.62), vu.middle(`rug`, -.4, .75), I(`bath`, `floor`, e => ({
        u: -e + cu,
        v: .8,
        yaw: su / 2
    }), `bathtub`), I(`bath`, `floor`, e => ({
        u: e - cu,
        v: -1.1,
        yaw: -su / 2
    }), `washbasin`), I(`bath`, `small`, e => ({
        u: e - lu,
        v: .65,
        yaw: -su / 2
    }), `toilet`), I(`bath`, `small`, (e, t) => ({
        u: e - lu,
        v: t - .55,
        yaw: -su / 2
    })), I(`bath`, `wall`, e => ({
        u: -e,
        v: .8,
        yaw: su / 2,
        y: uu
    })), I(`bath`, `rug`, () => ({
        u: 0,
        v: 0,
        yaw: su / 2
    })), I(`bedroom`, `bed`, e => ({
        u: e - du / 2,
        v: 1,
        yaw: su
    }), `simple_bed`), I(`bedroom`, `small`, e => ({
        u: e - lu,
        v: 2.1,
        yaw: -su / 2
    }))],
    bu = yu.map(({
        fit: e,
        room: t,
        needs: n,
        first: r
    }) => ({
        fit: e,
        room: t,
        needs: n,
        first: r
    })),
    xu = (e, t) => {
        let {
            needs: n
        } = bu[e];
        return n === void 0 || t.includes(n)
    },
    Su = (e, t) => {
        let {
            fit: n,
            room: r,
            at: i
        } = yu[e];
        return {
            fit: n,
            room: r,
            ...i(t)
        }
    },
    Cu = e => ({
        u: -nr(`living`, e).halfX + cu,
        v: 3.44,
        yaw: su / 2
    }),
    wu = e => bl.filter(t => wl(t) === e),
    Tu = `/api/paintings`,
    Eu = e => typeof e == `number` && bu[e] ? .fit === `wall`,
    ed = (e, t, n) => Eu(e) && !t[e] && xu(e, n),
    td = 2e3,
    nd = `bird_house.deer_statue.flower_planter.garden_gnome.garden_lantern.mini_pine_pot.snowman.wooden_bench.woodpile.watering_can.pumpkin_patch.harvest_crate.carrot_bed.cabbage_bed.leek_bed.pumpkin_bed.scarecrow.harbor_lantern.golden_duck_trophy.ship_wheel.plush_cat.plush_duck.plush_turtle.plush_gull.plush_fish.giant_cat.giant_duck.giant_turtle.giant_gull.giant_fish`.split(`.`),
    rd = [null, null, null, null],
    id = new Set(nd),
    ad = e => id.has(e);

function od(e) {
    if (!Array.isArray(e)) return rd;
    let t = Array.from({
        length: 4
    }, (t, n) => ad(e[n]) ? e[n] : null);
    return t.some(Boolean) ? t : rd
}
var sd = [`wood`, `cream`, `barn`, `mustard`, `sage`, `mist`, `rose`, `navy`],
    cd = [`snow`, `slate`, `tile`, `wine`, `pine`, `ocean`, `honey`, `plum`],
    ld = {
        wall: `wood`,
        roof: `snow`,
        motto: ``
    },
    ud = (e, t) => e.includes(t),
    dd = e => e.normalize(`NFKC`).replace(/\s+/g, ` `).replace(/[\p{C}ᅟᅠㅤ]/gu, ``).replace(/(\p{M})\p{M}+/gu, `$1`).trim(),
    fd = e => typeof e == `string` && [...e].length <= 32 && dd(e) === e;

function pd(e) {
    if (typeof e != `object` || !e) return ld;
    let {
        wall: t,
        roof: n,
        motto: r,
        more: i
    } = e, a = {
        wall: ud(sd, t) ? t : ld.wall,
        roof: ud(cd, n) ? n : ld.roof,
        motto: fd(r) ? r : ``,
        ...Number.isInteger(i) && i > 0 && i < 2 ** dr.length && {
            more: i
        }
    };
    return md(a, ld) ? ld : a
}
var md = (e = ld, t = ld) => e.wall === t.wall && e.roof === t.roof && e.motto === t.motto && (e.more ? ? 0) === (t.more ? ? 0),
    hd = ({
        more: e = 0
    }, t) => (e >> dr.indexOf(t) & 1) == 1,
    gd = e => e.t === `plots` || e.t === `plot`;

function _d(e, t) {
    if (t.t === `plots`) return Array.from({
        length: 60
    }, (e, n) => t.s[n] ? ? null);
    if (!e) return null;
    let n = [...e];
    for (let [e, r] of t.c) e in n && (n[e] = r);
    return n
}
var vd = e => od(e ? .d),
    yd = e => pd(e ? .f),
    bd = `/api/room`,
    xd = {
        idle: 0,
        walk: 3.3,
        run: 7.4,
        drive: 1.4
    },
    Sd = [4, 55, Math.PI],
    Cd = [`dance_penguin`, `dance_disco`, `dance_robot`, `emote_dance`, `dance_twist`, `dance_cossack`],
    wd = e => Cd.includes(e),
    Td = [`jump_1`, `jump_2`, `jump_3`, `jump_4`],
    Ed = e => Td.includes(e),
    ef = [`sit`, `work_laptop`, `fish_cast`, `bounce`, `drive`, `drive_own`, `smoke`, `smoke_sit`, `paint`, `show_id`, `show_badge`, `hands_up`, `hold_sign`, `hold_rose`, `read_fine`, `offer_hug`, `offer_five`, `offer_rose`, `offer_fine`, `offer_cuffs`, `offer_dust`, `spray`, `offer_gift`, `hold_gift`, ...Cd],
    tf = [`emote_wave`, `emote_laugh`, `emote_heart`, `emote_drink`, `emote_celebrate`, `pet_cat`, ...Td, `emote_coffee`, `emote_kebab`],
    nf = {
        badMessage: 4e3,
        replaced: 4001,
        outdated: 4002,
        full: 4003,
        signedOut: 4004,
        flood: 4008,
        banned: 4010,
        kicked: 4011,
        crowded: 4012
    },
    rf = new Set([`leave`, `move`, `act`, `busy`, `look`, `caught`]),
    af = (e, t) => e.t === `join` ? e.p.id === t : rf.has(e.t) && `id` in e && e.id === t;
[...ef, ...tf];
var of = e => ef.includes(e), sf = e => e === `drive` || e === `drive_own`, cf = e => e === `sit` || e === `smoke_sit`, lf = Math.PI / 10, L = {
    x: yr.x + Math.sin(lf) * 16.2,
    z: yr.z - Math.cos(lf) * 16.2,
    yaw: -lf
}, uf = {
    v: .42,
    radius: .72
}, df = [
    [`teller`, -1],
    [`client`, 1]
].map(([e, t]) => ({
    x: L.x + Math.cos(lf) * t * 1.32 - Math.sin(lf) * uf.v,
    z: L.z + Math.sin(lf) * t * 1.32 + Math.cos(lf) * uf.v,
    y: .56,
    yaw: L.yaw - Math.PI / 2 * t,
    lean: .1,
    kind: e
})), ff = [`bite`, `hook`, `bottle`, `gold`, `stars`, `butterflies`, `snow`, `hearts`, `rainbow`, `fireflies`, `moon`, `flowers`, `duck`, `rain`, `flies`, `chicken`], pf = 432e5, mf = e => ff[Math.floor(e.card / 4)], hf = e => e.card >= 48 ? 12e4 : 18e5;

function gf(e, t) {
    return `until` in e && e.until !== void 0 ? { ...e,
        until: e.until + t
    } : `reading` in e ? { ...e,
        reading: { ...e.reading,
            at: e.reading.at + t
        }
    } : e
}
var _f = [-1.2, 16],
    vf = 2e4,
    R = (e, t, n, r, i) => [e + Math.cos(n) * r + Math.sin(n) * i, t - Math.sin(n) * r + Math.cos(n) * i];

function yf(e) {
    let t = [e[0]],
        [n, r] = e[0];
    for (let i = 1; i < e.length - 1; i++) {
        let [a, o] = e[i], s = (a + e[i + 1][0]) / 2, c = (o + e[i + 1][1]) / 2;
        for (let e = 1; e <= 12; e++) {
            let i = e / 12,
                l = 1 - i;
            t.push([l * l * n + 2 * l * i * a + i * i * s, l * l * r + 2 * l * i * o + i * i * c])
        }
        n = s, r = c
    }
    return t.push(e[e.length - 1]), t
}

function bf(e) {
    return () => (e = e * 16807 % 0x7fffffff) / 0x7fffffff
}
var {
    PI: xf
} = Math, {
    halfX: Sf,
    halfZ: Cf,
    door: wf,
    yaw: Tf
} = N, Ef = .08, ep = .16, tp = (e, t, n, r) => {
    let [i, a] = Eo(e, t);
    return {
        x: i,
        z: a,
        yaw: Tf,
        halfX: Math.max(0, n - Ef),
        halfZ: Math.max(0, r - Ef),
        radius: Ef
    }
}, np = ([e, t], [n, r], i = ep) => {
    let a = Math.ceil(Math.hypot(n - e, r - t) / 6);
    return Array.from({
        length: a
    }, (o, s) => {
        let c = (s + .5) / a;
        return tp(e + (n - e) * c, t + (r - t) * c, Math.abs(n - e) / a / 2 + i, Math.abs(r - t) / a / 2 + i)
    })
}, rp = {
    v: -3.9,
    half: 1.18,
    deep: .42,
    u: [1.48, 4.05]
}, ip = {
    u: -2.7,
    v: -.9,
    half: 1.3,
    deep: .42
}, ap = {
    u: 3.4,
    v: 1.75,
    half: .75,
    deep: .45
}, op = {
    u: -3,
    v: 3.95,
    half: 1.2,
    deep: .26
}, sp = {
    u: -4.35,
    v: -4.02,
    half: .95,
    deep: .32
}, cp = {
    u: 5.06,
    v: 3,
    half: .28,
    deep: .95
}, lp = [-4.85, 3.9], up = (e, t, n, r, i = 0) => {
    let [a, o] = Eo(e, t);
    return {
        x: a,
        z: o,
        y: ot + r,
        yaw: Tf + n,
        lean: i,
        kind: `seat`
    }
}, dp = .95, fp = [up(ip.u, ip.v - dp, 0, .5), ...[-.62, .62].map(e => up(ip.u + e, ip.v + dp, xf, .5)), up(ap.u, ap.v - dp, 0, .5), up(ap.u, ap.v + dp, xf, .5)], pp = [...rp.u.flatMap(e => [-.55, .55].map(t => up(e + t, rp.v, 0, .5, .1))), ...[-.6, .6].map(e => up(op.u + e, op.v, xf, .5, .08))], mp = [...fp, ...pp], hp = ({
    x: e,
    z: t
}) => wo(e, t) && ni(N, e, t)[1] < rp.v + .1 && ni(N, e, t)[0] > P.left, gp = ({
    x: e,
    z: t,
    yaw: n
}) => {
    let r = n => n.x === e && n.z === t,
        i = pp.some(r) ? .85 : fp.some(r) ? -.75 : null;
    return i === null ? null : [e + Math.sin(n) * i, t + Math.cos(n) * i]
}, _p = .05, vp = P.doors.map(([e, t]) => tp((e + t) / 2, P.front, (t - e) / 2, _p)), yp = [...np([-Sf, -Cf], [Sf, -Cf]), ...np([-Sf, -Cf], [-Sf, Cf]), ...np([Sf, -Cf], [Sf, Cf]), ...np([-Sf, Cf], [-wf - ep, Cf]), ...np([wf + ep, Cf], [Sf, Cf]), ...np([P.left, -Cf], [P.left, P.front], _p), ...np([P.middle, -Cf], [P.middle, P.front], _p), ...np([P.left, P.front], [P.doors[0][0], P.front], _p), ...np([P.doors[0][1], P.front], [P.doors[1][0], P.front], _p), ...rp.u.map(e => tp(e, rp.v, rp.half, rp.deep)), tp(ip.u, ip.v, ip.half, ip.deep), tp(ap.u, ap.v, ap.half, ap.deep), tp(op.u, op.v, op.half, op.deep), tp(sp.u, sp.v, sp.half, sp.deep), tp(cp.u, cp.v, cp.half, cp.deep), ...fp.map(({
    x: e,
    z: t
}) => ({
    x: e,
    z: t,
    radius: .24
})), ...[lp].map(([e, t]) => {
    let [n, r] = Eo(e, t);
    return {
        x: n,
        z: r,
        radius: .32
    }
})], bp = (e, t) => {
    let n = e * Math.PI / 180;
    return {
        x: yr.x + Math.sin(n) * t,
        z: yr.z - Math.cos(n) * t,
        yaw: -n
    }
}, xp = [{
    id: `salon`,
    ...bp(-18, 16.2)
}, {
    id: `tower`,
    ...bp(54, 16.4)
}], Sp = bp(-54, 16.4), Cp = [3.1, 2.4], wp = xp[0], Tp = R(wp.x, wp.z, wp.yaw, 0, Cp[1] + 1.25), Ep = [-1, 1].map(e => R(L.x, L.z, L.yaw, e * 1.32, uf.v + .95)), em = [
    [0, -1.42, 2.3, .04, .2],
    [-2.36, -.9, .02, .45, .18],
    [2.36, -.9, .02, .45, .18],
    [-2.36, 1, 0, 0, .22],
    [2.36, 1, 0, 0, .22],
    [1.55, -.94, .3, .1, .13],
    [-1.55, -.92, .12, .06, .16],
    [2.42, 2.05, .22, .05, .16],
    [0, uf.v, 0, 0, uf.radius],
    [-1.32, uf.v, 0, 0, .3],
    [1.32, uf.v, 0, 0, .3]
].map(([e, t, n, r, i]) => {
    let [a, o] = R(L.x, L.z, L.yaw, e, t);
    return {
        x: a,
        z: o,
        yaw: L.yaw,
        halfX: n,
        halfZ: r,
        radius: i
    }
}), tm = {
    x: 119.6,
    z: -1,
    yaw: .12
}, nm = {
    x: 119.6,
    z: -3.4
}, rm = [
    [0, -.6, 3.3, 1.2],
    [0, .95, 2.6, .4],
    [0, 1.45, 1.6, .4],
    [-1.95, 2.45, .5, .2],
    [1.98, 2.6, .12, .12],
    [-.98, 3.05, .02, .7],
    [.98, 3.05, .02, .7]
].map(([e, t, n, r]) => {
    let [i, a] = R(tm.x, tm.z, tm.yaw, e, t);
    return {
        x: i,
        z: a,
        yaw: tm.yaw,
        halfX: n,
        halfZ: r,
        radius: .14
    }
}), im = {
    x: 108.4,
    z: -26.5,
    yaw: .6,
    radius: 2.1
}, am = 11.75, om = {
    x: yr.x,
    z: yr.z,
    radius: 2
}, sm = e => -30.9 + ei(e), cm = e => 26.6 - ei(e), lm = (e, t, n) => Array.from({
    length: Math.round((n - t) / 11) + 1
}, (r, i) => {
    let a = t + (n - t) * i / Math.round((n - t) / 11);
    return [a, e(a)]
}), um = [yr.x, yr.z], dm = 158.7, fm = ({
    x: e,
    z: t,
    yaw: n
}) => ({
    width: 2.6,
    points: [um, R(e, t, n, 0, Cp[1])]
}), pm = fm(Sp), mm = {
    width: 2.6,
    points: [um, Eo(0, N.halfZ + 3.4), Eo(0, N.halfZ + .4)]
}, hm = {
    width: 2.8,
    points: [
        [116, 10.4],
        [113.4, 3],
        [113.4, -12],
        [113, -22],
        [113.4, sm(113.4)]
    ]
}, gm = {
    width: 2.8,
    points: [
        [116, 10.4],
        [113.4, 3],
        [113, -6],
        [111.7, -11],
        [111.7, -15],
        [112.7, -20],
        [113.4, sm(113.4)]
    ]
}, _m = [{
    width: 3.6,
    points: [
        [109, 11],
        [116, 10.4],
        [122, 7],
        [129, 3], um
    ]
}, {
    width: 4,
    points: [um, [152, -1],
        [160, -2],
        [174, -2],
        [190, -2],
        [201.5, -1]
    ]
}, {
    width: 3.6,
    points: [
        [201.5, -15],
        [201.5, -1],
        [201.5, 14]
    ]
}, {
    width: 4,
    points: lm(sm, 113.4, 204)
}, {
    width: 4,
    points: lm(cm, 113.4, 204)
}, hm, {
    width: 2.8,
    points: [
        [116, 10.4],
        [113, 16],
        [112.9, 21],
        [113.4, cm(113.4)]
    ]
}, {
    width: 3,
    points: [
        [dm, sm(dm)],
        [dm, -14],
        [dm, -2],
        [dm, 12],
        [dm, cm(dm)]
    ]
}, {
    width: 2.6,
    points: [
        [204, sm(204)],
        [204, -21],
        [201.5, -14]
    ]
}, {
    width: 2.6,
    points: [
        [204, cm(204)],
        [204, 20],
        [201.5, 13]
    ]
}, {
    width: 2.4,
    points: [
        [113, -21.5],
        [111, -24.6]
    ]
}, {
    width: 3,
    points: [R(tm.x, tm.z, tm.yaw, 0, 1.8), [120.6, 7.6]]
}, ...xp.map(fm), pm, {
    width: 2.6,
    points: [um, R(L.x, L.z, L.yaw, 0, 1.9)]
}], vm = (e, t) => {
    let {
        x: n,
        z: r
    } = bp(e, t);
    return [n, r]
}, ym = [116.2, 135.6, 154.6, 162.8, 181.8, 201.4], bm = [...ym.map((e, t) => [e, sm(e) + (t % 2 ? 2.7 : -2.7)]), ...ym.map((e, t) => [e, cm(e) + (t % 2 ? -2.7 : 2.7)]), vm(0, 13.4), ...[72, 118, 152, -152, -126, -75].map(e => vm(e, 12.8)), [164, -4.9],
    [184, .9],
    [198.9, -4.6],
    [198.9, 3],
    [115.8, -6],
    [118.5, 11.6],
    [110.9, 18.8]
], xm = bm.map((e, t) => t === 17 ? vm(-112, 12.8) : t === 25 ? [111.2, 18.4] : e), Sm = [55, 128, 232, 305].map(e => ({ ...bp(e, 6.6),
    size: 1.45
})), Cm = Sm.flatMap(({
    x: e,
    z: t,
    yaw: n,
    size: r
}) => [-.33, .33].map(i => {
    let [a, o] = R(e, t, n, i * r, .06 * r);
    return {
        x: a,
        z: o,
        y: .379 * r,
        yaw: n,
        lean: .08,
        kind: `seat`
    }
})), wm = [...df, ...Cm, ...mp], Tm = [
    [106.4, -36.5],
    [112.6, -45.4],
    [219, -14],
    [217.6, 12],
    [209.6, 30.5],
    [111.4, 38.6],
    [105.6, -19.6]
], Em = [
    [97, -45],
    [98, 40],
    [124, 53],
    [152, 52],
    [186, 50],
    [214, 45],
    [229, 26],
    [230, -12],
    [226, -36],
    [196, -53],
    [160, -54]
], eh = [...xp.map(({
    x: e,
    z: t,
    yaw: n
}) => ({
    x: e,
    z: t,
    yaw: n,
    halfX: Cp[0] - .1,
    halfZ: Cp[1] - .1,
    radius: .25
})), ...yp, {
    x: im.x,
    z: im.z,
    radius: im.radius + .35
}, {
    x: om.x,
    z: om.z,
    radius: om.radius + .1
}, ...rm, ...em, ...Sm.map(({
    x: e,
    z: t,
    yaw: n
}) => {
    let [r, i] = R(e, t, n, 0, -.05);
    return {
        x: r,
        z: i,
        yaw: n,
        halfX: .75,
        halfZ: .15,
        radius: .2
    }
}), ...bm.map(([e, t]) => ({
    x: e,
    z: t,
    radius: .18
})), ...Tm.map(([e, t]) => ({
    x: e,
    z: t,
    radius: .78
}))], {
    PI: th
} = Math, {
    x: nh,
    z: rh,
    half: ih,
    tiers: ah,
    deep: oh,
    rise: sh,
    door: ch,
    outer: lh
} = T, uh = (e, t) => {
    let n = e * th / 180,
        r = Math.sin(n),
        i = -Math.cos(n);
    return [nh + Math.sign(r) * ih * Math.min(1, Math.abs(r) * 1.6) + r * t, rh + i * t]
}, dh = [1, 2, 3, 4].flatMap(e => {
    let t = ah + e * oh + .3,
        n = 15 + e;
    return Array.from({
        length: n
    }, (r, i) => uh((i + e % 2 / 2) / n * 360, t)).filter(([e, t]) => Math.abs(e - nh) > (t < rh ? t > nn.z - 5 ? 3.3 : 0 : ch + 1.4)).map(([t, n]) => {
        let r = Math.max(-ih, Math.min(ih, t - nh));
        return {
            x: t,
            z: n,
            y: (e + 1) * sh,
            yaw: Math.atan2(nh + r - t, rh - n),
            lean: .1,
            kind: `seat`
        }
    })
}), fh = [
    [nh - ch - 1.5, rh + lh + 1.3],
    [nh + ch + 1.5, rh + lh + 1.3], ...[
        [-5.6, -10.1],
        [5.6, -10.1],
        [-10.2, 5.4],
        [10.2, 5.4]
    ].map(([e, t]) => [nh + Math.sign(e) * ih + e, rh + t])
], ph = [{
    width: 4.4,
    points: [
        [nh, rh + 9],
        [nh, rh + lh],
        [nh, rh + lh + 3.6]
    ]
}, {
    width: 3,
    points: [
        [fr.fair.to[0], fr.fair.to[1] + 4], fr.fair.to, [-97, -49.4],
        [nh, rh + lh + 4]
    ]
}, {
    width: 3,
    points: [
        [-74.4, -42], fr.home.to, [-79, -47.4],
        [nh, rh + lh + 4]
    ]
}, {
    width: 3.4,
    points: [
        [-79.4, -47.2],
        [bi[0], bi[1] + .5],
        [bi[0] + 1.2, bi[1] + .4]
    ]
}], mh = [
    [-111.6, -72, 0, 1.4],
    [-110.2, -61.6, 0, 1.5],
    [-107.4, -55.4, 1, 1.2],
    [-103.2, -90.8, 0, 1.4],
    [-97.8, -94.6, 2, 1.3],
    [-90, -97, 0, 1.6],
    [-80, -97.4, 0, 1.45],
    [-71.4, -95.2, 1, 1.3],
    [-63.6, -90, 0, 1.5],
    [-57.6, -82, 0, 1.4],
    [-56, -72.4, 2, 1.25],
    [-57.6, -62.4, 0, 1.5],
    [-62.4, -53.8, 0, 1.3],
    [-68.2, -48.2, 1, 1.2],
    [-91.4, -45.6, 0, 1.25],
    [-109, -82.8, 1, 1.25]
].map(([e, t, n, r], i) => ({
    x: e,
    z: t,
    species: n,
    size: r,
    yaw: i * 2.1
})), hh = [
    [-104.8, -52.4],
    [-86.6, -44.2],
    [-67.5, -50.4],
    [-109.8, -77.4],
    [-56.6, -66.8],
    [-84.6, -98]
], gh = wi.filter(e => vt(e).kind === `fish`), _h = gh.filter(e => vt(e).biome !== `deep`);

function vh({
    top: e
}) {
    let t = null;
    for (let n of _h) {
        let r = e[n] ? .[0];
        r && (!t || r.cm > t.cm) && (t = {
            item: n,
            ...r
        })
    }
    return t
}
var yh = gh,
    {
        PI: z
    } = Math,
    bh = .08,
    B = (e, t, n, r, i) => {
        let [a, o] = v(e, t, n);
        return {
            x: a,
            z: o,
            yaw: e.yaw,
            halfX: Math.max(0, r - bh),
            halfZ: Math.max(0, i - bh),
            radius: bh
        }
    },
    xh = .16,
    Sh = 7,
    Ch = (e, [t, n], [r, i]) => {
        let a = Math.ceil(Math.hypot(r - t, i - n) / Sh);
        return Array.from({
            length: a
        }, (o, s) => {
            let c = (s + .5) / a;
            return B(e, t + (r - t) * c, n + (i - n) * c, Math.abs(r - t) / a / 2 + xh, Math.abs(i - n) / a / 2 + xh)
        })
    },
    wh = Cn.flatMap(e => {
        let {
            halfX: t,
            halfZ: n,
            door: r
        } = e;
        return [...Ch(e, [-t, -n], [t, -n]), ...Ch(e, [-t, -n], [-t, n]), ...Ch(e, [t, -n], [t, n]), ...Ch(e, [-t, n], [-r - xh, n]), ...Ch(e, [r + xh, n], [t, n])]
    }),
    Th = [-1.95, .15, 2.25, 4.35, 6.45],
    Eh = {
        u: 3.9,
        half: 2.65,
        deep: .17
    },
    eg = Th.flatMap(e => [-5.9, -4.55, -3.2, -1.85, 1.85, 3.2, 4.55, 5.9].map(t => {
        let [n, r] = v(y, t, e);
        return {
            x: n,
            z: r,
            y: ot + .5,
            yaw: y.yaw + z,
            lean: .12,
            kind: `seat`
        }
    })),
    tg = { ...(([e, t]) => ({
            x: e,
            z: t
        }))(v(y, -5.6, y.halfZ + 1.1)),
        yaw: y.yaw
    },
    ng = v(y, -5.6, y.halfZ + 2.45),
    rg = [...Th.flatMap(e => [-Eh.u, Eh.u].map(t => B(y, t, e, Eh.half, Eh.deep))), ...[-1, 1].flatMap(e => [B(y, e * (S.steps.u - S.steps.half) / 2, S.front + .05, (S.steps.u - S.steps.half) / 2, .12), B(y, e * (S.half + S.steps.u + S.steps.half) / 2, S.front + .05, (S.half - S.steps.u - S.steps.half) / 2 + .05, .12), B(y, e * (S.half + y.halfX) / 2, -5.9, (y.halfX - S.half) / 2, 1.6)]), B(y, ur.u, ur.v, .42, .26)],
    ig = [
        [-2.6, -1.75],
        [-2.6, 2.4]
    ],
    ag = {
        half: 3,
        deep: .72
    },
    og = [-2.25, -.75, .75, 2.25],
    sg = .98,
    cg = ig.flatMap(([e, t]) => [-1, 1].flatMap(n => og.map(r => {
        let [i, a] = v(b, e + r, t + n * sg);
        return {
            x: i,
            z: a,
            y: ot + .5,
            yaw: b.yaw + (n > 0 ? z : 0),
            lean: 0,
            kind: `desk`
        }
    }))),
    lg = {
        u: -2.6,
        v: -b.halfZ + .24,
        width: 5,
        height: 1.9,
        y: 1.95
    },
    ug = v(b, lg.u, -4.5),
    dg = {
        u: 3.6,
        v: -b.halfZ + .22,
        y: 2.35,
        radius: .78
    },
    fg = {
        u: 5.75,
        v: 1.5,
        yaw: b.yaw - z / 2,
        half: 1.55,
        deep: .5
    },
    pg = [-.95, 0, .95].map(e => {
        let [t, n] = R(...v(b, fg.u, fg.v), fg.yaw, e, .08);
        return {
            x: t,
            z: n,
            y: ot + .46,
            yaw: fg.yaw,
            lean: .1,
            kind: `seat`
        }
    }),
    mg = {
        u: 3.2,
        v: 1.5,
        halfX: .4,
        halfZ: .8
    },
    hg = {
        u: 6.6,
        v: -2.6,
        halfX: .3,
        halfZ: 1.7
    },
    gg = [
        [6.2, 4.6],
        [-6.4, 4.7],
        [6.3, -4.8]
    ],
    _g = [...ig.map(([e, t]) => B(b, e, t, ag.half, ag.deep)), ...cg.map(({
        x: e,
        z: t
    }) => ({
        x: e,
        z: t,
        radius: .24
    })), B(b, fg.u + .1, fg.v, fg.deep, fg.half), B(b, mg.u, mg.v, mg.halfX, mg.halfZ), B(b, hg.u, hg.v, hg.halfX, hg.halfZ), ...gg.map(([e, t]) => {
        let [n, r] = v(b, e, t);
        return {
            x: n,
            z: r,
            radius: .34
        }
    })],
    vg = {
        u: -1.2,
        v: -2.6,
        half: 3.1,
        deep: .42
    },
    yg = { ...(([e, t]) => ({
            x: e,
            z: t
        }))(v(x, -1.2, -3.65)),
        yaw: x.yaw
    },
    bg = v(x, -1.2, -1.45),
    xg = .5,
    Sg = [z / 2, z * 7 / 6, z * 11 / 6].map(e => e - x.yaw),
    Cg = Sn.flatMap(([e, t], n) => Sg.map(r => ({
        x: e + Math.cos(r) * bn,
        z: t + Math.sin(r) * bn,
        y: (n < 4 ? ot : 0) + xg,
        yaw: Math.atan2(-Math.cos(r), -Math.sin(r)),
        lean: .1,
        kind: `cafe`
    }))),
    wg = {
        u: 4.7,
        v: -3.9,
        half: 1.3,
        deep: .5
    },
    Tg = [-.6, .6].map(e => {
        let [t, n] = v(x, wg.u + e, wg.v + .08);
        return {
            x: t,
            z: n,
            y: ot + .46,
            yaw: x.yaw,
            lean: .1,
            kind: `seat`
        }
    }),
    Eg = [B(x, vg.u, vg.v, vg.half, vg.deep), B(x, vg.u + vg.half - .1, -3.7, .2, 1.2), B(x, vg.u - vg.half + .1, -3.7, .2, 1.2), ...Sn.map(([e, t]) => ({
        x: e,
        z: t,
        radius: .5
    })), ...Cg.map(({
        x: e,
        z: t
    }) => ({
        x: e,
        z: t,
        radius: .26
    })), B(x, wg.u, wg.v - .1, wg.half, wg.deep)],
    e_ = [
        [1.95, -3.7],
        [4.4, -3.7],
        [6.85, -3.7],
        [4.5, .4],
        [6.95, .4],
        [6.95, 4.2]
    ],
    t_ = -6.75,
    n_ = [...e_.map(([e, t]) => ({
        stand: `Lake`,
        u: -e,
        v: t
    })), ...e_.map(([e, t]) => ({
        stand: `Sea`,
        u: e,
        v: t
    })), ...[6.85, 4.4, 1.95].flatMap(e => [-e, e]).map(e => ({
        stand: `Deep`,
        u: e,
        v: t_
    }))],
    r_ = {
        halfX: .88,
        halfZ: .42,
        top: .86
    },
    i_ = yh.map((e, t) => {
        let {
            stand: n,
            u: r,
            v: i
        } = n_[t], [a, o] = v(E, r, i);
        return {
            id: e,
            stand: n,
            u: r,
            v: i,
            x: a,
            z: o,
            yaw: E.yaw,
            spot: v(E, r, i + 1.15)
        }
    }),
    a_ = {
        u: 0,
        v: .8,
        radius: 1.95
    },
    o_ = {
        u: 3.5,
        v: 4.8,
        half: 1.15,
        deep: .36
    },
    s_ = { ...(([e, t]) => ({
            x: e,
            z: t
        }))(v(E, o_.u, o_.v - .85)),
        yaw: E.yaw
    },
    c_ = v(E, o_.u, o_.v + 1.1),
    l_ = [2.3, 5.4, 8.5].flatMap(e => [
        [-e, E.halfZ + 1.4],
        [e, E.halfZ + 1.4]
    ]),
    u_ = [
        [-8.2, 7.2],
        [8.2, 7.2]
    ],
    d_ = { ...(([e, t]) => ({
            x: e,
            z: t
        }))(v(E, -3.5, 4.9)),
        yaw: E.yaw + z,
        size: 1.45
    },
    f_ = [...i_.map(({
        u: e,
        v: t
    }) => B(E, e, t, r_.halfX, r_.halfZ)), { ...(([e, t]) => ({
            x: e,
            z: t
        }))(v(E, a_.u, a_.v)),
        radius: a_.radius
    }, B(E, o_.u, o_.v, o_.half, o_.deep), {
        x: s_.x,
        z: s_.z,
        radius: .4
    }, ...[...u_, ...l_].map(([e, t], n) => {
        let [r, i] = v(E, e, t);
        return {
            x: r,
            z: i,
            radius: n < u_.length ? .34 : .42
        }
    })],
    p_ = 2.08,
    m_ = [-1, 1].map(e => ({
        u: e * 4.9,
        v: -.6,
        yaw: e * 14 * z / 180,
        half: 3.2,
        deep: .14
    })),
    h_ = {
        u: 2.3,
        v: 3.3
    },
    g_ = v(D, h_.u, h_.v + 1.15),
    __ = [-4.9, 4.9].map(e => {
        let [t, n] = v(D, e, 3.4);
        return {
            u: e,
            v: 3.4,
            x: t,
            z: n,
            yaw: D.yaw + z,
            size: 1.45
        }
    }),
    v_ = [
        [-8.85, 5.85],
        [8.85, 5.85]
    ],
    y_ = D.halfX - xh,
    b_ = D.halfZ - xh,
    x_ = (e, t = 0) => Array.from({
        length: e
    }, (n, r) => t + (r - (e - 1) / 2) * p_),
    S_ = x_(5, -.54),
    C_ = [3.1, 5.18, 7.26],
    w_ = [2.9, 4.98, 7.06],
    T_ = [...C_.flatMap(e => [-e, e]).map(e => ({
        u: e,
        v: -b_,
        yaw: 0,
        side: `North`
    })), ...m_.flatMap(({
        u: e,
        v: t,
        yaw: n,
        deep: r
    }) => x_(3).map(i => ({
        u: e + Math.cos(n) * i + Math.sin(n) * r,
        v: t - Math.sin(n) * i + Math.cos(n) * r,
        yaw: n,
        side: `Inside`
    }))), ...S_.flatMap(e => [{
        u: -y_,
        v: e,
        yaw: z / 2,
        side: `West`
    }, {
        u: y_,
        v: e,
        yaw: -z / 2,
        side: `East`
    }]), ...m_.flatMap(({
        u: e,
        v: t,
        yaw: n,
        deep: r
    }) => x_(3).map(i => ({
        u: e + Math.cos(n) * i - Math.sin(n) * r,
        v: t - Math.sin(n) * i - Math.cos(n) * r,
        yaw: n + z,
        side: `Inside`
    }))), ...w_.flatMap(e => [-e, e]).map(e => ({
        u: e,
        v: b_,
        yaw: z,
        side: `South`
    }))],
    E_ = (e, t, n = !1) => {
        let [r, i] = v(D, e.u, e.v);
        return { ...e,
            x: r,
            z: i,
            y: t,
            yaw: D.yaw + e.yaw,
            big: n,
            spot: v(D, e.u + Math.sin(e.yaw) * 1.25, e.v + Math.cos(e.yaw) * 1.25)
        }
    },
    e1 = [E_({
        u: 0,
        v: -b_,
        yaw: 0,
        side: `North`
    }, 2.2, !0), ...[1.3, 2.84].flatMap(e => T_.map(t => E_(t, e)))],
    t1 = [...m_.map(({
        u: e,
        v: t,
        yaw: n,
        half: r,
        deep: i
    }) => {
        let [a, o] = v(D, e, t);
        return {
            x: a,
            z: o,
            yaw: D.yaw + n,
            halfX: r - bh,
            halfZ: i - bh + .06,
            radius: bh
        }
    }), B(D, h_.u, h_.v, .45, .34), ...v_.map(([e, t]) => {
        let [n, r] = v(D, e, t);
        return {
            x: n,
            z: r,
            radius: .34
        }
    })],
    n1 = (e, t = .4) => v(e, 0, e.halfZ + t),
    r1 = [Tn.x, Tn.z],
    i1 = (e, t) => ({
        width: t,
        points: [r1, n1(e, 3.4), n1(e)]
    }),
    a1 = [{
        width: 3.4,
        points: [
            [24, -63.4], vr.to, r1
        ]
    }, i1(y, 4), i1(E, 3.6), i1(D, 3.6), i1(b, 2.8), i1(x, 2.8), {
        width: 2.2,
        points: [ng, n1(y, 3.4)]
    }],
    o1 = {
        x: Tn.x,
        z: Tn.z,
        radius: 1.9
    },
    s1 = (e, t) => {
        let n = e * z / 180;
        return [Tn.x + Math.sin(n) * t, Tn.z - Math.cos(n) * t]
    },
    c1 = (e, t, n) => v(e, t, e.halfZ + n),
    l1 = [s1(27, 8.4), s1(-27, 8.4), s1(77, 8.4), s1(-77, 8.4), s1(148, 8.4), s1(212, 8.4), [21.6, -64.4], c1(y, 4.6, 2.4), c1(E, -5, 3.4), c1(E, 4.4, 3.4), c1(D, -4.4, 2.6), c1(D, 4.4, 2.6), c1(b, -4.6, 2.4), c1(b, 4.6, 2.2), c1(x, -2.1, 7.4)],
    u1 = [77, -77, 140, -140].map(e => {
        let [t, n] = s1(e, 6.1);
        return {
            x: t,
            z: n,
            yaw: Math.atan2(r1[0] - t, r1[1] - n),
            size: 1.45
        }
    }),
    d1 = [...u1, d_, ...__].flatMap(({
        x: e,
        z: t,
        yaw: n,
        size: r
    }, i) => [-.33, .33].map(a => {
        let [o, s] = R(e, t, n, a * r, .06 * r);
        return {
            x: o,
            z: s,
            y: .379 * r + (i < u1.length ? 0 : ot),
            yaw: n,
            lean: .08,
            kind: `seat`
        }
    })),
    f1 = [
        [49.7, -63.2],
        [36.2, -71.2],
        [12.8, -108.4],
        [-6.4, -102.4],
        [6.5, -63.8],
        [18.5, -91.4],
        [53.8, -81.7],
        [33.9, -90.8],
        [38.3, -106.4]
    ],
    p1 = [
        [30, -67.7, 0, 1.4],
        [39.1, -115, 0, 1.2],
        [18.6, -65.9, 1, 1.3],
        [36.6, -65.1, 0, 1.3],
        [42.6, -79.8, 2, 1.3],
        [38, -69.6, 0, 1.2],
        [56.5, -85.6, 0, 1.3],
        [46.6, -63.8, 0, 1.4],
        [41.5, -65.3, 0, 1.4],
        [39.7, -108.1, 1, 1.5],
        [-9.6, -85.5, 0, 1.2],
        [59.4, -71.3, 2, 1.4],
        [10.8, -109.7, 0, 1.4],
        [49.5, -82.5, 0, 1.3],
        [10.4, -104.3, 0, 1.2],
        [10.8, -116.1, 0, 1.4],
        [36.6, -103.8, 1, 1.5],
        [3, -108.2, 0, 1.2],
        [-11.6, -70.1, 2, 1.3],
        [17.9, -118.9, 0, 1.5],
        [-9.1, -80.8, 0, 1.3],
        [25.2, -118.8, 0, 1.2],
        [-6, -105.6, 0, 1.3],
        [60.8, -80.1, 1, 1.4],
        [12.4, -68.3, 0, 1.4],
        [52.7, -62.9, 2, 1.4],
        [-10.5, -96.4, 0, 1.4],
        [28.7, -92.5, 0, 1.2],
        [44.1, -113.1, 0, 1.2],
        [60.5, -89.8, 0, 1.2],
        [45.7, -108.6, 1, 1.3],
        [-12.9, -89.8, 0, 1.4],
        [13.8, -98.6, 2, 1.3],
        [-8.8, -100.8, 0, 1.4]
    ].map(([e, t, n, r], i) => ({
        x: e,
        z: t,
        species: n,
        size: r,
        yaw: i * 2.1
    })),
    m1 = ({
        x: e,
        z: t,
        yaw: n
    }) => {
        let r = n => n.x === e && n.z === t;
        return [eg, pg, Tg].some(e => e.some(r)) ? [e + Math.sin(n) * .85, t + Math.cos(n) * .85] : cg.some(r) ? [e - Math.sin(n) * .75, t - Math.cos(n) * .75] : [e, t]
    },
    h1 = [...eg, ...cg, ...pg, ...Cg, ...Tg, ...d1],
    g1 = [...wh, ...rg, ..._g, ...Eg, ...f_, ...t1, o1, {
        x: tg.x,
        z: tg.z,
        yaw: tg.yaw,
        halfX: 1.55,
        halfZ: .1,
        radius: .12
    }, ...[...u1, d_, ...__].map(({
        x: e,
        z: t,
        yaw: n
    }) => {
        let [r, i] = R(e, t, n, 0, -.05);
        return {
            x: r,
            z: i,
            yaw: n,
            halfX: .75,
            halfZ: .15,
            radius: .2
        }
    })],
    {
        PI: _1
    } = Math,
    v1 = {
        x: 149.4,
        z: -67.4,
        yaw: .24,
        radius: 1.75,
        hub: 6.1,
        out: 1.95
    },
    y1 = [{
        x: 127,
        z: -90.6,
        radius: 3.4
    }, {
        x: 173.4,
        z: -80.1,
        radius: 2.1
    }],
    b1 = [{
        width: 3,
        points: [oi.to, [158.7, -67],
            [156.8, -73],
            [158.6, -80],
            [161.4, -87],
            [w.x, -94],
            [w.x, w.z + w.halfZ + .6]
        ]
    }, {
        width: 2.4,
        points: [
            [157.2, -74],
            [148, -75.4],
            [138, -76.4],
            [128, -81.4],
            [119.6, -89],
            [116, -99.5],
            [119.6, -110],
            [129, -117.4],
            [140.5, -121],
            [152, -122.4],
            [163, -120.8],
            [174.5, -122.2],
            [186, -120.6],
            [197, -115.6],
            [204.6, -106],
            [205.4, -96],
            [199.6, -86.4],
            [190, -79.6],
            [179.5, -76],
            [168.6, -75.4],
            [158, -77]
        ]
    }, {
        width: 2.2,
        points: [
            [131, -79.6],
            [136.6, -88.4],
            [135.6, -98.6],
            [139.4, -109],
            [137, -120]
        ]
    }, {
        width: 2.2,
        points: [
            [136.2, -97.6],
            [145, -95.4],
            [152.5, -96.4],
            [w.x, -95.2]
        ]
    }, {
        width: 2.2,
        points: [
            [187.6, -78.4],
            [184.6, -88.4],
            [186.6, -98.6],
            [182.4, -109],
            [185, -120.8]
        ]
    }, {
        width: 2.2,
        points: [
            [w.x, -95.2],
            [168.6, -96.4],
            [177, -94.8],
            [185.8, -96]
        ]
    }, {
        width: 3.4,
        points: [
            [157.4, -66.2],
            [153.5, -64.2],
            [149, -63.5],
            [141, -63.6],
            [131, -65.7],
            [120.5, -67.4],
            [110, -69.4]
        ]
    }, {
        width: 3,
        points: [
            [108.5, -71],
            [114.6, -77],
            [116.6, -83],
            [119.2, -89.4]
        ]
    }, {
        width: 1.6,
        points: [
            [106, -89.6],
            [110, -86],
            [115.4, -80.6]
        ]
    }, {
        width: 2.4,
        points: [
            [k.x, k.z],
            [164.6, -65.9], on, [171, on[1] - .1]
        ]
    }],
    x1 = sr.map(e => ({
        width: 1.3,
        points: [hn(e, 0, Tr - .9), hn(e, 0, Tr + 3)]
    })),
    S1 = [...b1, ...x1];

function C1(e, t, n) {
    let r = 1 / 0;
    for (let {
            points: i,
            width: a
        } of e)
        for (let e = 1; e < i.length; e++) {
            let [o, s] = i[e - 1], [c, l] = i[e], u = c - o, d = l - s, f = Math.max(0, Math.min(1, ((t - o) * u + (n - s) * d) / (u * u + d * d)));
            r = Math.min(r, Math.hypot(t - o - f * u, n - s - f * d) - a / 2)
        }
    return r
}
var w1 = (e, t) => Math.min(...sr.map(n => {
        if (Math.hypot(n.x - e, n.z - t) > 16) return 10;
        let [r, i] = vi(n, e, t), a = Math.abs(r) - Tr, o = Math.abs(i) - Tr;
        return Math.max(a, o) < 0 ? Math.max(a, o) : Math.hypot(Math.max(0, a), Math.max(0, o))
    })),
    T1 = (e, t) => Math.hypot(Math.max(0, Math.abs(e - w.x) - w.halfX), Math.max(0, Math.abs(t - w.z) - w.halfZ)),
    E1 = [
        [-2.95, [0, 1.12, _1],
            [0, -1.12, 0]
        ],
        [2.95, [0, 1.12, _1],
            [0, -1.12, 0]
        ]
    ].flatMap(([e, ...t]) => t.map(([t, n, r]) => ({
        x: w.x + e + t,
        z: w.z + 2.05 + n,
        y: ui + .5,
        yaw: r,
        lean: .04,
        kind: `seat`
    }))),
    e0 = [
        [127, -86, 0, y1[0]],
        [122.4, -92.6, 0, y1[0]],
        [173.2, -77.1, 0, y1[1]],
        [163.4, -70.6, 0, k]
    ].map(([e, t, , n]) => ({
        x: e,
        z: t,
        yaw: Math.atan2(n.x - e, n.z - t),
        size: 1.45
    })),
    t0 = [...E1, ...e0.flatMap(({
        x: e,
        z: t,
        yaw: n,
        size: r
    }) => [-.33, .33].map(i => {
        let [a, o] = R(e, t, n, i * r, .06 * r);
        return {
            x: a,
            z: o,
            y: .379 * r,
            yaw: n,
            lean: .08,
            kind: `seat`
        }
    }))],
    n0 = [{
        x: 168.6,
        z: -101.8,
        yaw: .3,
        size: 1
    }, {
        x: 170.2,
        z: -103.2,
        yaw: -.5,
        size: 1
    }, {
        x: 168.8,
        z: -104.8,
        yaw: 1.2,
        size: .9
    }],
    r0 = [
        [165.2, -91.4, .2],
        [130.6, -86.2, .5]
    ],
    i0 = {
        x: fn.x - 2.5,
        z: fn.z + .75
    },
    a0 = [
        [165.4, -68.1, .2],
        [172, -67.2, -.25],
        [152.8, -99.4, .5]
    ],
    o0 = {
        x: 167.4,
        z: -99.6,
        yaw: .7
    },
    s0 = [
        [116.9, -77.4],
        [208, -89],
        [105.6, -99.4],
        [190.6, -131],
        [146.4, -84.6],
        [163.2, -83]
    ],
    c0 = Array.from({
        length: 11
    }, (e, t) => ({
        x: 89.6 + t * 2,
        z: -60.6,
        yaw: 0
    })),
    l0 = {
        x: 154.4,
        z: -67.6,
        yaw: 0
    },
    V = bf(7331),
    u0 = [];
for (let {
        width: e,
        points: t
    } of b1.slice(0, 6))
    for (let n = 1, r = 6; n < t.length; n++) {
        let [i, a] = t[n - 1], [o, s] = t[n], c = Math.hypot(o - i, s - a), l = e / 2 + (e > 2.9 ? 1.1 : .65);
        for (; r < c; r += 13) {
            let e = (o - i) / c,
                t = (s - a) / c;
            for (let n of u0.length % 2 ? [1, -1] : [-1, 1]) {
                let o = i + e * r - t * n * l,
                    s = a + t * r + e * n * l;
                if (!(w1(o, s) < .7 || C1(S1, o, s) < .35 || T1(o, s) < 1 || Math.hypot(o - k.x, s - k.z) < k.radius + .4 || u0.some(e => Math.hypot(e.x - o, e.z - s) < 9))) {
                    u0.push({
                        x: o,
                        z: s,
                        yaw: Math.atan2(e * n, t * n)
                    });
                    break
                }
            }
        }
        r -= c
    }
u0.push({
    x: 108.8,
    z: -77.4,
    yaw: -.7
}, {
    x: 89,
    z: -62.6,
    yaw: 1.57
}, {
    x: 90.6,
    z: -77.4,
    yaw: 0
}, {
    x: 122,
    z: -64.9,
    yaw: 1.6
}, {
    x: 136.5,
    z: -66.2,
    yaw: -1.6
}, {
    x: 118.8,
    z: -80.6,
    yaw: 2.9
});
var d0 = (e, t, n) => !ft(e, t, n) && ri(e, t) > 1.4 + n && w1(e, t) > n && C1(S1, e, t) > n && T1(e, t) > n + .8 && y1.every(r => Math.hypot(r.x - e, r.z - t) > r.radius + n + .4) && [v1, o0, ...e0, ...n0].every(r => Math.hypot(r.x - e, r.z - t) > n + (r === v1 ? 2.4 : 1.2)) && [...s0, ...r0, ...a0].every(([r, i]) => Math.hypot(r - e, i - t) > n + .9) && [l0, ...u0].every(r => Math.hypot(r.x - e, r.z - t) > n + .7) && Math.hypot(fn.x - e, fn.z - t) > n + 3 && Math.hypot(on[0] - e, on[1] - t) > n + 2 && Math.hypot(k.x - e, k.z - t) > k.radius + n,
    f0 = (e, t) => [...sr, fn].some(n => Math.abs(n.x - e) < 3.6 && t > n.z && t - n.z < 9) || Math.abs(w.x - e) < 7 && t > w.z && t - w.z < 17 || Math.hypot(k.x - e, k.z - t) < 8.4 || t > k.z && Math.abs(e - 163) < 11,
    p0 = [];
for (let e = 0; e < 9e3 && p0.length < 118; e++) {
    let e = 103 + V() * 117,
        t = -136 + V() * 77,
        n = V(),
        r = .95 + V() * .5,
        i = V() * 6.28;
    !d0(e, t, .75) || f0(e, t) || p0.some(n => Math.hypot(n.x - e, n.z - t) < 2.9) || p0.push({
        x: e,
        z: t,
        species: n < .36 ? 0 : n < .9 ? 3 : n < .95 ? 1 : 2,
        size: r,
        yaw: i
    })
}
for (let [e, t, n, r] of [
        [86.4, -87.2, 0, 1.25],
        [94.6, -87.4, 3, 1.2],
        [90.6, -90.6, 0, 1.15],
        [88.6, -84.4, 3, 1],
        [82.8, -84.2, 0, 1.05],
        [98.3, -86.4, 0, 1.1],
        [94.4, -95.2, 3, 1.15],
        [92.2, -98, 0, 1],
        [107.6, -85.4, 3, 1.15],
        [111.4, -83.2, 0, 1.2],
        [97.6, -99.4, 0, 1.2],
        [116.6, -72.8, 3, 1.1],
        [104.6, -99.6, 3, 1.2],
        [120.1, -72.2, 0, 1.1],
        [115, -66.2, 3, 1]
    ]) ri(e, t) > 1.6 && C1(S1, e, t) > .6 && w1(e, t) > .6 && p0.push({
    x: e,
    z: t,
    species: n,
    size: r,
    yaw: e
});
var m0 = (e, t, n) => {
        let r = [];
        for (let i = 0; i < e * 30 && r.length < e; i++) {
            let e = 103 + V() * 117,
                i = -136 + V() * 77,
                a = .8 + V() * .5,
                o = V() * 6.28;
            d0(e, i, t) && p0.every(n => Math.hypot(n.x - e, n.z - i) > t + .5) && r.every(t => Math.hypot(t.x - e, t.z - i) > n) && r.push({
                x: e,
                z: i,
                size: a,
                yaw: o
            })
        }
        return r
    },
    h0 = m0(70, .65, 2.2),
    g0 = m0(62, .5, 3).flatMap(({
        x: e,
        z: t
    }, n) => Array.from({
        length: 3 + Math.floor(V() * 4)
    }, () => {
        let r = V() * 6.28,
            i = V() * 1.1;
        return {
            x: e + Math.sin(r) * i,
            z: t + Math.cos(r) * i,
            colour: n % 3,
            size: 1 + V() * .5,
            yaw: V() * 6.28
        }
    })).filter(({
        x: e,
        z: t
    }) => d0(e, t, .12)),
    _0 = [];
for (let e = 0; e < 9e3 && _0.length < 1230; e++) {
    let e = 78 + V() * 142,
        t = -136 + V() * 77,
        n = .8 + V() * .8,
        r = V() * 6.28;
    ri(e, t) > 1.6 && !ft(e, t, .2) && C1(S1, e, t) > .15 && T1(e, t) > .4 && Math.hypot(k.x - e, k.z - t) > k.radius && y1.every(n => Math.hypot(n.x - e, n.z - t) > n.radius + .3) && sr.every(n => {
        if (Math.hypot(n.x - e, n.z - t) > 6) return !0;
        let [r, i] = vi(n, e, t);
        return Math.abs(r) > 3.4 || Math.abs(i) > 3.4 || i > -1.2
    }) && _0.push({
        x: e,
        z: t,
        size: n,
        yaw: r
    })
}
var v0 = S1.map(({
    width: e,
    points: t
}) => ({
    width: e,
    points: yf(t)
}));
for (let e of u0)
    for (let t = 0; t < 3; t++) {
        let {
            x: t,
            z: n
        } = e, r = .65 - C1(v0, t, n);
        if (r < .01) break;
        let i = C1(v0, t + .1, n) - C1(v0, t - .1, n),
            a = C1(v0, t, n + .1) - C1(v0, t, n - .1),
            o = Math.hypot(i, a);
        e.x += i / o * r, e.z += a / o * r
    }
var y0 = (e, t, n, r, i = 0, a = .1) => ({
        x: e,
        z: t,
        yaw: i,
        halfX: Math.max(0, n - a),
        halfZ: Math.max(0, r - a),
        radius: a
    }),
    b0 = (e, t, n, r) => y0(w.x + e, w.z + t, n, r),
    x0 = (e, t, n, r, i = 0) => y0(_.x + e, _.z + t, n, r, i),
    S0 = (Tr - 1) / 2,
    C0 = [...sr.flatMap((e, t) => {
        let n = (t, n, r, i) => {
            let [a, o] = hn(e, t, n);
            return y0(a, o, r, i, e.yaw)
        };
        return [...Array.from({
            length: 2
        }, (n, r) => {
            let [i, a] = gr(t, r);
            return y0(i, a, En[0], En[1], e.yaw)
        }), n(0, -Tr, Tr + .1, .1), n(-Tr, 0, .1, Tr + .1), n(Tr, 0, .1, Tr + .1), ...[-1, 1].map(e => n(e * (1 + S0), Tr, S0 + .08, .1)), n(1.02, Tr - .84, .1, .72)]
    }), ...[-1, 1].flatMap(e => [b0(e * 2.88, -w.halfZ, 3, .18), b0(e * w.halfX, -w.halfZ / 2, .18, w.halfZ / 2 + .1), b0(e * w.halfX, w.halfZ / 2, .18, w.halfZ / 2 + .1), b0(e * (w.door + (w.halfX - w.door) / 2 + .04), w.halfZ, (w.halfX - w.door) / 2 + .12, .3), b0(e * 2.75, -3.1, 2.8, 1.38), b0(e * 2.95, 2.05, .42, .42)]), ...E1.map(({
        x: e,
        z: t,
        yaw: n
    }) => y0(e, t, .58, .31, n)), b0(-4.9, -.9, .32, .58), b0(4.95, -.75, .36, .6), {
        x: v1.x,
        z: v1.z,
        radius: v1.radius
    }, ...y1.map(({
        x: e,
        z: t,
        radius: n
    }) => ({
        x: e,
        z: t,
        radius: n
    })), y0(fn.x, fn.z, fn.halfX, fn.halfZ, fn.yaw), { ...i0,
        radius: .32
    }, ...n0.map(({
        x: e,
        z: t,
        size: n
    }) => ({
        x: e,
        z: t,
        radius: .62 * n
    })), ...r0.map(([e, t]) => ({
        x: e,
        z: t,
        radius: .22
    })), ...a0.map(([e, t, n]) => y0(e, t, .46, .33, n)), {
        x: o0.x,
        z: o0.z,
        radius: .3
    }, ...[-4.65, -1.55, 1.55, 4.65].map(e => x0(e, -ii / 2, 1.55, _.halfZ - ii / 2)), ...[-1, 1].flatMap(e => [x0(e * 6.1, _.halfZ - .7, .2, .75), x0(e * 5.85, _.halfZ, .3, .3), x0(e * 7.1, 3.6, 1.05, .12, e * .49)]), x0(0, _.halfZ, .3, .3), ...[
        [-8.2, 2.5, .62],
        [-7.05, 1.75, .58],
        [-8.3, 1.1, .64],
        [-6.75, 2.85, .45],
        [7.3, .5, .38],
        [8.08, .15, .38],
        [7.45, -.35, .38],
        [8.1, -.9, .45]
    ].map(([e, t, n]) => ({
        x: _.x + e,
        z: _.z + t,
        radius: n
    })), x0(3.6, -4.62, 1.1, .5), x0(8.5, 4.3, .75, .55), { ...wr,
        radius: .32
    }, ...Et.flatMap(({
        x: e,
        z: t,
        yaw: n
    }) => {
        let [r, i] = R(e, t, n, 1.25, 2.05);
        return [{
            x: e,
            z: t,
            radius: pr
        }, y0(r, i, .75, .2, n + .24)]
    }), ...c0.map(({
        x: e,
        z: t
    }) => y0(e, t, 1, .1)), {
        x: l0.x,
        z: l0.z,
        radius: .28
    }, ...h0.map(({
        x: e,
        z: t,
        size: n
    }) => ({
        x: e,
        z: t,
        radius: .42 * n
    })), ...e0.map(({
        x: e,
        z: t,
        yaw: n
    }) => {
        let [r, i] = R(e, t, n, 0, -.05);
        return {
            x: r,
            z: i,
            yaw: n,
            halfX: .75,
            halfZ: .15,
            radius: .2
        }
    })],
    {
        PI: w0
    } = Math,
    T0 = [A.x, A.z],
    E0 = 8.2,
    ev = {
        x: -88.6,
        z: 9,
        yaw: w0 / 2
    },
    tv = .12,
    nv = [3.7, 3.1],
    rv = (e, t) => {
        let n = t * w0 / 180;
        return {
            x: A.x + Math.sin(n) * 25,
            z: A.z - Math.cos(n) * 25,
            yaw: -n,
            sign: e
        }
    },
    iv = [rv(`roulette`, -20), rv(`blackjack`, 2.5), rv(`poker`, 31), rv(`poker`, 51.5), rv(`machines`, 72)],
    av = ({
        x: e,
        z: t,
        yaw: n
    }, r, i) => R(e, t, n, r, i),
    [ov, sv, cv, lv, uv] = iv,
    dv = [cv, lv],
    fv = (e, t, n, r, i, a = 0, o = 0) => {
        let [s, c] = av(e, n, r);
        return {
            model: t,
            x: s,
            z: c,
            yaw: e.yaw + o,
            size: 1,
            y: 4.12 + a,
            solid: i
        }
    },
    pv = {
        halfX: .55,
        halfZ: .42,
        radius: .1
    },
    mv = {
        u: 0,
        v: 1.35
    },
    hv = [-1.12, -.56, 0, .56, 1.12].map(e => ({
        u: mv.u + 1.82 * Math.sin(e),
        v: mv.v + 1.74 * Math.cos(e) - .46
    })),
    gv = {
        u: 0,
        v: .75
    },
    _v = Array.from({
        length: pc
    }, (e, t) => {
        let [n, r] = dc(t, lc);
        return {
            u: gv.u + n,
            v: gv.v + r,
            turn: fc(t)
        }
    }),
    vv = (e, t, n) => {
        let [r, i] = av(e, 0, n);
        return {
            model: t,
            x: r,
            z: i,
            yaw: e.yaw,
            y: 4.275
        }
    },
    yv = [vv(sv, `blackjack/dealer`, mv.v - 1.086), ...dv.map(e => vv(e, `poker/dealer`, gv.v + yc))],
    bv = {
        x: -97.3,
        z: -1.7,
        yaw: .16
    },
    xv = (e, t) => R(bv.x, bv.z, bv.yaw, e, t),
    Sv = .38,
    [Cv, wv] = xv(0, -.35),
    [Tv, Ev] = xv(.98, .52),
    ey = {
        x: Cv,
        z: wv,
        yaw: bv.yaw
    },
    ty = {
        x: Tv,
        z: Ev,
        y: 1.11
    },
    ny = xv(-.2, 1.75),
    ry = [{
        model: `fair/kebab_stand`,
        ...bv,
        size: 1,
        solid: {
            halfX: 1.85,
            halfZ: .95,
            radius: .1
        }
    }, ...iv.map(({
        x: e,
        z: t,
        yaw: n
    }) => ({
        model: `fair/fair_tent`,
        x: e,
        z: t,
        yaw: n,
        size: 1
    })), fv(ov, `roulette/table`, 0, 1.45, {
        halfX: 1.7,
        halfZ: .72,
        radius: .05
    }), fv(ov, `roulette/wheel`, -1.006, 1.45, void 0, .782), fv(sv, `blackjack/table`, mv.u, mv.v, {
        v: -.3,
        halfX: 1.4,
        halfZ: 1.1,
        radius: .05
    }), ...hv.map(({
        u: e,
        v: t
    }) => fv(sv, `blackjack/stool`, e, t)), ...dv.flatMap(e => [fv(e, `poker/table`, gv.u, gv.v, {
        halfX: .62,
        halfZ: 0,
        radius: .9
    }), fv(e, `poker/still_life`, gv.u, gv.v), ..._v.map(({
        u: t,
        v: n,
        turn: r
    }) => fv(e, `poker/chair`, t, n, void 0, 0, r))]), fv(uv, `arcade/slot`, -2.5, 1.7, pv), fv(uv, `arcade/slot`, -.95, 1.7, pv), fv(uv, `arcade/claw`, .75, 1.7, pv), fv(uv, `arcade/claw`, 2.35, 1.7, pv), {
        model: `fair/fair_arch`,
        ...ev,
        size: 1
    }, {
        model: `fair/prize_wheel`,
        x: -121.4,
        z: 5.2,
        yaw: 1.05,
        size: 1.3,
        solid: {
            halfX: 1.2,
            halfZ: .6,
            radius: .1
        }
    }, {
        model: `fair/can_toss`,
        x: -122.4,
        z: 12.2,
        yaw: 1.15,
        size: 1.15,
        solid: {
            halfX: 1.55,
            halfZ: .9,
            radius: .1
        }
    }, {
        model: `fair/high_striker`,
        x: -120.6,
        z: 19.6,
        yaw: 1,
        size: 1.3,
        solid: {
            halfX: 1.3,
            halfZ: .8,
            radius: .1
        }
    }, {
        model: `fair/ticket_booth`,
        x: -92.6,
        z: 14.4,
        yaw: .5,
        size: 1,
        solid: {
            halfX: .8,
            halfZ: .65,
            radius: .15
        }
    }, {
        model: `fair/candy_cart`,
        x: -102.4,
        z: 19.6,
        yaw: .2,
        size: 1,
        solid: {
            halfX: .8,
            halfZ: .4,
            radius: .15
        }
    }, {
        model: `village/hot_cocoa_stand`,
        x: -110.4,
        z: 20.4,
        yaw: -.05,
        size: 1,
        solid: {
            halfX: 1.2,
            halfZ: .8,
            radius: .15
        }
    }, {
        model: `decor/snowman`,
        x: -98.2,
        z: 14.9,
        yaw: .3,
        size: 1.5,
        solid: {
            halfX: 0,
            halfZ: 0,
            radius: .55
        }
    }, {
        model: `decor/woodpile`,
        x: -128.6,
        z: 5.6,
        yaw: 1.4,
        size: 1.3,
        solid: {
            halfX: .5,
            halfZ: .1,
            radius: .4
        }
    }],
    iy = [.7, 2.35, 3.95, 5.5].map(e => ({
        x: T0[0] + Math.sin(e) * 7.4,
        z: T0[1] - Math.cos(e) * 7.4,
        yaw: -e,
        size: 1.45
    }));
ry.push(...iy.map(e => ({
    model: `decor/wooden_bench`,
    ...e,
    solid: {
        v: -.05,
        halfX: .75,
        halfZ: .15,
        radius: .2
    }
})));
var ay = [
        [-94.8, 5.5],
        [-96.5, 12.3],
        [-99.6, 1.6],
        [-100.2, 15.2],
        [-109.7, 17.6],
        [-116.4, 14],
        [-116, 3],
        [-110, -2.2],
        [-104.6, 27],
        [-117, 26.2],
        [-85.8, 6.1]
    ],
    oy = [...[2, 3, 4, 5, 6, 7].map(e => ({
        from: [A.x, 9.75, A.z],
        to: [ay[e][0], 7.02, ay[e][1]],
        sag: .35
    })), ...[
        [0, 1],
        [0, 2],
        [1, 3],
        [8, 9]
    ].map(([e, t]) => ({
        from: [ay[e][0], 7.02, ay[e][1]],
        to: [ay[t][0], 7.02, ay[t][1]],
        sag: .5
    }))],
    sy = [{
        width: 4,
        points: [
            [-83, 9],
            [-90, 9],
            [-98, 8.6], T0
        ]
    }, {
        width: 3.2,
        points: [
            [-93, 8.6],
            [-91.6, 2.6],
            [-95, -4.4],
            [-101.4, -9],
            [-108, -10.4],
            [-114.4, -8.8],
            [-118, -1.4],
            [-118.6, 6],
            [-119, 14],
            [-116.6, 21.6],
            [-109.6, 23.8],
            [-101, 22.6],
            [-95.4, 17],
            [-93, 8.6]
        ]
    }, {
        width: 2.6,
        points: [T0, [-108, -10]]
    }, {
        width: 3,
        points: [
            [-103.4, -9.6],
            [-101.4, -13.4],
            [-101, -20.5]
        ]
    }, {
        width: 2.6,
        points: [T0, [-120, 10]]
    }, {
        width: 2.6,
        points: [T0, [-107.4, 23.4]]
    }],
    cy = [
        [-81.9, -8.2, 0, 1.3],
        [-89.2, -15.4, 0, 1.45],
        [-96.6, -20, 1, 1.25],
        [-112.4, -21.6, 0, 1.5],
        [-122.8, -17.4, 0, 1.4],
        [-126.6, -13, 2, 1.2],
        [-133, -3.4, 0, 1.4],
        [-131.4, 3.4, 0, 1.65],
        [-133.4, 12.6, 1, 1.35],
        [-129.2, 18.8, 0, 1.5],
        [-126.8, 23.6, 0, 1.3],
        [-121, 26.8, 2, 1.35],
        [-111.8, 27.2, 0, 1.35],
        [-97.4, 28, 0, 1.5],
        [-92.6, 25.4, 1, 1.3],
        [-89, 20.4, 0, 1.45],
        [-86.2, 14, 0, 1.2],
        [-129.6, -7.6, 1, 1.2]
    ].map(([e, t, n, r], i) => ({
        x: e,
        z: t,
        species: n,
        size: r,
        yaw: i * 2.4
    })),
    ly = [
        [-85.4, 1.6],
        [-101.4, 30],
        [-133, 8.4],
        [-129, -10.4],
        [-88.6, 17.2],
        [-114, 28]
    ],
    uy = [...hv.map(({
        u: e,
        v: t
    }) => {
        let [n, r] = av(sv, e, t), [i, a] = av(sv, mv.u, mv.v - .46);
        return {
            x: n,
            z: r,
            y: .68,
            yaw: Math.atan2(i - n, a - r),
            lean: .05,
            kind: `blackjack`
        }
    }), ...dv.flatMap(e => _v.map(({
        u: t,
        v: n,
        turn: r
    }) => {
        let [i, a] = av(e, t, n);
        return {
            x: i,
            z: a,
            y: tv + vc,
            yaw: e.yaw + r,
            lean: .03,
            kind: `poker`
        }
    })), ...iy.flatMap(({
        x: e,
        z: t,
        yaw: n,
        size: r
    }) => [-.33, .33].map(i => {
        let [a, o] = R(e, t, n, i * r, .06 * r);
        return {
            x: a,
            z: o,
            y: .379 * r,
            yaw: n,
            lean: .08,
            kind: `seat`
        }
    }))],
    dy = [{
        x: A.x,
        z: A.z,
        radius: A.radius
    }, {
        x: _i.x,
        z: _i.z,
        yaw: _i.yaw,
        halfX: 3.8,
        halfZ: 2.1,
        radius: .2
    }, ...[-2.74, 2.74].map(e => {
        let [t, n] = R(ev.x, ev.z, ev.yaw, e, 0);
        return {
            x: t,
            z: n,
            radius: .42
        }
    }), ...iv.flatMap(e => [...[-1, 1].flatMap(t => [-1, 1].map(n => {
        let [r, i] = av(e, t * 3.5, n * 2.9);
        return {
            x: r,
            z: i,
            radius: .2
        }
    })), (([t, n]) => ({
        x: t,
        z: n,
        yaw: e.yaw,
        halfX: 3.5,
        halfZ: 0,
        radius: .12
    }))(av(e, 0, -2.95))]), ...ry.flatMap(({
        x: e,
        z: t,
        yaw: n,
        solid: r
    }) => {
        if (!r) return [];
        let [i, a] = R(e, t, n, r.u ? ? 0, r.v ? ? 0);
        return [{
            x: i,
            z: a,
            yaw: n,
            radius: r.radius ? ? .1,
            halfX: r.halfX,
            halfZ: r.halfZ
        }]
    }), ...uy.filter(({
        kind: e
    }) => e !== `seat`).map(({
        x: e,
        z: t
    }) => ({
        x: e,
        z: t,
        radius: .17
    })), ...yv.map(({
        x: e,
        z: t
    }) => ({
        x: e,
        z: t,
        radius: .35
    })), ...ay.map(([e, t]) => ({
        x: e,
        z: t,
        radius: .18
    }))],
    fy = {
        "roulette/table": {
            game: `roulette`,
            tall: 1.1
        },
        "arcade/slot": {
            game: `slot`,
            tall: 1.9
        },
        "arcade/claw": {
            game: `claw`,
            tall: 2
        },
        "fair/prize_wheel": {
            game: `wheel`,
            tall: 2.9
        },
        "fair/can_toss": {
            game: `toss`,
            tall: 2.9
        },
        "fair/high_striker": {
            game: `striker`,
            tall: 4.6
        },
        "fair/ticket_booth": {
            game: `booth`,
            tall: 2.6
        }
    },
    py = ry.flatMap(({
        model: e,
        x: t,
        z: n,
        yaw: r,
        solid: i
    }) => {
        let a = fy[e];
        return a && i ? [{ ...a,
            x: t,
            z: n,
            yaw: r,
            halfX: i.halfX,
            halfZ: i.halfZ,
            spot: R(t, n, r, 0, i.halfZ + (i.radius ? ? .1) + .6)
        }] : []
    }),
    my = [
        [0, 1.4],
        [.8, 1.4],
        [-.8, 1.4],
        [1.6, 1.35],
        [-1.6, 1.35],
        [2.4, .35],
        [-2.4, .35],
        [.6, -1.35],
        [-.4, -1.35],
        [1.5, -1.35],
        [-1.4, -1.35]
    ].map(([e, t]) => {
        let [n, r] = av(ov, e, 1.45 + t), [i, a] = av(ov, e * .5, 1.45);
        return {
            x: n,
            z: r,
            h: Math.atan2(i - n, a - r)
        }
    }),
    hy = [{ ...bv,
        halfX: 2.15,
        halfZ: 1.3,
        corner: .35,
        height: .8
    }, ...py.map(({
        x: e,
        z: t,
        yaw: n,
        halfX: r,
        halfZ: i
    }) => ({
        x: e,
        z: t,
        yaw: n,
        halfX: r + .3,
        halfZ: i + .3,
        corner: .35,
        height: .8
    })), (([e, t]) => ({
        x: e,
        z: t,
        yaw: sv.yaw,
        halfX: 2.25,
        halfZ: 1.75,
        corner: 1.2,
        height: .8
    }))(av(sv, mv.u, mv.v + .1)), ...dv.map(e => (([t, n]) => ({
        x: t,
        z: n,
        yaw: e.yaw,
        halfX: 2.35,
        halfZ: 1.75,
        corner: 1.2,
        height: .8
    }))(av(e, gv.u, gv.v))), {
        x: A.x,
        z: A.z,
        halfX: A.radius + .25,
        halfZ: A.radius + .25,
        corner: A.radius + .25,
        height: .9
    }, {
        x: _i.x,
        z: _i.z,
        yaw: _i.yaw,
        halfX: 4.1,
        halfZ: 2.45,
        corner: .5,
        height: .9
    }];

function gy(e, t) {
    for (let {
            x: n,
            z: r,
            yaw: i
        } of iv) {
        let a = e - n,
            o = t - r,
            s = Math.cos(i),
            c = Math.sin(i);
        if (Math.abs(a * s - o * c) < nv[0] && Math.abs(a * c + o * s) < nv[1]) return tv
    }
    return 0
}
var _y = 3,
    vy = (e, t, n, r = _y) => Math.abs(t - e.x) < r && Math.abs(n - e.z) < r,
    yy = (e, t) => e - Math.min(t, Math.max(-t, e));

function by(e, t, n) {
    let r = Math.cos(e.yaw),
        i = Math.sin(e.yaw),
        a = (t - e.x) * r - (n - e.z) * i,
        o = (t - e.x) * i + (n - e.z) * r;
    return Math.hypot(yy(a, e.halfX), yy(o, e.halfZ)) - e.radius
}

function xy(e, t, n, r) {
    for (let i of e) {
        if (!vy(i, t, n)) continue;
        let e = Math.cos(i.yaw),
            a = Math.sin(i.yaw),
            o = (t - i.x) * e - (n - i.z) * a,
            s = (t - i.x) * a + (n - i.z) * e,
            c = yy(o, i.halfX),
            l = yy(s, i.halfZ),
            u = Math.hypot(c, l),
            d = i.radius + r;
        u >= d || (u > 0 ? (c *= d / u - 1, l *= d / u - 1) : i.halfX - Math.abs(o) < i.halfZ - Math.abs(s) ? c = (Math.sign(o) || 1) * (i.halfX + d - Math.abs(o)) : l = (Math.sign(s) || 1) * (i.halfZ + d - Math.abs(s)), t += c * e + l * a, n += l * e - c * a)
    }
    return [t, n]
}
var Sy = 300,
    Cy = e => e > Sy,
    wy = {
        halfX: 1,
        depth: .5
    },
    Ty = e => {
        let t = hi(0),
            n = hi(1).z - t.z;
        return hi(Math.min(59, Math.max(0, Math.round((e - t.z) / n))))
    },
    Ey = (e, t, n) => t + Math.min(n, Math.max(-n, e - t)),
    e2;

function t2(e) {
    e2 = {
        rooms: mr(e).map(t => ({
            id: t,
            box: nr(t, e)
        })),
        openings: rt.filter(t => e.includes(t)).map(t => {
            let {
                x: n,
                z: r,
                across: i
            } = or(t, e), a = fi / 2, o = ci / 2;
            return i === `x` ? {
                x: n,
                z: r,
                halfX: o,
                halfZ: a
            } : {
                x: n,
                z: r,
                halfX: a,
                halfZ: o
            }
        }),
        hearth: {
            x: 0,
            z: xr(nr(`living`, e)) + wy.depth / 2,
            yaw: 0,
            halfX: wy.halfX - .08,
            halfZ: wy.depth / 2 - .08,
            radius: .08
        }
    }
}
t2([]);

function n2(e, t) {
    let n = `living`,
        r = 1 / 0;
    for (let {
            id: i,
            box: a
        } of e2.rooms) {
        let o = Math.max(Math.abs(e - a.x) - a.halfX, Math.abs(t - a.z) - a.halfZ);
        o < r && (n = i, r = o)
    }
    return n
}

function r2(e, t, n) {
    let r = Ty(t),
        [i, a] = xy([e2.hearth], e - r.x, t - r.z, n),
        o = [i, a],
        s = 1 / 0,
        c = (e, t, n) => {
            let r = Ey(i, e.x, Math.max(0, t)),
                c = Ey(a, e.z, Math.max(0, n)),
                l = Math.hypot(r - i, c - a);
            l < s && (o = [r, c], s = l)
        };
    for (let {
            box: e
        } of e2.rooms) c(e, e.halfX - n, e.halfZ - n);
    for (let e of e2.openings) e.halfX < e.halfZ ? c(e, e.halfX + n, e.halfZ - n) : c(e, e.halfX - n, e.halfZ + n);
    return [r.x + o[0], r.z + o[1]]
}

function i2(e, t) {
    let {
        x: n,
        z: r
    } = hi(e), i = mr(t).map(e => nr(e, t)), a = Math.min(...i.map(e => e.x - e.halfX)), o = Math.max(...i.map(e => e.x + e.halfX)), s = Math.min(...i.map(xr)), c = Math.max(...i.map(e => e.z + e.halfZ));
    return {
        minX: n + a,
        minZ: r + s,
        width: o - a,
        depth: c - s
    }
}

function a2(e, t, n, r = 0, i = 0) {
    let a = hi(e),
        o = Su(t, n);
    return R(a.x + o.u, a.z + o.v, o.yaw, r, i)
}
var o2 = {
        v: -3.65,
        halfU: 1.2,
        halfV: 1.3
    },
    s2 = {
        v: 3.1,
        half: .42
    },
    c2 = {
        v: 5.35,
        radius: .36
    },
    l2 = .08,
    u2 = [...[{
        u: 0,
        v: o2.v,
        halfU: o2.halfU - l2,
        halfV: o2.halfV - l2,
        radius: l2
    }, {
        u: 0,
        v: s2.v,
        halfU: s2.half - l2,
        halfV: s2.half - l2,
        radius: l2
    }, {
        u: 0,
        v: c2.v,
        radius: c2.radius
    }, {
        u: .5,
        v: -5.35,
        halfU: .5,
        halfV: .24,
        radius: l2
    }, {
        u: -.62,
        v: -5.34,
        radius: .32
    }].map(({
        u: e,
        v: t,
        halfU: n,
        halfV: r,
        radius: i
    }) => {
        let [a, o] = wt(Cr, e, t);
        return {
            x: a,
            z: o,
            radius: i,
            ...n !== void 0 && {
                halfX: n,
                halfZ: r,
                yaw: Cr.yaw
            }
        }
    }), ...rn.map(({
        id: e
    }) => ({
        x: cn[e].x,
        z: cn[e].z,
        radius: .36
    }))],
    d2 = [{
        towards: [.94, .34],
        length: 37,
        height: .3,
        period: 7.3
    }, {
        towards: [.42, -.91],
        length: 19,
        height: .13,
        period: 4.7
    }],
    {
        PI: f2
    } = Math,
    p2 = 3431;

function m2(e, t, n) {
    let r = 0;
    for (let {
            towards: [i, a],
            length: o,
            height: s,
            period: c
        } of d2) r += s * Math.sin(2 * f2 * ((i * e + a * t) / o - n / c));
    return r
}
var h2 = {
        lift: 0,
        roll: 0,
        pitch: 0
    },
    g2 = {
        port: { ...h2
        },
        sea: { ...h2
        }
    },
    _2 = 1;

function v2(e, t) {
    _2 = +!t;
    let {
        port: n,
        sea: r
    } = g2;
    n.lift = _2 * (.035 * Math.sin(e * 1.1) + .015 * Math.sin(e * 1.9)), n.roll = _2 * .013 * Math.sin(e * .8 + 1), n.pitch = _2 * .006 * Math.sin(e * .63);
    let i = (t, n) => m2(...wt(Cr, t, n), e),
        a = i(0, 5.5),
        o = i(0, -5.5),
        s = i(-2.2, 0),
        c = i(2.2, 0);
    r.lift = _2 * .85 * (a + o + s + c) / 4, r.pitch = _2 * .75 * Math.atan2(a - o, 11), r.roll = _2 * (.8 * Math.atan2(c - s, 4.4) + .012 * Math.sin(e * 1.35))
}
var y2 = {
        minX: -142,
        minZ: -139,
        width: 368,
        depth: 195
    },
    b2 = C.x,
    x2 = 1.4,
    S2 = .88,
    C2 = [vn.x, vn.z],
    w2 = vn.yaw,
    T2 = R(j.x, j.z, j.yaw, 0, -1.95),
    E2 = {
        x: T2[0],
        z: T2[1],
        yaw: j.yaw,
        base: 4 + j.floor,
        halfX: 4.2,
        middle: 2.42
    },
    e4 = [.7, -.75],
    t4 = 1.2,
    n4 = [-8, 30],
    H = [-12, -.4],
    r4 = [Sd[0], Sd[1]],
    i4 = {
        x: -11.4,
        z: 30,
        yaw: 0
    },
    a4 = {
        x: gi[0] + 1.5,
        z: gi[1] - 2.35,
        yaw: 0
    },
    o4 = R(...C2, w2, 2.7, 5),
    s4 = {
        x: o4[0],
        z: o4[1],
        yaw: w2
    },
    c4 = Tt(-36, 10.8),
    l4 = r() ? {
        x: c4.x,
        z: c4.z,
        yaw: .38,
        radius: 1.62,
        cane: 1.98
    } : null,
    u4 = [
        [-50, -26, 10, 10, 13],
        [-39, -33, 13, 13, 22],
        [-28, -35, 11, 10, 17],
        [-19, -36, 9, 8, 12]
    ],
    d4 = [
        [.6, 41.3],
        [-17.8, 30],
        [-5, 23.6],
        [6.6, 25.6],
        [7.6, 14.6],
        [15.5, 11.8],
        [-1.6, -.4],
        [33.9, -9.9],
        [41, -19.2],
        [60.5, -19.3],
        [71.2, -14.6],
        [36.95, .1],
        [42.3, 3.5],
        [72, 8.6],
        [54.3, 8.6],
        [26, 24.2],
        [-7.6, 7.4],
        [-23, 22],
        [-24, -13],
        [-55.6, 12.4],
        [3.2, -14],
        [25, 10.6],
        [32.2, 4.5],
        [3, 3.6]
    ],
    f4 = {
        1: [-18.3, 30],
        4: [8.5, 14.9],
        7: [34.1, -10.7],
        11: [36.8, .2],
        13: [72.2, 10.6],
        16: [-8, 7.4]
    },
    p4 = d4.map((e, t) => f4[t] ? ? e),
    m4 = [...un.map(([e, t]) => [e, t, Math.atan2(Ct[0] - e, Ct[1] - t)]), ...it.map(([e, t]) => [e, t, Math.atan2(j.x - e, j.z - t)])],
    h4 = {
        hot_cocoa_stand: {
            x: -11.5,
            z: 24.2,
            yaw: .08
        },
        signpost: {
            x: 2.4,
            z: 19.4,
            yaw: .12
        },
        sled: {
            x: -2.4,
            z: -2.9,
            yaw: 1.3
        },
        wheelbarrow: {
            x: -17,
            z: -2.6,
            yaw: -.7
        },
        rowboat: {
            x: -20.6,
            z: 8,
            yaw: -1.42,
            y: Ci - .15
        }
    },
    U = {
        near: 2.95,
        far: 6.85,
        back: -2.9,
        front: 2.6
    },
    g4 = [
        [4.05, -1.75],
        [5.75, -1.75],
        [4.05, .75],
        [5.75, .75]
    ],
    _4 = {
        u: -1.35,
        v: 4.4
    },
    {
        PI: v4
    } = Math,
    y4 = ai.map((e, t) => ({ ...e,
        doorstep: R(e.x, e.z, e.yaw, 0, t < 6 ? 6.6 : 7.5)
    })),
    b4 = ai.map(({
        x: e,
        z: t,
        yaw: n
    }) => {
        let [r, i] = R(e, t, n, _4.u, _4.v);
        return {
            x: r,
            z: i,
            yaw: n
        }
    }),
    x4 = [{
        width: 4.2,
        points: [
            [4, 45],
            [4, 39],
            [2, 35],
            [3, 29],
            [4, 23],
            [7.6, 19],
            [11.2, 14.8],
            [13.2, 9], Ct
        ]
    }, {
        width: 4.6,
        points: [Ct, [31.2, -12],
            [38, -15.4],
            [45, -16.5],
            [62, -16.5],
            [67.8, -15],
            [69.8, -10.5]
        ]
    }, {
        width: 4.6,
        points: [Ct, [31.6, .2],
            [38.4, 4.6],
            [43, 9.4],
            [49, 11.8],
            [62, 11.8],
            [67.8, 10.4],
            [69.8, 6.2]
        ]
    }, {
        width: 4,
        points: [
            [62, -16.5],
            [67.8, -15],
            [69.8, -10.5],
            [69.8, -2],
            [69.8, 6.2],
            [67.8, 10.4],
            [62, 11.8]
        ]
    }, {
        width: 3.6,
        points: [Ct, [4.2, 0],
            [-2.6, 2.6],
            [-8, 4.4],
            [-15, 5]
        ]
    }, {
        width: 3.4,
        points: [
            [-9, 4.4],
            [-7.4, -1],
            [-9.4, -6.4],
            [-11, -10.2],
            [-16, -13],
            [-23, -10], Sr, [-42, -10],
            [-46, -6],
            [-48, 0],
            [-53, 8],
            [-51, 16],
            [-43, 22],
            [-34, 26],
            [-23, 25],
            [-16, 21],
            [-7, 20],
            [4, 22.4]
        ]
    }, {
        width: 3,
        points: [
            [-10, 4.6],
            [-9.6, 11],
            [-15, 17],
            [-16, 21]
        ]
    }, {
        width: 3,
        points: [
            [-15, -13],
            [-10, -21],
            [-9, -30],
            [-2, -34],
            [10, -32.5],
            [22, -32],
            [32, -31],
            [36.6, -27],
            [37.4, -21],
            [39, -15.8]
        ]
    }, {
        width: 2.4,
        points: [
            [-20, 24],
            [-20, 31],
            [-18, 37],
            [-10, 39],
            [-2, 39],
            [4, 39]
        ]
    }, {
        width: 3,
        points: [
            [4.4, 22.8],
            [13, 22.8],
            [22, 22.2],
            [31.4, 19.9],
            [38.6, 14.9],
            [43, 9.6]
        ]
    }, {
        width: 3,
        points: [Ct, R(...C2, w2, 0, 3)]
    }, ...y4.slice(0, 19).map(({
        x: e,
        z: t,
        doorstep: n
    }) => ({
        width: 1.75,
        points: [
            [e, t], n
        ]
    }))];

function S4(e, t, n = ri(e, t), r = _n(e, t)) {
    return -1.5 + (4 - 4.1 * li(e, t) - 1.6 * (1 - mn(-1.6, 1.35, r)) + 1.5) * mn(-1.25, .65, n)
}
var C4 = e => 4.07 + .95 * Math.max(0, 1 - ((e - Sr[0]) / 5.5) ** 2),
    w4 = [-1, 0, 1, 2].map(e => [O.x + (e - .5) * 6.46, e % 2 ? 1 : -1]),
    T4 = e => {
        let [t, n] = e.from, [r, i] = e.to, a = Math.hypot(r - t, i - n) / 2, o = Math.atan2(n - i, r - t);
        return {
            x: (t + r) / 2,
            z: (n + i) / 2,
            yaw: o,
            half: a,
            height: e => 4.07 + .8 * Math.max(0, 1 - (e / a) ** 2),
            lanterns: [-.62, -.2, .2, .62].map((e, t) => [e * a, t % 2 ? 1 : -1])
        }
    },
    E4 = ti.map(T4),
    e3 = T4(vr),
    t3 = T4(oi),
    n3 = ({
        x: e,
        z: t,
        yaw: n,
        half: r,
        height: i
    }) => {
        let a = 1.7 - r,
            [o, s] = R(e, t, n, a, 0);
        return {
            u: a,
            x: o,
            z: s,
            y: i(a) + 2.95,
            yaw: n - Math.PI / 2
        }
    },
    r3 = E4.map(n3),
    i3 = n3(e3),
    a3 = n3(t3),
    o3 = {
        x: -55.2,
        z: 5.6,
        yaw: .5
    },
    s3 = (e, t) => 4.07 + .8 * Math.max(0, 1 - ((t - e.x) / e.half) ** 2),
    c3 = e => s3(O, e),
    l3 = e => s3(C, e),
    u3 = w4.map(([e, t]) => [e - O.x + C.x, t]),
    d3 = {
        x: 81.6,
        z: 14.2,
        yaw: -.5
    };

function f3(e, t) {
    if (Cy(t)) return 4;
    if (dn(e, t)) {
        let n = bt(e, t);
        if (n !== null) return n + function(e, t) {
            let {
                lift: n,
                roll: r,
                pitch: i
            } = g2.sea, [a, o] = Ti(Cr, e, t);
            return n + r * a + i * o
        }(e, t)
    }
    let n = e > 18 && e < 36 && t < -12 && t > -28 ? yn(e, t) : 0;
    if (n) return 4 + n;
    let r = t < -5 ? lt(e, t) : null;
    if (r) return function(e, t, n) {
        let {
            along: r,
            length: i
        } = nt(e, t, n);
        return 4.07 + .8 * Math.max(0, 1 - (2 * r / i - 1) ** 2)
    }(r, e, t);
    if (t < -45 && e < -50) return S4(e, t) + _r(e, t);
    if (t < -60 && e > -30) return S4(e, t) + (e > 72 ? ir(e, t) : wn(e, t));
    if (e < O.x + O.half) {
        if (Math.abs(e - O.x) <= O.half && Math.abs(t - O.z) <= 1.65) return c3(e);
        if (e < O.x) return S4(e, t) + gy(e, t)
    }
    return e > C.x - C.half ? e <= C.x + C.half && Math.abs(t - C.z) <= 1.65 ? l3(e) : S4(e, t) + To(e, t) : Math.abs(e - Sr[0]) <= 5.5 && Math.abs(t - Sr[1]) <= 1.65 ? C4(e) : Math.abs(e - xi[0]) <= 1.85 && Math.abs(t - xi[1]) <= 7.25 ? Math.max(S2, S4(e, t)) : Math.abs(e - gi[0]) <= 5 && Math.abs(t - gi[1]) <= 1.55 ? 4.1 : S4(e, t)
}
var p3 = [
        [-57, 5],
        [-46, 12.5],
        [-32, 20.5],
        [-25, 36],
        [-48, -13],
        [-27.5, -17],
        [-17, -27],
        [1, -39],
        [17, -28],
        [83.6, -1],
        [30, 29],
        [10, 36],
        [-6.4, 13.4],
        [-20, 17],
        [72, -29],
        [44.6, -2.6],
        [-13, -29]
    ],
    m3 = [
        [-49.5, -14.6],
        [-20, -17],
        [-37, 31],
        [-5, -25],
        [17, 31],
        [-57.4, .8]
    ],
    h3 = [
        [-66, -11],
        [-64, 26],
        [-51, 42],
        [-45.5, 51],
        [-19, 55.5],
        [24, 45.5],
        [42, 41.5],
        [60, 36],
        [82, 30],
        [93, 4],
        [92, -27]
    ],
    g3 = (e, t) => _3(x4, e, t);

function _3(e, t, n) {
    let r = 1 / 0;
    for (let {
            points: i,
            width: a
        } of e)
        for (let e = 1; e < i.length; e++) {
            let [o, s] = i[e - 1], [c, l] = i[e], u = c - o, d = l - s, f = rr(((t - o) * u + (n - s) * d) / (u * u + d * d), 0, 1);
            r = Math.min(r, Math.hypot(t - o - f * u, n - s - f * d) - a / 2)
        }
    return r
}
var v3 = (e, t) => Math.min(...y4.map(n => {
        let r = e - n.x,
            i = t - n.z,
            a = Math.cos(n.yaw),
            o = Math.sin(n.yaw),
            s = (r * a - i * o) * n.side,
            c = r * o + i * a;
        return Math.hypot(s - rr(s, -3, U.far), c - rr(c, -3.2, 3.4))
    })),
    W = [],
    y3 = [
        [-16, 48],
        [-21, 44],
        [-28, 43],
        [-32, 40],
        [-40, 42],
        [-47, 38]
    ],
    b3 = (e, t) => e < -16 && t > 34 && _3([{
        width: 4,
        points: y3
    }], e, t) < 0,
    x3 = (e, t) => mn(32, 48, t) * (1 - mn(12, 21, Math.abs(e + 3))),
    S3 = bf(423),
    C3 = (e, t, n, r) => e.every(e => Math.hypot(e[0] - t, e[1] - n) > r);
for (let [e, t, n, r, i, a] of [
        [-58, -17, 13, 44, 18, .62],
        [-49, 26, 28, 14, 14, .62],
        [-44, 17, 19, 5, 5, .35],
        [-30, -24, 15, 9, 8, .5],
        [-12, -46, 58, 14, 27, .72],
        [46, -42, 28, 11, 13, .75],
        [81, -28, 5, 42, 5, .7],
        [24, 23, 50, 13, 17, .55],
        [-17, 9, 11, 9, 4, .6],
        [-20.5, 35, 4, 7, 2, .5],
        [7, 24, 14, 13, 7, .55],
        [38, -34, 7, 8, 2, .4],
        [-9, -28, 13, 16, 4, .5],
        [44, -4.6, 21, 4.4, 3, .9],
        [73, 12, 12, 11, 5, .7],
        [-3, 14.5, 7, 6, 1, 1],
        [37, -7, 5, 9, 1, 1],
        [-7, 10, 6, 8, 2, .4],
        [-20, -9, 8, 6, 1, .5],
        [25, -29.6, 12, 6, 4, .75],
        [2, -31, 10, 4, 1, 1]
    ])
    for (let o = 0, s = 0; o < 260 && s < i; o++) {
        let i = e + S3() * n,
            o = t + S3() * r;
        ri(i, o) < 2 || b3(i, o) || _n(i, o) < 2 || x3(i, o) > .08 || u4.some(([e, t, n, r]) => Math.hypot((i - e) / n, (o - t) / r) < 1.12) || W.some(e => Math.hypot(i - e.x, o - e.z) < 3.7) || v3(i, o) < 1.5 || !C3([C2], i, o, 7.4) || !C3([
            [j.x, j.z]
        ], i, o, 7) || !C3([_f], i, o, 4) || !C3([H], i, o, 5.6) || !C3(_t, i, o, 3.6) || !C3(p4, i, o, 2.2) || Object.values(h4).some(e => Math.hypot(e.x - i, e.z - o) < 2.6) || !C3(p3, i, o, 2.1) || !C3(m3, i, o, 2.6) || g3(i, o) < 1.25 || (W.push({
            x: i,
            z: o,
            species: S3() < a ? 0 : S3() < .5 ? 1 : 2,
            size: 1.12 + S3() * .75,
            yaw: S3() * 6.28
        }), s++)
    }
for (let e = W.length; e--;) li(W[e].x, W[e].z) > .12 && W.splice(e, 1);
var w3 = (e, t) => e > 10.8 && e < 26.2 && t > 23.2 && t < 38.5;
for (let e = W.length; e--;) w3(W[e].x, W[e].z) && W.splice(e, 1);
for (let e = m3.length; e--;) w3(...m3[e]) && m3.splice(e, 1);
x4.push({
    width: 3.6,
    points: [
        [18.6, 22.5],
        [18.6, 27]
    ]
}), x4.push({
    width: 3,
    points: [
        [-52.6, 7.6],
        [-55.4, 9],
        [-59, 9]
    ]
});
for (let e of W) e.x < -54 && Math.abs(e.z - O.z) < 3.4 && (e.x = -56.9, e.z = .6);
W.push(...cy), x4.push({
    width: 3.1,
    points: [
        [-60, -10.4], ti[0].from, [-56, -4.4],
        [-51.6, -4.6],
        [-46.6, -4.8]
    ]
}, {
    width: 2.3,
    points: [
        [-55.6, -4.6],
        [-50, -4.4],
        [-47.9, .2]
    ]
}, {
    width: 2.3,
    points: [
        [-55.6, -4.7],
        [-49.4, -5],
        [-45, -8]
    ]
});
for (let e = W.length - 1; e >= 0; e--) {
    let {
        x: t,
        z: n
    } = W[e], {
        along: r,
        across: i,
        length: a
    } = nt(ti[0], t, n);
    t > -62 && t < -45 && (g3(t, n) < .9 || r > 0 && r < a && Math.abs(i) < 3.4) && W.splice(e, 1)
}
W.push(...mh), x4.push({
    width: 3,
    points: [
        [67.8, 10.4],
        [72, 11],
        [78, 11],
        [88, 11]
    ]
});
for (let e = W.length; e--;)(W[e].x > 70 && W[e].x < 90 && Math.abs(W[e].z - C.z) < 3.2 || Math.hypot(W[e].x - d3.x, W[e].z - d3.z) < 2.6) && W.splice(e, 1);
x4.push({
    width: 3,
    points: [
        [22, -32],
        [23.6, -36],
        [24, -40], vr.from
    ]
});
for (let e = W.length; e--;) W[e].z < -32 && W[e].z > -50 && Math.abs(W[e].x - 24) < 3.6 && W.splice(e, 1);
W.push(...p1);
var T3 = (e, t) => _3(a1, e, t),
    E3 = (e, t) => _3([..._m, ...y4.slice(19).map(e => ({
        width: 1.75,
        points: [
            [e.x, e.z], e.doorstep
        ]
    }))], e, t); {
    let e = bf(5150);
    for (let t = 0, n = 0; t < 4e3 && n < 78; t++) {
        let t = 101 + e() * 121,
            r = -51 + e() * 98;
        ri(t, r) < 2.3 || v3(t, r) < 1.4 || E3(t, r) < 1.4 || Math.hypot(t - yr.x, r - yr.z) < 14.5 || Math.hypot(t - im.x, r - im.z) < 6 || Math.hypot(t - nm.x, r - nm.z) < 6 || [...xp, Sp, L].some(e => Math.hypot(e.x - t, e.z - r) < 5.4) || !C3(xm, t, r, 2.2) || !C3(Tm, t, r, 2.1) || W.some(e => Math.hypot(t - e.x, r - e.z) < 3.9) || (W.push({
            x: t,
            z: r,
            species: e() < .42 ? 0 : e() < .5 ? 1 : 2,
            size: 1.1 + e() * .7,
            yaw: e() * 6.28
        }), n++)
    }
}
_m[_m.indexOf(pm)] = mm, _m[_m.indexOf(hm)] = gm;
for (let e = W.length; e--;)(gt(N, W[e].x, W[e].z, 1.9) || W[e].x > 120 && W[e].x < 130 && _3([mm], W[e].x, W[e].z) < .9) && W.splice(e, 1);
_m.push({
    width: 3,
    points: [
        [158.7, -30.9],
        [158.7, -36],
        [158.7, -40], oi.from
    ]
});
for (let e = W.length; e--;) W[e].x > 120 && W[e].z < -32 && W[e].z > -52 && Math.abs(W[e].x - oi.from[0]) < 3.4 && W.splice(e, 1);
W.push(...p0);
var e6 = (e, t) => _3(S1, e, t),
    t6 = [],
    G = bf(2024),
    n6 = (e, t, n, r, i, a = !0) => t6.push({
        x: e,
        z: t,
        base: n,
        top: r,
        radius: i,
        yaw: G() * 6.28,
        snow: a
    });

function r6(e) {
    for (let t = 0, n = e.length - 1, r = 0; t < e.length; n = t++) {
        let [i, a] = e[n], [o, s] = e[t], c = Math.hypot(o - i, s - a), l = (s - a) / c, u = -(o - i) / c, d = ri((i + o) / 2 + l, (a + s) / 2 + u) < 0 ? 1 : -1;
        for (; r < c; r += 1.75 + G() * .75) {
            let e = r / c,
                t = i + (o - i) * e,
                n = a + (s - a) * e,
                f = e => [t + l * d * e, n + u * d * e],
                p = f(-2.2),
                m = li(...p);
            if (m > .88) continue;
            let ee = S4(...p),
                [te, ne] = f(.18 + G() * .45);
            if (n6(te, ne, -1.9, ee - .25 + G() * .42 - m * .8, 1.35 + G() * .5, m < .35), G() < .72) {
                let [e, t] = f(1.45 + G() * .8);
                n6(e, t, -1.9, Math.max(.25, (ee - .6) * (.22 + G() * .5)), .95 + G() * .65, G() < .45)
            }
        }
        r -= c
    }
}
r6(di);
var i6 = (e, t, n, r, i) => {
    let a = 0,
        o = i;
    for (let i = 0; i < 18; i++) {
        let i = (a + o) / 2;
        _n(e + n * i, t + r * i) < 0 ? a = i : o = i
    }
    let s = e + n * (a + .12),
        c = t + r * (a + .12);
    Math.abs(c - gi[1]) < 2.5 && s > gi[0] - 6 || Math.abs(c - Sr[1]) < 2.7 && Math.abs(s - Sr[0]) < 7 || _n(s + n * .5, c + r * .5) < .2 || G() < .12 || n6(s, c, Ci - .75, 4.02 + G() * .3, .62 + G() * .42, G() < .7)
};
for (let e = 0; e < 6.28; e += .092) i6(...tr, Math.cos(e), Math.sin(e), 24);
for (let e = -21; e < -4; e += 1.25)
    for (let t of [-1, 1]) i6(Sr[0] + rr((e - Sr[1]) / 14, -1, 1) * 3, e, t, 0, 6);
for (let [e, t, n, r, i] of u4)
    for (let a = G(); a < 6.4; a += .36 + G() * .2) {
        let o = .74 + G() * .14,
            s = e + Math.cos(a) * n * o,
            c = t + Math.sin(a) * r * o;
        Math.abs(s - dt[0]) < 4.6 && c > dt[1] - 9 || n6(s, c, -2, 4 + i * (.12 + G() * .24), 1.8 + G() * 1.3)
    }
for (let e of [-1, 1])
    for (let [t, n, r, i] of [
            [3.7, 1.1, 8.6, 1.75],
            [3.5, -1.1, 12.6, 1.9],
            [3.3, -3.4, 16.4, 2],
            [5.7, -.5, 7.3, 1.9]
        ]) n6(dt[0] + e * t, dt[1] + n, 1, r + G() * .9, i);
var a6 = [],
    o6 = [],
    s6 = [],
    c6 = [],
    l6 = []; {
    let e = t6.length;
    r6(lr), a6.push(...t6.splice(e)), r6(pi), o6.push(...t6.splice(e)), r6(Er), s6.push(...t6.splice(e)), r6(br), c6.push(...t6.splice(e)), r6(hr), l6.push(...t6.splice(e));
    for (let e of [...t6, ...a6, ...o6, ...s6, ...c6, ...l6])([O, C].some(t => Math.abs(e.z - t.z) < 1.7 + e.radius && Math.abs(e.x - t.x) < t.half) || e.z < -4 && [...ti, vr, oi].some(t => {
        let {
            along: n,
            across: r,
            length: i
        } = nt(t, e.x, e.z);
        return Math.abs(r) < 1.7 + e.radius && n > -e.radius && n < i + e.radius
    })) && (e.top = Math.min(e.top, 2.9))
}
var u6 = .56,
    d6 = .29,
    f6 = 1.32,
    p6 = 1.45,
    m6 = .6,
    h6 = {
        x: an[0],
        z: an[1],
        yaw: 0,
        y: -.15
    },
    g6 = [-.18, .92],
    _6 = .56,
    v6 = [...yt.flatMap(([e, t], n) => [
        [1.4972, -.4012],
        [0, -1.55],
        [-1.4972, -.4012]
    ].map(([r, i]) => {
        let [a, o] = R(e, t, e4[n], r * t4, i * t4);
        return {
            x: a,
            z: o,
            top: 4.4536,
            yaw: Math.atan2(e - a, t - o),
            lean: .17,
            kind: `fire`
        }
    })), ..._t.flatMap(([e, t]) => [...[-1, 1].map(n => ({
        x: e,
        z: t + n * f6,
        top: 4.5600000000000005,
        yaw: n > 0 ? v4 : 0,
        lean: .2,
        kind: `table`
    })), ...[-1, 1].map(n => ({
        x: e + n * p6,
        z: t,
        top: 4.5600000000000005,
        yaw: -n * v4 / 2,
        lean: .2,
        kind: `table`
    }))]), ...xn.flatMap(([e, t]) => [-1, 1].map(n => ({
        x: e,
        z: t + n * f6,
        top: 4.5600000000000005,
        yaw: n > 0 ? v4 : 0,
        lean: .2,
        kind: `trade`
    }))), ...m4.flatMap(([e, t, n]) => [-.62, .62].map(r => {
        let [i, a] = R(e, t, n, r, 0);
        return {
            x: i,
            z: a,
            top: 4.6,
            yaw: n,
            lean: .2,
            kind: `bench`
        }
    })), ...g6.map(e => ({
        x: h6.x + .3,
        z: h6.z + e,
        top: h6.y + _6,
        yaw: h6.yaw,
        lean: 0,
        kind: `boat`
    })), ...[...uy, ...dh, ...wm, ...h1, ...t0].map(({
        y: e,
        ...t
    }) => ({ ...t,
        top: 4 + e
    }))],
    y6 = {
        x: _f[0],
        z: _f[1],
        top: 4.8,
        yaw: 0,
        lean: 0,
        kind: `trampoline`
    },
    b6 = 1.95,
    x6 = {
        x: st[0],
        z: st[1],
        top: 4,
        yaw: _i.yaw,
        lean: 0,
        kind: `ferris`
    },
    S6 = {
        x: A.x,
        z: A.z,
        top: 4,
        yaw: 0,
        lean: 0,
        kind: `carousel`
    },
    C6 = e => {
        let [t, n] = R(e.x, e.z, e.yaw, 0, e.lean);
        return [t, e.top - .153 * x2, n]
    },
    w6 = {
        x: H[0],
        z: H[1] + .82,
        floor: 4.42
    },
    T6 = [H[0], H[1] + 3.1],
    K = (e, t) => e.map(([e, n]) => ({
        x: e,
        z: n,
        radius: t
    })),
    E6 = [...y4.map(({
        x: e,
        z: t,
        yaw: n
    }) => ({
        x: e,
        z: t,
        yaw: n,
        radius: .28,
        halfX: 2.15,
        halfZ: 2.12
    })), ...y4.flatMap(({
        x: e,
        z: t,
        yaw: n,
        side: r
    }) => [
        [(U.near + U.far) / 2, U.back, (U.far - U.near) / 2, 0],
        [U.far, (U.back + U.front) / 2, 0, (U.front - U.back) / 2],
        [U.far - 1.1, U.front, 1.1, 0]
    ].map(([i, a, o, s]) => {
        let [c, l] = R(e, t, n, i * r, a);
        return {
            x: c,
            z: l,
            yaw: n,
            radius: .1,
            halfX: o,
            halfZ: s
        }
    })), ...b4.map(({
        x: e,
        z: t
    }) => ({
        x: e,
        z: t,
        radius: .2
    })), {
        x: C2[0],
        z: C2[1],
        yaw: w2,
        halfX: 4.15,
        halfZ: 3.25,
        radius: .25
    }, ...K([-1.45, 1.45].map(e => R(...C2, w2, e, 4.55)), .15), {
        x: H[0],
        z: H[1],
        halfX: 2.75,
        halfZ: 2.1,
        radius: .2
    }, ...K([
        [H[0] - 3.4, H[1] + 1.2],
        [H[0] + 3.35, H[1] + 1.2]
    ], .44), {
        x: E2.x,
        z: E2.z,
        yaw: E2.yaw,
        halfX: E2.halfX,
        halfZ: .25,
        radius: .15
    }, ...[
        [-j.halfX, 0, 0, j.halfZ],
        [j.halfX, 0, 0, j.halfZ],
        [0, -j.halfZ, j.halfX, 0], ...[-1, 1].map(e => [e * (j.halfX + j.steps.halfX) / 2, j.halfZ, (j.halfX - j.steps.halfX) / 2, 0])
    ].map(([e, t, n, r]) => {
        let [i, a] = R(j.x, j.z, j.yaw, e, t);
        return {
            x: i,
            z: a,
            yaw: j.yaw,
            halfX: n,
            halfZ: r,
            radius: .1
        }
    }), { ...i4,
        halfX: 1.75,
        halfZ: .12,
        radius: .15
    }, { ...s4,
        halfX: .9,
        halfZ: .25,
        radius: .15
    }, ...l4 ? [{ ...l4
    }, ...K([-1, 1].map(e => R(l4.x, l4.z, l4.yaw, e * l4.cane, -.06)), .2)] : [], { ...h4.hot_cocoa_stand,
        halfX: 1.2,
        halfZ: .8,
        radius: .15
    }, { ...pt,
        halfX: 1.2,
        halfZ: .8,
        radius: .15
    }, {
        x: 18.6,
        z: 36.2,
        yaw: 0,
        halfX: 5.5,
        halfZ: .12,
        radius: .15
    }, {
        x: 13.1,
        z: 31.9,
        yaw: 0,
        halfX: .12,
        halfZ: 4.3,
        radius: .15
    }, {
        x: 24.1,
        z: 31.9,
        yaw: 0,
        halfX: .12,
        halfZ: 4.3,
        radius: .15
    }, {
        x: 13.1,
        z: 26.4,
        yaw: 0,
        halfX: .24,
        halfZ: .24,
        radius: .15
    }, {
        x: 24.1,
        z: 26.4,
        yaw: 0,
        halfX: .24,
        halfZ: .24,
        radius: .15
    }, { ...h4.signpost,
        radius: .2
    }, { ...o3,
        halfX: .95,
        halfZ: .05,
        radius: .12
    }, {
        x: _f[0],
        z: _f[1],
        radius: b6
    }, {
        x: _f[0],
        z: _f[1] + 2,
        halfX: .2,
        halfZ: .1,
        radius: .15
    }, { ...h4.sled,
        halfX: .25,
        halfZ: .85,
        radius: .12
    }, { ...h4.wheelbarrow,
        halfX: .25,
        halfZ: .85,
        radius: .12
    }, ...K([Ct], 2.65), ...K(yt, .92 * t4), ...[..._t, ...xn].map(([e, t]) => ({
        x: e,
        z: t,
        halfX: .8,
        halfZ: .66,
        radius: .14
    })), ...v6.filter(e => e.kind === `fire` || e.kind === `table` || e.kind === `trade`).map(({
        x: e,
        z: t,
        yaw: n,
        kind: r
    }) => r === `fire` ? {
        x: e,
        z: t,
        yaw: n,
        halfX: .55 * t4,
        halfZ: .05,
        radius: .2
    } : {
        x: e,
        z: t,
        radius: d6
    }), ...m4.map(([e, t, n]) => ({
        x: e,
        z: t,
        yaw: n,
        halfX: 1.2,
        halfZ: .05,
        radius: .24
    })), ...K(d4, .18), ...K(p3, .78), ...K(m3, .68), ...W.map(({
        x: e,
        z: t,
        size: n
    }) => ({
        x: e,
        z: t,
        radius: .26 * n
    })), ...dy, ...K(ly, .78), ...Si.map(({
        x: e,
        z: t,
        yaw: n,
        radius: r,
        halfX: i,
        halfZ: a
    }) => ({
        x: e,
        z: t,
        yaw: n,
        radius: r,
        halfX: i,
        halfZ: a
    })), {
        x: ct.x,
        z: ct.z,
        yaw: ct.yaw,
        halfX: .75,
        halfZ: .1,
        radius: .12
    }, {
        x: ar.x,
        z: ar.z,
        halfX: 1.35,
        halfZ: .3,
        radius: .08
    }, {
        x: gn.x,
        z: gn.z,
        radius: .38
    }, ...K([-1.36, 1.36].map(e => [ar.x + e, ar.z - 1.3]), .2), {
        x: nn.x,
        z: nn.z,
        halfX: 2.8,
        halfZ: .24,
        radius: .08
    }, ...K(fh, .34), ...K(hh, .78), { ...d3,
        halfX: .95,
        halfZ: .05,
        radius: .12
    }, ...eh, ...g1, ...K(l1, .18), ...K(f1, .78), ...C0, ...u0.map(({
        x: e,
        z: t
    }) => ({
        x: e,
        z: t,
        radius: .18
    })), ...K(s0, .78), ...u2],
    eb = 6,
    tb = 8,
    nb = (e, t) => Math.floor(e / tb) * 1e3 + Math.floor(t / tb),
    rb = new Map;
for (let e of E6)
    for (let t = Math.floor((e.x - eb) / tb); t <= Math.floor((e.x + eb) / tb); t++)
        for (let n = Math.floor((e.z - eb) / tb); n <= Math.floor((e.z + eb) / tb); n++) {
            let r = t * 1e3 + n;
            rb.has(r) || rb.set(r, []), rb.get(r).push(e)
        }

function ib(e, t, n) {
    let r = li(e, t),
        i = ri(e, t) - .85 - n,
        a = Math.min(1.85 - n - Math.abs(e - xi[0]), 7.25 - n - Math.abs(t - xi[1])),
        o = Math.min(1.54 - n - Math.abs(t - Sr[1]), 5.5 - Math.abs(e - Sr[0])),
        s = Math.min(1.54 - n - Math.abs(t - O.z), O.half - Math.abs(e - O.x)),
        c = -1 / 0;
    if (t < -3)
        for (let r of yi(e, t)) {
            let {
                along: i,
                across: a,
                length: o
            } = nt(r, e, t);
            c = Math.max(c, Math.min(1.54 - n - Math.abs(a), i, o - i))
        }
    let l = Math.min(1.55 - n - Math.abs(t - gi[1]), 5 - n + e - gi[0], 8 - (e - gi[0])),
        u = Math.min(1.54 - n - Math.abs(t - C.z), C.half - Math.abs(e - C.x)),
        d = _n(e, t) - .85 - n,
        f = Math.min(Math.max(Math.min(i, (.94 - r) * 12), a, s, c, u, mt(e, t, n)), Math.max(d, o, l));
    t < -45 && e < -50 && (f = Math.min(f, er(e, t, n)));
    for (let [r, i, a, o] of u4) f = Math.min(f, (Math.hypot((e - r) / a, (t - i) / o) - 1) * Math.min(a, o) - n);
    return f
}

function ab(e, t, n = .45) {
    if (Cy(t)) return r2(e, t, n);
    for (let r = 0; r < 4; r++) {
        let r = !1;
        for (let i of rb.get(nb(e, t)) ? ? []) {
            if (Math.abs(e - i.x) > eb || Math.abs(t - i.z) > eb) continue;
            let a = Math.cos(i.yaw ? ? 0),
                o = Math.sin(i.yaw ? ? 0),
                s = (e - i.x) * a - (t - i.z) * o,
                c = (e - i.x) * o + (t - i.z) * a,
                l = i.halfX ? ? 0,
                u = i.halfZ ? ? 0,
                d = s - rr(s, -l, l),
                f = c - rr(c, -u, u),
                p = Math.hypot(d, f),
                m = i.radius + n;
            p >= m || (p > 0 ? (d *= m / p - 1, f *= m / p - 1) : l - Math.abs(s) < u - Math.abs(c) ? d = (Math.sign(s) || 1) * (l + m - Math.abs(s)) : f = (Math.sign(c) || 1) * (u + m - Math.abs(c)), e += d * a + f * o, t += f * a - d * o, r = !0)
        }
        let i = ib(e, t, n);
        if (i < 0) {
            let a = ib(e + .01, t, n) - ib(e - .01, t, n),
                o = ib(e, t + .01, n) - ib(e, t - .01, n),
                s = Math.hypot(a, o) || 1;
            e -= a * i / s, t -= o * i / s, r = !0
        }
        if (!r) break
    }
    return [e, t]
}

function ob(e, t) {
    return Cy(t) ? `Casa` : dn(e, t) ? `Alta Mar` : t < -39 && e < -50 && (ri(e, t) > -2 || lt(e, t)) ? pn(e, t) < T.outer ? `Coliseo` : `Isla del Coliseo` : t < -46 && e > -32 && e < 72 && (t < -58 || lt(e, t)) ? {
        hall: `Sala de Actos`,
        cowork: `Cowork`,
        cafe: `Cafetería`,
        museum: `Museo`,
        gallery: `Galería de Arte`,
        none: `Isla del Cowork`
    }[si(e, t) ? .id ? ? `none`] : ut(e, t) || t < -43 && e > 100 && lt(e, t) ? tn(e, t) ? `Establo` : `Isla Huerto` : t < -12 && e < -50 && lt(e, t) ? `Isla del Coliseo` : e < O.x || e < O.x + O.half && Math.abs(t - O.z) < 2 ? `Isla de la Feria` : e > b2 || e > C.x - C.half && Math.abs(t - C.z) < 2 ? wo(e, t) ? `Comisaría` : `Barrio del Faro` : Math.abs(e - xi[0]) < 2 && t >= 43 ? `Muelle del Mar` : li(e, t) > .14 ? e < -26 ? `El Barco` : `Playa Sur` : t > 19 && e >= -21 && e < 9 ? `Parque 1v1` : t < -6 && e < -21 && e > -45 ? `Puente y Cascada` : _n(e, t) < 5 || Math.hypot(e - H[0], t - H[1]) < 7 ? `Lago de Agua Dulce` : Math.hypot(e - Ct[0], t - Ct[1]) < 17 ? `Plaza Central` : e < -5 || t < -30 ? `Bosque Oeste` : `Pueblo`
}

function sb(e = 1) {
    return new Ce({
        uniforms: {
            lamps: g.lamps,
            strength: {
                value: e
            }
        },
        vertexShader: `
      varying vec2 at;
      void main() {
        at = uv * 2.0 - 1.0;
        vec4 spot = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          spot = instanceMatrix * spot;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * spot;
      }`,
        fragmentShader: `
      uniform float lamps;
      uniform float strength;
      varying vec2 at;
      void main() {
        float near = max(0.0, 1.0 - length(at));
        #if ${Number(en)}
          gl_FragColor = vec4(mix(vec3(0.16, 0.06, 0.0), vec3(1.0, 0.6, 0.1), lamps) * strength * near * sqrt(near), 1.0);
          return;
        #endif
        vec3 warm = mix(vec3(1.5, 0.97, 0.6), vec3(6.4, 3.3, 1.35), lamps);
        gl_FragColor = vec4(mix(vec3(1.0), warm, strength * near * sqrt(near)), 1.0);
      }`,
        transparent: !0,
        depthWrite: !1,
        fog: !1,
        toneMapped: !1,
        blending: 5,
        blendSrc: 208,
        blendDst: en ? 201 : 200,
        blendSrcAlpha: 200,
        blendDstAlpha: 201
    })
}
var q = n(),
    cb = 6,
    lb = .6,
    ub = class {
        limit;
        matrices;
        colors;
        spheres = [];
        sent = [];
        next = [];
        mesh;
        constructor(e) {
            this.mesh = e, e.updateWorldMatrix(!0, !1), this.limit = e.count, this.matrices = Float32Array.from(e.instanceMatrix.array), this.colors = e.instanceColor ? Float32Array.from(e.instanceColor.array) : null, e.geometry.computeBoundingSphere();
            let t = new tt;
            for (let n = 0; n < e.instanceMatrix.count; n++) {
                let r = e.geometry.boundingSphere.clone().applyMatrix4(t.fromArray(this.matrices, n * 16));
                r.radius += lb, this.spheres.push(r), this.sent.push(n)
            }
            e.computeBoundingSphere()
        }
        restore() {
            this.mesh.count = this.limit, this.mesh.instanceMatrix.copyArray(this.matrices).needsUpdate = !0, this.colors && (this.mesh.instanceColor.copyArray(this.colors).needsUpdate = !0)
        }
        keep(e) {
            let {
                mesh: t,
                next: n,
                sent: r,
                spheres: i,
                matrices: a,
                colors: o
            } = this;
            n.length = 0;
            for (let t = 0; t < this.limit; t++) e.intersectsSphere(i[t]) && n.push(t);
            if (t.count !== n.length && (t.count = n.length), n.length <= r.length && n.every((e, t) => r[t] === e)) return;
            let s = t.instanceMatrix.array,
                c = t.instanceColor ? .array;
            n.forEach((e, t) => {
                for (let n = 0; n < 16; n++) s[t * 16 + n] = a[e * 16 + n];
                if (c && o)
                    for (let n = 0; n < 3; n++) c[t * 3 + n] = o[e * 3 + n]
            }), t.instanceMatrix.needsUpdate = !0, t.instanceColor && (t.instanceColor.needsUpdate = !0), this.sent = n.slice()
        }
    },
    db = new Map,
    fb = new tt,
    pb = new tt,
    mb = new ae;

function hb(e, t = en) {
    return !t || e.count < cb || db.set(e, null), e
}

function gb(e, t) {
    let n = e.layers.isEnabled(0),
        r = e;
    for (; r && r !== t; r = r.parent) n && = r.visible;
    return r ? n ? `shown` : `hidden` : `gone`
}

function _b(e, t) {
    if (db.size) {
        fb.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse);
        for (let [t, n] of db) {
            let r = gb(t, e);
            if (r === `gone` && n && (n.restore(), db.delete(t)), r !== `shown`) continue;
            let i = n ? ? new ub(t);
            n || db.set(t, i), i.keep(mb.setFromProjectionMatrix(pb.multiplyMatrices(fb, t.matrixWorld)))
        }
    }
}
var J = {
        home: !0,
        coming: !1,
        fair: !1,
        fairReady: !1,
        arenaComing: !1,
        arena: !1,
        arenaReady: !1,
        eastComing: !1,
        east: !1,
        eastReady: !1,
        hubComing: !1,
        hub: !1,
        hubReady: !1,
        farmComing: !1,
        farm: !1,
        farmReady: !1,
        sea: !1,
        seaReady: !1,
        north: !1,
        preparing: null,
        both: !1
    },
    vb = -30,
    yb = -46,
    bb = -41,
    xb = O.x + 5,
    Sb = O.x,
    Cb = -32,
    wb = -28,
    Tb = -90,
    Eb = -36,
    e8 = -40,
    t8 = 100,
    n8 = 64,
    r8 = 69,
    i8 = 40,
    a8 = 73,
    o8 = 68,
    s8 = 124,
    c8 = 119,
    l8 = -24,
    u8 = -34,
    d8 = -30,
    f8 = -62,
    p8 = -57,
    m8 = -8,
    h8 = -37,
    g8 = -33,
    _8 = -66,
    v8 = -61;

function y8(e, t = 0) {
    let n = Math.hypot(e - T.x, t - T.z);
    J.north = t < (J.north ? wb : Cb) && e < -45, J.arenaComing = J.both || n < t8, J.arena = J.both || n < (J.arena ? r8 : n8), J.coming = J.both || e < vb, J.fair = J.both || (J.north ? e < Tb && t > (J.fair ? e8 : Eb) : e < (J.fair ? bb : yb));
    let r = e > -40 && e < 74;
    J.hubComing = J.both || r && t < l8, J.hub = J.both || r && t < (J.hub ? d8 : u8), J.eastComing = J.both || e > i8 && !ln(e, t), J.east = J.both || e > (J.east ? o8 : a8) && !(ut(e, t) && t < (J.east ? _8 : v8));
    let i = e > 100 || ut(e, t);
    J.farmComing = J.both || i && t < m8, J.farm = J.both || i && t < (J.farm ? g8 : h8), J.sea = dn(e, t), J.home = J.both || !J.sea && !J.north && !ut(e, t) && !(ln(e, t) && t < (J.home ? f8 : p8)) && e > (J.home ? Sb : xb) && e < (J.home ? s8 : c8)
}

function b8(e, t) {
    if (dn(e, t)) return J.sea && J.seaReady;
    switch (xt(e, t)) {
        case `fair`:
            return J.fair && J.fairReady;
        case `arena`:
            return J.arena && J.arenaReady;
        case `east`:
            return J.east && J.eastReady;
        case `hub`:
            return J.hub && J.hubReady;
        case `farm`:
            return J.farm && J.farmReady;
        default:
            return J.home
    }
}
var x8 = 50,
    S8 = 46,
    C8 = ({
        x: e,
        z: t
    }) => dn(e, t) ? J.sea : t < wb && e < -45 ? J.arena : ln(e, t) ? J.hub : ut(e, t) ? J.farm : e < O.x ? J.fair : e > b2 ? J.east : J.home || !J.east && !J.hub && !J.farm && e <= -24;

function w8(e, t, n) {
    return J.both || C8(e) ? !1 : Math.hypot(e.x - t.x, e.z - t.z) > (n ? S8 : x8)
}
var T8 = 31,
    E8 = (e, t) => {
        let n = 0;
        for (; n < e.length && e[n] < t;) n++;
        return n
    };

function ex(e, t, n = -24) {
    e.traverse(e => {
        if (!(`geometry` in e)) return;
        let r = e.userData.west,
            i = r && !t ? E8(r, n) : r ? .length ? ? Number(t);
        r && ! function(e, t) {
            return db.has(e) ? (db.get(e) || db.set(e, new ub(e)), db.get(e).limit = t, !0) : !1
        }(e, i) && (e.count = i), e.layers.set(i ? 0 : T8)
    })
}
var tx = new WeakMap;

function nx(e, t, n, r = () => !0, i = {}) {
    let a = tx.get(e) ? ? new Set;
    if (a.has(t)) return !1;
    tx.set(e, a.add(t));
    let o = e.onBeforeCompile,
        s = e.customProgramCacheKey,
        c = o.toString(),
        l = Object.hasOwn(e, `customProgramCacheKey`);
    return e.onBeforeCompile = (t, a) => {
        o.call(e, t, a), Object.assign(t.uniforms, i), r() && n(t)
    }, e.customProgramCacheKey = () => (l ? s.call(e) : c) + (r() ? `|${t}` : ``), !0
}
var Y = ([e, t], n, r, i, a, o = 0, s = 0) => ({
        x: e,
        z: t,
        cos: Math.cos(n),
        sin: Math.sin(n),
        halfX: r,
        halfZ: i,
        ridge: a,
        slope: o,
        floor: s
    }),
    rx = h4.hot_cocoa_stand,
    ix = [...y4.map(({
        x: e,
        z: t,
        yaw: n
    }) => Y([e, t], n, 2.72, 2.44, 4.95, .89)), ...xp.map(({
        x: e,
        z: t,
        yaw: n
    }) => Y([e, t], n, Cp[0] + .3, Cp[1] + .3, 5.8, .5)), Y([im.x, im.z], 0, 1.7, 1.7, 14), Y(R(L.x, L.z, L.yaw, 0, -1.42), L.yaw, 2.45, .2, 3.1), Y([L.x, L.z], L.yaw, 2.7, 1.6, 4.9, .6, 2.75), Y(C2, w2, 4.7, 3.5, 6.95, .62), Y(R(...C2, w2, 0, 4.1), w2, 1.75, 1.1, 3.95, .5), Y(R(...C2, w2, 0, -.4), w2, 1.5, 1.5, 10.4), Y([H[0], H[1] + .25], 0, 3.25, 2.7, 6.2, .62), Y([E2.x, E2.z], E2.yaw, E2.halfX + .5, .7, E2.base - 4 + 5.4), Y([rx.x, rx.z], rx.yaw, 1.35, 1, 2.9), Y([pt.x, pt.z], pt.yaw, 1.35, 1, 3.9), ...iv.map(({
        x: e,
        z: t,
        yaw: n
    }) => Y([e, t], n, 3.7, 3.1, 5.2, .62)), Y([A.x, A.z], 0, 3.6, 3.6, 5.6, .5), Y([bv.x, bv.z], bv.yaw, 2, 1.1, 3.2)],
    ax = 12;
ix.push(...[-1, 1].flatMap(e => Array.from({
    length: ax
}, (t, n) => {
    let r = (n + .5) / ax * Math.PI,
        i = -Math.cos(r),
        {
            x: a,
            z: o,
            half: s,
            back: c,
            outer: l
        } = T,
        u = (c + l) / 2,
        d = Math.PI * l / ax / 2 + .1;
    return Y([a + e * (s + Math.sin(r) * u), o - i * u], e * r, d, (l - c) / 2 + .2, i > .28 ? 11.5 : i > -.42 ? 8.4 : 4.6)
})), Y([T.x, T.z - (T.back + T.outer) / 2], 0, T.half, 1, 11.5), ...[-1, 1].map(e => Y([T.x + e * 3, T.z + (T.back + T.outer) / 2], 0, 1, 1, 4.6)), Y([T.x, T.z + (T.back + T.outer) / 2], 0, 4.1, 1.3, 7.6, .31), Y([nn.x, nn.z], 0, 2.95, .35, 4.7, .31), Y([ar.x, ar.z - 1.27], 0, 1.6, .15, 3.4));
var ox = {
        hall: [9.3, .49],
        museum: [8.2, .42],
        gallery: [7.6, 0],
        cowork: [6.6, 0],
        cafe: [6.3, 0]
    },
    sx = Cn.map(e => ({
        room: e,
        reach: Math.hypot(e.halfX, e.halfZ) + 1,
        box: Y([e.x, e.z], e.yaw, e.halfX + .4, e.halfZ + .4, ox[e.id][0], ox[e.id][1])
    })),
    cx = m_.map(({
        u: e,
        v: t,
        yaw: n,
        half: r,
        deep: i
    }) => Y(v(D, e, t), D.yaw + n, r, i, 4)),
    lx = {
        reach: Math.hypot(w.halfX, w.halfZ) + 1,
        box: Y([w.x, w.z], 0, w.halfX + .4, w.halfZ + .4, 8.6, .7)
    },
    ux = {
        reach: Math.hypot(N.halfX, N.halfZ) + 1,
        box: Y([N.x, N.z], N.yaw, N.halfX + .4, N.halfZ + .4, 6.2)
    },
    dx = {
        reach: Math.hypot(_.halfX, _.halfZ) + 1.5,
        box: Y([_.x, _.z + .1], Math.PI / 2, _.halfZ + .75, _.halfX + .6, 6.2, .5)
    },
    fx = {
        from: .7,
        to: 3.8,
        radius: 1.2
    },
    px = {
        from: 1.55,
        to: 4.1,
        radius: 1.65
    },
    mx = .2,
    hx = [...W.map(({
        x: e,
        z: t,
        size: n,
        species: r
    }) => ({
        x: e,
        z: t,
        size: n,
        round: r > 0,
        ...r ? px : fx
    })), {
        x: Ct[0],
        z: Ct[1],
        size: 1,
        round: !1,
        from: 1.9,
        to: 7.4,
        radius: 2.7
    }];

function gx(e, t, n) {
    let r = ({
            x: t,
            y: n,
            z: r
        }) => {
            let i = t - e.x,
                a = r - e.z;
            return [i * e.cos - a * e.sin, n - 4, i * e.sin + a * e.cos]
        },
        [i, a, o] = r(t),
        [s, c, l] = r(n),
        u = 0,
        d = 1;
    for (let [t, n] of [
            [i - e.halfX, s - e.halfX],
            [-i - e.halfX, -s - e.halfX],
            [o - e.halfZ, l - e.halfZ],
            [-o - e.halfZ, -l - e.halfZ],
            [a + e.slope * i - e.ridge, c + e.slope * s - e.ridge],
            [a - e.slope * i - e.ridge, c - e.slope * s - e.ridge],
            [e.floor - a, e.floor - c]
        ]) {
        if (t > 0 && n > 0) return 1 / 0;
        t > 0 ? u = Math.max(u, t / (t - n)) : n > 0 && (d = Math.min(d, t / (t - n)))
    }
    return u < d ? u : 1 / 0
}
var _x = [
        [0, 1.12],
        [.24, 1.02],
        [.34, .72],
        [.5, .56],
        [.61, .4],
        [.85, .2],
        [1, .06]
    ],
    vx = 24;

function yx([e, t, n, r, i], a, o, s) {
    let c = Math.max(0, (o - 4) / i);
    if (c > 1) return !1;
    let l = _x.findIndex(([e], t) => t > 0 && c <= e),
        [u, d] = _x[l - 1],
        [f, p] = _x[l];
    return Math.hypot((a - e) / n, (s - t) / r) < d + (p - d) * (c - u) / (f - u)
}

function bx(e, t) {
    let n = 1 / 0,
        r = t.x - e.x,
        i = t.z - e.z,
        a = r * r + i * i;
    for (let o of hx) {
        let s = Math.min(1, Math.max(0, ((o.x - e.x) * r + (o.z - e.z) * i) / a)),
            c = Math.hypot(e.x + r * s - o.x, e.z + i * s - o.z) / o.size;
        if (c > o.radius) continue;
        let l = ((e.y + (t.y - e.y) * s - 4) / o.size - o.from) / (o.to - o.from);
        if (l > 1) continue;
        let u = l < 0 ? mx : o.round ? o.radius * 2 * Math.sqrt(l * (1 - l)) : o.radius * (1 - l);
        c < Math.max(u, l < .3 ? mx : 0) && (n = Math.min(n, Math.max(0, s - o.radius * o.size / Math.sqrt(a))))
    }
    for (let o of ix) {
        let s = Math.min(1, Math.max(0, ((o.x - e.x) * r + (o.z - e.z) * i) / a));
        Math.hypot(e.x + r * s - o.x, e.z + i * s - o.z) < 6 && (n = Math.min(n, gx(o, e, t)))
    }
    if (t.z < -80 && t.x > 120 && !tn(t.x, t.z)) {
        let o = Math.min(1, Math.max(0, ((w.x - e.x) * r + (w.z - e.z) * i) / a));
        Math.hypot(e.x + r * o - w.x, e.z + i * o - w.z) < lx.reach && (n = Math.min(n, gx(lx.box, e, t)))
    }
    if (t.x > 105 && t.x < 140 && t.z > -40 && t.z < 10 && !wo(t.x, t.z)) {
        let o = Math.min(1, Math.max(0, ((N.x - e.x) * r + (N.z - e.z) * i) / a));
        Math.hypot(e.x + r * o - N.x, e.z + i * o - N.z) < ux.reach && (n = Math.min(n, gx(ux.box, e, t)))
    }
    if (t.z < -60 && t.x > 72 && t.x < 120) {
        let o = Math.min(1, Math.max(0, ((_.x - e.x) * r + (_.z - e.z) * i) / a));
        Math.hypot(e.x + r * o - _.x, e.z + i * o - _.z) < dx.reach && (n = Math.min(n, gx(dx.box, e, t)))
    }
    if (t.z < -60)
        for (let {
                room: o,
                reach: s,
                box: c
            } of sx) {
            let l = Math.min(1, Math.max(0, ((o.x - e.x) * r + (o.z - e.z) * i) / a)),
                u = si(t.x, t.z) === o;
            if (u && o === D)
                for (let r of cx) n = Math.min(n, gx(r, e, t));
            !u && Math.hypot(e.x + r * l - o.x, e.z + i * l - o.z) < s && (n = Math.min(n, gx(c, e, t)))
        }
    for (let o of u4) {
        let s = Math.min(1, Math.max(0, ((o[0] - e.x) * r + (o[1] - e.z) * i) / a));
        if (!(Math.hypot(e.x + r * s - o[0], e.z + i * s - o[1]) > 1.12 * Math.max(o[2], o[3])))
            for (let a = 0; a < vx && a / vx < n; a++) {
                let s = a / vx;
                yx(o, e.x + r * s, e.y + (t.y - e.y) * s, e.z + i * s) && (n = s)
            }
    }
    return n * Math.hypot(r, t.y - e.y, i)
}
var xx = 2.3,
    Sx = .62,
    Cx = 2.35,
    wx = .3,
    Tx = 60,
    Ex = 4.4,
    e5 = .42,
    t5 = 7,
    n5 = `floor(mix(1.0,4.0,smoothstep(.5,1.0,edge))+.5)*.25`,
    r5 = .75,
    i5 = [.55, 1.15, 1.75],
    a5 = {
        holeAt: {
            value: new l(0, 0, 1, 1)
        },
        holeFrom: {
            value: new l(0, 0, 0, -1)
        },
        holeOver: {
            value: new l(0, 0, 0, -1)
        },
        holeWide: {
            value: 1
        }
    },
    o5 = new Set,
    s5 = !1,
    c5 = !1,
    l5 = null;

function u5(e) {
    if (e !== s5) {
        s5 = e;
        for (let e of o5) e.needsUpdate = !0
    }
}
var d5 = 8;

function f5(e, t, n, r = t) {
    c5 = !1, l5 = e;
    let i = en ? null : new c(1, 1, {
            type: Ee,
            samples: n
        }),
        o = new Set,
        s = [],
        l = !1,
        u = () => {
            l || (l = !0, i ? .dispose())
        };
    r.traverse(e => {
        if (e instanceof a)
            for (let t of [e.material].flat()) {
                let n = `${t.uuid} ${e.type}`;
                o5.has(t) && !o.has(n) && (o.add(n), s.includes(e) || s.push(e))
            }
    });
    let d = (n => {
        if (l) return !1;
        let r = s.pop();
        if (!r) return (c5 = !e.info.programs ? .some(e => !e.isReady())) && u(), !c5;
        let a = e.getRenderTarget(),
            o = s5;
        e.setRenderTarget(i), s5 = !0;
        let c = [r.material].flat();
        for (let e of c) e.needsUpdate = !0;
        e.compile(r, n, t), s5 = o;
        for (let e of c) e.needsUpdate = !0;
        return e.setRenderTarget(a), !0
    });
    return d.dispose = u, d
}

function p5(e, {
    spare: t = `false`,
    snug: n = !1,
    foot: r = !0
} = {}) {
    return e.transparent || Object.defineProperty(e, "alphaToCoverage", {
        get: () => s5 && (l5 ? .getRenderTarget() ? .samples ? ? 0) > 0,
        set: () => {}
    }), nx(e, `hole-${t}-${n}-${r}`, i => {
        i.vertexShader = i.vertexShader.replace(`#include <common>`, `#include <common>
        uniform vec4 holeAt;
        uniform vec4 holeFrom;
        uniform vec4 holeOver;
        ${n?`uniform float holeWide;`:``}
        varying vec4 vHole;`).replace(`#include <logdepthbuf_vertex>`, `#include <logdepthbuf_vertex>
        vHole=vec4((gl_Position.xy-holeAt.xy*gl_Position.w)*holeAt.zw,
          dot(holeFrom,vec4(mvPosition.xyz,1.0)),dot(holeOver,vec4(mvPosition.xyz,1.0)));
        ${n?`float rootFront=dot(holeFrom,modelViewMatrix*instanceMatrix*vec4(0.0,0.0,0.0,1.0));
        vHole.z=holeWide>1.5?rootFront:max(vHole.z,rootFront);`:``}`), i.fragmentShader = i.fragmentShader.replace(`#include <common>`, `#include <common>
        uniform float holeWide;
        varying vec4 vHole;`).replace(`#include <clipping_planes_fragment>`, `#include <clipping_planes_fragment>
        if(vHole.z>0.0 && !(${t})) {
          float edge=length(vHole.xy)*gl_FragCoord.w*${n?`1.38`:`1.0`}*(${r?`vHole.w>0.0`:`true`}?1.0/holeWide:holeWide);
          float veil=${n5};
          if(veil<1.0) {
            #ifdef ALPHA_TO_COVERAGE
              diffuseColor.a=veil;
            #else
              ${e.transparent?`diffuseColor.a*=veil;`:`// The ordered steps of the retro filter.
              ivec2 cell=ivec2(gl_FragCoord.xy)&3;
              int a=cell.x^cell.y;
              if(float(((a&1)<<3)|((cell.y&1)<<2)|(a&2)|((cell.y&2)>>1))/16.0>=veil) discard;`}
            #endif
          }
        }`)
    }, () => s5, a5) && (o5.add(e), e.addEventListener(`dispose`, () => o5.delete(e))), e
}
var m5 = new oe,
    h5 = new oe,
    g5 = new oe,
    _5 = 0,
    v5 = 1,
    y5 = d5,
    b5 = null;

function x5(e, t, n, r) {
    let {
        holeAt: {
            value: i
        },
        holeFrom: {
            value: a
        },
        holeOver: {
            value: o
        },
        holeWide: s
    } = a5, c = 1 / 0;
    if (n && c5 && e.position.distanceTo(t) < Tx)
        for (let n of i5) c = Math.min(c, bx(e.position, h5.copy(t).setY(t.y + n)));
    if (y5 = c < 1 / 0 ? 0 : y5 + r, _5 = n ? h.damp(_5, Number(y5 < wx), 9, r) : 0, y5 || (v5 = h.damp(v5, c < Ex ? t5 : 1, 7, r)), u5(y5 < d5), !(b5 = _5 < .02 ? null : e)) {
        _5 = 0, v5 = 1, a.set(0, 0, 0, -1);
        return
    }
    e.updateMatrixWorld();
    let l = Sx / Cx;
    g5.copy(e.position).sub(t).setY(0).normalize().setY(l);
    let u = g5.dot(e.position) - g5.dot(t) - Sx;
    g5.transformDirection(e.matrixWorldInverse).multiplyScalar(Math.hypot(1, l)), a.set(g5.x, g5.y, g5.z, u), g5.set(0, 1, 0).transformDirection(e.matrixWorldInverse), o.set(g5.x, g5.y, g5.z, e.position.y - t.y - e5), s.value = v5, m5.copy(t).setY(t.y + 1.1).applyMatrix4(e.matrixWorldInverse);
    let d = -m5.z / (xx * _5),
        {
            elements: f
        } = e.projectionMatrix;
    m5.applyMatrix4(e.projectionMatrix), i.set(m5.x, m5.y, d / f[0], d / f[5])
}

function S5(e) {
    if (!b5) return !1;
    let {
        holeAt: {
            value: t
        },
        holeFrom: {
            value: n
        },
        holeOver: {
            value: r
        },
        holeWide: i
    } = a5;
    h5.copy(e).applyMatrix4(b5.matrixWorldInverse);
    let a = n.x * h5.x + n.y * h5.y + n.z * h5.z + n.w,
        o = r.x * h5.x + r.y * h5.y + r.z * h5.z + r.w;
    return a <= 0 ? !1 : (h5.applyMatrix4(b5.projectionMatrix), Math.hypot((h5.x - t.x) * t.z, (h5.y - t.y) * t.w) * (o > 0 ? 1 / i.value : i.value) < r5)
}
var X = (e, t, n, r) => ({
        x: (e + t) / 2,
        z: (n + r) / 2,
        halfX: (t - e) / 2,
        halfZ: (r - n) / 2
    }),
    Z = (e, t, n, r = 0) => ({
        x: e,
        z: t,
        y: n,
        yaw: r
    }),
    Q = (e, t = [], n = []) => ({
        solid: t,
        tall: e,
        seats: n
    }),
    {
        PI: C5
    } = Math,
    w5 = {
        bed: Q(1.31, [X(-1.03, 1.03, -.62, .61)], [Z(.1, .31, .565)]),
        sofa: Q(1.29, [X(-1.04, 1.04, -.62, .46)], [Z(-.43, .19, .54), Z(.43, .19, .54)]),
        bookshelf: Q(1.99, [X(-.87, .87, -.62, -.08)]),
        dev_desk: Q(1.67, [X(-.95, .95, -.62, .01), X(-.3, .3, .06, .62)], [Z(0, .35, .54, C5)]),
        kitchen: Q(1.95, [X(-1.05, 1.05, -.62, .18)]),
        aquarium: Q(1.68, [X(-.93, .93, -.62, .05)]),
        wardrobe: Q(1.98, [X(-.74, .74, -.62, .17)]),
        armchair: Q(1.58, [X(-.67, .67, -.62, .48)], [Z(0, .2, .54)]),
        jukebox: Q(1.8, [X(-.6, .6, -.62, .12)]),
        piano: Q(1.75, [X(-.79, .79, -.62, .09), X(-.24, .24, .12, .59)], [Z(0, .36, .53, C5)]),
        drum_kit: Q(1.39, [X(-1, 1, -.62, .59)], [Z(0, -.36, .53)]),
        tv_console: Q(1.62, [X(-.97, .97, -.62, -.06)]),
        hammock: Q(1.15, [X(-.99, .99, -.62, .42)], [Z(0, -.08, .51)]),
        round_table: Q(1.1, [X(-.51, .51, -.46, .48), X(-1.14, -.56, -.29, .29), X(.56, 1.14, -.29, .29)], [Z(-.85, 0, .535, C5 / 2), Z(.85, 0, .535, -C5 / 2)]),
        coffee_table: Q(.72, [X(-.73, .73, -.89, -.21), X(-.96, -.24, .11, .81), X(.24, .96, .11, .81)], [Z(-.6, .46, .5, C5), Z(.6, .46, .5, C5)]),
        poker_table: Q(.92, [X(-1.3, 1.3, -1.13, .47), X(1.4, 1.98, -.82, -.25), X(.95, 1.52, .33, .9), X(-.28, .28, .6, 1.15), X(-1.52, -.95, .33, .9), X(-1.98, -1.4, -.82, -.25)], [100, 38, 0, -38, -100].map(e => {
            let t = e * C5 / 180;
            return Z(Math.sign(e) * .5 + 1.19 * Math.sin(t), 1.19 * Math.cos(t) - .33, .53, t + C5)
        })),
        pool_table: Q(.95, [X(-1.22, 1.22, -.71, .71)]),
        foosball: Q(.99, [X(-.73, .73, -.39, .39)]),
        dj_booth: Q(1.26, [X(-1.01, 1.01, -.62, .45)]),
        disco_ball: Q(1.87, [X(-.33, .33, -.42, .25)]),
        disco_speaker: Q(1.89, [X(-.38, .38, -.4, .37)]),
        disco_lights: Q(.74),
        disco_floor: Q(.03),
        potted_plant: Q(1.7, [X(-.3, .3, -.3, .3)]),
        floor_lamp: Q(1.87, [X(-.33, .33, -.27, .37)]),
        guitar: Q(1.61, [X(-.42, .33, -.37, .4)]),
        globe: Q(1.32, [X(-.41, .41, -.41, .41)]),
        server_rack: Q(1.86, [X(-.38, .38, -.35, .41)]),
        log_basket: Q(1.22, [X(-.42, .42, -.4, .42)]),
        arcade_cabinet: Q(1.88, [X(-.39, .39, -.38, .3)]),
        robot_butler: Q(1.61, [X(-.28, .24, -.25, .25)]),
        printer_3d: Q(1.69, [X(-.37, .37, -.34, .34)]),
        grandfather_clock: Q(1.87, [X(-.29, .29, -.24, .2)]),
        telescope: Q(1.68, [X(-.33, .33, -.38, .2)]),
        gramophone: Q(1.75, [X(-.34, .34, -.31, .31)]),
        cat_tree: Q(1.65, [X(-.41, .4, -.38, .38)]),
        bonsai: Q(1.47, [X(-.37, .37, -.29, .29)]),
        lava_lamp: Q(1.53, [X(-.28, .3, -.32, .31)]),
        bean_bag: Q(.98, [X(-.41, .41, -.41, .41)], [Z(0, 0, .49)]),
        mountain_painting: Q(.8),
        cuckoo_clock: Q(.8),
        wall_shelf: Q(.74),
        fish_plaque: Q(.78),
        neon_sign: Q(.79),
        ship_wheel: Q(.79),
        dartboard: Q(.77),
        hanging_plants: Q(.76),
        string_lights: Q(.72),
        round_rug: Q(.04),
        woven_rug: Q(.04),
        snowflake_rug: Q(.04),
        fish_rug: Q(.03),
        pixel_rug: Q(.02),
        patchwork_rug: Q(.03),
        leaf_rug: Q(.03),
        donut_rug: Q(.03),
        cat_rug: Q(.04),
        sun_rug: Q(.03),
        rainbow_rug: Q(.03),
        pizza_rug: Q(.04),
        cow_rug: Q(.03),
        terminal_rug: Q(.02),
        vinyl_rug: Q(.03),
        road_rug: Q(.04),
        keyboard_rug: Q(.04),
        pond_rug: Q(.04),
        galaxy_rug: Q(.04),
        persian_rug: Q(.04),
        bathtub: Q(1.92, [X(-.99, .99, -.62, .41)]),
        toilet: Q(1.85, [X(-.27, .42, -.41, .38)]),
        washbasin: Q(1.53, [X(-.73, .73, -.62, 0)]),
        towel_rack: Q(.75),
        bath_mat: Q(.04),
        duck_rug: Q(.04),
        sauna: Q(2, [X(-1.04, 1.04, -.62, .52)], [Z(-.55, -.02, .515), Z(.32, -.02, .515)]),
        shower: Q(1.97, [X(-.66, .66, -.62, .5)]),
        washing_machine: Q(1.22, [X(-.37, .37, -.34, .4)]),
        laundry_basket: Q(.74, [X(-.41, .41, -.38, .41)]),
        porthole_mirror: Q(.8),
        sink_counter: Q(1.26, [X(-.93, .93, -.62, .02)]),
        fridge: Q(1.84, [X(-.39, .39, -.4, .38)]),
        kitchen_island: Q(1.1, [X(-1.01, 1.01, -.92, .08), X(-.76, -.24, .24, .76), X(.24, .76, .24, .76)], [Z(-.5, .5, .58, C5), Z(.5, .5, .58, C5)]),
        coffee_bar: Q(1.53, [X(-.88, .88, -.62, .01)]),
        pan_rack: Q(.79),
        pizza_oven: Q(1.83, [X(-.91, .91, -.62, .36)]),
        vending_machine: Q(1.82, [X(-.4, .4, -.37, .4)]),
        popcorn_cart: Q(1.69, [X(-.38, .38, -.34, .34)]),
        cat_clock: Q(.77),
        checkered_rug: Q(.02),
        simple_bed: Q(.98, [X(-1, 1, -.62, .52)], [Z(.1, .27, .56)]),
        nightstand: Q(1.22, [X(-.35, .35, -.3, .3)]),
        dresser: Q(1.51, [X(-.76, .76, -.62, .11)]),
        canopy_bed: Q(2, [X(-1.03, 1.03, -.62, .53)], [Z(.1, .28, .56)]),
        vanity: Q(1.6, [X(-.71, .71, -.62, -.03), X(-.24, .24, .13, .61)], [Z(0, .37, .53, C5)]),
        giant_teddy: Q(1.24, [X(-.42, .42, -.37, .4)]),
        dreamcatcher: Q(.79),
        moon_rug: Q(.03)
    },
    T5 = {
        junk: Q(1.61, [X(-.45, .45, -.6, .07)]),
        decent: Q(1.29, [X(-.5, .5, -.62, -.02)]),
        beast: Q(1.78, [X(-.51, .51, -.62, 0), X(-.42, .18, .05, .61)])
    },
    E5 = {
        here: null,
        ready: !1
    },
    e7 = e => e.places.includes(`disco_ball`),
    t7 = [
        [-.65, 1.24],
        [.65, 1.24],
        [-.65, -1.24],
        [.65, -1.24],
        [1.75, 0],
        [-1.75, 0]
    ],
    n7 = .06;

function r7(e, t, n) {
    let r = [],
        i = [],
        a = n.rooms,
        o = null,
        s = null,
        c = (e, t, n) => {
            for (let {
                    x: r,
                    z: a,
                    halfX: o,
                    halfZ: s
                } of e.solid) {
                let [e, c] = n(r, a);
                i.push({
                    x: e,
                    z: c,
                    yaw: t,
                    halfX: Math.max(0, o - n7),
                    halfZ: Math.max(0, s - n7),
                    radius: n7
                })
            }
        };
    n.places.forEach((t, n) => {
        if (!t) return;
        let i = w5[t],
            {
                yaw: l
            } = Su(n, a);
        if (c(i, l, (t, r) => a2(e, n, a, t, r)), t === `pool_table`) {
            let [t, r] = a2(e, n, a);
            s = {
                x: t,
                z: r,
                spots: t7.map(([t, r]) => a2(e, n, a, t, r))
            }
        }
        for (let s of i.seats) {
            let [i, c] = a2(e, n, a, s.x, s.z);
            r.push({
                x: i,
                z: c,
                top: 4 + s.y,
                yaw: l + s.yaw,
                lean: .2,
                kind: t === `poker_table` ? `poker` : `seat`
            }), t === `dev_desk` && (o = r[r.length - 1])
        }
    });
    let l = hi(e),
        {
            u,
            v: d,
            yaw: f
        } = Cu(a),
        p = (e, t) => R(l.x + u, l.z + d, f, e, t);
    c(T5[n.computer], f, p);
    let [m, ee] = p(0, .95);
    return {
        plot: e,
        owner: t,
        home: n,
        seats: r,
        solid: i,
        computer: {
            x: m,
            z: ee
        },
        poker: r.filter(({
            kind: e
        }) => e === `poker`),
        pool: s,
        desk: o
    }
}
var i7 = (e, t) => e.seats.some(e => Math.hypot(e.x - t.x, e.z - t.z) < .02 && Math.abs(e.top - t.top) < .02 && Math.cos(e.yaw - t.yaw) > .999),
    a7 = (e, t) => cr(e.x, e.z) !== cr(t.x, t.z),
    o7 = 2.4,
    s7 = {
        yaw: 0,
        look: null,
        flash: {
            r: 0,
            g: 0,
            b: 0
        }
    };

function c7(e, t, {
    aside: n,
    above: r
}) {
    let i = Math.sin(t),
        a = Math.cos(t);
    return {
        x: e.x - i * 27 + a * n,
        y: e.y + 22 + r,
        z: e.z - a * 27 - i * n
    }
}
var l7 = (e, t) => Math.min(.42, Math.max(.06, Math.atan2(e, t) - .25));

function u7({
    burst: e,
    perSecond: t
}) {
    let n = e,
        r = 0;
    return i => (n = Math.min(e, n + (i - r) / 1e3 * t), r = i, n < 1 ? !1 : (n--, !0))
}
var d7 = () => Date.now() / 1e3,
    f7 = 432,
    p7 = e => (window.addEventListener(`resize`, e), () => window.removeEventListener(`resize`, e)),
    m7 = e => Math.min(1, e / Math.max(1, window.innerHeight));

function h7(e, t = f7) {
    let n = M.useSyncExternalStore(p7, () => m7(t));
    return en ? n : e
}
var g7 = 60,
    _7 = 1.1,
    v7 = Math.PI / 2,
    y7 = .34,
    b7 = .17;

function x7(e) {
    let t = Math.imul(e, 0x9e3779b1);
    return Array.from({
        length: 4
    }, () => {
        t = t + 0x6d2b79f5 | 0;
        let e = Math.imul(t ^ t >>> 15, 1 | t);
        return (((e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e) ^ e >>> 14) >>> 0) / 4294967296
    })
}
var S7 = (e, t, n) => {
    let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
    return r * r * (3 - 2 * r)
};

function C7(e) {
    let t = Math.floor(e / g7),
        [n, r, i, a] = x7(t),
        o = (e - t * g7 - n * 58.9) / _7;
    if (o < 0 || o >= 1) return null;
    let s = r < .5 ? -1 : 1,
        c = .3 + .35 * a,
        l = Math.cos(c) * s,
        u = -Math.sin(c),
        d = y7 * o * (1.35 - .35 * o);
    return {
        around: (r - .5) * .9 * v7 + l * (d - y7 / 2),
        height: .27 + .09 * i + u * d,
        east: l,
        up: u,
        tail: Math.min(d, b7),
        glow: S7(0, .12, o) * (1 - S7(.6, 1, o))
    }
}
var w7 = `
  varying vec3 vDirection;
  void main() {
    vDirection = position;
    gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
    gl_Position.z = gl_Position.w;
  }
`,
    T7 = `
  #define LITE ${Number(en)}
  #define QUARTER ${v7}
  uniform vec3 uZenith;
  uniform vec3 uHorizon;
  uniform vec3 uGlow;
  uniform float uGlowing;
  uniform vec3 uCloudLit;
  uniform vec3 uCloudWarm;
  uniform vec3 uCloudShade;
  uniform vec3 uSun;
  uniform vec3 uMoon;
  uniform float uStars;
  // Shooting star: where its head is and which way it goes; how long its tail is and how bright.
  uniform vec4 uShot;
  uniform vec2 uTrail;
  varying vec3 vDirection;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  // How much of what is behind the clouds is covered.
  float covered = 0.0;

  // One row of flat-bottomed clouds, built from faceted lumps. "cells" is how many fit around, a whole number so the row closes.
  vec3 clouds(vec3 sky, vec2 at, float cells, float height, float strength, float seed, float bare, float sunSide) {
    float turn = (at.x / 6.2831853 + 0.5) * cells;
    float cell = floor(turn);
    float body = -1.0, top = 0.0;
    for (float n = -1.0; n <= 1.0; n += 1.0) {
      vec2 id = vec2(mod(cell + n, cells), seed);
      if (hash(id) < bare) continue;
      float middle = cell + n + 0.5 + (hash(id + 1.7) - 0.5) * 0.6;
      float base = height * (0.85 + 0.5 * hash(id + 3.1));
      float size = 0.75 + 0.6 * hash(id + 5.3);
      for (float k = 0.0; k < 5.0; k += 1.0) {
        float along = (k - 2.0) * 0.17 * size;
        float radius = (0.21 - 0.045 * abs(k - 2.0) + 0.06 * hash(id + k * 2.3)) * size;
        vec2 d = vec2(turn - middle - along, (at.y - base) * cells / 6.2831853 * 1.35);
        // Eight sides instead of a circle, like everything else on the island.
        float a = atan(d.y, d.x), side = 0.7853982;
        float reach = length(d) * cos(mod(a + 0.2 * k, side) - side * 0.5);
        float lump = d.y > -0.03 * size ? radius - reach : -1.0;
        if (lump > body) { body = lump; top = d.y / (radius + 0.001); }
      }
    }
    if (body <= 0.0) return sky;
    covered = 1.0;
    vec3 lit = mix(uCloudLit, uCloudWarm, 0.1 + 0.8 * sunSide);
    vec3 color = top > 0.55 ? lit : top > 0.2 ? mix(uCloudShade, lit, 0.62) : mix(uCloudShade, lit, 0.24);
    return mix(sky, color, strength);
  }

  void main() {
    vec3 dir = normalize(vDirection);
    float h = clamp(dir.y, -0.2, 1.0);
    vec3 color = mix(uHorizon, uZenith, smoothstep(-0.04, 0.5, h));

    float sunSide = smoothstep(-0.2, 0.9, dot(normalize(dir.xz), normalize(uSun.xz)));
    float band = exp(-pow(abs(h - 0.02) * mix(8.0, 4.2, uGlowing * sunSide), 2.0));
    color = mix(color, uGlow, band * uGlowing * (0.22 + 0.7 * sunSide));

    if (uStars > 0.0) {
      // One star at most in each little cube of the sky.
      vec3 at = dir * 64.0, cube = floor(at);
      float seed = hash(cube.xy + cube.z * 17.3);
      vec3 spot = 0.3 + 0.4 * vec3(hash(cube.yz + 3.1), hash(cube.zx + 7.7), hash(cube.xy + 5.9));
      float big = hash(cube.xz + cube.y * 9.1);
      float star = step(0.978, seed) * smoothstep(0.2 + 0.09 * big, 0.12, length(fract(at) - spot));
      color += vec3(0.75, 0.85, 1.0) * star * (0.35 + 0.9 * big * big) * uStars * smoothstep(0.02, 0.3, h);

      float facing = dot(dir, uMoon);
      color += vec3(0.1, 0.15, 0.27) * uStars * pow(max(0.0, facing), 24.0);
      if (facing > 0.996) {
        // Its own flat face, with a few grey seas.
        vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), uMoon)), up = cross(uMoon, side);
        vec2 face = vec2(dot(dir, side), dot(dir, up)) / 0.055;
        float seas = min(min(length(face - vec2(-0.32, 0.3)) - 0.3, length(face - vec2(0.24, -0.1)) - 0.36), length(face - vec2(-0.2, -0.5)) - 0.17);
        vec3 moon = mix(vec3(0.62, 0.7, 0.84), vec3(1.25, 1.22, 1.08), smoothstep(-0.03, 0.03, seas));
        color = mix(color, moon, smoothstep(1.0, 0.95, length(face)) * smoothstep(0.0, 0.3, uStars));
      }
    }

    float around = atan(dir.x, dir.z);
    // A low sun with a wide halo.
    float facingSun = max(0.0, dot(dir, uSun)), risen = smoothstep(-0.05, 0.02, uSun.y);
    vec3 fire = mix(vec3(1.0, 0.95, 0.84), uGlow, 0.9 * uGlowing);
    color = mix(color, fire, risen * (0.22 + 0.26 * uGlowing) * pow(facingSun, mix(40.0, 14.0, uGlowing)));
    color = mix(color, fire * (1.0 + 0.35 * uGlowing), risen * smoothstep(0.9982, 0.9986, facingSun));

    #if LITE
    // One row of clouds: the sky fills a good part of the screen.
    if (h > 0.1 && h < 0.5) color = clouds(color, vec2(around, h), 10.0, 0.175, 0.86, 11.0, 0.4, sunSide);
    #else
    // Thin high streaks, then three rows of cloud banks: the lower, the farther and the paler.
    float streak = noise(vec2(around * 3.0, h * 26.0)) * noise(vec2(around * 9.0 + 7.0, h * 60.0));
    covered = smoothstep(0.34, 0.6, streak) * smoothstep(0.3, 0.45, h) * smoothstep(0.95, 0.6, h);
    color = mix(color, uCloudLit, 0.22 * covered);
    color = clouds(color, vec2(around, h), 15.0, 0.075, 0.55, 3.0, 0.4, sunSide);
    color = clouds(color, vec2(around, h), 10.0, 0.175, 0.86, 11.0, 0.5, sunSide);
    color = clouds(color, vec2(around, h), 9.0, 0.36, 0.95, 23.0, 0.56, sunSide);
    #endif

    if (uTrail.y > 0.0) {
      vec2 at = vec2((fract((around - uShot.x) / QUARTER + 0.5) - 0.5) * QUARTER, h - uShot.y);
      float behind = -dot(at, uShot.zw), aside = abs(dot(at, vec2(-uShot.w, uShot.z)));
      // Thinner and dimmer towards the end, in steps, but never thinner than a pixel.
      float left = 1.0 - ceil(max(0.0, behind) / uTrail.x * 6.0) / 6.0, pixel = length(vec2(dFdx(h), dFdy(h)));
      float tail = step(0.0, behind) * step(aside, max(0.0026 * left, 0.55 * pixel)) * (0.12 + 0.88 * left) * step(behind, uTrail.x);
      float head = step(abs(behind) * 0.6 + aside, max(0.0044, 1.1 * pixel));
      color += vec3(0.8, 0.9, 1.0) * max(head, tail) * uTrail.y * (1.0 - covered);
    }

    gl_FragColor = vec4(color, 1.0);
    // No-ops inside the retro render target; needed when the crisp preset draws straight to screen
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function E7({
    noon: e = !1
}) {
    let t = M.useMemo(() => {
        let t = e ? ue() : g;
        return new Ce({
            vertexShader: w7,
            fragmentShader: T7,
            side: 1,
            depthWrite: !1,
            fog: !1,
            uniforms: {
                uZenith: t.zenith,
                uHorizon: t.horizon,
                uGlow: t.glow,
                uGlowing: t.glowing,
                uCloudLit: t.cloudLit,
                uCloudWarm: t.cloudWarm,
                uCloudShade: t.cloudShade,
                uSun: t.sun,
                uMoon: t.moon,
                uStars: t.stars,
                uShot: {
                    value: new l
                },
                uTrail: {
                    value: new Te
                }
            }
        })
    }, [e]);
    M.useEffect(() => () => t.dispose(), [t]);
    let n = M.useMemo(() => window.matchMedia(`(prefers-reduced-motion: reduce)`), []);
    return u(() => {
        let {
            uShot: e,
            uTrail: r,
            uStars: i
        } = t.uniforms, a = i.value > 0 && !n.matches ? C7(d7()) : null;
        a && e.value.set(a.around, a.height, a.east, a.up), r.value.set(a ? .tail ? ? 0, a ? a.glow * i.value : 0)
    }), q.jsx(`mesh`, {
        name: `sky`,
        renderOrder: 10,
        frustumCulled: !1,
        material: t,
        children: q.jsx(`sphereGeometry`, {
            args: [10, 24, 16]
        })
    })
}
var e9 = 144,
    t9 = .5,
    n9 = {
        sky: new ye(`#fff1e2`),
        ground: new ye(`#94807a`),
        ambient: 1.75,
        key: new ye(`#ffe7cb`),
        keyPower: 1.45,
        from: new oe(.42, 1, .5).normalize(),
        rimPower: .3,
        dark: new ye(`#2b3142`),
        reach: 9,
        wide: 12.5
    },
    r9 = {
        sky: new ye(`#a394ff`),
        ground: new ye(`#5a3a78`),
        ambient: 1.3,
        key: new ye(`#cfb4ff`),
        keyPower: .8,
        rim: new ye(`#ff5fae`),
        rimPower: 1.1,
        dark: new ye(`#171229`)
    };

function i9({
    follow: e,
    at: [t, n, r] = [12, 0, 0],
    reach: i = 78,
    shadowSize: a = 3072,
    bias: o = -12e-5,
    normalBias: s = .065
}) {
    let c = te(e => e.scene),
        l = M.useMemo(() => new be, []),
        f = M.useRef(null),
        p = M.useRef(null),
        m = M.useRef(null);
    M.useEffect(() => {
        let e = p.current ? .shadow;
        e ? .map && (e.map.width !== a || e.map.height !== a) && (e.map.dispose(), e.map = null)
    }, [a]);
    let ee = M.useRef(!1),
        ne = M.useRef(null),
        re = M.useRef(!1),
        ie = M.useRef(!1),
        h = () => {
            if (f.current && p.current && m.current) {
                if (e && ne.current !== null) {
                    let e = ie.current ? r9 : n9;
                    f.current.color.copy(e.sky), f.current.groundColor.copy(e.ground), f.current.intensity = e.ambient, p.current.color.copy(e.key), p.current.intensity = e.keyPower, p.current.position.copy(n9.from).multiplyScalar(e9).add(l.position), m.current.color.copy(ie.current ? r9.rim : g.rim), m.current.intensity = e.rimPower, c.background instanceof ye && c.background.copy(e.dark), c.fog ? .color.copy(e.dark)
                } else f.current.color.copy(g.sky), f.current.groundColor.copy(g.ground), f.current.intensity = g.ambient, p.current.color.copy(g.key), p.current.intensity = g.keyPower, p.current.position.copy(g.from).multiplyScalar(e9).add(l.position), m.current.color.copy(g.rim), m.current.intensity = g.rimPower, c.background instanceof ye && c.background.copy(g.haze.value), c.fog ? .color.copy(g.haze.value)
            }
        };
    return ve(h), u(() => {
        let {
            here: t
        } = E5, r = t ? .plot ? ? null, a = !!t ? .home.rooms.length, o = !!t && e7(t.home);
        if (e && p.current && (r !== ne.current || a !== re.current || o !== ie.current)) {
            ne.current = r, re.current = a, ie.current = o;
            let t = r === null ? null : hi(r),
                s = t ? a ? n9.wide : n9.reach : i,
                {
                    camera: c
                } = p.current.shadow;
            l.position.set(t ? .x ? ? e.x, t ? 4 : n, t ? .z ? ? e.z), c.left = c.bottom = -s, c.right = c.top = s, c.updateProjectionMatrix(), h()
        }
        if (ne.current !== null) return;
        let {
            r: s,
            g: c,
            b: u
        } = s7.flash, m = s + c + u > .004;
        if (e && f.current && (m || ee.current)) {
            ee.current = m;
            for (let [e, t] of [
                    [f.current.color, g.sky],
                    [f.current.groundColor, g.ground]
                ]) e.setRGB(t.r + s * t9, t.g + c * t9, t.b + u * t9, d)
        }
        e && p.current && (l.position.x !== e.x || l.position.z !== e.z) && (l.position.x = e.x, l.position.z = e.z, p.current.position.copy(g.from).multiplyScalar(e9).add(l.position))
    }), q.jsxs(q.Fragment, {
        children: [q.jsx(`color`, {
            attach: `background`,
            args: [`#000`]
        }), q.jsx(`fogExp2`, {
            attach: `fog`,
            args: [`#000`, .006]
        }), q.jsx(E7, {}), q.jsx(`hemisphereLight`, {
            ref: f
        }), q.jsx(`primitive`, {
            object: l,
            position: [t, n, r]
        }), q.jsx(`directionalLight`, {
            ref: p,
            target: l,
            castShadow: !en,
            "shadow-mapSize-width": a,
            "shadow-mapSize-height": a,
            "shadow-camera-near": Math.max(1, e9 - i * 1.5),
            "shadow-camera-far": e9 + i * 1.5,
            "shadow-camera-left": -i,
            "shadow-camera-right": i,
            "shadow-camera-top": i,
            "shadow-camera-bottom": -i,
            "shadow-bias": o,
            "shadow-normalBias": s
        }), q.jsx(`directionalLight`, {
            ref: m,
            position: [-6.5, 4.5, -7]
        })]
    })
}
var a9 = 4,
    o9 = 12e3,
    s9 = {
        0: 1,
        1: 0,
        2: 2
    };

function c9(e, t, n, r) {
    let i = new Map,
        o = new Map,
        s = e => {
            let {
                map: t = null,
                side: n,
                shadowSide: r
            } = e, a = r ? ? s9[n], o = `${a} ${t!==null}`;
            return i.has(o) || i.set(o, new f({
                map: t,
                side: a
            })), i.get(o)
        };
    r.traverse(e => {
        e instanceof a && e.castShadow && (o.set(e, e.material), e.material = Array.isArray(e.material) ? e.material.map(s) : s(e.material))
    });
    let {
        fog: c
    } = t;
    t.fog = null;
    try {
        return e.compileAsync(r, n, t)
    } finally {
        t.fog = c;
        for (let [e, t] of o) e.material = t
    }
}

function l9(e, t, n, r = t) {
    let i = en ? null : new c(1, 1, {
            type: Ee
        }),
        a = async () => {
            let a = e.getRenderTarget();
            e.setRenderTarget(i);
            let o = e.compileAsync(r, n, t);
            if (e.setRenderTarget(a), await o, en) return;
            let s = e.getRenderTarget();
            e.setRenderTarget(i);
            let c = c9(e, t, n, r);
            e.setRenderTarget(s), await c
        },
        o = 0,
        s = new Promise(e => {
            o = window.setTimeout(e, o9)
        });
    return Promise.race([a(), s]).catch(() => {}).finally(() => {
        window.clearTimeout(o), i ? .dispose()
    })
}

function u9({
    onReady: e,
    onDrawn: t
}) {
    let {
        gl: n,
        scene: r,
        camera: i
    } = te(), a = M.useRef(e);
    a.current = e;
    let o = M.useRef(0);
    return u(() => {
        (o.current += 1) === a9 && t()
    }), M.useEffect(() => {
        let e = !0,
            t = 0,
            o = () => {
                e && a.current()
            };
        return t = window.setTimeout(() => {
            l9(n, r, i).then(o)
        }, 60), () => {
            e = !1, window.clearTimeout(t)
        }
    }, [n, r, i]), null
}
var d9 = [.93, .37],
    f9 = {
        windTime: {
            value: 0
        },
        windPower: {
            value: 0
        }
    },
    p9 = `
  uniform float windTime;
  uniform float windPower;
  float gustAt(vec2 at) {
    float along=dot(at,vec2(${d9})),across=dot(at,vec2(-${d9[1]},${d9[0]}));
    float front=.5+.5*sin(along*.075-windTime*.62+sin(across*.06+windTime*.11)*1.1);
    return .22+front*front*(.62+.38*sin(along*.031-windTime*.23));
  }`,
    m9 = {
        crown: `
    vec2 root=(modelMatrix*instanceMatrix*vec4(0.0,0.0,0.0,1.0)).xz;
    float lift=max(0.0,position.y-1.1)*.37;
    float gust=gustAt(root),beat=windTime*1.7+root.x*.9+root.y*1.3;
    vec2 blown=vec2(${d9})*(gust*.26+gust*sin(beat)*.11)+vec2(-${d9[1]},${d9[0]})*gust*sin(beat*.73+1.0)*.06;
    float shiver=gust*sin(windTime*4.1+dot(position,vec3(3.1,2.3,2.7)))*.022;
    vec3 sway=vec3(blown.x,shiver,blown.y)*lift*windPower;`,
        cloth: `
    float gust=gustAt(position.xz);
    float swing=gust*.55+gust*sin(windTime*2.3+position.x*.55+position.z*.4)*.3;
    float flap=gust*sin(windTime*5.2+position.x*2.6+position.z*2.1)*.32;
    vec3 sway=(vec3(${d9[0]},0.0,${d9[1]})*(swing*(loose.x+loose.y)+flap*loose.y)+vec3(0.0,abs(swing)*.25*loose.y,0.0))*windPower;`
    };

function h9(e, t) {
    return nx(e, `wind-${t}`, e => {
        Object.assign(e.uniforms, f9), e.vertexShader = e.vertexShader.replace(`#include <common>`, `#include <common>
${t===`cloth`?`attribute vec2 loose;`:``}${p9}`).replace(`#include <project_vertex>`, `#include <project_vertex>
        ${m9[t]}
        mvPosition.xyz+=(viewMatrix*vec4(sway,0.0)).xyz;
        gl_Position=projectionMatrix*mvPosition;`)
    }), e
}

function g9(e, t) {
    let {
        windTime: n,
        windPower: r
    } = f9;
    r.value = h.damp(r.value, Number(e), 1.2, t), r.value < .002 ? r.value = 0 : n.value += t
}
var _9 = new Set([`mat_winter_atlas`, `mat_prop_glow`]),
    v9 = new Set([`winter_atlas`, `fair_sheet`, `arcade_sheet`, `blackjack_sheet`, `poker_sheet`, `arena_sheet`, `roulette_sheet`, `cards`, `santa_sheet`]),
    y9 = new Map,
    b9 = new Map,
    x9 = null;

function S9(e) {
    if (!e) return null;
    if (!v9.has(e.name)) return s(e, !0), e;
    let t = b9.get(e.name);
    return t ? (t !== e && e.dispose(), t) : (s(e, !0), b9.set(e.name, e), e)
}

function C9(e, t = !1) {
    return e.userData.prepared || (e.userData.prepared = !0, e.traverse(e => {
        if (!(e instanceof a)) return;
        e.castShadow = e.receiveShadow = !0;
        let n = e.material;
        if (n instanceof ce) {
            if (_9.has(n.name)) {
                let r = n.name + (e instanceof pe ? `:skinned` : t ? `:held` : ``),
                    i = y9.get(r);
                if (i) {
                    n.map && n.map !== x9 && !b9.has(n.map.name) && n.map.dispose(), e.material = i;
                    return
                }
                y9.set(r, n), x9 ? ? = S9(n.map), n.map && n.map !== x9 && n.map.dispose(), n.map = x9, n.emissiveMap && = (n.emissiveMap !== x9 && n.emissiveMap.dispose(), x9), n.roughness = .92, n.metalness = 0
            } else n.roughness = .92, n.metalness = 0, n.map && = S9(n.map), n.emissiveMap && = S9(n.emissiveMap)
        }
    })), e
}
var w9 = `west`,
    T9 = e => [...e].sort((e, t) => e.x - t.x),
    E9 = new WeakMap;

function eS(e) {
    return E9.has(e) || E9.set(e, h9(e.clone(), `crown`)), E9.get(e)
}

function tS(e, t, {
    skip: n,
    sways: r = !1
} = {}) {
    let i = new o,
        s = new Map;
    t = T9(t), C9(e).updateMatrixWorld(!0), e.traverse(e => {
        if (!(e instanceof a) || e.name === n) return;
        let t = e.material;
        s.has(t) || s.set(t, []), s.get(t).push(e.geometry.clone().applyMatrix4(e.matrixWorld))
    });
    let c = new be;
    for (let [e, n] of s) {
        let a = n.length > 1 ? se(n) : n[0];
        n.length > 1 && n.forEach(e => e.dispose());
        let o = new he(a, p5(r ? eS(e) : e, {
            snug: r
        }), t.length);
        o.castShadow = o.receiveShadow = !0, t.forEach(({
            x: e,
            z: t,
            yaw: n,
            size: r,
            y: i
        }, a) => {
            c.position.set(e, i ? ? f3(e, t), t), c.rotation.y = n, c.scale.setScalar(r), c.updateMatrix(), o.setMatrixAt(a, c.matrix)
        }), o.userData[w9] = Float32Array.from(t, e => e.x), i.add(hb(o))
    }
    return i
}
var nS = new WeakMap;

function rS(e, t) {
    let n = nS.get(e);
    if (n) return n;
    let r = new Map,
        i = new Set;
    e.traverse(e => {
        if (e instanceof ne) {
            i.add(e.name);
            for (let t of [`position`, `quaternion`, `scale`]) r.set(`${e.name}.${t}`, e[t].toArray())
        }
    });
    for (let e of t)
        for (let t of e.tracks) {
            let e = r.get(t.name);
            e && t.values.some((t, n) => Math.abs(t - e[n % e.length]) > 1e-6) && (r.delete(t.name), i.delete(t.name.split(`.`)[0]))
        }
    let a = {
        clips: t.map(e => new ee(e.name, e.duration, e.tracks.filter(e => !r.has(e.name)), e.blendMode)),
        fixed: i
    };
    return nS.set(e, a), a
}
var iS = [
        [0, [-.4701, .7143, .2541, .4518]],
        [.35, [-.5306, .5289, .4148, .5163]],
        [.7, [-.3238, .4806, .5349, .6148]],
        [1.05, [-.5306, .5289, .4148, .5163]],
        [1.4, [-.5513, .455, .3707, .593]],
        [1.8, [-.4701, .7143, .2541, .4518]],
        [2.9, [-.4701, .7143, .2541, .4518]],
        [3.2, [-.3238, .4806, .5349, .6148]],
        [3.5, [-.5306, .5289, .4148, .5163]],
        [3.8, [-.3238, .4806, .5349, .6148]],
        [4.2, [-.4701, .7143, .2541, .4518]]
    ],
    aS = /^(upper_arm|forearm)_[rl]\.quaternion/,
    oS = new WeakMap;

function sS(e) {
    let t = oS.get(e);
    if (!t) {
        let n = 4.2,
            r = (e, t, n) => new xe(`${e}.quaternion`, [...t], n.flat()),
            i = e.tracks.filter(({
                name: e
            }) => !aS.test(e)).map(t => {
                let r = t.clone();
                return r.times = r.times.map(t => t * n / e.duration), r
            });
        oS.set(e, t = new ee(`paint`, n, [...i, r(`upper_arm_r`, iS.map(([e]) => e), iS.map(([, e]) => e)), r(`forearm_r`, [0], [
            [-.0481, .0028, .0022, .9988]
        ]), r(`upper_arm_l`, [0], [
            [-.3926, -.2549, -.0152, .8835]
        ]), r(`forearm_l`, [0], [
            [-.3623, -.1459, -.3397, .8556]
        ])]))
    }
    return t
}
var cS = /^(spine|neck|head|upper_arm_r|forearm_r|hand_r)\./,
    lS = new WeakMap;

function uS(e, t) {
    let n = lS.get(t);
    if (!n) {
        let r = e.tracks.filter(({
            name: e
        }) => !cS.test(e)).map(e => new e.constructor(e.name, [0], [...e.values.slice(0, e.getValueSize())]));
        lS.set(t, n = new ee(`smoke_sit`, t.duration, [...r, ...t.tracks.filter(({
            name: e
        }) => cS.test(e))]))
    }
    return n
}
var $ = (...e) => [
        [0, ...e]
    ],
    dS = [
        [.84, .42, .4],
        [.3, .92, .3]
    ],
    fS = [
        [.45, -.25, .85],
        [-.1, .12, 1]
    ],
    pS = [
        [.86, .02, .5],
        [.5, .12, .86]
    ],
    mS = [
        [.62, .06, .78],
        [-.4, .1, .92]
    ],
    hS = [
        [.9, .36, .22],
        [.12, .98, .16]
    ],
    gS = [
        [.36, -.62, .7],
        [-.16, .3, .94]
    ],
    _S = [
        [.42, -.72, .55],
        [-.42, .42, .8]
    ],
    vS = {
        show_id: {
            seconds: 2,
            right: $(...dS)
        },
        show_badge: {
            seconds: 2,
            right: $([.5, .02, .87], [.05, .35, .94])
        },
        hands_up: {
            seconds: 2,
            right: $(...hS),
            left: $(...hS)
        },
        hold_sign: {
            seconds: 2,
            right: $([.8, .1, .6], [-.1, .9, .42])
        },
        hold_rose: {
            seconds: 3,
            right: $([.3, -.55, .78], [-.62, .66, .42]),
            lean: [
                [0, 0],
                [1.2, 5],
                [1.9, 5],
                [3, 0]
            ]
        },
        read_fine: {
            seconds: 2,
            right: $(..._S),
            left: $(..._S),
            lean: [
                [0, 4]
            ]
        },
        offer_hug: {
            seconds: 1.4,
            right: [
                [0, ...pS],
                [.7, [.92, .1, .36],
                    [.6, .2, .78]
                ],
                [1.4, ...pS]
            ],
            left: [
                [0, ...pS],
                [.7, [.92, .1, .36],
                    [.6, .2, .78]
                ],
                [1.4, ...pS]
            ]
        },
        offer_five: {
            seconds: 2,
            right: $([.62, .36, .7], [.08, .95, .3])
        },
        offer_rose: {
            seconds: 2,
            right: $(...fS),
            lean: [
                [0, 5]
            ]
        },
        offer_fine: {
            seconds: 2,
            right: $(...fS)
        },
        offer_cuffs: {
            seconds: 2,
            right: $([.5, .05, .86], [0, .5, .86])
        },
        offer_dust: {
            seconds: 2,
            right: $(...fS),
            lean: [
                [0, 6]
            ]
        },
        offer_gift: {
            seconds: 1.8,
            right: [
                [0, ...gS],
                [.9, [.4, -.4, .82],
                    [-.2, .34, .92]
                ],
                [1.8, ...gS]
            ],
            left: [
                [0, ...gS],
                [.9, [.4, -.4, .82],
                    [-.2, .34, .92]
                ],
                [1.8, ...gS]
            ],
            lean: [
                [0, 3],
                [.9, 8],
                [1.8, 3]
            ]
        },
        hold_gift: {
            seconds: 2.4,
            right: $(...gS),
            left: $(...gS),
            lean: [
                [0, 0],
                [1.2, 4],
                [2.4, 0]
            ]
        },
        spray: {
            seconds: 2.4,
            right: [
                [0, [.5, .18, .84],
                    [.32, .55, .78]
                ],
                [.6, [.2, .22, .95],
                    [-.12, .62, .78]
                ],
                [1.2, [.18, -.12, .97],
                    [-.14, .12, .98]
                ],
                [1.8, [.52, -.1, .84],
                    [.34, .1, .93]
                ],
                [2.4, [.5, .18, .84],
                    [.32, .55, .78]
                ]
            ]
        },
        duo_hug: {
            seconds: 2.6,
            right: [
                [0, ...pS],
                [.35, ...mS],
                [2.2, ...mS],
                [2.6, ...pS]
            ],
            left: [
                [0, ...pS],
                [.35, ...mS],
                [2.2, ...mS],
                [2.6, ...pS]
            ],
            lean: [
                [0, 0],
                [.35, 7],
                [.9, 4],
                [1.45, 8],
                [2.2, 5],
                [2.6, 0]
            ]
        },
        duo_five: {
            seconds: 1.1,
            right: [
                [0, [.72, .4, .1],
                    [.3, .9, -.3]
                ],
                [.3, [.72, .4, .1],
                    [.3, .9, -.3]
                ],
                [.42, [.14, .42, .9],
                    [-.04, .42, .9]
                ],
                [.6, [.14, .38, .92],
                    [-.04, .38, .92]
                ],
                [1.1, [.5, -.3, .8],
                    [0, .4, .9]
                ]
            ],
            lean: [
                [0, -4],
                [.42, 6],
                [1.1, 0]
            ]
        }
    },
    yS = .42,
    bS = e => Object.hasOwn(vS, e),
    xS = [
        [.12, -.78, .6],
        [-.86, -.18, .46]
    ],
    SS = {
        right: [`r`, -1],
        left: [`l`, 1]
    },
    CS = new oe(0, 1, 0);

function wS(e) {
    e.updateMatrixWorld(!0);
    let t = e.getWorldQuaternion(new ge).invert();
    return ({
        right: n,
        left: r
    }, i) => Object.keys(SS).filter(e => e === `right` ? n : r).flatMap(n => {
        let [r, a] = SS[n], o = e.getObjectByName(`upper_arm_${r}`), s = e.getObjectByName(`forearm_${r}`), c = t.clone().multiply(o.parent.getWorldQuaternion(new ge)), l = (e, t, [n, r, i]) => {
            let o = e.clone().multiply(t.quaternion),
                s = CS.clone().applyQuaternion(o);
            return new ge().setFromUnitVectors(s, new oe(n * a, r, i).normalize()).multiply(o)
        }, u = l(c, o, i[0]), d = l(u, s, i[1]);
        return [{
            bone: o.name,
            turn: c.invert().multiply(u)
        }, {
            bone: s.name,
            turn: u.clone().invert().multiply(d)
        }]
    })
}

function TS(e, t, n) {
    let r = wS(e),
        i = new Map;
    for (let [e, ...a] of n)
        for (let {
                bone: n,
                turn: o
            } of r({
                right: t === `right`,
                left: t === `left`
            }, a)) {
            let t = i.get(n) ? ? {
                    times: [],
                    turns: []
                },
                r = t.turns.at(-1);
            r && r.dot(o) < 0 && o.set(-o.x, -o.y, -o.z, -o.w), t.times.push(e), t.turns.push(o), i.set(n, t)
        }
    return [...i].map(([e, {
        times: t,
        turns: n
    }]) => new xe(`${e}.quaternion`, t, n.flatMap(e => e.toArray())))
}
var ES = new WeakMap;

function eC(e, t, n) {
    let r = bS(n) ? vS[n] : null;
    if (!r) return null;
    let i = ES.get(t);
    i || ES.set(t, i = new Map);
    let a = i.get(n);
    if (!a) {
        let {
            seconds: o,
            right: s,
            left: c,
            lean: l
        } = r, u = [...s ? [`upper_arm_r`, `forearm_r`, `hand_r`] : [], ...c ? [`upper_arm_l`, `forearm_l`, `hand_l`] : [], ...l ? [`spine`] : []], d = t.tracks.filter(({
            name: e
        }) => !u.includes(e.split(`.`)[0]) || e.endsWith(`.position`)).map(e => {
            let n = e.clone();
            return n.times = n.times.map(e => e * o / t.duration), n
        });
        i.set(n, a = new ee(n, o, [...d, ...s ? TS(e, `right`, s) : [], ...c ? TS(e, `left`, c) : [], ...l ? [new xe(`spine.quaternion`, l.map(([e]) => e), l.flatMap(([, e]) => new ge().setFromAxisAngle(new oe(1, 0, 0), h.degToRad(e)).toArray()))] : []]))
    }
    return a
}
var tC = new WeakMap,
    nC = {
        emote_wave: [2, null],
        emote_laugh: [2, null],
        emote_heart: [2, null],
        emote_drink: [2, null],
        emote_coffee: [2, null],
        emote_kebab: [4, null],
        throw_snow: [1, null],
        pet_cat: [1, null],
        pet_cat_low: [1, null],
        fish_cast: [1, `fish_wait`],
        fish_catch: [1, `emote_celebrate`],
        emote_celebrate: [2, null],
        duo_hug: [1, null],
        duo_five: [1, null]
    },
    rC = {
        walk: 1.2 * x2,
        run: 3.1 * x2
    },
    iC = .153 * x2,
    aC = e => e === `emote_coffee` || e === `emote_kebab` ? `emote_drink` : e;

function oC() {
    let e = p(ie, et),
        t = M.useMemo(() => {
            let t = C9(i(e.scene)),
                n = rS(e.scene, e.animations),
                r = null;
            t.traverse(e => {
                e instanceof ne && n.fixed.has(e.name) && (e.updateMatrix(), e.matrixAutoUpdate = !1), e instanceof a && e.material.name === `mat_avatar_face` && (e.material = e.material.clone()), e instanceof pe && (e.skeleton = r ? ? = e.skeleton)
            });
            let o = new le(t),
                s = new Map(n.clips.map(e => [e.name, o.clipAction(e)]));
            return s.set(`smoke_sit`, o.clipAction(uS(s.get(`sit`).getClip(), s.get(`smoke`).getClip()))), s.set(`paint`, o.clipAction(sS(s.get(`idle`).getClip()))), {
                model: t,
                mixer: o,
                clips: s,
                source: e.scene,
                active: null
            }
        }, [e]);
    return M.useEffect(() => () => {
        t.mixer.stopAllAction(), t.active = null, t.model.traverse(e => {
            e instanceof pe && e.skeleton.dispose(), e instanceof a && e.material.name === `mat_avatar_face` && (e.material.userData.baseFaceMap ? .dispose(), e.material.userData.sipFaceMap ? .dispose(), e.material.dispose())
        })
    }, [t]), t
}

function sC(e, t) {
    t = aC(t);
    let n = e.clips.get(t);
    if (n) return n;
    let r = eC(e.source, e.clips.get(`idle`).getClip(), t);
    if (!r) return;
    let i = e.mixer.clipAction(r);
    return e.clips.set(t, i), i
}
var cC = new WeakMap;

function lC(e, t) {
    let n = cC.get(e.mixer);
    if (!n) {
        if (!t) return;
        cC.set(e.mixer, n = e.mixer.clipAction(function(e) {
            let t = tC.get(e);
            return t || tC.set(e, t = new ee(`tied`, 1, [...TS(e, `right`, $(...xS)), ...TS(e, `left`, $(...xS))])), t
        }(e.source)))
    }
    t ? n.reset().setEffectiveWeight(60).fadeIn(.25).play() : n.fadeOut(.25)
}
var uC = /^(spine|upper_arm_r|forearm_r|hand_r)\./,
    dC = .3,
    fC = 1.7,
    pC = new WeakMap;

function mC(e) {
    let t = pC.get(e.mixer);
    if (!t) {
        let n = e.clips.get(`throw_snow`) ? .getClip();
        if (!n) return;
        (t = e.mixer.clipAction(new ee(`toss`, n.duration, n.tracks.filter(({
            name: e
        }) => uC.test(e))))).setLoop(m, 1), pC.set(e.mixer, t)
    }
    t.reset(), t.time = dC, t.timeScale = fC, t.setEffectiveWeight(12).play()
}
var hC = [-.3764, -.3025, -.6268, .6115],
    gC = [-.494, -.2014, -.6829, .499],
    _C = [-.0707, -.006, -.0706, .995],
    vC = ([e, t, n, r]) => [e, -t, -n, r],
    yC = .3,
    bC = new ee(`applaud`, yC, [
        [`l`, e => e],
        [`r`, vC]
    ].flatMap(([e, t]) => {
        let n = t;
        return [new xe(`upper_arm_${e}.quaternion`, [0, yC * .4, yC * .55, yC], [hC, gC, gC, hC].flatMap(n)), new xe(`forearm_${e}.quaternion`, [0], n(_C))]
    })),
    xC = new WeakMap;

function SC(e) {
    let t = xC.get(e.mixer);
    t || xC.set(e.mixer, t = {
        action: e.mixer.clipAction(bC),
        stop: 0
    });
    let {
        action: n
    } = t;
    window.clearTimeout(t.stop), n.isRunning() ? n.stopFading().setEffectiveWeight(12) : (n.reset(), n.timeScale = .85 + Math.random() * .3, n.setEffectiveWeight(12).fadeIn(.12).play()), t.stop = window.setTimeout(() => {
        n.fadeOut(.18)
    }, 900)
}

function CC(e, t, n, r, i = null) {
    t = aC(t);
    let a = sC(e, t);
    if (a && a !== e.active) {
        let n = t === `sit` || t === `idle` || bS(t) ? .22 : t.startsWith(`smoke`) ? .35 : .14;
        e.active ? .fadeOut(n), a.reset().fadeIn(n).play(), e.active = a
    }
    return a && rC[t] && (a.timeScale = Math.max(.35, n * a.getClip().duration / rC[t])), a && i !== null && (a.timeScale = 0, a.time = i), fe(e.model, e.mixer, t, n), e.mixer.update(r), a
}
var wC = v6[5],
    [TC, EC] = R(wC.x, wC.z, wC.yaw, 0, wC.lean),
    ew = new oe(TC, wC.top - iC, EC),
    tw = new oe(wC.x - .35, f3(wC.x - .35, wC.z + 1.75), wC.z + 1.75),
    nw = .34;

function rw({
    look: e,
    dressing: t,
    walking: n,
    turntable: r
}) {
    let i = oC(),
        a = M.useRef(null);
    return Se(i.model, e), M.useEffect(() => t ? me() : void 0, [t]), u((e, o) => {
        if (!a.current) return;
        let s = Math.min(.1, o),
            {
                position: c,
                rotation: l
            } = a.current,
            u = t ? tw : ew;
        c.lerp(u, 1 - Math.exp(-7 * s)), l.y = h.damp(l.y, t ? r.current.yaw : nw, 10, s), CC(i, t ? n ? `walk` : `idle` : `sit`, xd.walk, s)
    }), q.jsx(`group`, {
        ref: a,
        name: `menu-avatar`,
        position: ew,
        "rotation-y": nw,
        scale: x2,
        children: q.jsx(`primitive`, {
            object: i.model
        })
    })
}
var iw = 30,
    aw = 2,
    ow = {
        width: 480,
        share: .46
    },
    sw = 48;

function cw({
    dressing: e,
    near: t,
    look: n
}, r, i) {
    let a = n.flag !== `none` && n.flagWorn === `pole`,
        o = r / i,
        s = r <= 760 || o <= 1;
    if (!e) return s ? {
        fov: iw,
        x: TC + .25,
        y: ew.y + 1,
        z: EC,
        yaw: .02,
        pitch: .1,
        tall: Math.max(4.6, 2.5 / o),
        sx: 0,
        sy: .42
    } : {
        fov: iw,
        x: TC,
        y: ew.y + .95,
        z: EC,
        yaw: .02,
        pitch: .045,
        tall: Math.max(3.5, 5.4 / o),
        sx: -.46,
        sy: -.27
    };
    let [c, l, u] = (t ? [1, 1.2, 1.2] : a ? [.8, 2.05, 2] : [.63, 1.7, 1.4]).map(e => e * x2), d = s ? {
        w: 1,
        h: .36
    } : {
        w: 1 - Math.min(ow.width / r, ow.share),
        h: 1
    };
    return {
        fov: s ? sw : iw,
        x: tw.x,
        y: tw.y + c,
        z: tw.z,
        yaw: 0,
        pitch: .08,
        tall: Math.max(l / d.h, u / (d.w * o)),
        sx: d.w - 1,
        sy: 1 - d.h
    }
}

function lw({
    view: e,
    distance: t,
    onGone: n
}) {
    let r = te(e => e.size),
        i = M.useRef({
            hold: +!!e,
            shot: null
        }),
        a = M.useMemo(() => ({
            eye: new oe,
            focus: new oe,
            aim: new tt,
            turn: new ge
        }), []);
    return u(({
        camera: o,
        scene: s
    }, c) => {
        let l = i.current;
        if (!(o instanceof re) || !e && !l.hold) return;
        let u = Math.min(.1, c),
            d = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
        if (l.hold = h.clamp(l.hold + (e ? 1 : -1) * (d ? 1 : u / aw), 0, 1), e) {
            let t = cw(e, r.width, r.height);
            if (!l.shot || d) l.shot = t;
            else
                for (let e of Object.keys(t)) l.shot[e] = h.damp(l.shot[e], t[e], 5, u)
        }
        if (!l.hold || !l.shot) {
            o.clearViewOffset(), l.shot = null, n();
            return
        }
        let {
            fov: f,
            x: p,
            y: m,
            z: ee,
            yaw: te,
            pitch: ne,
            tall: ie,
            sx: ae,
            sy: oe
        } = l.shot, {
            eye: se,
            focus: ce,
            aim: le,
            turn: ue
        } = a, fe = h.smootherstep(l.hold, 0, 1), pe = ie / 2 / Math.tan(h.degToRad(f / 2));
        ce.set(p, m, ee), se.set(Math.sin(te) * Math.cos(ne), Math.sin(ne), Math.cos(te) * Math.cos(ne)).multiplyScalar(pe).add(ce), ue.setFromRotationMatrix(le.lookAt(se, ce, o.up)), o.position.lerp(se, fe), o.quaternion.slerp(ue, fe), o.fov = h.lerp(o.fov, f, fe), o.setViewOffset(r.width, r.height, -ae * fe * r.width / 2, oe * fe * r.height / 2, r.width, r.height), t.current = h.lerp(t.current, 5.5, fe), s.fog instanceof de && (s.fog.density = h.lerp(s.fog.density, .006, fe))
    }), null
}

function uw({
    view: e,
    turntable: t,
    distance: n
}) {
    let r = M.useRef(e),
        [i, a] = M.useState(!e);
    return e && (r.current = e), e && i && a(!1), q.jsxs(q.Fragment, {
        children: [q.jsx(lw, {
            view: e,
            distance: n,
            onGone: () => a(!0)
        }), !i && r.current && q.jsx(rw, { ...r.current,
            turntable: t
        })]
    })
}

function dw() {
    let e = bf(77),
        t = [];
    for (let [n, r] of yt)
        for (let i = 0; i < 7; i++) t.push({
            x: n,
            y: 5.25,
            z: r,
            rise: 3.1,
            spread: .2,
            drift: .8,
            size: .15 + e() * .07,
            speed: .22,
            phase: i / 7,
            color: `#b9b4b4`
        });
    let n = dt[1] + 2.9;
    for (let r = 0; r < 34; r++) t.push({
        x: dt[0] + (e() - .5) * 4.8,
        y: Ci + e() * .25,
        z: n + (e() - .35) * 1.5,
        rise: 1.3 + e() * 2.3,
        spread: .5,
        drift: .5 - e(),
        size: .4 + e() * .42,
        speed: .3 + e() * .24,
        phase: e(),
        color: `#e4f7ff`
    });
    for (let n = 0; n < 9; n++) t.push({
        x: -31.6 + (e() - .5) * 4,
        y: Ci + .03,
        z: -5.2 + (e() - .5) * 2.6,
        rise: .55 + e() * .5,
        spread: .4,
        drift: .3,
        size: .17 + e() * .17,
        speed: .34 + e() * .2,
        phase: e(),
        color: `#dff5ff`
    });
    return t
}
var fw = .5,
    pw = () => 4 + 4 * g.lamps.value,
    mw = [`#ffb32e`, `#ff7a26`, `#ffd766`],
    hw = 34,
    gw = 20;

function _w({
    smoking: e
}) {
    let t = M.useMemo(dw, []),
        n = M.useRef(null),
        r = M.useRef(null),
        i = M.useMemo(() => new be, []),
        a = M.useMemo(() => {
            let e = bf(1907);
            return Array.from({
                length: hw
            }, () => ({
                a: (e() - .5) * 2.5,
                speed: .9 + e() * 1.5,
                lift: 2.2 + e() * 2.6,
                x: (e() - .5) * 3.8,
                phase: e(),
                size: .045 + e() * .06
            }))
        }, []),
        o = yt.length * gw + hw;
    return M.useEffect(() => {
        let e = new ye;
        t.forEach((t, r) => n.current ? .setColorAt(r, e.set(t.color)));
        for (let t = 0; t < yt.length * gw; t++) r.current ? .setColorAt(t, e.set(mw[t % 3]).multiplyScalar(1.7));
        n.current ? .instanceColor && (n.current.instanceColor.needsUpdate = !0)
    }, [t]), ve(() => {
        if (!n.current || !r.current) return;
        n.current.material.color.copy(g.open.value);
        let e = new ye(`#e9fbff`).multiply(g.open.value);
        for (let t = yt.length * gw; t < o; t++) r.current.setColorAt(t, e);
        r.current.instanceColor.needsUpdate = !0
    }), u(({
        clock: o
    }) => {
        if (!J.home || !n.current || !r.current) return;
        let s = o.elapsedTime;
        t.forEach((e, t) => {
            let r = (s * e.speed + e.phase) % 1,
                a = t * 13.72 + e.phase + r * 2.7;
            i.position.set(e.x + Math.sin(a) * e.spread + r * r * e.drift, e.y + r * e.rise, e.z + Math.cos(a) * e.spread), i.rotation.set(0, a, 0), i.scale.setScalar(Math.max(.001, e.size * (.55 + r * .7) * Math.min(1, Math.sin(r * Math.PI) * 1.6))), i.updateMatrix(), n.current.setMatrixAt(t, i.matrix)
        });
        let c = 0;
        for (let [t, [n, a]] of yt.entries())
            for (let o = 0; o < gw; o++) {
                let l = (s * fw * (.42 + o % 5 * .07) + o * .618) % 1,
                    u = o * 2.4 + l * 3.1 + Math.sin(s * 2 * fw + o) * .35,
                    d = .1 + l * .42 + o % 4 * .035;
                i.position.set(n + Math.sin(u) * d, 4.62 + l * (1.9 + o % 4 * .38), a + Math.cos(u) * d), i.rotation.set(u, u * 2, 0), i.scale.setScalar(Math.max(.001, (.034 + o % 3 * .013) * Math.sin(l * Math.PI) * (.75 + .35 * Math.sin(s * 17 * fw + o * 4)) * (e && t === 1 ? 0 : 1))), i.updateMatrix(), r.current.setMatrixAt(c++, i.matrix)
            }
        for (let e of a) {
            let t = (s * 1.15 + e.phase) % 1;
            i.position.set(dt[0] + e.x + Math.sin(e.a) * e.speed * t, Ci + Math.max(-.1, e.lift * t - 4.3 * t * t), dt[1] + 3 + Math.cos(e.a) * e.speed * t), i.rotation.set(t * 5, e.a, 0), i.scale.setScalar(e.size * (1.15 - t * .5)), i.updateMatrix(), r.current.setMatrixAt(c++, i.matrix)
        }
        n.current.instanceMatrix.needsUpdate = r.current.instanceMatrix.needsUpdate = !0
    }), q.jsxs(q.Fragment, {
        children: [q.jsxs(`instancedMesh`, {
            ref: n,
            args: [void 0, void 0, t.length],
            frustumCulled: !1,
            children: [q.jsx(`icosahedronGeometry`, {
                args: [1, 0]
            }), q.jsx(`meshBasicMaterial`, {
                transparent: !0,
                opacity: .33,
                depthWrite: !1
            })]
        }), q.jsxs(`instancedMesh`, {
            ref: r,
            args: [void 0, void 0, o],
            frustumCulled: !1,
            children: [q.jsx(`octahedronGeometry`, {
                args: [1, 0]
            }), q.jsx(`meshBasicMaterial`, {})]
        })]
    })
}

function vw(e) {
    let t = e.index ? e.toNonIndexed() : e.clone(),
        n = t.attributes.position,
        r = new Map,
        i = e => [n.getX(e), n.getY(e), n.getZ(e)].map(e => e.toFixed(4)).join(),
        a = e => {
            let t = e;
            for (; r.get(t) !== t;) t = r.get(t);
            return r.set(e, t), t
        };
    for (let e = 0; e < n.count; e++) r.has(i(e)) || r.set(i(e), i(e));
    for (let e = 0; e < n.count; e += 3)
        for (let t of [1, 2]) r.set(a(i(e + t)), a(i(e)));
    let o = new Map;
    for (let e = 0; e < n.count; e++) {
        let t = a(i(e));
        o.has(t) || o.set(t, []), o.get(t).push(e)
    }
    return [...o.values()].map(e => {
        let n = new _e;
        for (let [r, i] of Object.entries(t.attributes)) {
            let {
                itemSize: t
            } = i;
            n.setAttribute(r, new we(e.flatMap(e => Array.from({
                length: t
            }, (t, n) => i.getComponent(e, n))), t))
        }
        return n.computeBoundingBox(), n
    })
}
var yw = [{
    turn: 0,
    size: 1
}, {
    turn: 2.2,
    size: .74
}, {
    turn: 4.1,
    size: .58
}];

function bw({
    smoking: e
}) {
    let t = p(ie, `/models/dock_campfire.glb`),
        {
            group: n,
            flames: r,
            glow: i,
            dispose: a
        } = M.useMemo(() => {
            let e = C9(t.scene),
                n = e.getObjectByName(`Campfire_FlamesAndEmbers`),
                r = tS(e, yt.map(([e, t], n) => ({
                    x: e,
                    z: t,
                    y: 4,
                    yaw: e4[n],
                    size: t4
                })), {
                    skip: n.name
                }),
                i = n.material.clone();
            return {
                group: r,
                flames: vw(n.geometry).filter(e => e.boundingBox.max.y - e.boundingBox.min.y > .3).map(e => {
                    let {
                        min: t,
                        max: n
                    } = e.boundingBox, a = new oe((t.x + n.x) / 2, t.y, (t.z + n.z) / 2);
                    e.translate(-a.x, -a.y, -a.z);
                    let o = new he(e, i, yt.length * yw.length);
                    return o.frustumCulled = !1, r.add(o), {
                        mesh: o,
                        base: a
                    }
                }),
                glow: i,
                dispose: () => {
                    r.children.forEach(e => {
                        e.geometry.dispose(), e.dispose()
                    }), i.dispose()
                }
            }
        }, [t]);
    M.useEffect(() => a, [a]);
    let o = M.useRef([]),
        s = M.useMemo(() => ({
            fire: new be,
            part: new be,
            matrix: new tt
        }), []);
    return u(({
        clock: t
    }) => {
        if (!J.home) return;
        let n = t.elapsedTime * fw,
            {
                fire: a,
                part: c,
                matrix: l
            } = s;
        i.emissiveIntensity = 1.5 + .24 * Math.sin(n * 8.3) + .16 * Math.sin(n * 19.1), yt.forEach(([t, i], s) => {
            let u = Math.sin(n * 7 + s * 2) * .5 + Math.sin(n * 13.3 + s) * .3 + Math.sin(n * 29 + s * 5) * .2,
                d = o.current[s];
            d && (d.intensity = e && s === 1 ? pw() : (15 + u * 4.2) * (1 + 1.3 * g.lamps.value), d.position.set(Math.sin(n * 5 + s) * .08, 1.45 + u * .07, Math.cos(n * 4.1 + s) * .08)), yw.forEach(({
                turn: o,
                size: u
            }, d) => {
                a.position.set(t, 4, i), a.rotation.y = e4[s] + o, a.scale.setScalar(e && s === 1 ? 1e-4 : t4), a.updateMatrix(), r.forEach(({
                    mesh: e,
                    base: t
                }, r) => {
                    let i = s * 4.1 + d * 2.3 + r * 1.7,
                        o = u * (1.12 + .2 * Math.sin(n * 9.1 + i) + .11 * Math.sin(n * 15.7 + i * 2) + .07 * Math.sin(n * 24 + i));
                    c.position.copy(t), d && c.position.multiplyScalar(d === 1 ? 1.25 : .7).setY(t.y - .04), c.rotation.set(.1 * Math.sin(n * 3.4 + i), .4 * Math.sin(n * 1.9 + i), .13 * Math.sin(n * 4.3 + i * 1.4));
                    let f = u * (1.05 - .3 * (o / u - 1.12));
                    c.scale.set(f, o, f), c.updateMatrix(), e.setMatrixAt(s * yw.length + d, l.multiplyMatrices(a.matrix, c.matrix))
                })
            })
        });
        for (let {
                mesh: e
            } of r) e.instanceMatrix.needsUpdate = !0
    }), q.jsxs(q.Fragment, {
        children: [q.jsx(`primitive`, {
            object: n
        }), yt.map(([e, t], n) => q.jsx(`group`, {
            position: [e, 4, t],
            children: sn && q.jsx(`pointLight`, {
                ref: e => {
                    o.current[n] = e
                },
                position: [0, 1.45, 0],
                color: `#ff8832`,
                distance: 9
            })
        }, e))]
    })
}
export {
    E4 as $, ts as $a, xl as $i, s0 as $n, am as $r, v6 as $t, s7 as A, oc as Aa, _d as Ai, sy as An, sa as Ao, o_ as Ar, C2 as At, p5 as B, bs as Ba, rd as Bi, ty as Bn, gh as Br, h3 as Bt, E7 as C, vc as Ca, xd as Ci, by as Cn, xa as Co, e1 as Cr, x6 as Ct, c7 as D, dc as Da, of as Di, yv as Dn, ga as Do, f1 as Dr, f3 as Dt, o7 as E, pc as Ea, Ed as Ei, oy as En, ma as Eo, a1 as Er, w6 as Et, e7 as F, ic as Fa, cd as Fi, E0 as Fn, la as Fo, m1 as Fr, T3 as Ft, y8 as G, ps as Ga, yl as Gi, iv as Gn, hh as Gr, v3 as Gt, ex as H, vs as Ha, td as Hi, bv as Hn, vh as Hr, g3 as Ht, T5 as I, ws as Ia, sd as Ii, py as In, ra as Io, dg as Ir, d4 as It, _b as J, ns as Ja, Cl as Ji, o0 as Jn, Em as Jr, ab as Jt, J as K, ds as Ka, tu as Ki, e0 as Kn, Sm as Kr, y2 as Kt, x5 as L, Ts as La, dd as Li, hy as Ln, ua as Lo, lg as Lr, m3 as Lt, i7 as M, ec as Ma, yd as Mi, ly as Mn, na as Mo, r_ as Mr, i3 as Mt, E5 as N, nc as Na, gd as Ni, uy as Nn, ia as No, tg as Nr, c6 as Nt, u7 as O, fc as Oa, af as Oi, ev as On, ha as Oo, p1 as Or, ob as Ot, a7 as P, tc as Pa, ld as Pi, T0 as Pn, aa as Po, ng as Pr, e3 as Pt, o6 as Q, es as Qa, xu as Qi, S1 as Qn, om as Qr, S2 as Qt, S5 as R, xs as Ra, md as Ri, ey as Rn, Ei as Ro, ug as Rr, _4 as Rt, i9 as S, lc as Sa, bd as Si, t2 as Sn, Sa as So, g_ as Sr, e6 as St, d7 as T, yc as Ta, sf as Ti, xy as Tn, pa as To, l1 as Tr, e4 as Tt, w8 as U, fs as Ua, Tu as Ui, my as Un, fh as Ur, x4 as Ut, nx as V, Cs as Va, ad as Vi, ny as Vn, _h as Vr, n4 as Vt, b8 as W, us as Wa, ed as Wi, tv as Wn, ph as Wr, u4 as Wt, b2 as X, ss as Xa, Cu as Xi, g0 as Xn, Tm as Xr, i4 as Xt, sb as Y, os as Ya, wu as Yi, a0 as Yn, _m as Yr, p3 as Yt, r3 as Z, ls as Za, ou as Zi, u0 as Zn, Ep as Zr, h6 as Zt, C9 as _, Tc as _a, uf as _i, g2 as _n, Ta as _o, i_ as _r, w4 as _t, SC as a, cl as aa, xp as ai, f6 as an, Co as ao, i0 as ar, y4 as at, u9 as b, gc as ba, Cd as bi, Cy as bn, va as bo, __ as br, l6 as bt, nC as c, ll as ca, gp as ci, b6 as cn, lo as co, c0 as cr, T6 as ct, mC as d, tl as da, vf as di, h4 as dn, io as do,
    Eh as dr, s6 as dt, Sl as ea, im as ei, H as en, P as eo, p0 as er, x2 as et, oC as f, nl as fa, pf as fi, U as fn, ao as fo, Th as fr, u3 as ft, tS as g, Sc as ga, L as gi, v2 as gn, Ea as go, cg as gr, a6 as gt, w9 as h, Ec as ha, ff as hi, p2 as hn, eo as ho, s_ as hr, c3 as ht, uw as i, sl as ia, Cp as ii, d6 as in , yo as io, r0 as ir, C4 as it, r7 as j, sc as ja, vd as ji, ry as jn, oa as jo, c_ as jr, w2 as jt, l7 as k, ac as ka, cf as ki, ay as kn, da as ko, d_ as kr, S4 as kt, iC as l, al as la, R as li, y6 as ln, co as lo, bg as lr, t6 as lt, bS as m, bc as ma, mf as mi, d2 as mn, to as mo, vg as mr, d3 as mt, _w as n, au as na, Tp as ni, C6 as nn, wo as no, n0 as nr, m4 as nt, sC as o, vl as oa, vp as oi, u6 as on, So as oo, v1 as or, S6 as ot, yS as p, il as pa, hf as pi, g4 as pn, no as po, Cg as pr, E3 as pt, hb as q, ms as qa, bu as qi, h0 as qn, bm as qr, a4 as qt, pw as r, eu as ra, tm as ri, r4 as rn, N as ro, y1 as rr, E2 as rt, CC as s, _l as sa, hp as si, s4 as sn, vo as so, l0 as sr, l4 as st, bw as t, Su as ta, wp as ti, p6 as tn, Eo as to, _0 as tr, m6 as tt, lC as u, rl as ua, bf as ui, W as un, ro as uo, yg as ur, l3 as ut, g9 as v, Cc as va, gf as vi, m2 as vn, wa as vo, a_ as vr, o3 as vt, h7 as w, _c as wa, wd as wi, vy as wn, fa as wo, u1 as wr, t4 as wt, l9 as x, hc as xa, Td as xi, n2 as xn, ba as xo, h_ as xr, t3 as xt, h9 as y, mc as ya, nf as yi, i2 as yn, Ca as yo, o1 as yr, a3 as yt, f5 as z, Es as za, hd as zi, Sv as zn, yh as zr, b4 as zt
};