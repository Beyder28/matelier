import { r as e } from "./rolldown-runtime-XKyaHtl9.js";
import { r as t, t as n } from "./react-KPuNr9iS.js";
import { A as r, O as i, b as a, h as o } from "./preload-helper-DT0xjov4.js";
import { b as s, f as c, i as l, l as u, m as d, o as f, r as p, s as m, x as h, y as g } from "./wrapped-BvG8jpug.js";
import { t as _ } from "./workbench-C5Zh58s0.js";
import { t as v } from "./MiniStage-UQ3QKp9a.js";
import { t as y } from "./ModelCredits-BAhuXtSf.js";
import { o as b } from "./index-BTs-SByb.js";
var x = e(t(), 1), S = n(), C = (e2, t2) => e2 && (t2 === `body` ? c(e2) : d(e2)) ? e2 : null;
function studyName(id) {
  return !id ? null : "study-" + (id === "summilux-m-50-asph-2004" ? "summilux-50" : id) + "-exterior";
}
function w(e2) {
  return e2 ? h(e2) + " \xB7 Original study" : "";
}
function T({ side: e2, value: t2, onChange: n2 }) {
  return (0, S.jsxs)(`div`, { className: `compare-pick`, children: [(0, S.jsxs)(`label`, { children: [(0, S.jsxs)(`span`, { children: [`Body `, e2] }), (0, S.jsxs)(`select`, { value: t2.bodyId ?? ``, onChange: (e3) => n2({ ...t2, bodyId: e3.target.value || null }), "data-testid": `cmp-${e2}-body`, children: [(0, S.jsx)(`option`, { value: ``, children: `None` }), u.map((e3) => (0, S.jsx)(`option`, { value: e3.id, children: h(e3.id) }, e3.id))] })] }), (0, S.jsxs)(`label`, { children: [(0, S.jsxs)(`span`, { children: [`Lens `, e2] }), (0, S.jsxs)(`select`, { value: t2.lensId ?? ``, onChange: (e3) => n2({ ...t2, lensId: e3.target.value || null }), "data-testid": `cmp-${e2}-lens`, children: [(0, S.jsx)(`option`, { value: ``, children: `None` }), s.map((e3) => (0, S.jsx)(`option`, { value: e3.id, children: h(e3.id) }, e3.id))] })] })] });
}
var E = (e2, t2) => typeof e2 == `number` ? `${e2} ${t2}` : `Not sourced`;
function D({ fact: e2, text: t2 }) {
  return e2 ? (0, S.jsxs)(`td`, { children: [t2, e2.value !== null && e2.confidence === `low` && (0, S.jsx)(`span`, { className: `tag tag--inline`, children: `low confidence` }), ` `, (0, S.jsx)(b, { ids: e2.sources, max: 2 })] }) : (0, S.jsx)(`td`, { className: `soft`, children: `\u2013` });
}
function O() {
  let e2 = m(), t2 = o((e3) => e3.env), n2 = { bodyId: C(e2.params.get(`ab`), `body`), lensId: C(e2.params.get(`al`), `lens`) }, a2 = { bodyId: C(e2.params.get(`bb`), `body`), lensId: C(e2.params.get(`bl`), `lens`) }, s2 = e2.params.get(`scale`) === `fit` ? `fit` : `same`, u2 = e2.params.get(`proj`) === `p`, h2 = (0, x.useMemo)(() => _(t2), [t2]), b2 = (0, x.useRef)({ A: null, B: null }), O2 = (0, x.useRef)(false), [k, A] = (0, x.useState)(null), j = (t3) => {
    if (l().path !== `/compare`) return;
    let n3 = new URLSearchParams(e2.params);
    for (let [e3, r2] of Object.entries(t3)) r2 ? n3.set(e3, r2) : n3.delete(e3);
    f(`/compare`, n3, { replace: true });
  };
  (0, x.useEffect)(() => {
    e2.path === `/compare` && l().path === `/compare` && (e2.params.has(`ab`) || e2.params.has(`al`) || e2.params.has(`bb`) || e2.params.has(`bl`) || f(`/compare`, { ab: `m3-ss`, al: `summicron-m-50-v`, bb: `m11`, bl: `noctilux-m-50-095` }, { replace: true }));
  }, [e2.path, e2.params]);
  let M = (0, x.useCallback)(() => {
    let { A: e3, B: t3 } = b2.current;
    A(e3 && t3 ? { a: e3.getPxPerMm(), b: t3.getPxPerMm() } : null);
  }, []), N = (0, x.useCallback)(() => {
    let { A: e3, B: t3 } = b2.current;
    if (e3 && t3) {
      O2.current = true;
      for (let n3 of [e3, t3]) n3.setProjection(u2 ? `perspective` : `orthographic`), n3.setFreeZoom(s2 === `same`);
      if (s2 === `same`) {
        let n3 = Math.min(e3.getFitPxPerMm(), t3.getFitPxPerMm());
        e3.setPxPerMm(n3), t3.setPxPerMm(n3);
      } else e3.setCameraPose({ zoom: 1, pan: [0, 0, 0] }), t3.setCameraPose({ zoom: 1, pan: [0, 0, 0] });
      requestAnimationFrame(() => {
        O2.current = false, M();
      });
    }
  }, [s2, u2, M]);
  (0, x.useEffect)(() => {
    N();
  }, [N]);
  let P = (e3, t3) => {
    if (O2.current) return;
    let n3 = b2.current[e3], r2 = b2.current[e3 === `A` ? `B` : `A`];
    n3 && r2 && (O2.current = true, r2.setCameraPose({ az: t3.az, el: t3.el }), s2 === `same` ? r2.setPxPerMm(n3.getPxPerMm(), false) : r2.setCameraPose({ zoom: t3.zoom }), requestAnimationFrame(() => {
      O2.current = false, M();
    }));
  }, F = (e3) => {
    b2.current.A?.setPreset(e3);
  }, I = (e3) => ({ body: c(e3.bodyId), lens: d(e3.lensId) }), L = I(n2), R = I(a2), z = [.../* @__PURE__ */ new Set([...i(n2.bodyId, n2.lensId), ...i(a2.bodyId, a2.lensId)])], B = (e3) => [e3.body?.weight.value?.basis, e3.lens?.weight.value?.basis].filter(Boolean).join(`; `);
  return (0, S.jsxs)(`main`, { className: `page page--wide`, children: [(0, S.jsx)(`h1`, { children: `Compare` }), (0, S.jsx)(`p`, { className: `page-lede`, children: `Two kits, turned together under the same light. On one scale, a millimetre is the same number of pixels in both panes.` }), (0, S.jsxs)(`div`, { className: `compare-controls`, children: [(0, S.jsxs)(`div`, { className: `segrow`, role: `radiogroup`, "aria-label": `Scale`, children: [(0, S.jsx)(`button`, { type: `button`, role: `radio`, "aria-checked": s2 === `same`, className: `seg`, onClick: () => j({ scale: null }), "data-testid": `cmp-same`, children: `Same physical scale` }), (0, S.jsx)(`button`, { type: `button`, role: `radio`, "aria-checked": s2 === `fit`, className: `seg`, onClick: () => j({ scale: `fit` }), "data-testid": `cmp-fit`, children: `Fit each to its pane` })] }), (0, S.jsxs)(`div`, { className: `segrow`, role: `radiogroup`, "aria-label": `Projection`, children: [(0, S.jsx)(`button`, { type: `button`, role: `radio`, "aria-checked": !u2, className: `seg`, onClick: () => j({ proj: null }), "data-testid": `cmp-ortho`, children: `Elevation` }), (0, S.jsx)(`button`, { type: `button`, role: `radio`, "aria-checked": u2, className: `seg`, onClick: () => j({ proj: `p` }), "data-testid": `cmp-persp`, children: `Perspective` })] }), (0, S.jsx)(`div`, { className: `chips`, children: [`front`, `top`, `left`, `three-quarter`].map((e3) => (0, S.jsx)(`button`, { type: `button`, className: `btn btn--small`, onClick: () => F(e3), "data-testid": `cmp-preset-${e3}`, children: e3 === `three-quarter` ? `Three-quarter` : e3[0].toUpperCase() + e3.slice(1) }, e3)) })] }), (0, S.jsxs)(`p`, { className: `hint`, "data-testid": `cmp-scale-note`, children: [s2 === `same` ? k ? `Both panes at ${k.a.toFixed(2)} pixels per millimetre${Math.abs(k.a - k.b) > 5e-3 ? ` (B at ${k.b.toFixed(2)})` : ``}.${z.length ? `` : ` Sizes on screen can be compared directly.`}` : `Both panes share one scale.` : `Each kit is enlarged to fill its own pane, so sizes on screen cannot be compared.`, u2 ? ` Perspective makes nearer parts look larger; use Elevation to measure.` : ``] }), z.length > 0 && (0, S.jsxs)(`div`, { className: `notice`, "data-testid": `cmp-supplied-note`, children: [(0, S.jsx)(`p`, { children: `A supplied artist\u2019s model is on show here. For sizes, rely on the figures below rather than on the picture.` }), (0, S.jsx)(`ul`, { className: `plain`, children: z.map((e3) => (0, S.jsx)(`li`, { children: e3 }, e3)) })] }), (0, S.jsx)(`div`, { className: `compare-panes`, children: [[`A`, n2], [`B`, a2]].map(([e3, t3]) => (0, S.jsxs)(`section`, { className: `compare-pane`, "aria-label": `Kit ${e3}`, children: [(0, S.jsx)(T, { side: e3, value: t3, onChange: (t4) => j(e3 === `A` ? { ab: t4.bodyId, al: t4.lensId } : { bb: t4.bodyId, bl: t4.lensId }) }), (0, S.jsx)(v, { bodyId: studyName(t3.bodyId), lensId: studyName(t3.lensId), lighting: h2, label: `Kit ${e3}`, className: `compare-stage`, testId: `cmp-stage-${e3}`, onEngine: (t4) => {
    b2.current[e3] = t4, p() && (window[`__compare${e3}`] = t4);
  }, onStatus: (e4) => {
    e4.load === `ready` && requestAnimationFrame(N);
  }, onCamera: (t4) => P(e3, t4) }), (0, S.jsx)(`p`, { className: `compare-name`, children: g(t3.bodyId, t3.lensId) }), (t3.bodyId || t3.lensId) && (0, S.jsx)(`p`, { className: `compare-model`, "data-testid": `cmp-model-${e3}`, children: (0, S.jsx)(`span`, { className: `tag`, children: "Original study" }) }), (0, S.jsx)("a", { className: "compare-credit", href: "#/?c=" + (t3.bodyId || t3.lensId) + (t3.bodyId && t3.lensId ? "&lens=" + t3.lensId : ""), children: "Handle on the glass shelf" })] }, e3)) }), (0, S.jsx)(`h2`, { children: `Figures` }), (0, S.jsx)(`p`, { className: `hint`, children: `Weights are shown on the basis each source states. Where the bases differ, the figures are not added or ranked.` }), (0, S.jsx)(`div`, { className: `table-wrap`, children: (0, S.jsxs)(`table`, { className: `table`, children: [(0, S.jsx)(`thead`, { children: (0, S.jsxs)(`tr`, { children: [(0, S.jsx)(`th`, { scope: `col`, children: `Measure` }), (0, S.jsx)(`th`, { scope: `col`, children: `Kit A` }), (0, S.jsx)(`th`, { scope: `col`, children: `Kit B` })] }) }), (0, S.jsxs)(`tbody`, { children: [(0, S.jsxs)(`tr`, { children: [(0, S.jsx)(`th`, { scope: `row`, children: `Body, width \xD7 height \xD7 depth` }), [L, R].map((e3, t3) => (0, S.jsx)(D, { fact: e3.body?.dimensions ?? null, text: e3.body?.dimensions.value ? `${e3.body.dimensions.value.widthMm} \xD7 ${e3.body.dimensions.value.heightMm} \xD7 ${e3.body.dimensions.value.depthMm} mm` : `Not sourced` }, t3))] }), (0, S.jsxs)(`tr`, { children: [(0, S.jsx)(`th`, { scope: `row`, children: `Body weight` }), [L, R].map((e3, t3) => (0, S.jsx)(D, { fact: e3.body?.weight ?? null, text: E(e3.body?.weight.value?.grams, `g`) }, t3))] }), (0, S.jsxs)(`tr`, { children: [(0, S.jsx)(`th`, { scope: `row`, children: `Lens, length \xD7 diameter` }), [L, R].map((e3, t3) => (0, S.jsx)(D, { fact: e3.lens?.dimensions ?? null, text: e3.lens?.dimensions.value ? `${e3.lens.dimensions.value.lengthToFlangeMm} \xD7 ${e3.lens.dimensions.value.maxDiameterMm} mm` : `Not sourced` }, t3))] }), (0, S.jsxs)(`tr`, { children: [(0, S.jsx)(`th`, { scope: `row`, children: `Lens weight` }), [L, R].map((e3, t3) => (0, S.jsx)(D, { fact: e3.lens?.weight ?? null, text: E(e3.lens?.weight.value?.grams, `g`) }, t3))] }), (0, S.jsxs)(`tr`, { children: [(0, S.jsx)(`th`, { scope: `row`, children: `Kit depth, body plus lens` }), [L, R].map((e3, t3) => {
    let n3 = e3.body?.dimensions.value?.depthMm, r2 = e3.lens?.dimensions.value?.lengthToFlangeMm;
    return (0, S.jsx)(`td`, { children: typeof n3 == `number` && typeof r2 == `number` ? `${(n3 + r2).toFixed(1)} mm, derived` : `\u2013` }, t3);
  })] }), (0, S.jsxs)(`tr`, { children: [(0, S.jsx)(`th`, { scope: `row`, children: `Weight basis as stated` }), [L, R].map((e3, t3) => (0, S.jsx)(`td`, { className: `soft small`, children: B(e3) || `\u2013` }, t3))] }), (0, S.jsxs)(`tr`, { children: [(0, S.jsx)(`th`, { scope: `row`, children: `What is drawn on screen` }), [n2, a2].map((e3, t3) => (0, S.jsx)(`td`, { className: `soft small`, "data-testid": `cmp-drawn-${t3 === 0 ? `A` : `B`}`, children: [w(e3.bodyId), w(e3.lensId)].filter(Boolean).join(`; `) || `\u2013` }, t3))] })] })] }) })] });
}
export { O as Compare };
