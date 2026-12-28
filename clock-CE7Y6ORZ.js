var e = [`cream`, `snow`, `stone`, `charcoal`, `ink`, `slate`, `navy`, `sky`, `teal`, `forest`, `sage`, `olive`, `mustard`, `orange`, `terracotta`, `crimson`, `pink`, `lilac`, `plum`, `caramel`, `brown`],
    t = [`-2`, `-1`, `0`, `1`, `2`],
    n = {
        skin: [`porcelain`, `rose`, `sand`, `warm`, `honey`, `tan`, `caramel`, `chestnut`, `cocoa`, `ebony`, `frost`, `moss`, `lilac`],
        hair: `bald.tousled.side_part.buzz.bob.bangs.long.wavy.ponytail.pigtails.braids.top_bun.space_buns.afro.curls.mohawk.quiff.spikes.bowl.mullet.dreads.crew.crop.slick.curly_top.curtains.pixie.textured.short_afro`.split(`.`),
        hairColor: [`black`, `espresso`, `chestnut`, `auburn`, `copper`, `ginger`, `honey`, `blonde`, `platinum`, `silver`, `white`, `berry`, `pink`, `lilac`, `blue`, `mint`],
        eyes: `classic.dots.round.sleepy.happy.lashes.cat.tall.side.fierce.sad.star.heart.tired.stare.cross.thin.almond.glossy.wink.squeeze.spiral.button.plain.soft.oval.gentle.small.lidded.narrow.relaxed`.split(`.`),
        eyeColor: [`ink`, `brown`, `hazel`, `amber`, `green`, `teal`, `blue`, `ice`, `violet`, `rose`],
        eyeY: t,
        eyeGap: t,
        brows: [`none`, `soft`, `straight`, `thick`, `thin`, `angry`, `worried`, `raised`, `short`, `unibrow`, `bushy`, `cut`],
        nose: [`none`, `button`, `dot`, `line`, `wide`, `rosy`, `cat`, `pointy`, `round`, `long`, `snub`, `broad`, `hook`],
        mouth: [`smile`, `soft`, `neutral`, `wide`, `smirk`, `grin`, `open`, `oh`, `cat`, `frown`, `pout`, `tongue`, `fang`, `wavy`, `laugh`, `lips`, `buck`, `gap`, `whistle`, `braces`, `grimace`, `stern`],
        mouthY: t,
        cheeks: [`none`, `soft`, `rosy`, `round`, `lines`, `cold`],
        marks: [`none`, `freckles`, `sunny`, `mole`, `brow_scar`, `cheek_scar`, `bandage`, `paint`, `tear`, `whiskers`, `stars`],
        beard: [`none`, `stubble`, `pencil`, `shadow`, `patch`, `moustache`, `handlebar`, `goatee`, `full`, `long`, `chops`, `trimmed`],
        hat: [`none`, `beanie`, `cap`, `earmuffs`, `beret`, `bucket`, `ushanka`, `headphones`, `santa`, `cat_beanie`, `souwester`, `antlers`, `crown`, `lake_beanie`, `jester`, `police`, `seer`, `mayor`, `noel`],
        hatColor: e,
        glasses: [`none`, `round`, `square`, `shades`, `hearts`, `goggles`, `pixel`, `eyepatch`, `monocle`],
        glassesColor: e,
        scarf: [`none`, `classic`, `snood`, `long`, `bandana`, `bow_tie`, `jester`, `police`, `seer`, `mayor`, `lights`, `noel`],
        scarfColor: e,
        top: [`nordic`, `plain`, `stripes`, `block`, `raglan`, `hoodie`, `plaid`, `heart`, `snowflake`, `code`, `argyle`, `dungarees`, `jester`, `police`, `seer`, `mayor`, `noel`],
        topColor: e,
        topAccent: e,
        pants: [`corduroy`, `jeans`, `joggers`, `plaid`, `jester`, `police`, `seer`, `mayor`, `noel`],
        pantsColor: e,
        shoesColor: e,
        gloves: [`mittens`, `bare`],
        glovesColor: e,
        eyeBags: [`none`, `soft`, `dark`, `puffy`, `sleepless`],
        flag: [`none`, `spain`, `andalusia`],
        flagWorn: [`cape`, `pole`]
    },
    r = Object.keys(n),
    i = {
        hat: [`beret`, `ushanka`, `souwester`, `crown`],
        glasses: [`hearts`],
        scarf: [`bandana`],
        top: [`snowflake`]
    },
    a = {
        hat: [`lake_beanie`, `jester`],
        scarf: [`jester`, `lights`],
        top: [`jester`],
        pants: [`jester`]
    },
    o = {
        hat: [`police`, `seer`, `mayor`, `noel`],
        scarf: [`police`, `seer`, `mayor`, `noel`],
        top: [`police`, `seer`, `mayor`, `noel`],
        pants: [`police`, `seer`, `mayor`, `noel`]
    },
    s = (e, t) => `${e}:${t}`,
    c = e => Object.entries(e).flatMap(([e, t]) => t.map(t => ({
        item: s(e, t),
        slot: e,
        option: t
    }))),
    l = c(i),
    u = c(a),
    d = c(o),
    f = new Set([...l, ...u, ...d].map(({
        item: e
    }) => e)),
    p = new Set(u.map(({
        item: e
    }) => e)),
    ee = (e, t) => !f.has(s(e, t)),
    te = e => p.has(e),
    ne = e => n[e].filter(t => !o[e] ? .includes(t)),
    re = [`boy`, `girl`, `any`],
    m = {
        smile: 10,
        soft: 8,
        smirk: 7,
        grin: 6,
        neutral: 5,
        wide: 5,
        open: 5,
        laugh: 4,
        cat: 3,
        gap: 3,
        buck: 2,
        tongue: 2,
        fang: 2,
        braces: 2,
        oh: 2,
        whistle: 1.5,
        frown: 1.5,
        stern: 1.5,
        wavy: 1,
        grimace: 1
    },
    ie = {
        none: 62,
        beanie: 8,
        cap: 7,
        headphones: 6,
        bucket: 5,
        earmuffs: 4,
        cat_beanie: 2,
        santa: 1,
        antlers: 1
    },
    ae = {
        hoodie: 7,
        plaid: 6,
        nordic: 5,
        plain: 5,
        stripes: 5,
        block: 5,
        raglan: 5,
        dungarees: 5,
        code: 4,
        argyle: 4,
        heart: 2
    },
    h = {
        boy: {
            hair: {
                crew: 10,
                side_part: 9,
                crop: 9,
                textured: 9,
                tousled: 8,
                buzz: 8,
                curly_top: 8,
                slick: 7,
                curtains: 7,
                short_afro: 6,
                quiff: 6,
                curls: 4,
                bald: 4,
                spikes: 3,
                mullet: 2,
                bowl: 2,
                mohawk: 2
            },
            brows: {
                thick: 8,
                straight: 7,
                soft: 5,
                short: 4,
                bushy: 4,
                raised: 3,
                angry: 2,
                worried: 2,
                cut: 2,
                unibrow: 1,
                none: 1
            },
            mouth: m,
            beard: {
                none: 78,
                full: 7,
                stubble: 6,
                moustache: 5,
                goatee: 5,
                shadow: 4,
                pencil: 3,
                handlebar: 3,
                chops: 2,
                long: 2,
                patch: 2
            },
            cheeks: {
                none: 93,
                soft: 3,
                cold: 3,
                lines: 1
            },
            hat: ie,
            top: ae
        },
        girl: {
            hair: {
                long: 10,
                wavy: 10,
                bob: 9,
                ponytail: 9,
                pixie: 8,
                bangs: 7,
                braids: 7,
                top_bun: 7,
                curls: 7,
                afro: 5,
                pigtails: 5,
                space_buns: 4,
                dreads: 4,
                short_afro: 3,
                curtains: 2,
                curly_top: 2
            },
            brows: {
                soft: 9,
                thin: 8,
                straight: 5,
                short: 3,
                raised: 3,
                thick: 3,
                worried: 2,
                angry: 1,
                none: 1
            },
            mouth: { ...m,
                lips: 6,
                pout: 3
            },
            beard: {
                none: 1
            },
            cheeks: {
                none: 78,
                soft: 14,
                lines: 3,
                cold: 3,
                rosy: 1,
                round: 1
            },
            hat: { ...ie,
                cat_beanie: 5,
                earmuffs: 6
            },
            top: { ...ae,
                heart: 5
            }
        }
    },
    g = {
        plain: 15,
        soft: 11,
        oval: 13,
        gentle: 12,
        small: 13,
        lidded: 12,
        narrow: 11,
        relaxed: 12
    },
    oe = {
        boy: { ...g,
            dots: 3,
            round: 1,
            tall: 1,
            sleepy: 1,
            happy: 1,
            side: .5,
            fierce: .5,
            tired: .5,
            thin: .5,
            sad: .5
        },
        girl: { ...g,
            lashes: 4,
            classic: 2,
            almond: 2,
            glossy: 1,
            happy: 1,
            wink: .5
        }
    },
    _ = {
        boy: {
            dots: 9,
            round: 8,
            tall: 8,
            sleepy: 7,
            fierce: 6,
            happy: 4,
            side: 4,
            tired: 4,
            thin: 4,
            button: 4,
            glossy: 3,
            sad: 3
        },
        girl: {
            lashes: 10,
            classic: 9,
            almond: 9,
            glossy: 8,
            dots: 6,
            tall: 6,
            round: 5,
            happy: 4,
            sleepy: 4,
            button: 4,
            side: 3,
            sad: 3,
            fierce: 3,
            wink: 2
        }
    },
    se = {
        boy: h.boy.beard,
        girl: h.girl.beard
    },
    ce = {
        boy: { ...h.boy.beard,
            trimmed: 5
        },
        girl: h.girl.beard
    },
    le = {
        line: 8,
        button: 7,
        dot: 7,
        wide: 7,
        snub: 7,
        round: 6,
        pointy: 5,
        broad: 5,
        hook: 4,
        none: 2,
        long: 1.5
    },
    ue = {
        none: 78,
        freckles: 7,
        sunny: 4,
        mole: 6,
        bandage: 2,
        brow_scar: 2,
        cheek_scar: 1
    },
    de = {
        none: 75,
        round: 9,
        square: 9,
        shades: 4,
        goggles: 1.5,
        pixel: .5,
        eyepatch: .5,
        monocle: .5
    },
    fe = {
        none: 58,
        classic: 14,
        snood: 11,
        long: 11,
        bow_tie: 4
    },
    pe = {
        ink: 6,
        brown: 4,
        charcoal: 2,
        crimson: 2,
        navy: 2,
        teal: 1,
        mustard: 1,
        cream: 1,
        plum: 1
    },
    me = {
        jeans: 7,
        corduroy: 6,
        joggers: 5,
        plaid: 3
    },
    he = {
        brown: 8,
        caramel: 5,
        charcoal: 5,
        ink: 5,
        slate: 3,
        cream: 3,
        olive: 2,
        crimson: 2,
        mustard: 2,
        navy: 2,
        forest: 1,
        stone: 2,
        terracotta: 2
    },
    ge = [{
        nose: `rosy`
    }, {
        nose: `cat`
    }, {
        marks: `whiskers`
    }, {
        marks: `stars`
    }, {
        marks: `paint`
    }, {
        marks: `tear`
    }, {
        eyeColor: `violet`
    }],
    _e = [{
        eyes: `star`
    }, {
        eyes: `heart`
    }, {
        eyes: `cat`
    }, {
        eyes: `stare`
    }, {
        eyes: `squeeze`
    }, {
        eyes: `cross`
    }, {
        eyes: `spiral`
    }, ...ge],
    et = n.skin.slice(0, 10),
    tt = new Set(et.slice(5)),
    nt = {
        black: 5,
        espresso: 7,
        chestnut: 8,
        auburn: 5,
        copper: 5,
        ginger: 6,
        honey: 6,
        blonde: 7,
        platinum: 3,
        silver: 3,
        white: 1
    },
    rt = {
        black: 12,
        espresso: 10,
        chestnut: 6,
        auburn: 4,
        copper: 2,
        honey: 1.5,
        blonde: 1,
        platinum: 1,
        silver: 2,
        white: 1
    },
    it = [`berry`, `pink`, `lilac`, `blue`, `mint`],
    at = {
        ink: 3,
        brown: 8,
        hazel: 5,
        green: 5,
        blue: 5,
        amber: 2,
        teal: 2,
        ice: 1.5
    },
    ot = {
        ink: 5,
        brown: 10,
        hazel: 5,
        amber: 3,
        green: 1,
        teal: .5
    },
    st = {
        cream: [`navy`, `forest`, `terracotta`, `plum`],
        snow: [`crimson`, `teal`, `navy`, `orange`],
        stone: [`ink`, `mustard`, `crimson`, `cream`],
        charcoal: [`mustard`, `sky`, `pink`, `orange`],
        ink: [`cream`, `orange`, `lilac`, `teal`],
        slate: [`cream`, `mustard`, `terracotta`, `snow`],
        navy: [`terracotta`, `mustard`, `sky`, `cream`],
        sky: [`navy`, `snow`, `crimson`, `mustard`],
        teal: [`cream`, `orange`, `mustard`, `pink`],
        forest: [`cream`, `mustard`, `crimson`, `sage`],
        sage: [`forest`, `cream`, `plum`, `terracotta`],
        olive: [`cream`, `orange`, `mustard`, `ink`],
        mustard: [`navy`, `brown`, `forest`, `cream`],
        orange: [`navy`, `cream`, `teal`, `brown`],
        terracotta: [`cream`, `navy`, `mustard`, `teal`],
        crimson: [`cream`, `ink`, `snow`, `mustard`],
        pink: [`plum`, `snow`, `crimson`, `teal`],
        lilac: [`plum`, `cream`, `navy`, `mustard`],
        plum: [`pink`, `mustard`, `cream`, `lilac`],
        caramel: [`cream`, `navy`, `forest`, `ink`],
        brown: [`cream`, `sky`, `mustard`, `orange`]
    },
    ct = [`navy`, `slate`, `sky`, `charcoal`, `ink`],
    lt = [`charcoal`, `ink`, `navy`, `slate`, `brown`, `olive`, `stone`, `caramel`, `forest`, `plum`, `cream`, `terracotta`];

function ut(e = Math.random, t = () => !1, n = `any`) {
    return dt(e, t, n, oe, ge, ce)
}

function dt(e, t, r, i, a, o) {
    let c = t => t[Math.floor(e() * t.length)],
        l = t => {
            let n = Object.entries(t),
                r = e() * n.reduce((e, [, t]) => e + t, 0);
            return (n.find(([, e]) => (r -= e) < 0) ? ? n[0])[0]
        },
        u = (e, r) => {
            let {
                none: i,
                ...a
            } = r, o = n[e].filter(n => !ee(e, n) && t(s(e, n)));
            return l({ ...r,
                ...Object.fromEntries(o.map(e => [e, Math.max(...Object.values(a))]))
            })
        },
        d = r === `any` ? c([`boy`, `girl`]) : r,
        f = r === `any` && e() < .15,
        p = h[d],
        te = h[f ? d === `boy` ? `girl` : `boy` : d],
        ne = c(et),
        re = tt.has(ne),
        m = c(n.topColor),
        ie = c(st[m]),
        ae = l(me),
        g = () => e() < .55 ? ie : c(n.hatColor),
        oe = () => e() < .5 ? `0` : c([`-1`, `1`]),
        _ = {
            skin: ne,
            hair: l(te.hair),
            hairColor: e() < .08 ? c(it) : l(re ? rt : nt),
            eyes: l(i[d]),
            eyeColor: l(re ? ot : at),
            eyeY: oe(),
            eyeGap: oe(),
            brows: l(p.brows),
            nose: l(le),
            mouth: l(p.mouth),
            mouthY: oe(),
            cheeks: l(p.cheeks),
            marks: l(ue),
            beard: l(o[d]),
            hat: u(`hat`, te.hat),
            hatColor: g(),
            glasses: u(`glasses`, de),
            glassesColor: l(pe),
            scarf: u(`scarf`, fe),
            scarfColor: g(),
            top: u(`top`, te.top),
            topColor: m,
            topAccent: ie,
            pants: ae,
            pantsColor: c((ae === `jeans` ? ct : lt).filter(e => e !== m)),
            shoesColor: l(he),
            gloves: e() < .6 ? `mittens` : `bare`,
            glovesColor: g(),
            eyeBags: `none`,
            flag: `none`,
            flagWorn: `cape`
        };
    return e() < .125 && Object.assign(_, c(a)), _.hair === `afro` && (_.hat === `earmuffs` || _.hat === `headphones`) && (_.hat = `none`), _.hair === `top_bun` && _.hat === `crown` && (_.hat = `none`), _.beard === `long` && (_.scarf = `none`), _
}
var ft = {
        hair: 4,
        hat: 3,
        skin: 3,
        topColor: 3,
        hairColor: 2,
        beard: 2,
        eyes: 2,
        glasses: 2,
        top: 2,
        pantsColor: 1,
        scarf: 1,
        mouth: 1,
        nose: 1,
        brows: 1
    },
    pt = (e, t) => Object.entries(ft).reduce((n, [r, i]) => n + (e[r] === t[r] ? 0 : i), 0);

function mt(e, t, n, r) {
    let i = Array.from({
            length: 6
        }, () => ut(r, n, t)),
        a = t => Math.min(1 / 0, ...e.map(e => pt(t, e)));
    return i.reduce((e, t) => a(t) > a(e) ? t : e)
}

function ht(e) {
    let t = 0x811c9dc5;
    for (let n of e) t = Math.imul(t ^ n.charCodeAt(0), 16777619);
    return dt(() => {
        t = t + 0x6d2b79f5 | 0;
        let e = Math.imul(t ^ t >>> 15, 1 | t);
        return (((e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e) ^ e >>> 14) >>> 0) / 4294967296
    }, () => !1, `any`, _, _e, se)
}
var gt = `1`,
    _t = `0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_`,
    en = {
        skin: `warm`,
        hair: `bob`,
        hairColor: `chestnut`,
        eyes: `classic`,
        eyeColor: `ink`,
        eyeY: `0`,
        eyeGap: `0`,
        brows: `soft`,
        nose: `button`,
        mouth: `smile`,
        mouthY: `0`,
        cheeks: `soft`,
        marks: `none`,
        beard: `none`,
        hat: `beanie`,
        hatColor: `slate`,
        glasses: `none`,
        glassesColor: `ink`,
        scarf: `classic`,
        scarfColor: `mustard`,
        top: `nordic`,
        topColor: `navy`,
        topAccent: `terracotta`,
        pants: `corduroy`,
        pantsColor: `slate`,
        shoesColor: `brown`,
        gloves: `mittens`,
        glovesColor: `slate`,
        eyeBags: `none`,
        flag: `none`,
        flagWorn: `cape`
    };

function tn(e) {
    return gt + r.map(t => _t[n[t].indexOf(e[t])]).join(``)
}

function nn(e) {
    if (typeof e != `string` || e[0] !== gt || e.length < 29 || e.length > r.length + 1) return null;
    let t = { ...en
    };
    for (let i = 1; i < e.length; i++) {
        let a = r[i - 1],
            o = n[a][_t.indexOf(e[i])];
        if (o === void 0) return null;
        t[a] = o
    }
    return t
}
var rn = e => nn(e ? .avatar);

function an(e, t) {
    return r.filter(t => !ee(t, e[t])).map(t => s(t, e[t])).filter(e => !t(e))
}

function on(e, t) {
    let i = { ...e
    };
    for (let a of r) !ee(a, e[a]) && !t(s(a, e[a])) && (i[a] = n[a][0]);
    return i
}
var sn = (e, t) => e === t || t === `saltwater` && e === `deep`,
    cn = [`common`, `uncommon`, `rare`, `epic`, `legendary`],
    v = (e, t, n, r) => ({
        kind: `fish`,
        biome: e,
        rarity: t,
        weight: n,
        cm: r
    }),
    y = (e, t, n) => ({
        kind: `relic`,
        biome: e,
        rarity: t,
        weight: n
    }),
    ln = {
        winter_perch: v(`freshwater`, `common`, 290, [12, 22, 42]),
        frost_trout: v(`freshwater`, `common`, 290, [20, 34, 62]),
        sleepy_catfish: v(`freshwater`, `uncommon`, 140, [40, 80, 160]),
        ice_char: v(`freshwater`, `uncommon`, 140, [22, 38, 70]),
        northern_pike: v(`freshwater`, `rare`, 68, [45, 75, 135]),
        golden_carp: v(`freshwater`, `legendary`, 22, [35, 55, 98]),
        silver_herring: v(`saltwater`, `common`, 290, [14, 24, 40]),
        north_cod: v(`saltwater`, `common`, 290, [35, 65, 130]),
        arctic_mackerel: v(`saltwater`, `uncommon`, 140, [22, 34, 56]),
        flounder: v(`saltwater`, `uncommon`, 140, [20, 34, 60]),
        red_snapper: v(`saltwater`, `rare`, 62, [28, 48, 95]),
        lantern_squid: v(`saltwater`, `epic`, 28, [8, 18, 42]),
        mahi_mahi: v(`deep`, `common`, 320, [55, 95, 150]),
        barracuda: v(`deep`, `common`, 270, [60, 105, 175]),
        ocean_sunfish: v(`deep`, `uncommon`, 190, [80, 150, 260]),
        bluefin_tuna: v(`deep`, `rare`, 130, [100, 175, 290]),
        swordfish: v(`deep`, `epic`, 68, [140, 220, 360]),
        oarfish: v(`deep`, `legendary`, 22, [220, 350, 560]),
        floppy_disk: y(`freshwater`, `rare`, 22),
        tangled_mouse: y(`freshwater`, `rare`, 18),
        rubber_duck: y(`freshwater`, `epic`, 10),
        game_cartridge: y(`saltwater`, `rare`, 25),
        crt_monitor: y(`saltwater`, `epic`, 17),
        golden_esc_key: y(`saltwater`, `legendary`, 8),
        old_tire: {
            kind: `junk`,
            biome: `freshwater`,
            rarity: `uncommon`,
            weight: 80,
            riverOnly: !0
        }
    },
    un = Object.keys(ln),
    dn = e => ln[e],
    fn = e => `/models/${dn(e).kind===`fish`?`fish`:`relics`}/${e}.glb`,
    pn = `devisland.lite`,
    mn = globalThis,
    b = function() {
        if (!mn.document) return !1;
        try {
            return mn.localStorage.getItem(pn) === `1`
        } catch {
            return !1
        }
    }();

function hn(e) {
    if (e !== b) {
        try {
            mn.localStorage.setItem(pn, e ? `1` : `0`)
        } catch {
            return
        }
        mn.location.reload()
    }
}
var gn = b ? `low-power` : `high-performance`,
    _n = !b,
    er = e => !b && e,
    x = {
        x: -84,
        z: -72,
        half: 4,
        pit: 9.5,
        wall: 10.3,
        tiers: 13,
        rows: 5,
        deep: 1.15,
        rise: .55,
        back: 18.75,
        outer: 20.6,
        door: 2
    },
    tr = (e, t) => {
        let n = e - x.x;
        return Math.hypot(n - Math.max(-x.half, Math.min(x.half, n)), t - x.z)
    },
    nr = (e, t) => tr(e, t) < x.pit,
    rr = (e, t) => tr(e, t) < x.outer + 14,
    ir = (e, t) => Math.abs(e - x.x) < x.door + .25 && t > x.z + x.wall,
    ar = .4;

function or(e, t) {
    let n = tr(e, t);
    if (n > x.outer) return 0;
    if (n < (x.pit + x.wall) / 2) return -2;
    if (n < x.tiers - ar || ir(e, t)) return 0;
    let r = (n - x.tiers) / x.deep,
        i = Math.floor(r),
        a = Math.max(0, 1 - (i + 1 - r) * x.deep / ar);
    return Math.min(x.rows, i + 1 + a) * x.rise
}

function sr(e, t, n) {
    let r = tr(e, t),
        i = Math.abs(e - x.x),
        a = t - x.z,
        {
            pit: o,
            wall: s,
            tiers: c,
            back: l,
            outer: u,
            door: d
        } = x,
        f = a < 0 ? 1 / 0 : Math.hypot(Math.max(0, d - i, i - d - .5), Math.max(0, c - a)) - n;
    return Math.max(o - n - r, Math.min(r - s - n, l - n - r, f), Math.min(d - n - i, a - s - n), r - u - n)
}
var S = (e, t) => ({
        x: x.x + e,
        z: x.z + t
    }),
    cr = [
        [-5.2, -3.7, 2.7],
        [5.2, 3.7, 2.7],
        [5.2, -3.7, 1.9],
        [-5.2, 3.7, 1.9]
    ].map(([e, t, n]) => ({ ...S(e, t),
        radius: .62,
        tall: n
    })),
    lr = [
        [0, -5.4],
        [0, 5.4]
    ].map(([e, t]) => ({ ...S(e, t),
        yaw: 0,
        halfX: 1.15,
        halfZ: .2,
        radius: .25,
        tall: 1.45
    })),
    ur = [...cr, ...lr];
({ ...S(-10.6, 0)
}), { ...S(10.6, 0)
};
var dr = (e, t) => {
        let n = e * Math.PI / 180;
        return { ...S(Math.sign(e) * x.half + Math.sin(n) * t, Math.cos(n) * t),
            yaw: n
        }
    },
    fr = e => {
        let {
            x: t,
            z: n,
            yaw: r
        } = dr(-(26 + e % 5 * 6), 11.6);
        return {
            x: t,
            z: n,
            h: r + Math.PI
        }
    },
    pr = dr(27, 11.2),
    mr = (({
        x: e,
        z: t
    }) => [e, t])(dr(27, 11.95)),
    C = { ...S(7.6, x.outer + 2.3),
        yaw: 0
    },
    hr = [C.x, C.z + .95],
    gr = {
        x: C.x,
        z: C.z - .78
    },
    _r = { ...S(0, -12.6),
        yaw: 0
    },
    ei = [_r.x, _r.z + 1.05],
    ti = (e, t, n, r, i) => ({
        x: e + Math.cos(n) * r + Math.sin(n) * i,
        z: t - Math.sin(n) * r + Math.cos(n) * i
    }),
    ni = {
        x: 18,
        z: -5,
        radius: 21.5
    },
    w = (e, t) => {
        let n = e * Math.PI / 180,
            r = {
                x: ni.x + Math.sin(n) * ni.radius,
                z: ni.z - Math.cos(n) * ni.radius
            };
        return { ...ti(r.x, r.z, -n, -1.9 * t, 0),
            yaw: -n,
            side: t
        }
    },
    ri = 6.2,
    T = (e, t, n) => [-1, 1].map(r => ({ ...ti(e, t, n, r * ri / 2, 0),
        yaw: n,
        side: r
    })),
    {
        PI: E
    } = Math,
    ii = {
        x: 140,
        z: 0,
        radius: 11.5
    },
    ai = e => 2.6 * Math.sin((e - 158) / 24),
    oi = (e, t) => [125.5, 146.1, 171.4, 192.3].flatMap(n => {
        let r = e > 0 ? -1 : 1,
            i = 2.6 / 24 * Math.cos((n - 158) / 24) * r;
        return T(n, e + ai(n) * r, t - i)
    }),
    si = [...oi(-38.5, 0), ...oi(-23.3, E), ...oi(19, 0), ...oi(34.2, E), ...T(174, -10.6, 0), ...T(174, 6.6, E), ...T(209, -11, -E / 2), ...T(209, 9.6, -E / 2), {
        x: 190.4,
        z: -10.6,
        yaw: 0,
        side: 1
    }].sort((e, t) => Math.hypot(e.x - ii.x, e.z) - Math.hypot(t.x - ii.x, t.z)),
    ci = [w(316.5, 1), w(285.6, -1), w(224, -1), w(172, 1), w(139, -1), w(86.5, 1), ...T(49.35, -24.2, 0), {
        x: 63.7,
        z: -24.2,
        yaw: 0,
        side: 1
    }, { ...ti(77.5, -18.9, -.86, 1.9, 0),
        yaw: -.86,
        side: -1
    }, ...T(54.3, -9, E), ...T(54.3, 4.2, 0), ...T(77.2, -1.9, -E / 2), ...T(50.35, 19.4, E), {
        x: 64.7,
        z: 19.2,
        yaw: E + .08,
        side: -1
    }, ...si],
    li = [`bath`, `kitchen`, `bedroom`, `living`],
    ui = [`bedroom`, `kitchen`, `bath`],
    di = [`living`, ...ui],
    fi = .22,
    pi = 3.2,
    mi = 1.6,
    hi = (e, t, n, r) => ({
        x: (e + t) / 2,
        z: (n + r) / 2,
        halfX: (t - e) / 2,
        halfZ: (r - n) / 2
    }),
    gi = hi(-4.5, 4.5, -4, 4),
    _i = hi(-5.5, 5.5, -6.4, 4),
    ea = 5.4,
    ta = e => e.z - e.halfZ;

function na(e, t) {
    let n = t.includes(`living`) ? _i : gi,
        r = ta(n),
        i = n.halfX + fi;
    switch (e) {
        case `living`:
            return n;
        case `bedroom`:
            return hi(-i - ea, -i, r, r + ea);
        case `kitchen`:
            return hi(i, i + ea, r, r + ea);
        case `bath`:
            return hi(1.02, 4.62, 4.22, 4.22 + 4.4)
    }
}

function ra(e, t) {
    if (e === `bath`) return {
        x: 2.2,
        z: 4.11,
        across: `z`
    };
    let n = na(`living`, t);
    return {
        x: (e === `kitchen` ? 1 : -1) * (n.halfX + fi / 2),
        z: ta(n) + 1.95,
        across: `x`
    }
}
var ia = e => di.filter(t => t === `living` || e.includes(t)),
    aa = (() => {
        let e = di.map(e => na(e, li));
        return {
            left: Math.min(...e.map(({
                x: e,
                halfX: t
            }) => e - t)),
            right: Math.max(...e.map(({
                x: e,
                halfX: t
            }) => e + t)),
            back: Math.min(...e.map(ta)),
            front: Math.max(...e.map(({
                z: e,
                halfZ: t
            }) => e + t))
        }
    })(),
    oa = 600,
    sa = 60,
    ca = 20,
    la = e => ({
        x: ca,
        z: oa + e * sa
    });

function ua(e, t) {
    if (t < oa - sa / 2) return null;
    let n = Math.round((t - oa) / sa) + 0;
    if (n < 0 || n >= 60) return null;
    let r = e - ca,
        i = t - oa - n * sa;
    return r >= aa.left && r <= aa.right && i >= aa.back && i <= aa.front ? n : null
}
var da = e => ({
        x: ca,
        z: la(e).z + 4 - 1.15,
        h: Math.PI
    }),
    fa = e => ({
        x: ca,
        z: la(e).z + 4 - .6
    }),
    pa = 3.3;

function ma(e) {
    let {
        x: t,
        z: n,
        yaw: r
    } = ci[e];
    return {
        x: t + Math.sin(r) * pa,
        z: n + Math.cos(r) * pa,
        h: r
    }
}
var ha = [`hen`, `sheep`, `cow`],
    ga = [`egg`, `wool`, `milk`],
    _a = 6e4,
    eo = {
        hen: {
            price: 120,
            ms: 30 * _a,
            gives: `egg`,
            worth: 18
        },
        sheep: {
            price: 300,
            ms: 60 * _a,
            gives: `wool`,
            worth: 35
        },
        cow: {
            price: 700,
            ms: 120 * _a,
            gives: `milk`,
            worth: 70
        }
    },
    to = e => eo[e].price / 2,
    no = Array.from({
        length: 3
    }, () => null),
    ro = ({
        kind: e,
        since: t
    }, n) => Math.max(0, t + eo[e].ms - n),
    io = (e, t) => ro(e, t) === 0,
    ao = [`carrot`, `cabbage`, `leek`, `pumpkin`],
    oo = e => ao.includes(e),
    so = 6e4,
    co = {
        carrot: {
            ms: 10 * so,
            seeds: 5,
            price: 45
        },
        cabbage: {
            ms: 20 * so,
            seeds: 10,
            price: 75
        },
        leek: {
            ms: 40 * so,
            seeds: 15,
            price: 115
        },
        pumpkin: {
            ms: 120 * so,
            seeds: 25,
            price: 225
        }
    };
Array.from({
    length: 2
}, () => null);
var lo = [`sprout`, `growing`, `ready`],
    uo = .35,
    fo = ({
        crop: e,
        at: t
    }, n) => Math.max(0, t + co[e].ms - n),
    po = (e, t) => fo(e, t) === 0,
    mo = (e, t) => {
        let n = (t - e.at) / co[e.crop].ms;
        return n >= 1 ? `ready` : n >= uo ? `growing` : `sprout`
    },
    ho = [...ao, ...ga],
    go = e => oo(e) ? co[e].price : eo[ha.find(t => eo[t].gives === e)].worth,
    _o = e => ho.reduce((t, n) => t + ((e[n] ? .n ? ? 0) + (e[n] ? .giants ? ? 0)) * go(n), 0),
    es = (e, t) => t < -56 && e > 72 && e < 226,
    D = {
        x: 158.7,
        z: -67,
        radius: 3.6
    },
    O = [
        [132.2, -73.1, 2.64],
        [122.4, -119.3, .8],
        [147.8, -102.9, -.15],
        [140.9, -126.6, .1],
        [124, -78.2, 2.42],
        [195.5, -75.7, -2.59],
        [111.5, -103.7, 1.34],
        [179.1, -127, -.21],
        [112, -93.3, 1.82],
        [176.7, -115.5, 3.13],
        [166.8, -115.5, 3.13],
        [151.8, -90.2, -3.02],
        [150.4, -127.5, .05],
        [115.5, -112.8, 1.03],
        [191.7, -89.7, -1.37],
        [152, -81, .06],
        [178.1, -86.9, 1.45],
        [186.4, -71.8, -2.92],
        [189.4, -125.5, -.37],
        [128.8, -100.4, 1.58],
        [197.6, -100.1, 1.58],
        [141.9, -70.1, 3.07],
        [199.2, -119.4, -.63],
        [207.4, -112.9, -1.14],
        [168.7, -85.8, -1.48],
        [178.4, -104.7, 1.81],
        [177.1, -70.5, -2.89],
        [210.6, -94, -1.77],
        [157.3, -115.8, 3.13],
        [143.5, -114.4, -1.38],
        [131.5, -111, -2.8],
        [211.7, -104.1, -1.4],
        [204.8, -84.3, -2.48],
        [159.9, -127.3, .14],
        [192.4, -110.6, 2.35],
        [169.6, -127.2, -.02],
        [102.2, -91.9, .95],
        [132, -124.4, .18],
        [141.7, -90.9, 2.93],
        [140.4, -81.9, -.28]
    ].map(([e, t, n]) => ({
        x: e,
        z: t,
        yaw: n
    })).sort((e, t) => Math.hypot(e.x - D.x, e.z - D.z) - Math.hypot(t.x - D.x, t.z - D.z)),
    ts = O.length,
    ns = 3.4,
    rs = ({
        x: e,
        z: t,
        yaw: n
    }, r, i) => [e + Math.cos(n) * r + Math.sin(n) * i, t - Math.sin(n) * r + Math.cos(n) * i];

function is({
    x: e,
    z: t,
    yaw: n
}, r, i) {
    let a = r - e,
        o = i - t;
    return [a * Math.cos(n) - o * Math.sin(n), a * Math.sin(n) + o * Math.cos(n)]
}
var as = (e, t) => es(e, t) ? O.findIndex(n => {
        if (Math.abs(n.x - e) > 5 || Math.abs(n.z - t) > 5) return !1;
        let [r, i] = is(n, e, t);
        return Math.abs(r) < 3.4 && Math.abs(i) < 3.4
    }) : -1,
    os = 1.2,
    ss = [1.03, .69],
    cs = 1.3,
    ls = -2.2,
    us = (e, t) => rs(O[e], t ? cs : -1.3, ls),
    ds = (e, t) => rs(O[e], t ? cs : -1.3, -.8500000000000001);

function fs(e, t, n = 1.7) {
    let r = null,
        i = n;
    if (!es(e, t)) return null;
    for (let n = 0; n < ts; n++)
        if (!(Math.abs(O[n].x - e) > 6 || Math.abs(O[n].z - t) > 6))
            for (let a = 0; a < 2; a++) {
                let [o, s] = ds(n, a), c = Math.hypot(o - e, s - t);
                c < i && (i = c, r = {
                    field: n,
                    bed: a
                })
            }
    return r
}
var k = {
        x: 98.6,
        z: -79.6,
        halfX: 6,
        halfZ: 4
    },
    ps = 1.4,
    ms = {
        x: 96.7,
        z: -74.5
    },
    A = [ms.x + .1, ms.z + 1.5],
    hs = {
        x: 101.8,
        z: -72.4,
        h: 0
    },
    gs = 4.5,
    _s = (e, t) => Math.hypot(e - A[0], t - A[1]) < gs ? hs : null,
    ec = 2.1,
    tc = [
        [86.2, -79.4, .85],
        [83.6, -73.2, 1.2],
        [84.8, -66.6, 1.6]
    ].map(([e, t, n]) => ({
        x: e,
        z: t,
        yaw: n,
        spot: [e + Math.sin(n) * 3, t + Math.cos(n) * 3]
    }));
Array.from({
    length: 7
}, (e, t) => [91.2 + t * 2.8, -63.3]);
var nc = (e, t, n = 0) => e < 112.5 + n && t > -84.8 - n && e > 79 - n && t < -56,
    rc = {
        x: 169.4,
        z: -67.2,
        yaw: 0,
        halfX: 1.5,
        halfZ: .6
    },
    ic = [rc.x, rc.z + 1.85],
    j = {
        x: 160.2,
        z: -105,
        halfX: 5.6,
        halfZ: 4.6,
        door: 1.5
    },
    ac = (e, t) => Math.abs(e - j.x) < j.halfX && Math.abs(t - j.z) < j.halfZ,
    oc = .12,
    sc = .1,
    cc = (e, t) => ac(e, t) ? oc : Math.abs(e - k.x) < k.halfX && t > k.z - k.halfZ && t < k.z + k.halfZ + .3 ? sc : 0,
    lc = [-3.7, 0, 3.7].map(e => [j.x + e, j.z - .85]),
    M = {
        x: 24,
        z: -78,
        radius: 7.6
    };

function uc(e, t, n, r, i) {
    let a = t * Math.PI / 180,
        o = 23 + r;
    return {
        id: e,
        x: M.x + Math.sin(a) * o,
        z: M.z - Math.cos(a) * o,
        yaw: -a,
        halfX: n,
        halfZ: r,
        door: i
    }
}
var N = uc(`hall`, 0, 9.4, 7.5, 1.8),
    dc = uc(`museum`, 53, 9, 8, 1.5),
    fc = uc(`gallery`, -53.5, 9.5, 6.5, 1.6),
    pc = uc(`cowork`, -102, 7.2, 5.5, 1.3),
    mc = uc(`cafe`, 102, 6.4, 5, 1.3),
    hc = [N, dc, fc, pc, mc],
    gc = ({
        x: e,
        z: t,
        yaw: n
    }, r, i) => [e + Math.cos(n) * r + Math.sin(n) * i, t - Math.sin(n) * r + Math.cos(n) * i],
    _c = ({
        x: e,
        z: t,
        yaw: n
    }, r, i) => [(r - e) * Math.cos(n) - (i - t) * Math.sin(n), (r - e) * Math.sin(n) + (i - t) * Math.cos(n)];

function el(e, t, n, r = 0) {
    let [i, a] = _c(e, t, n);
    return Math.abs(i) < e.halfX + r && Math.abs(a) < e.halfZ + r
}
var tl = (e, t) => t < -57 && e > -32 && e < 72,
    nl = (e, t) => t > -62 || !tl(e, t) ? null : hc.find(n => el(n, e, t)) ? ? null,
    rl = (e, t) => nl(e, t) === N,
    il = .12,
    al = {
        half: 7,
        front: -4.3,
        height: .62,
        steps: {
            u: 5.6,
            half: .8,
            deep: 1
        }
    };

function ol(e, t) {
    let n = nl(e, t);
    if (!n) return 0;
    if (n !== N) return il;
    let [r, i] = _c(N, e, t), a = Math.abs(r), {
        half: o,
        front: s,
        height: c,
        steps: l
    } = al;
    return i < s ? il + (a < o ? c : 0) : Math.abs(a - l.u) < l.half && i < s + l.deep ? il + c * (1 - (i - s) / l.deep) : il
}
var sl = {
        width: 8.4,
        height: 4.725,
        bottom: 2,
        v: -N.halfZ + .42
    },
    cl = {
        u: 4.4,
        v: -5.1,
        spot: [4.4, -6]
    },
    ll = gc(N, ...cl.spot),
    ul = [
        [-4.2, .9],
        [-1, 2.1],
        [2, .1],
        [4.1, 2.8],
        [-3.7, 7.6],
        [3.7, 7.6]
    ].map(([e, t]) => gc(mc, e, t)),
    dl = .98,
    fl = {
        id: `port`,
        x: -35.4,
        z: 54.1,
        yaw: Math.PI - .35
    },
    P = {
        id: `sea`,
        x: 8,
        z: 212,
        yaw: Math.PI / 2
    },
    pl = [fl, P],
    F = [
        [-7, 2.2],
        [-5.4, 2.42],
        [1.6, 2.42],
        [3.6, 2.12],
        [5.2, 1.5],
        [6.4, .72],
        [6.9, .2]
    ],
    ml = .18,
    hl = 1.15,
    gl = ({
        x: e,
        z: t,
        yaw: n
    }, r, i) => [(r - e) * Math.cos(n) - (i - t) * Math.sin(n), (r - e) * Math.sin(n) + (i - t) * Math.cos(n)],
    _l = ({
        x: e,
        z: t,
        yaw: n
    }, r, i) => [e + Math.cos(n) * r + Math.sin(n) * i, t - Math.sin(n) * r + Math.cos(n) * i];

function eu(e) {
    let t = F.findIndex(([t]) => t >= e);
    if (t <= 0) return t ? 0 : e === F[0][0] ? F[0][1] : 0;
    let [n, r] = F[t - 1], [i, a] = F[t];
    return r + (a - r) * (e - n) / (i - n)
}
var tu = (e, t) => t > 150 && t < 300;

function nu(e, t, n) {
    if (!tu(e, t)) return -1 / 0;
    let [r, i] = gl(P, e, t), [a] = F[0], [o] = F[F.length - 1];
    return i < a || i > o ? Math.min(i - a, o - i) - n : Math.min(eu(i) - n - Math.abs(r), i - a - n)
}

function ru(e, t) {
    if (!tu(e, t)) return null;
    let [n, r] = gl(P, e, t);
    return Math.abs(n) <= eu(r) + ml ? hl : null
}
var iu = (e, t) => pl.some(n => {
        if (Math.hypot(e - n.x, t - n.z) > 9) return !1;
        let [r, i] = gl(n, e, t);
        return Math.abs(i) < 7.6 && Math.abs(r) < eu(Math.min(6.9, Math.max(-7, i))) + .6
    }),
    [au, ou] = _l(P, .75, -1.75),
    su = {
        port: {
            x: -31.4,
            z: 44.1,
            yaw: 1.2
        },
        sea: {
            x: au,
            z: ou,
            yaw: P.yaw
        }
    },
    cu = {
        port: {
            at: [su.port.x + 1.15, su.port.z + .2],
            reach: 2.2
        },
        sea: {
            at: _l(P, .55, -.9),
            reach: 1.35
        }
    };

function lu(e, t = Math.random) {
    if (e === `port`) return {
        x: su.port.x + 2.6 + t() * 2.4,
        z: su.port.z - 1.6 + t() * 1.8,
        h: Math.PI
    };
    let [n, r] = _l(P, t() * 2.4 - 1.2, .2 + t() * 1.8);
    return {
        x: n,
        z: r,
        h: Math.PI
    }
}
var uu = [
        [-62, -12],
        [-59, -23],
        [-53, -29],
        [-49, -37],
        [-39, -41],
        [-31, -46],
        [-20, -44],
        [-12, -49],
        [1, -47],
        [11, -49],
        [25, -46],
        [36, -44],
        [46, -45],
        [57, -40],
        [66, -39],
        [74, -34],
        [81, -31],
        [84, -24],
        [88, -19],
        [86, -11],
        [88, -4],
        [86, 5],
        [87, 12],
        [83, 19],
        [76, 25],
        [67, 28],
        [58, 29],
        [50, 34],
        [39, 35],
        [31, 39],
        [21, 38],
        [15, 43],
        [10, 47],
        [5, 48],
        [-2, 48],
        [-9, 49],
        [-16, 48.4],
        [-23, 49.2],
        [-31, 48.6],
        [-38, 47.2],
        [-43, 43.8],
        [-47, 38],
        [-49, 34],
        [-55, 32],
        [-59, 25],
        [-61, 16],
        [-59, 10],
        [-62, 6],
        [-60, -3]
    ],
    du = [
        [-80.5, 9],
        [-78, 4],
        [-77.6, -3],
        [-80, -9],
        [-84, -14],
        [-90, -18.5],
        [-97, -22.5],
        [-104, -24],
        [-112, -24.5],
        [-120, -22],
        [-127, -16.5],
        [-133, -10],
        [-136, -2],
        [-134.5, 5],
        [-137, 13],
        [-133.5, 21],
        [-127, 27],
        [-118, 31],
        [-109, 29.5],
        [-101, 33],
        [-93, 29],
        [-87, 23],
        [-83, 16]
    ],
    fu = [
        [-115, -72],
        [-113.5, -60],
        [-108, -51.5],
        [-101, -46.5],
        [-93, -43],
        [-84, -41],
        [-75, -42],
        [-68, -45],
        [-60, -52],
        [-55, -61],
        [-53, -72],
        [-55, -83],
        [-61, -92],
        [-70, -98],
        [-80, -100.5],
        [-92, -99.5],
        [-102, -95],
        [-110, -86]
    ],
    pu = {
        x: -70.5,
        z: 9,
        half: 14
    },
    mu = [
        [110, 16],
        [109, 8],
        [111, 0],
        [109, -9],
        [104, -17],
        [100, -26],
        [102, -36],
        [107, -44],
        [117, -50],
        [131, -51],
        [145, -49],
        [158, -47],
        [171, -46.5],
        [184, -45.5],
        [197, -46],
        [208, -43],
        [216, -34],
        [220, -22],
        [222, -8],
        [221, 5],
        [222, 16],
        [218, 27],
        [211, 35],
        [200, 41],
        [187, 42],
        [173, 43.5],
        [160, 43.5],
        [147, 45],
        [134, 46.5],
        [121, 47],
        [111, 43],
        [107, 34],
        [108, 24]
    ],
    hu = {
        x: 98,
        z: 11,
        half: 14
    },
    I = {
        home: {
            from: [-58, -6],
            to: [-76, -45.5]
        },
        fair: {
            from: [-101, -19],
            to: [-101, -50]
        }
    },
    gu = [I.home, I.fair],
    _u = [
        [15, -61.9],
        [24, -61.4],
        [33, -62],
        [42, -61.4],
        [51.5, -59.8],
        [58.1, -61.4],
        [62.7, -66.2],
        [64.5, -73.7],
        [63.7, -82.2],
        [64.2, -90.9],
        [61.2, -99.5],
        [56, -106.8],
        [49.4, -112.8],
        [41.9, -118.3],
        [33.1, -120.9],
        [24, -122.3],
        [14.8, -121.1],
        [6.2, -117.9],
        [-1.5, -113],
        [-8.2, -107],
        [-12.8, -99.3],
        [-16.6, -91.2],
        [-15.8, -82.2],
        [-16.4, -73.8],
        [-15.3, -65.9],
        [-10.2, -61.3],
        [-3.2, -60],
        [6, -61.6]
    ],
    ed = {
        from: [24, -42.6],
        to: [24, -65]
    },
    td = [
        [145, -60.4],
        [158.7, -60],
        [172, -60.8],
        [186, -63.6],
        [199, -69],
        [209.5, -77],
        [217, -88],
        [220, -100.5],
        [217.5, -113],
        [209.5, -123.5],
        [197, -131],
        [182, -135],
        [167, -134],
        [153, -136],
        [138, -134.6],
        [124.5, -130],
        [113, -122],
        [105.5, -111.5],
        [96.5, -103.4],
        [87.4, -95.4],
        [80.4, -86.4],
        [76.8, -76.5],
        [77.6, -67],
        [83, -60.4],
        [94.5, -58.2],
        [106, -59.6],
        [118, -63],
        [131, -62.6]
    ],
    nd = {
        from: [158.7, -43.4],
        to: [158.7, -62.8]
    };

function L({
    from: e,
    to: t
}, n, r) {
    let i = t[0] - e[0],
        a = t[1] - e[1],
        o = Math.hypot(i, a);
    return {
        along: ((n - e[0]) * i + (r - e[1]) * a) / o,
        across: ((n - e[0]) * a - (r - e[1]) * i) / o,
        length: o
    }
}
var rd = [ed],
    id = [nd],
    ad = (e, t) => e < -50 ? t < -3 ? gu : [] : t < -38 ? e < 40 ? rd : e > 100 ? id : [] : [],
    od = (e, t) => ad(e, t).find(n => {
        let {
            along: r,
            across: i,
            length: a
        } = L(n, e, t);
        return r >= 0 && r <= a && Math.abs(i) <= 1.65
    }) ? ? null,
    sd = [-80, -61],
    cd = [70, 130],
    ld = [-30, 6],
    ud = [-36, -24],
    R = [-33, -10],
    z = [4, 50.25],
    dd = [-19, 5],
    fd = 3.32,
    pd = (e, t, n) => Math.max(t, Math.min(e, n));

function md(e, t, n) {
    let r = pd((n - e) / (t - e), 0, 1);
    return r * r * (3 - 2 * r)
}
var B = e => Float64Array.from(e.flatMap(([t, n], r) => {
        let [i, a] = e[(r || e.length) - 1], o = t - i, s = n - a;
        return [i, a, o, s, o * o + s * s]
    })),
    hd = B(uu),
    gd = B(du),
    _d = B(fu),
    ef = B(mu),
    tf = B(_u),
    nf = B(td);

function rf(e, t) {
    if (e > cd[0]) {
        let n = e > cd[1] ? V(ef, e, t) : Math.max(V(hd, e, t), V(ef, e, t));
        return t < -46 && e > 70 ? Math.max(n, V(nf, e, t)) : n
    }
    let n = e > sd[1] ? V(hd, e, t) : e < sd[0] ? V(gd, e, t) : Math.max(V(hd, e, t), V(gd, e, t));
    return t < -22 && e < -30 && (n = Math.max(n, V(_d, e, t))), t < -46 && e > -32 && (n = Math.max(n, V(tf, e, t))), n
}

function V(e, t, n) {
    let r = !1,
        i = 1 / 0;
    for (let a = 0; a < e.length; a += 5) {
        let o = e[a],
            s = e[a + 1],
            c = e[a + 2],
            l = e[a + 3];
        s > n != s + l > n && t < o + (n - s) * c / l && (r = !r);
        let u = ((t - o) * c + (n - s) * l) / e[a + 4];
        u = u < 0 ? 0 : u > 1 ? 1 : u;
        let d = t - o - u * c,
            f = n - s - u * l,
            p = d * d + f * f;
        p < i && (i = p)
    }
    return (r ? 1 : -1) * Math.sqrt(i)
}
var af = (e, t) => Math.min(function(e, t) {
        let n = e - ld[0],
            r = t - ld[1],
            i = Math.atan2(r, n);
        return (Math.hypot(n / 14, r / 11) - 1) * 12 + .55 * Math.sin(i * 5) + .4 * Math.sin(i * 9)
    }(e, t), function(e, t) {
        let n = R[0] + pd((t - R[1]) / 14, -1, 1) * 3;
        return Math.max(Math.abs(e - n) - 2.65 - .32 * Math.sin(t * .8), ud[1] - t, t)
    }(e, t)),
    of = e => Math.max(0, e + 3, -24 - e);

function sf(e, t) {
    return md(32, 48, t) * (1 - md(12, 21, of (e)))
}

function cf(e, t) {
    if (t > 300 || t > 48 && iu(e, t) || Math.abs(e - dd[0]) < 5.7 && Math.abs(t - dd[1]) < 2.1 || Math.abs(e - R[0]) < 5.5 && Math.abs(t - R[1]) < 2.4) return null;
    for (let n of [pu, hu])
        if (Math.abs(e - n.x) < n.half + .5 && Math.abs(t - n.z) < 2.4) return null;
    if (t < -4)
        for (let n of ad(e, t)) {
            let {
                along: r,
                across: i,
                length: a
            } = L(n, e, t);
            if (Math.abs(i) < 2.4 && r > -.5 && r < a + .5) return null
        }
    return af(e, t) < -.8 ? fd : Math.abs(e - z[0]) < 2.4 && Math.abs(t - z[1]) < 7.9 ? null : rf(e, t) < -1.2 - 2 * (1 - sf(e, t)) ? 0 : null
}

function lf(e, t, n) {
    for (let r = 0; r <= Math.PI; r += Math.PI / 12)
        for (let i of r ? [n + r, n - r] : [n])
            for (let n of [4.6, 5.4, 3.8, 6.4, 3.1, 7.6, 8.8]) {
                let r = e + Math.sin(i) * n,
                    a = t + Math.cos(i) * n,
                    o = cf(r, a);
                if (o !== null) return {
                    x: r,
                    z: a,
                    y: o,
                    heading: i
                }
            }
    return null
}
var uf = [`fair`, `arena`, `east`, `hub`, `farm`],
    df = e => uf.includes(e),
    H = {
        x: -60.2,
        z: pu.z
    },
    ff = {
        x: I.fair.from[0],
        z: I.fair.to[1] + 12
    },
    pf = {
        x: 89.4,
        z: hu.z
    },
    mf = 14,
    {
        from: hf,
        to: gf
    } = I.home,
    {
        length: _f
    } = L(I.home, 0, 0),
    U = [(gf[0] - hf[0]) / _f, (gf[1] - hf[1]) / _f],
    ep = e => ({
        x: hf[0] + U[0] * e,
        z: hf[1] + U[1] * e
    }),
    tp = ep(mf),
    W = {
        x: ed.from[0],
        z: ed.from[1] - 8.4
    },
    G = {
        x: nd.from[0],
        z: nd.from[1] - 7.8
    },
    np = [{ ...H,
        yaw: 0,
        into: [`fair`]
    }, { ...ff,
        yaw: Math.PI / 2,
        into: [`fair`, `arena`]
    }, { ...tp,
        yaw: Math.atan2(U[1], -U[0]),
        into: [`arena`]
    }, { ...pf,
        yaw: Math.PI,
        into: [`east`]
    }, { ...W,
        yaw: -Math.PI / 2,
        into: [`hub`]
    }, { ...G,
        yaw: -Math.PI / 2,
        into: [`east`, `farm`]
    }],
    rp = ({
        into: e
    }, t) => e.some(e => !t.has(e)),
    ip = ({
        x: e,
        z: t,
        yaw: n
    }) => ({
        x: e,
        z: t,
        yaw: n,
        halfX: .04,
        halfZ: 1.6,
        radius: .12
    });
H.x + 2.6, H.z, { ...ep(11.4)
}, Math.atan2(-U[0], -U[1]), pf.x - 2.6, pf.z, W.x, W.z + 2.6, G.x, G.z + 2.6;
var ap = -63,
    op = -9,
    sp = -77,
    cp = (e, t) => e < ap && t > ff.z && (t > op || e < sp) || e < H.x && Math.abs(t - H.z) < 1.65;

function lp(e, t) {
    if (e > -52) return !1;
    if (t < -40 || e < -95 && t <= ff.z) return !0;
    let {
        along: n,
        across: r
    } = L(I.home, e, t);
    return n > mf && Math.abs(r) < 1.65
}
var up = (e, t) => e > pf.x || (ua(e, t) ? ? -1) >= 19,
    dp = (e, t) => tl(e, t) || t < W.z && Math.abs(e - W.x) < 1.65,
    fp = (e, t) => es(e, t) || t < G.z && Math.abs(e - G.x) < 1.65,
    pp = (e, t) => cp(e, t) ? `fair` : lp(e, t) ? `arena` : fp(e, t) ? `farm` : up(e, t) ? `east` : dp(e, t) ? `hub` : null;

function mp(e, t) {
    let {
        into: n,
        x: r
    } = np.reduce((n, r) => Math.hypot(e - r.x, t - r.z) < Math.hypot(e - n.x, t - n.z) ? r : n);
    return n.length === 1 ? n[0] : r === G.x ? t < G.z ? `east` : `farm` : t < ff.z ? `fair` : `arena`
}
var K = [18, -5],
    hp = (e, t) => {
        let n = e * Math.PI / 180;
        return {
            x: K[0] + Math.sin(n) * t,
            z: K[1] - Math.cos(n) * t,
            yaw: -n
        }
    },
    gp = hp(-12.5, 19.7),
    q = { ...hp(28, 17.4),
        halfX: 5.2,
        halfZ: 2.6,
        floor: .54,
        steps: {
            halfX: 3.4,
            reach: 1.1
        }
    },
    _p = (e, t) => {
        let n = e - q.x,
            r = t - q.z,
            i = Math.cos(q.yaw),
            a = Math.sin(q.yaw);
        return [n * i - r * a, n * a + r * i]
    },
    em = (e, t) => [q.x + Math.cos(q.yaw) * e + Math.sin(q.yaw) * t, q.z - Math.sin(q.yaw) * e + Math.cos(q.yaw) * t];

function tm(e, t) {
    let [n, r] = _p(e, t), {
        halfX: i,
        halfZ: a,
        floor: o,
        steps: s
    } = q;
    return Math.abs(n) > i || r < -a ? 0 : r <= a ? o : Math.abs(n) < s.halfX ? o * Math.max(0, 1 - (r - a) / s.reach) : 0
}
var nm = [
        [11.3, -1.6],
        [24.2, 1.4]
    ],
    rm = [
        [-15, 27],
        [-8, 25],
        [-2, 27],
        [-15, 33],
        [-8, 34],
        [-2, 33]
    ],
    im = {
        x: 18.6,
        z: 34.4,
        yaw: Math.PI
    },
    am = [
        [16, 29.4],
        [21.2, 29.4]
    ],
    om = [
        [23.7, 7.8],
        [5.9, -12],
        [31.8, -2.4]
    ],
    sm = [
        [-2.3, 9],
        [2.3, 9],
        [-2.3, 11.3],
        [2.3, 11.3]
    ].map(([e, t]) => em(e, t)),
    cm = [...om, ...sm],
    lm = [z[0] - 3.15, z[1] + 3.4],
    {
        PI: um,
        sin: J,
        cos: Y,
        hypot: dm,
        abs: fm
    } = Math,
    pm = 2 * um,
    mm = 4,
    X = {
        x: -108,
        z: 8,
        radius: 4
    },
    Z = {
        x: -124,
        z: -5.6,
        yaw: .62,
        hub: 7.6,
        radius: 6.2
    },
    hm = .11,
    gm = .34,
    _m = 2.7,
    eh = .35,
    th = (e, t, n, r, i) => [e + Y(n) * r + J(n) * i, t - J(n) * r + Y(n) * i],
    nh = th(Z.x, Z.z, Z.yaw, 0, 3.15),
    rh = 2.1,
    ih = th(Z.x, Z.z, Z.yaw, 0, 1.65),
    ah = 5.45,
    oh = 3.1,
    sh = X.radius + .65,
    ch = -.92,
    lh = -.06,
    uh = 1.12,
    dh = -.3,
    fh = e => 8,
    ph = e => (e % 8 + 8) % 8 * (um / 4),
    mh = e => (Math.round(e / (um / 4)) % 8 + 8) % 8;

function hh(e, t) {
    let n = t * hm % pm + e / 8 * pm;
    return {
        x: J(n) * Z.radius,
        y: Z.hub + Y(n) * Z.radius,
        sway: .05 * J(t * .9 + e * 2.1),
        angle: n
    }
}

function gh(e, t) {
    let n = t * gm % pm + e / 8 * pm;
    return {
        x: J(n) * _m,
        y: .12 + .12 * J(t * 1.5 + e * um * .75),
        z: Y(n) * _m,
        yaw: n + um / 2,
        angle: n
    }
}

function _h(e, t) {
    let n = e - X.x,
        r = t - X.z,
        i = dm(n, r) || 1;
    return [X.x + n / i * oh, X.z + r / i * oh]
}

function eg(e, t) {
    let {
        angle: n
    } = gh(e, t);
    return [X.x + J(n) * sh, X.z + Y(n) * sh]
}

function tg(e, t, n) {
    if (dm(e - X.x, t - X.z) < X.radius - .1) return {
        kind: `carousel`,
        slot: mh(n)
    };
    let r = e - Z.x,
        i = t - Z.z,
        a = Y(Z.yaw),
        o = J(Z.yaw),
        s = r * a - i * o,
        c = r * o + i * a;
    return fm(s) < 3.7 && fm(c) < 2 ? {
        kind: `ferris`,
        slot: mh(n)
    } : null
}

function ng(e, t) {
    let n = tg(e, t, 0);
    if (!n) return null;
    if (n.kind === `ferris`) return nh;
    let r = e - X.x,
        i = t - X.z,
        a = dm(r, i) || 1;
    return [X.x + r / a * (X.radius + .7), X.z + i / a * (X.radius + .7)]
}

function rg(e, t, n, r) {
    let i = null,
        a = 1 / 0;
    if (e === `ferris`) {
        for (let e = 0; e < 8; e++) {
            if (r.has(e)) continue;
            let {
                y: t
            } = hh(e, n);
            t < a && (a = t, i = e)
        }
        return i
    }
    for (let e = 0; e < 8; e++) {
        if (r.has(e)) continue;
        let {
            x: o,
            z: s
        } = gh(e, n), c = dm(X.x + o - t[0], X.z + s - t[1]);
        c < a && (a = c, i = e)
    }
    return i
}

function ig({
    kind: e,
    slot: t
}, n, r) {
    if (e === `ferris`) {
        let {
            x: e,
            y: i,
            sway: a
        } = hh(t, n), o = ch - r, s = e - o * J(a), c = i + o * Y(a), [l, u] = th(Z.x, Z.z, Z.yaw, s, lh);
        return {
            x: l,
            y: mm + c,
            z: u,
            yaw: Z.yaw,
            roll: a
        }
    }
    let {
        x: i,
        y: a,
        z: o,
        yaw: s
    } = gh(t, n), c = uh - r;
    return {
        x: X.x + i + J(s) * dh,
        y: 4.35 + a + c,
        z: X.z + o + Y(s) * dh,
        yaw: s,
        roll: 0
    }
}
var ag = [`village`, `fair`, `arena`, `east`, `hub`, `farm`],
    og = [`hall`, ...ag],
    sg = e => og.includes(e),
    cg = {
        hall: `/sala`,
        village: `/plaza`,
        fair: `/feria`,
        arena: `/coliseo`,
        east: `/barrio`,
        hub: `/cowork`,
        farm: `/huerto`
    };

function lg(e) {
    let t = e.toLowerCase().replace(/(.)\/$/, `$1`);
    return og.find(e => cg[e] === t) ? ? null
}
var Q = Math.PI,
    [ug, dg] = gc(N, 0, 3),
    fg = {
        hall: {
            x: ug,
            z: dg,
            h: N.yaw + Q,
            deep: 3
        },
        village: {
            x: K[0],
            z: K[1] + 9.5,
            h: Q
        },
        fair: {
            x: X.x + .9,
            z: X.z + 9.5,
            h: Q
        },
        arena: {
            x: x.x,
            z: x.z + x.outer + 4,
            h: Q
        },
        east: {
            x: ii.x,
            z: ii.z + 7,
            h: Q
        },
        hub: {
            x: M.x,
            z: M.z + 4.4,
            h: Q
        },
        farm: {
            x: D.x,
            z: D.z + .6,
            h: Q
        },
        workshop: {
            x: A[0] + 1.4,
            z: A[1] + 2.6,
            h: Q
        }
    },
    pg = e => fg[e],
    mg = e => pp(fg[e].x, fg[e].z);

function hg(e, t, n) {
    return e === `hall` ? rl(t, n) : e === `village` ? Math.hypot(t - K[0], n - K[1]) < 17 : pp(t, n) === mg(e) && ua(t, n) === null
}

function gg(e) {
    let {
        x: t,
        z: n,
        h: r
    } = ma(e);
    return {
        x: t,
        z: n,
        h: r + Math.PI
    }
}
var _g = 40.4168,
    e_ = -3.7038,
    t_ = 864e5,
    n_ = Date.UTC(2e3, 0, 1, 12),
    r_ = -.833,
    $ = e => e * Math.PI / 180,
    i_ = e => e * 180 / Math.PI,
    a_ = e => ((e + 180) % 360 + 360) % 360 - 180;

function o_(e) {
    let t = (e - n_) / t_,
        n = $(357.529 + .98560028 * t),
        r = $(280.459 + .98564736 * t + 1.915 * Math.sin(n) + .02 * Math.sin(2 * n)),
        i = $(23.439 - 36e-8 * t),
        a = Math.asin(Math.sin(i) * Math.sin(r)),
        o = Math.atan2(Math.cos(i) * Math.sin(r), Math.cos(r)),
        s = a_((18.697374558 + 24.06570982441908 * t) * 15 + e_ - i_(o)),
        c = Math.sin($(_g)) * Math.sin(a),
        l = Math.cos($(_g)) * Math.cos(a),
        u = i_(Math.asin(c + l * Math.cos($(s)))),
        d = i_(Math.acos((Math.sin($(r_)) - c) / l)),
        f = e => Math.min(1, Math.max(-1, e));
    return {
        altitude: u,
        day: f(s / d),
        night: f(a_(s - 180) / (180 - d))
    }
}
new Intl.DateTimeFormat(`en-GB`, {
    timeZone: `Europe/Madrid`,
    hourCycle: `h23`,
    year: `numeric`,
    month: `numeric`,
    day: `numeric`,
    hour: `numeric`,
    minute: `numeric`,
    second: `numeric`
});

function s_() {
    return Date.now()
}

function c_() {
    let {
        altitude: e
    } = o_(s_());
    return e > 5 ? `day` : e > -6 ? `dusk` : `night`
}
export {
    L as $, ui as $n, ut as $r, rl as $t, ng as A, A as An, lr as Ar, fl as At, sm as B, oo as Bn, cn as Br, il as Bt, nh as C, as as Cn, pr as Cr, od as Ct, tg as D, es as Dn, rr as Dr, ud as Dt, rg as E, nc as En, nr as Er, cf as Et, im as F, k as Fn, gn as Fr, nu as Ft, cp as G, _o as Gn, nn as Gr, el as Gt, rm as H, fo as Hn, dn as Hr, gc as Ht, nm as I, co as In, hn as Ir, ru as It, pp as J, no as Jn, an as Jr, N as Jt, fp as K, eo as Kn, tn as Kr, pc as Kt, K as L, ao as Ln, er as Lr, _l as Lt, hp as M, tc as Mn, fr as Mr, lu as Mt, cm as N, lc as Nn, b as Nr, cu as Nt, fh as O, ac as On, _r as Or, pl as Ot, lm as P, ic as Pn, _n as Pr, su as Pt, ip as Q, ro as Qn, ht as Qr, tl as Qt, om as R, ho as Rn, ln as Rr, tu as Rt, ih as S, rc as Sn, tr as Sr, md as St, gh as T, rs as Tn, gr as Tr, af as Tt, gp as U, go as Un, fn as Ur, mc as Ut, tm as V, po as Vn, sn as Vr, dl as Vt, am as W, mo as Wn, en as Wr, ul as Wt, rp as X, io as Xn, re as Xr, hc as Xt, mp as Y, ga as Yn, on as Yr, ol as Yt, df as Z, to as Zn, mt as Zr, M as Zt, hm as _, ss as _n, sr as _r, ld as _t, og as a, al as an, na as ar, pd as at, _h as b, cc as bn, C as br, of as bt, gg as c, os as cn, ra as cr, hu as ct, sg as d, O as dn, ua as dr, du as dt, n as ei, cl as en, li as er, I as et, lg as f, ec as fn, ia as fr, td as ft, rh as g, us as gn, or as gr, ed as gt, gm as h, j as hn, ii as hr, _u as ht, ag as i, ne as ii, sl as in , ta as ir, R as it, ph as j, _s as jn, x as jr, P as jt, ig as k, ms as kn, ei as kr, hl as kt, mg as l, ns as ln, ma as lr, mu as lt, ah as m, sc as mn, ai as mr, lf as mt, c_ as n, te as ni, dc as nn, pi as nr, gu as nt, cg as o, _c as on, da as or, rf as ot, eh as p, ps as pn, ci as pr, nd as pt, np as q, ha as qn, rn as qr, fc as qt, o_ as r, s as ri, nl as rn, fi as rr, sf as rt, pg as s, oc as sn, fa as sr, uu as st, s_ as t, ee as ti, ll as tn, mi as tr, fu as tt, hg as u, ts as un, la as ur, pu as ut, hh as v, fs as vn, cr as vr, dd as vt, Z as w, is as wn, mr as wr, ad as wt, eg as x, D as xn, hr as xr, z as xt, X as y, ds as yn, ur as yr, fd as yt, q as z, lo as zn, un as zr, gl as zt
};