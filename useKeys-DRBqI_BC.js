const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/driver-BmN4m7FR.js", "assets/driver-Bl-vP-ak.css"]))) => i.map(i => d[i]);
import {
    C as e,
    E as t,
    h as n,
    t as r,
    v as i
} from "./index-DVIvpw4x.js";
import {
    C as a,
    S as o
} from "./App-CHVCvLfn.js";
var s = t(e(), 1),
    c = [`forward`, `left`, `back`, `right`, `run`, `use`, `watch`, `jump`, `eyes`, `turnLeft`, `turnRight`, `gestures`, `dances`, `map`, `photo`, `horn`, `deed`],
    l = e => ({
        code: `Key${e}`,
        label: e
    }),
    u = {
        forward: l(`W`),
        left: l(`A`),
        back: l(`S`),
        right: l(`D`),
        run: {
            code: `ShiftLeft`,
            label: `Shift`
        },
        use: l(`F`),
        watch: l(`R`),
        jump: {
            code: `Space`,
            label: `Space`
        },
        eyes: l(`V`),
        turnLeft: l(`Q`),
        turnRight: l(`E`),
        gestures: l(`G`),
        dances: l(`B`),
        map: l(`M`),
        photo: l(`P`),
        horn: l(`H`),
        deed: l(`T`)
    },
    d = {
        forward: `ArrowUp`,
        left: `ArrowLeft`,
        back: `ArrowDown`,
        right: `ArrowRight`
    },
    f = `devisland.keys`,
    p = () => globalThis.document ? localStorage : null,
    m = /^(Arrow\w+|Digit\d|Numpad\d|Enter|NumpadEnter|NumpadDivide|Tab|Escape|Control\w+|Alt\w+|Meta\w+|OS\w+|ContextMenu|CapsLock|NumLock|ScrollLock|PrintScreen|Pause|Fn\w*|F\d+|Unidentified|)$/,
    h = ({
        code: e,
        key: t
    }) => !m.test(e) && t !== `/`,
    g = e => e === `ShiftRight` ? `ShiftLeft` : e;

function _(e, t, {
    code: n,
    label: r
}) {
    let i = g(n),
        a = c.find(n => n !== t && e[n].code === i);
    return { ...e,
        ...a && {
            [a]: e[t]
        },
        [t]: {
            code: i,
            label: r
        }
    }
}

function v(e) {
    if (typeof e != `object` || !e) return u;
    let t = u;
    for (let n of c) {
        let {
            code: r,
            label: i
        } = e[n] ? ? {};
        typeof r != `string` || typeof i != `string` || !i || i.length > 12 || !h({
            code: r,
            key: i
        }) || (t = _(t, n, {
            code: r,
            label: i
        }))
    }
    return t
}
var y = function() {
        try {
            return v(JSON.parse(p() ? .getItem(f) ? ? `null`))
        } catch {
            return u
        }
    }(),
    b = S(y),
    x = new Set;

function S(e) {
    return Object.fromEntries(c.map(t => {
        let {
            code: n
        } = e[t], r = d[t];
        return [t, [n, ...n === `ShiftLeft` ? [`ShiftRight`] : [], ...r ? [r] : []]]
    }))
}
var C = () => y,
    w = e => (x.add(e), () => {
        x.delete(e)
    });

function T(e) {
    y = e, b = S(e);
    try {
        e === u ? p() ? .removeItem(f) : p() ? .setItem(f, JSON.stringify(e))
    } catch {}
    x.forEach(e => e())
}
var E = (e, t) => b[e].includes(t),
    D = (e, t) => b[e].some(e => t.has(e)),
    O = e => E(`forward`, e) || E(`left`, e) || E(`back`, e) || E(`right`, e),
    k = i({
        title: `Mando`,
        hint: `En ventanas y menús, muévete con la cruceta y elige con A.`,
        stick: `Palanca`,
        howToThrow: `RT para lanzar`,
        move: `Usa la palanca izquierda para moverte y la derecha para girar la cámara.`,
        buttons: [
            [`Palanca izquierda`, `Andar y correr`],
            [`Palanca derecha`, `Cámara`],
            [`A`, `Pescar y saltar`],
            [`X`, `Usar lo que tienes delante`],
            [`B`, `Cerrar, o recoger el sedal`],
            [`Y`, `Gestos`],
            [`LT`, `Bailes`],
            [`RT`, `Mirar una partida, o lanzar en el coliseo`],
            [`LB / RB`, `Alejar y acercar`],
            [`R3`, `Primera persona`],
            [`L3`, `Claxon de tu tractor`],
            [`Select`, `Mapa`],
            [`Start`, `Ajustes`]
        ]
    }, {
        title: `Controller`,
        hint: `In windows and menus, move with the D-pad and choose with A.`,
        stick: `Stick`,
        howToThrow: `RT to throw`,
        move: `Move with the left stick and turn the camera with the right one.`,
        buttons: [
            [`Left stick`, `Walk and run`],
            [`Right stick`, `Camera`],
            [`A`, `Fish and jump`],
            [`X`, `Use what is in front of you`],
            [`B`, `Close, or reel in`],
            [`Y`, `Gestures`],
            [`LT`, `Dances`],
            [`RT`, `Watch a game, or throw in the colosseum`],
            [`LB / RB`, `Zoom out and in`],
            [`R3`, `First person`],
            [`L3`, `Horn of your tractor`],
            [`Select`, `Map`],
            [`Start`, `Settings`]
        ]
    }),
    A = {
        x: 0,
        y: 0,
        zoom: 0
    },
    j = `padmoved`,
    M = {
        input: null
    },
    N = !1,
    P = !1,
    F = new Set,
    I = e => (F.add(e), () => {
        F.delete(e)
    }),
    L = () => N,
    R = () => P;

function z(e) {
    e !== N && (N = e, P || = e, document.documentElement.toggleAttribute(`data-pad`, e), F.forEach(e => e()))
}

function B() {
    try {
        return navigator.getGamepads().filter(e => !!e ? .connected && e.mapping === `standard`)
    } catch {
        return []
    }
}
if (typeof navigator.getGamepads == `function`) {
    let e = !1,
        t = () => {
            !e && B().length && (e = !0, r(async () => {
                let {
                    startPad: e
                } = await
                import (`./driver-BmN4m7FR.js`);
                return {
                    startPad: e
                }
            }, __vite__mapDeps([0, 1])).then(({
                startPad: e
            }) => e(), () => {
                e = !1
            }))
        };
    window.addEventListener(`gamepadconnected`, t), t()
}
var V = () => s.useSyncExternalStore(I, L),
    H = () => s.useSyncExternalStore(I, R);

function U(e, t) {
    s.useEffect(() => {
        if (!t) return;
        let n = e.current;
        return M.input = n, () => {
            M.input = null, n.x = n.z = 0, n.fire = !1
        }
    }, [e, t])
}
var W = {
        jump: `A`,
        use: `X`,
        gestures: `Y`,
        dances: `LT`,
        watch: `RT`,
        map: `Select`,
        eyes: `R3`,
        horn: `L3`
    },
    G = .2,
    K = .88,
    q = .76;

function J(e, t) {
    let n = Math.hypot(e, t);
    if (!(n > G)) return {
        x: 0,
        y: 0,
        length: 0
    };
    let r = Math.min(1, (n - G) / .75);
    return {
        x: e / n * r,
        y: t / n * r,
        length: r
    }
}

function Y(e, t) {
    return e === 0 ? 0 : e > (t ? q : K) ? 1 : .6
}

function X(e, t, [n, r]) {
    let i = e => [e.left + e.width / 2, e.top + e.height / 2],
        [a, o] = i(e),
        s = -1,
        c = 1 / 0;
    return t.forEach((e, t) => {
        let [l, u] = i(e), d = (l - a) * n + (u - o) * r, f = Math.abs((l - a) * r) + Math.abs((u - o) * n);
        if (d < 2) return;
        let p = d + f * 2.5;
        p < c && (c = p, s = t)
    }), s
}
var Z = n(),
    Q = () => s.useSyncExternalStore(w, C);

function $(e) {
    let t = Q();
    return V() && W[e] || o(t[e])
}

function ee({ of: e
}) {
    return Z.jsx(`kbd`, {
        children: $(e)
    })
}

function te() {
    let e = Q(),
        t = V();
    return Z.jsx(`kbd`, {
        children: t ? k.stick : a(e)
    })
}
export {
    E as C, T as E, D as S, _ as T, k as _, X as a, h as b, V as c, j as d, L as f, B as g, z as h, Q as i, H as l, M as m, te as n, Y as o, A as p, $ as r, J as s, ee as t, U as u, u as v, O as w, C as x, c as y
};