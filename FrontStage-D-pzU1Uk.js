import {
    Bt as e,
    D as t,
    F as n,
    I as r,
    L as i,
    Nt as a,
    P as o,
    R as s,
    Rt as c,
    Tn as l,
    at as u,
    cn as d,
    f,
    l as p,
    nn as m,
    o as h,
    on as g,
    qt as _,
    r as v,
    rt as y,
    un as b,
    yn as x,
    zt as S
} from "./useAvatarLook-BoFWHE3p.js";
import {
    C,
    E as w,
    h as T
} from "./index-DVIvpw4x.js";
import {
    $t as E,
    S as ee,
    Tt as D,
    Y as O,
    _ as k,
    b as A,
    g as j,
    i as M,
    nn as N,
    r as P,
    w as F,
    wt as I
} from "./effects-BdaIVdFJ.js";
import {
    Fr as L,
    I as R,
    L as z,
    Lr as B,
    Pr as V
} from "./clock-CE7Y6ORZ.js";
import {
    n as te,
    t as H
} from "./LitePace-Bx4PDqwT.js";
var U = w(C(), 1),
    [W, G, K] = N(E[5]),
    q = {
        url: `/menu/backdrop.webp?v=2`,
        eye: [W + .13, G + 1.24, K + 6.5],
        target: [W, G + .95, K],
        fov: 53,
        aspect: 2,
        distance: 26,
        brightest: {
            day: 3,
            night: 1.6
        }
    },
    J = T(),
    Y = `
  uniform sampler2D photos;
  uniform vec3 day;
  uniform vec3 night;
  varying vec2 at;
  vec4 photo(float shelf, float brightest) {
    vec4 seen = texture2D(photos, vec2(at.x, (at.y + shelf) * 0.5));
    return vec4(pow(seen.rgb / max(seen.a, 0.004), vec3(2.2)) * brightest * seen.a, seen.a);
  }
  void main() {
    vec4 light = photo(1.0, ${q.brightest.day.toFixed(2)}), dark = photo(0.0, ${q.brightest.night.toFixed(2)});
    gl_FragColor = vec4(light.rgb * day + dark.rgb * night, mix(dark.a, light.a, min(1.0, day.g)));
  }
`,
    X = `
  varying vec2 at;
  void main() {
    at = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

function Z() {
    let e = r(x, q.url),
        {
            material: t,
            position: n,
            quaternion: i
        } = U.useMemo(() => {
            e.colorSpace = ``, e.premultiplyAlpha = !0, e.generateMipmaps = !1, e.minFilter = a;
            let [t, n] = [q.eye, q.target].map(e => new l(...e)), r = new m().setFromRotationMatrix(new S().lookAt(t, n, new l(0, 1, 0)));
            return {
                material: new b({
                    uniforms: {
                        photos: {
                            value: e
                        },
                        day: v.photoDay,
                        night: v.photoNight
                    },
                    vertexShader: X,
                    fragmentShader: Y,
                    depthWrite: !1,
                    transparent: !0,
                    blending: 5,
                    blendSrc: 201,
                    blendDst: 205
                }),
                position: n.sub(t).normalize().multiplyScalar(q.distance).add(t),
                quaternion: r
            }
        }, [e]);
    U.useEffect(() => () => t.dispose(), [t]);
    let o = 2 * q.distance * Math.tan(c.degToRad(q.fov / 2));
    return J.jsx(`mesh`, {
        position: n,
        quaternion: i,
        material: t,
        renderOrder: -10,
        children: J.jsx(`planeGeometry`, {
            args: [o * q.aspect, o]
        })
    })
}
var Q = 3.6,
    ne = [
        [...R[1], 9, 1],
        [...z, 16.8, .8]
    ];

function re() {
    let [n, r] = R[1], {
        map: i,
        geometry: a,
        pools: o
    } = U.useMemo(() => {
        let i = document.createElement(`canvas`),
            a = f(),
            {
                width: o,
                height: s
            } = a.image;
        i.width = o, i.height = s;
        let c = i.getContext(`2d`);
        c.drawImage(a.image, 0, 0), c.fillStyle = `#dfae8070`, c.fillRect(0, 0, o, s), a.dispose();
        let l = new y(i);
        l.colorSpace = d, l.wrapS = l.wrapT = g;
        let p = new u(Q, 32).rotateX(-Math.PI / 2),
            {
                position: m,
                uv: h
            } = p.attributes;
        for (let e = 0; e < m.count; e += 1) h.setXY(e, (n + m.getX(e) - z[0]) * 16 / o, -(r + m.getZ(e) - z[1]) * 16 / s);
        let _ = ne.map(([t, i, a, o]) => {
            let s = p.clone(),
                {
                    uv: c
                } = s.attributes;
            for (let e = 0; e < m.count; e += 1) c.setXY(e, (n + m.getX(e) - t) / a + .5, (r + m.getZ(e) - i) / a + .5);
            return new e(s, O(o))
        });
        return {
            map: t(l),
            geometry: p,
            pools: _
        }
    }, [n, r]);
    return U.useEffect(() => () => {
        i.dispose();
        for (let {
                geometry: e,
                material: t
            } of o) e.dispose(), t.dispose();
        a.dispose()
    }, [i, a, o]), J.jsxs(`group`, {
        position: [n, 4, r],
        children: [J.jsx(`mesh`, {
            "position-y": .002,
            geometry: a,
            receiveShadow: !0,
            children: J.jsx(`meshLambertMaterial`, {
                map: i
            })
        }), o.map((e, t) => J.jsx(`primitive`, {
            object: e,
            "position-y": .05 + t * .01
        }, t))]
    })
}
var $ = 7;

function ie() {
    let e = r(s, `/models/dock_campfire.glb`),
        [t, i] = R[1],
        a = U.useMemo(() => j(k(e.scene), [{
            x: t,
            z: i,
            y: 4,
            yaw: D[1],
            size: I
        }], {
            skip: `Campfire_FlamesAndEmbers`
        }), [e, t, i]);
    U.useEffect(() => () => a.children.forEach(e => {
        e.geometry.dispose(), e.dispose()
    }), [a]);
    let o = U.useRef(null),
        c = U.useRef(null),
        l = U.useRef(null);
    h(() => {
        o.current.material.color.set(`#b9b4b4`).multiply(v.open.value), c.current && (c.current.intensity = P()), l.current && (l.current.intensity = 40 * (1 + v.lamps.value))
    });
    let u = U.useMemo(() => new _, []);
    return n(({
        clock: e
    }) => {
        if (o.current) {
            for (let n = 0; n < $; n += 1) {
                let r = (e.elapsedTime * .22 + n / $) % 1,
                    a = n * 13.72 + n / $ + r * 2.7;
                u.position.set(t + Math.sin(a) * .2 + r * r * .8, 5.25 + r * 3.1, i + Math.cos(a) * .2), u.rotation.y = a, u.scale.setScalar(Math.max(.001, .18 * (.55 + r * .7) * Math.min(1, Math.sin(r * Math.PI) * 1.6))), u.updateMatrix(), o.current.setMatrixAt(n, u.matrix)
            }
            o.current.instanceMatrix.needsUpdate = !0
        }
    }), J.jsxs(J.Fragment, {
        children: [J.jsx(`primitive`, {
            object: a
        }), J.jsxs(`instancedMesh`, {
            ref: o,
            args: [void 0, void 0, $],
            frustumCulled: !1,
            children: [J.jsx(`icosahedronGeometry`, {
                args: [1, 0]
            }), J.jsx(`meshBasicMaterial`, {
                transparent: !0,
                opacity: .33,
                depthWrite: !1
            })]
        }), V && J.jsx(`pointLight`, {
            ref: c,
            position: [t, 5.45, i],
            color: `#ff8832`,
            distance: 9
        }), V && J.jsx(`pointLight`, {
            ref: l,
            position: [z[0], 7.9, z[1]],
            color: `#ffb05c`,
            distance: 17,
            decay: 1.7
        })]
    })
}

function ae({
    distance: e
}) {
    let t = i(e => e.camera);
    return U.useEffect(() => {
        e.current = 5.5, t.updateMatrixWorld()
    }, [t, e]), null
}

function oe({
    view: e,
    preset: t,
    turntable: n,
    onShown: r
}) {
    let i = U.useRef(5.5),
        [a, s] = U.useState(!1),
        c = F([1, 1.5]),
        l = U.useCallback(() => s(!0), []);
    return J.jsxs(o, {
        className: `front-stage`,
        "data-ready": a,
        frameloop: a ? te : `never`,
        shadows: B(`percentage`),
        dpr: c,
        camera: {
            fov: 30,
            near: .08,
            far: 200,
            position: q.eye
        },
        gl: {
            antialias: !1,
            powerPreference: L,
            toneMappingExposure: 1.2
        },
        children: [J.jsx(ee, {
            at: [R[1][0], 4, R[1][1]],
            reach: 6,
            shadowSize: 1024,
            bias: -8e-4,
            normalBias: .03
        }), J.jsx(H, {}), J.jsx(re, {}), J.jsxs(U.Suspense, {
            fallback: null,
            children: [J.jsx(Z, {}), J.jsx(ie, {}), J.jsx(M, {
                view: e,
                turntable: n,
                distance: i
            }), J.jsx(A, {
                onReady: l,
                onDrawn: r
            })]
        }), J.jsx(ae, {
            distance: i
        }), J.jsx(p, {
            samples: 4,
            panoramic: !0,
            preset: t,
            getCameraDistance: () => i.current
        })]
    })
}
export {
    oe as FrontStage
};