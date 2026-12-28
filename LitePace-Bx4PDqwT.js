import {
    L as e
} from "./useAvatarLook-BoFWHE3p.js";
import {
    C as t,
    E as n
} from "./index-DVIvpw4x.js";
import {
    Nr as r
} from "./clock-CE7Y6ORZ.js";
var i = n(t(), 1),
    a = 26,
    o = r ? `demand` : `always`;

function s() {
    let t = e(e => e.invalidate);
    return i.useEffect(() => {
        if (!r) return;
        let e = 0,
            n = 0,
            i = r => {
                n = requestAnimationFrame(i), r - e < a || (e = r, t())
            };
        return n = requestAnimationFrame(i), () => cancelAnimationFrame(n)
    }, [t]), null
}
export {
    o as n, s as t
};