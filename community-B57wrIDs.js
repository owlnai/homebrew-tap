import {
    C as e,
    E as t,
    h as n,
    l as r
} from "./index-DVIvpw4x.js";
var i = t(e(), 1),
    a = n();

function o({
    title: e,
    subtitle: t,
    place: n = `middle`,
    onClose: o,
    children: s
}) {
    let c = i.useRef(null);
    return i.useEffect(() => {
        let e = c.current;
        return e ? .showModal(), e ? .querySelector(`[data-focus]`) ? .focus(), () => e ? .close()
    }, []), a.jsxs(`dialog`, {
        ref: c,
        className: `ui-window cm-dialog`,
        "data-place": n,
        "aria-label": e,
        onCancel: e => {
            e.preventDefault(), o()
        },
        onKeyDown: e => e.stopPropagation(),
        onKeyUp: e => e.stopPropagation(),
        children: [a.jsx(r, {
            title: a.jsxs(a.Fragment, {
                children: [e, t && a.jsxs(a.Fragment, {
                    children: [` `, a.jsx(`small`, {
                        children: t
                    })]
                })]
            }),
            onClose: o
        }), a.jsx(`div`, {
            className: `ui-sheet`,
            children: a.jsx(`div`, {
                className: `ui-scroll ui-stack`,
                children: s
            })
        })]
    })
}
export {
    o as t
};