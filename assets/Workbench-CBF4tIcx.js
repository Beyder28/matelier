import { r as e } from "./rolldown-runtime-XKyaHtl9.js";
import { r as t, t as n } from "./react-KPuNr9iS.js";
import { A as r, B as i, C as a, D as o, I as s, L as c, T as l, V as u, b as d, c as f, f as p, h as m, i as h, j as g, k as _, l as v, o as y, r as b, s as x, u as S, z as C } from "./preload-helper-DT0xjov4.js";
import { S as w, a as T, b as E, f as D, i as O, l as k, m as A, o as j, r as ee, s as M, x as N, y as P } from "./wrapped-BvG8jpug.js";
import { _ as te, a as F, b as ne, c as I, d as re, i as L, l as ie, n as ae, o as R, p as z, r as oe, t as se, u as B, x as V } from "./index-BTs-SByb.js";
import { i as H, n as U, r as W } from "./workbench-C5Zh58s0.js";
import { t as ce } from "./ModelCredits-BAhuXtSf.js";
import { n as le, r as ue, t as de } from "./engine-Cfid0VrV.js";
var G = e(t(), 1), K = n();
function q({ label: e2, value: t2, max: n2, step: r2, marks: i2, valueText: a2, pxPerUnit: o2, onChange: s2, disabled: c2, testId: l2 }) {
  let u2 = (0, G.useId)(), d2 = (0, G.useRef)(null), f2 = (e3) => Math.min(n2, Math.max(0, Math.round(e3 / r2) * r2));
  return (0, K.jsxs)(`div`, { className: `scale`, "data-disabled": c2 ? `true` : void 0, children: [(0, K.jsxs)(`div`, { className: `scale-head`, children: [(0, K.jsx)(`label`, { htmlFor: u2, children: e2 }), (0, K.jsx)(`output`, { htmlFor: u2, "data-testid": l2 ? `${l2}-value` : void 0, children: a2 })] }), (0, K.jsxs)(`div`, { className: `scale-window`, onPointerDown: (e3) => {
    c2 || (d2.current = { x: e3.clientX, value: t2 }, e3.currentTarget.setPointerCapture(e3.pointerId));
  }, onPointerMove: (e3) => {
    d2.current && s2(f2(d2.current.value - (e3.clientX - d2.current.x) / o2));
  }, onPointerUp: () => d2.current = null, onPointerCancel: () => d2.current = null, children: [(0, K.jsx)(`div`, { className: `scale-strip`, style: { transform: `translateX(${-t2 * o2}px)` }, "aria-hidden": `true`, children: i2.map((e3, t3) => (0, K.jsx)(`span`, { className: `scale-mark${e3.minor ? ` scale-mark--minor` : ``}`, style: { left: e3.pos * o2 }, children: e3.label && (0, K.jsx)(`b`, { children: e3.label }) }, t3)) }), (0, K.jsx)(`i`, { className: `scale-index`, "aria-hidden": `true` })] }), (0, K.jsx)(`input`, { id: u2, className: `scale-range`, type: `range`, min: 0, max: n2, step: r2, value: t2, disabled: c2, "aria-valuetext": a2, onChange: (e3) => s2(Number(e3.target.value)), "data-testid": l2 })] });
}
var fe = { finder: `front`, "rangefinder-window": `front`, meter: `front`, "frame-selector": `mount`, mount: `mount`, "shutter-dial": `top`, advance: `top`, "iso-dial": `top`, "top-plate": `top`, rewind: `top`, "thumb-wheel": `rear`, "rear-screen": `rear`, base: `base` }, pe = { front: [`hs_front_a`, `hs_front_b`], top: [`hs_top_a`, `hs_top_b`, `hs_top_c`], mount: [`hs_mount`, `hs_mount_b`], rear: [`hs_rear`, `hs_rear_b`], base: [`hs_base`] };
function J(e2, t2) {
  let n2 = [], r2 = D(e2), i2 = A(t2);
  if (r2) {
    let e3 = {}, t3 = d(r2.id)?.supplied?.hotspots;
    for (let i3 of r2.features) {
      let r3, a2;
      if (t3) r3 = t3[i3.key]?.anchor ?? null, a2 = t3[i3.key]?.on ?? `none`;
      else {
        let t4 = fe[i3.key], n3 = t4 ? e3[t4] ?? 0 : 0;
        r3 = t4 ? pe[t4][n3] ?? null : null, t4 && (e3[t4] = n3 + 1), a2 = r3 ? `area` : `none`;
      }
      n2.push({ key: `body:${i3.key}`, n: n2.length + 1, owner: `body`, title: i3.title, text: i3.text, sources: i3.sources, anchor: r3, on: a2 });
    }
  }
  if (i2) {
    let e3 = d(i2.id)?.supplied?.hotspots;
    for (let t3 of i2.features) {
      let r3 = e3 ? e3[t3.key]?.anchor ?? null : `hs_${t3.key}`, i3 = e3 ? e3[t3.key]?.on ?? `none` : `area`;
      n2.push({ key: `lens:${t3.key}`, n: n2.length + 1, owner: `lens`, title: t3.title, text: t3.text, sources: t3.sources, anchor: r3, on: i3 });
    }
  }
  return n2;
}
var Y = new ne(void 0, `./`), me = (e2) => ((e2 + 180) % 360 + 360) % 360 - 180;
function he({ children: e2, className: t2 = `` }) {
  let n2 = (0, G.useRef)(null), r2 = (0, G.useRef)(/* @__PURE__ */ new Map()), [i2, a2] = (0, G.useState)(0), s2 = (0, G.useRef)(null), c2 = (0, G.useRef)(0), u2 = (0, G.useRef)(-1), d2 = H((e3) => e3.bodyId), f2 = H((e3) => e3.lensId), p2 = H((e3) => e3.status), _2 = H((e3) => e3.lighting), v2 = H((e3) => e3.mode), y2 = H((e3) => e3.turntable), b2 = H((e3) => e3.detail), x2 = H((e3) => e3.markers), C2 = H((e3) => e3.activeMarker), w2 = H((e3) => e3.viewerFailed), T2 = H((e3) => e3.stageEpoch), E2 = m((e3) => e3.env), D2 = m((e3) => e3.reducedMotion), O2 = p2?.displayed ?? { bodyId: null, lensId: null }, k2 = (0, G.useMemo)(() => J(O2.bodyId, O2.lensId), [O2.bodyId, O2.lensId]);
  (0, G.useEffect)(() => {
    let e3 = n2.current;
    if (!e3) return;
    if (!ue()) {
      H.setState({ viewerFailed: `no-webgl` });
      return;
    }
    let t3 = m.getState(), i3 = H.getState(), s3 = l(), c3;
    try {
      c3 = new de({ canvas: e3, resolve: o, tier: t3.tier, baseUrl: `./`, mount: { insertAngleDeg: s3.insertAngleDeg, turnSign: s3.turnSign, separationMm: s3.separationMm }, reducedMotion: t3.reducedMotion, sound: Y, lighting: { ...i3.lighting, preset: t3.env }, callbacks: { onStatus: (e4) => H.setState({ status: e4 }), onRing: (e4) => H.setState({ ring: e4 }), onCamera: (e4) => H.setState({ pose: e4 }), onUserInteraction: () => {
        H.getState().turntable && H.setState({ turntable: false });
      }, onLightDrag: (e4, t4) => {
        let n3 = H.getState().lighting;
        H.getState().setLighting({ stripAzimuth: me(n3.stripAzimuth + e4), stripHeight: Math.min(1, Math.max(-1, n3.stripHeight + t4)) });
      }, onHotspots: (e4) => {
        for (let t4 of e4) {
          let e5 = r2.current.get(t4.key);
          e5 && (e5.style.transform = `translate(${t4.x.toFixed(1)}px, ${t4.y.toFixed(1)}px)`, e5.dataset.visible = t4.visible ? `true` : `false`, e5.tabIndex = t4.visible ? 0 : -1);
        }
      } } });
    } catch {
      H.setState({ viewerFailed: `error` });
      return;
    }
    return W(c3), u2.current = T2, a2((e4) => e4 + 1), ee() && (window.__atelier = { engine: c3, workbench: H, settings: m }), () => {
      W(null), c3.dispose(), H.setState({ status: null });
    };
  }, [T2]), (0, G.useEffect)(() => {
    if (!i2) return;
    let e3 = d2 && f2 ? S(d2, f2) : null, t3 = H.getState().arrive;
    U()?.request({ bodyId: d2, lensId: f2 }, { mountable: !e3 || e3.canPresentMounted, arrive: t3 }), t3 !== `preserve` && H.setState({ arrive: `preserve` });
  }, [i2, d2, f2]), (0, G.useEffect)(() => {
    _2.preset !== E2 && H.getState().setLighting({ preset: E2 });
  }, [E2, _2.preset]), (0, G.useEffect)(() => {
    i2 && U()?.setLighting(_2);
  }, [i2, _2]), (0, G.useEffect)(() => {
    i2 && U()?.setMode(v2);
  }, [i2, v2]), (0, G.useEffect)(() => {
    i2 && U()?.setTurntable(y2);
  }, [i2, y2]), (0, G.useEffect)(() => {
    i2 && U()?.setDetail(b2);
  }, [i2, b2]), (0, G.useEffect)(() => {
    i2 && U()?.setReducedMotion(D2);
  }, [i2, D2]), (0, G.useEffect)(() => {
    if (!i2) return;
    let e3 = x2 ? k2.filter((e4) => e4.anchor).map((e4) => ({ key: e4.key, owner: e4.owner, anchor: e4.anchor })) : [];
    U()?.setHotspots(e3);
  }, [i2, x2, k2]);
  let A2 = () => {
    let e3 = H.getState(), t3 = e3.status, n3 = t3?.phase === `mounted` || t3?.phase === `mounting`;
    s2.current = t3 ? { epoch: e3.stageEpoch + 1, bodyId: t3.displayed.bodyId, lensId: t3.displayed.lensId, pose: e3.pose, ring: e3.ring } : null, H.setState({ arrive: n3 ? `mounted` : `detached`, stageEpoch: e3.stageEpoch + 1 });
  };
  (0, G.useEffect)(() => {
    !p2?.contextRestored || c2.current >= 3 || (c2.current++, A2());
  }, [p2?.contextRestored]), (0, G.useEffect)(() => {
    let e3 = s2.current, t3 = U();
    e3 && t3 && u2.current === e3.epoch && p2?.load === `ready` && (s2.current = null, p2.displayed.bodyId === e3.bodyId && p2.displayed.lensId === e3.lensId && (e3.pose && t3.setCameraPose(e3.pose), e3.lensId && (t3.quietly(() => {
      t3.setFocusParam(e3.ring.focusT), t3.setApertureIndex(e3.ring.apertureIndex), t3.setHood(e3.ring.hood);
    }), H.setState({ ring: t3.getRingState() }))));
  }, [p2]);
  let j2 = g(O2.bodyId, O2.lensId), M2 = p2?.load === `loading` ? [p2.requested.bodyId, p2.requested.lensId].filter((e3) => e3 && e3 !== O2.bodyId && e3 !== O2.lensId).map((e3) => N(e3)) : [];
  return (0, K.jsxs)(`div`, { className: `stage ${t2}`, "data-mode": v2, "data-testid": `stage`, children: [w2 ? (0, K.jsxs)(`div`, { className: `stage-fallback`, role: `group`, "aria-label": `Kit outline`, children: [(0, K.jsx)(h, { bodyId: d2, lensId: f2, scale: 2.2, className: `stage-fallback-drawing` }), (0, K.jsx)(`p`, { className: `stage-fallback-title`, children: P(d2, f2) }), (0, K.jsx)(`p`, { children: w2 === `no-webgl` ? `The 3D workbench needs WebGL 2, which this browser or device is not providing. The outline above is to scale; selection, specifications and compatibility all still work.` : `The 3D workbench could not start on this device. The outline above is to scale; selection, specifications and compatibility all still work.` })] }) : (0, K.jsx)(`canvas`, { ref: n2, className: `stage-canvas`, tabIndex: 0, role: `application`, "aria-roledescription": `3D viewer`, "aria-label": `${j2.replace(/\.$/, ``)}. Drag to rotate. Arrow keys rotate, plus and minus zoom, zero resets the view.`, "data-testid": `stage-canvas` }, T2), (0, K.jsxs)(`div`, { className: `stage-brackets`, "aria-hidden": `true`, children: [(0, K.jsx)(`i`, {}), (0, K.jsx)(`i`, {}), (0, K.jsx)(`i`, {}), (0, K.jsx)(`i`, {})] }), !w2 && x2 && (0, K.jsx)(`div`, { className: `stage-markers`, children: k2.filter((e3) => e3.anchor).map((e3) => (0, K.jsx)(`button`, { ref: (t3) => {
    t3 ? r2.current.set(e3.key, t3) : r2.current.delete(e3.key);
  }, type: `button`, className: `marker`, "data-visible": `false`, "aria-pressed": C2 === e3.key, "aria-label": `${e3.n}. ${e3.title}`, onClick: () => H.setState({ activeMarker: C2 === e3.key ? null : e3.key }), children: e3.n }, e3.key)) }), (0, K.jsxs)(`div`, { className: `stage-status`, "aria-live": `polite`, children: [M2.length > 0 && (0, K.jsxs)(`p`, { className: `pill`, "data-testid": `loading-pill`, children: [`Loading `, M2.join(` and `)] }), p2?.load === `error` && p2.error && (0, K.jsxs)(`div`, { className: `notice notice--error`, role: `alert`, "data-testid": `load-error`, children: [(0, K.jsxs)(`p`, { children: [p2.error.message, ` The stage is still showing `, j2 === `No equipment selected` ? `the previous state` : j2, `.`] }), (0, K.jsx)(`button`, { type: `button`, className: `btn btn--small`, onClick: () => void U()?.retry(), children: `Try again` })] }), p2?.contextLost && (0, K.jsxs)(`div`, { className: `notice notice--error`, role: `alert`, "data-testid": `context-lost`, children: [(0, K.jsx)(`p`, { children: `The graphics device paused the 3D view. Your selection is safe.` }), (0, K.jsx)(`button`, { type: `button`, className: `btn btn--small`, onClick: A2, "data-testid": `restore-view`, children: `Restore view` })] })] }), e2] });
}
var X = [{ key: `equipment`, label: `Equipment` }, { key: `about`, label: `This kit` }], ge = { detached: `Lens off the body`, mounting: `Mounting`, mounted: `Lens mounted`, unmounting: `Removing lens` };
function Z() {
  let e2 = H.getState(), t2 = m.getState().env, n2 = e2.status, r2 = !!n2?.displayed.lensId;
  return { bodyId: e2.bodyId, lensId: e2.lensId, mounted: n2?.phase === `mounted` || n2?.phase === `mounting`, env: t2, camera: e2.pose ? { az: e2.pose.az, el: e2.pose.el, zoom: e2.pose.zoom } : null, focusM: r2 && Number.isFinite(e2.ring.focusDistanceM) ? e2.ring.focusDistanceM : null, apertureIndex: r2 ? e2.ring.apertureIndex : 0, hood: r2 ? e2.ring.hood : null, light: { az: e2.lighting.keyAzimuth, el: e2.lighting.keyElevation, intensity: e2.lighting.intensity, strip: e2.lighting.stripAzimuth, stripHeight: e2.lighting.stripHeight } };
}
const currentInstrument = () => document.querySelector(".bench-stage atelier-instrument");
function _e() {
  (0, G.useEffect)(() => {
    const pair = (e3) => {
      H.getState().setKit(e3.detail.b, e3.detail.l, "mounted");
    };
    const show = (e3) => H.setState({ status: e3.detail });
    document.addEventListener("atelierPair", pair);
    document.addEventListener("atelierChange", show);
    return () => {
      document.removeEventListener("atelierPair", pair);
      document.removeEventListener("atelierChange", show);
    };
  }, []);
  let e2 = M(), [t2, n2] = (0, G.useState)(`equipment`), [r2, i2] = (0, G.useState)([]), a2 = (0, G.useRef)(null), o2 = (0, G.useRef)(null), [s2, c2] = (0, G.useState)(0), l2 = H((e3) => e3.bodyId), u2 = H((e3) => e3.lensId), d2 = H((e3) => e3.status), f2 = H((e3) => e3.pose), p2 = H((e3) => e3.ring), h2 = H((e3) => e3.lighting), g2 = H((e3) => e3.immersive), _2 = H((e3) => e3.controlsCollapsed), v2 = m((e3) => e3.env);
  (0, G.useEffect)(() => {
    if (e2.path !== `/workbench`) return;
    let t3 = e2.params.toString();
    if (t3 === a2.current) return;
    a2.current = t3;
    let { view: n3, notices: r3 } = ie(e2.params);
    i2(r3), n3.env && n3.env !== m.getState().env && m.getState().setEnv(n3.env, { persist: false }), o2.current = n3, H.getState().setKit(n3.bodyId, n3.lensId, n3.mounted ? `mounted` : `detached`), n3.light && H.getState().setLighting({ keyAzimuth: n3.light.az, keyElevation: n3.light.el, intensity: n3.light.intensity, stripAzimuth: n3.light.strip, stripHeight: n3.light.stripHeight });
  }, [e2.path, e2.key, e2.params]), (0, G.useEffect)(() => {
    let e3 = o2.current;
    if (!e3) return;
    let t3 = H.getState();
    (t3.bodyId !== e3.bodyId || t3.lensId !== e3.lensId) && (o2.current = null, c2((e4) => e4 + 1));
  }, [l2, u2]), (0, G.useEffect)(() => {
    let e3 = o2.current, t3 = U();
    e3 && t3 && d2?.load === `ready` && d2.displayed.bodyId === e3.bodyId && d2.displayed.lensId === e3.lensId && (o2.current = null, c2((e4) => e4 + 1), e3.camera && t3.setCameraPose(e3.camera), e3.lensId && (t3.quietly(() => {
      e3.focusM !== null && t3.setFocusDistance(e3.focusM), e3.apertureIndex && t3.setApertureIndex(e3.apertureIndex), e3.hood !== null && t3.setHood(e3.hood);
    }), H.setState({ ring: t3.getRingState() })));
  }, [d2]);
  let y2 = d2?.phase === `mounted` || d2?.phase === `detached`;
  return (0, G.useEffect)(() => {
    if (o2.current) return;
    let e3 = window.setTimeout(() => {
      if (O().path !== `/workbench` || O().params.toString() !== (a2.current ?? ``)) return;
      let e4 = Z(), t3 = B(e4).toString();
      if (t3 === a2.current) return;
      let n3 = new URLSearchParams(a2.current ?? ``), r3 = (n3.get(`b`) ?? null) !== e4.bodyId || (n3.get(`l`) ?? null) !== e4.lensId;
      a2.current = t3, j(`/workbench`, new URLSearchParams(t3), { replace: !r3 });
    }, 350);
    return () => window.clearTimeout(e3);
  }, [l2, u2, y2, f2, p2, h2, v2, s2]), (0, G.useEffect)(() => {
    let e3 = (e4) => {
      e4.key === `Escape` && H.getState().immersive && H.setState({ immersive: false, controlsCollapsed: false });
    };
    return window.addEventListener(`keydown`, e3), () => {
      window.removeEventListener(`keydown`, e3), H.setState({ immersive: false, controlsCollapsed: false, turntable: false });
    };
  }, []), (0, K.jsxs)(`div`, { className: `bench${g2 ? ` bench--immersive` : ``}${_2 ? ` bench--collapsed` : ``}`, children: [(0, K.jsx)(`h1`, { className: `visually-hidden`, children: `Workbench` }), (0, K.jsx)(`section`, { className: `bench-stage`, "aria-label": `Stage`, children: l2 || u2 ? (0, K.jsx)("atelier-instrument", { "data-place": "workbench", "data-camera": l2 || void 0, "data-lens": u2 || void 0, "data-view": l2 && u2 ? "kit" : l2 ? "body" : "lens" }, [l2, u2].join("|")) : (0, K.jsxs)(he, { children: [(0, K.jsx)(ve, {}), (0, K.jsx)(be, {}), (0, K.jsx)(xe, {}), !l2 && !u2 && (0, K.jsxs)(`div`, { className: `stage-empty`, children: [(0, K.jsx)(`p`, { className: `stage-empty-title`, children: `The bench is empty.` }), (0, K.jsx)(`p`, { children: `Choose a camera or lens in Equipment.` })] })] }) }), (0, K.jsxs)(`section`, { className: `bench-bar`, "aria-label": `Kit`, children: [r2.length > 0 && (0, K.jsxs)(`div`, { className: `notice`, role: `status`, "data-testid": `link-notices`, children: [r2.map((e3, t3) => (0, K.jsx)(`p`, { children: e3 }, t3)), (0, K.jsx)(`button`, { type: `button`, className: `btn btn--small`, onClick: () => i2([]), children: `Dismiss` })] }), (0, K.jsx)(Se, {})] }), (0, K.jsxs)(`section`, { className: `bench-rail`, "aria-label": `Controls`, children: [(0, K.jsx)(`div`, { className: `tabs`, role: `tablist`, "aria-label": `Workbench panels`, children: X.map((e3) => (0, K.jsx)(`button`, { type: `button`, role: `tab`, id: `tab-${e3.key}`, "aria-selected": t2 === e3.key, "aria-controls": `panel-${e3.key}`, tabIndex: t2 === e3.key ? 0 : -1, className: `tab`, onClick: () => n2(e3.key), onKeyDown: (e4) => {
    let r3 = X.findIndex((e5) => e5.key === t2), i3 = e4.key === `ArrowRight` ? X[(r3 + 1) % X.length] : e4.key === `ArrowLeft` ? X[(r3 + X.length - 1) % X.length] : null;
    i3 && (e4.preventDefault(), n2(i3.key), document.getElementById(`tab-${i3.key}`)?.focus());
  }, children: e3.label }, e3.key)) }), (0, K.jsxs)(`div`, { className: `panel`, role: `tabpanel`, id: `panel-${t2}`, "aria-labelledby": `tab-${t2}`, tabIndex: 0, children: [t2 === `equipment` && (0, K.jsx)(Te, {}), t2 === `rings` && (0, K.jsx)(Ee, {}), t2 === `light` && (0, K.jsx)(De, {}), t2 === `view` && (0, K.jsx)(ke, {}), t2 === `about` && (0, K.jsx)(Me, {})] }), (0, K.jsxs)(`p`, { className: `bench-credit`, "data-testid": `bench-credit`, children: [V.affiliationShort, ` `, (0, K.jsx)(`a`, { href: T(`/about`), children: `About, method and sources` })] })] }), (0, K.jsx)(we, {})] });
}
function ve() {
  let e2 = H((e3) => e3.status), t2 = D(e2?.displayed.bodyId), n2 = A(e2?.displayed.lensId);
  if (!t2) return null;
  let r2;
  if (n2) {
    let e3 = p(t2, n2.focalLengthMm), i2 = e3.shownWith.filter((e4) => e4 !== String(n2.focalLengthMm));
    r2 = e3.hasFrame ? `${n2.focalLengthMm} mm frame${i2.length ? `, shown with ${i2.join(` and `)}` : ``}` : `No ${n2.focalLengthMm} mm frame in this finder`;
  } else {
    let e3 = [...new Set((t2.finder.value?.framelineSets ?? []).flat())].map(Number).sort((e4, t3) => e4 - t3);
    r2 = e3.length ? `Finder frames: ${e3.join(`, `)} mm` : ``;
  }
  return r2 ? (0, K.jsx)(`p`, { className: `stage-frame-label`, children: r2 }) : null;
}
var ye = [{ key: `orbit`, label: `Orbit`, hint: `Drag turns the equipment` }, { key: `rings`, label: `Rings`, hint: `Drag a ring to turn it; drag elsewhere to orbit` }, { key: `light`, label: `Light`, hint: `Drag moves the reflection strip` }];
function be() {
  let e2 = H((e3) => e3.mode), t2 = H((e3) => !!e3.status?.displayed.lensId);
  return H((e3) => e3.viewerFailed) ? null : (0, K.jsx)(`div`, { className: `mode-switch`, role: `radiogroup`, "aria-label": `What dragging does`, children: ye.map((n2) => (0, K.jsx)(`button`, { type: `button`, role: `radio`, "aria-checked": e2 === n2.key, disabled: n2.key === `rings` && !t2, title: n2.hint, className: `seg`, onClick: () => H.setState({ mode: n2.key }), "data-testid": `mode-${n2.key}`, children: n2.label }, n2.key)) });
}
function xe() {
  let e2 = H((e3) => e3.immersive), t2 = H((e3) => e3.controlsCollapsed);
  return H((e3) => e3.viewerFailed) ? null : (0, K.jsxs)(`div`, { className: `stage-tools`, children: [(0, K.jsx)(`button`, { type: `button`, className: `tool`, "aria-label": `Zoom in`, onClick: () => U()?.zoomBy(1.25), children: `+` }), (0, K.jsx)(`button`, { type: `button`, className: `tool`, "aria-label": `Zoom out`, onClick: () => U()?.zoomBy(0.8), children: `\u2212` }), (0, K.jsx)(`button`, { type: `button`, className: `tool tool--text`, onClick: () => H.setState({ immersive: !e2, controlsCollapsed: !e2 && window.innerWidth <= 900 }), "data-testid": `fullscreen`, children: e2 ? `Exit full screen` : `Full screen` }), e2 && (0, K.jsx)(`button`, { type: `button`, className: `tool tool--text`, "aria-pressed": !t2, onClick: () => H.setState({ controlsCollapsed: !t2 }), children: t2 ? `Show controls` : `Hide controls` })] });
}
function Se() {
  let e2 = H((e3) => e3.status), t2 = H((e3) => e3.bodyId), n2 = H((e3) => e3.lensId), i2 = H((e3) => e3.viewerFailed), [a2, o2] = (0, G.useState)(false), s2 = (0, G.useRef)(null), [c2, l2] = (0, G.useState)(false), [u2, d2] = (0, G.useState)(null), [f2, p2] = (0, G.useState)(null), h2 = m((e3) => e3.env), g2 = t2, _2 = n2, v2 = P(g2, _2), y2 = !!(g2 && _2), b2 = y2 ? S(g2, _2) : null, x2 = e2?.phase ?? `detached`, C2 = x2 === `mounted` || x2 === `mounting`, E2 = e2?.layout === `side-by-side`, D2 = r(g2, _2);
  return (0, K.jsxs)(`div`, { className: `kitbar`, children: [(0, K.jsxs)(`div`, { className: `kitbar-text`, children: [(0, K.jsx)(`p`, { className: `kitbar-name`, "data-testid": `kit-name`, children: v2 }), (0, K.jsxs)(`p`, { className: `kitbar-meta`, children: [y2 && (0, K.jsx)(`span`, { "data-testid": `kit-phase`, children: E2 ? `Shown side by side: fit not verified` : ge[x2] }), (g2 || _2) && (0, K.jsx)("span", { className: "tag", "data-testid": "model-standing-tag", children: "Original study" }), b2 && (0, K.jsx)(F, { state: b2.overall.state }), b2 && b2.overall.openItems > 0 && (0, K.jsxs)(`span`, { className: `tag`, title: `See \u201CThis kit\u201D for which point lacks evidence`, "data-testid": `open-items`, children: [b2.overall.openItems, ` point`, b2.overall.openItems === 1 ? `` : `s`, ` unresolved`] })] }), null] }), (0, K.jsxs)(`div`, { className: `kitbar-actions`, children: [!i2 && (0, K.jsx)(`button`, { type: `button`, className: `btn btn--primary`, disabled: !y2 || !b2?.canPresentMounted || e2?.mountable === false, onClick: () => currentInstrument()?.setMount(!C2), "data-testid": `mount-toggle`, children: C2 ? `Remove lens` : `Mount lens` }), !i2 && (0, K.jsx)(`button`, { type: `button`, className: `btn`, onClick: () => currentInstrument()?.restore(), disabled: !g2 && !_2, "data-testid": `reset-view`, children: `Reset view` }), (0, K.jsx)(`button`, { ref: s2, type: `button`, className: `btn`, onClick: () => o2((e3) => !e3), disabled: !t2 && !n2, "aria-expanded": a2, "aria-controls": `save-form`, "data-testid": `save-kit`, children: `Save kit` }), !i2 && (0, K.jsx)(`button`, { type: `button`, className: `btn`, onClick: async () => {
    const host = currentInstrument();
    if (!host) return;
    l2(true);
    try {
      const t3 = await host.snapshot();
      const n3 = "m-atelier_" + [g2, _2].filter(Boolean).join("_") + ".png";
      se(t3, n3);
      d2({ url: URL.createObjectURL(t3), name: n3, bytes: t3.size, credits: [] });
    } catch (e3) {
      H.getState().toast(e3.message, "error");
    } finally {
      l2(false);
    }
  }, disabled: c2 || !g2 && !_2, "data-testid": `export-image`, children: c2 ? `Exporting` : `Export image` }), (0, K.jsx)(`button`, { type: `button`, className: `btn`, onClick: async () => {
    let e3 = `${window.location.origin}${window.location.pathname}${T(`/workbench`, B(Z()))}`;
    try {
      await navigator.clipboard.writeText(e3), H.getState().toast(`Link copied`);
    } catch {
      p2(e3);
    }
  }, disabled: !t2 && !n2, "data-testid": `copy-link`, children: `Copy link` })] }), a2 && (0, K.jsx)(Ce, { defaultName: [N(t2), N(n2)].filter(Boolean).join(` + `), onDone: () => {
    o2(false), s2.current?.focus();
  } }), u2 && (0, K.jsxs)(L, { title: `Image exported`, testId: `export-dialog`, onClose: () => {
    URL.revokeObjectURL(u2.url), d2(null);
  }, children: [(0, K.jsx)(`img`, { className: `modal-image`, src: u2.url, alt: `Exported image of ${v2}`, "data-testid": `export-preview` }), (0, K.jsxs)(`p`, { className: `hint`, children: [u2.name, `, `, (u2.bytes / 1024 / 1024).toFixed(1), ` MB. If no download started, press and hold or right-click the picture to save it.`] }), u2.credits.length > 0 && (0, K.jsxs)(`p`, { className: `hint`, "data-testid": `export-credit-note`, children: [`The picture carries the credit for the 3D model along its foot: `, u2.credits.join(`; `), `. Leave it there if you pass the picture on. The creator\u2019s licence asks for it.`] }), (0, K.jsx)(`p`, { children: (0, K.jsx)(`a`, { className: `btn`, href: u2.url, download: u2.name, children: `Download again` }) })] }), f2 && (0, K.jsxs)(L, { title: `Copy this link`, testId: `link-dialog`, onClose: () => p2(null), children: [(0, K.jsx)(`p`, { className: `hint`, children: `The link carries the equipment and the view. It never carries a shelf name or note.` }), (0, K.jsx)(oe, { value: f2, label: `Link to this kit` })] })] });
}
function Ce({ defaultName: e2, onDone: t2 }) {
  let [n2, r2] = (0, G.useState)(e2), [i2, a2] = (0, G.useState)(``), o2 = I((e3) => e3.persistent), s2 = (0, G.useRef)(null);
  return (0, G.useEffect)(() => {
    s2.current?.focus(), s2.current?.select();
  }, []), (0, K.jsxs)(`form`, { id: `save-form`, className: `saveform`, "aria-label": `Save this kit to my shelf`, onKeyDown: (e3) => {
    e3.key === `Escape` && (e3.stopPropagation(), t2());
  }, onSubmit: (e3) => {
    e3.preventDefault();
    let r3 = H.getState();
    I.getState().addKit({ name: n2, note: i2, bodyId: r3.bodyId, lensId: r3.lensId, view: Z() }), r3.toast(I.getState().writeFailed ? `Kit saved for this visit only: the browser refused storage` : `Kit saved`), t2();
  }, children: [(0, K.jsxs)(`label`, { children: [`Name`, (0, K.jsx)(`input`, { ref: s2, value: n2, onChange: (e3) => r2(e3.target.value), maxLength: 120, required: true, "data-testid": `save-name` })] }), (0, K.jsxs)(`label`, { children: [`Private note (stays in this browser)`, (0, K.jsx)(`textarea`, { value: i2, onChange: (e3) => a2(e3.target.value), maxLength: 2e3, rows: 2, "data-testid": `save-note` })] }), (0, K.jsx)(`p`, { className: `hint`, children: o2 ? `Saved kits live in this browser only. They do not sync to other devices.` : `This browser is not allowing storage, so the kit will last for this visit only.` }), (0, K.jsxs)(`div`, { className: `row`, children: [(0, K.jsx)(`button`, { type: `submit`, className: `btn btn--primary`, "data-testid": `save-confirm`, children: `Save kit` }), (0, K.jsx)(`button`, { type: `button`, className: `btn`, onClick: t2, children: `Cancel` })] })] });
}
function we() {
  let e2 = H((e3) => e3.toasts);
  return (0, K.jsx)(`div`, { className: `toasts`, "aria-live": `polite`, children: e2.map((e3) => (0, K.jsx)(`p`, { className: `toast${e3.tone === `error` ? ` toast--error` : ``}`, "data-testid": `toast`, children: e3.text }, e3.id)) });
}
var Q = 0.8;
function Te() {
  let e2 = H((e3) => e3.bodyId), t2 = H((e3) => e3.lensId), n2 = (e3, t3) => {
    let n3 = H.getState();
    e3 === `body` ? n3.setKit(n3.bodyId === t3 ? null : t3, n3.lensId) : n3.setKit(n3.bodyId, n3.lensId === t3 ? null : t3);
  };
  return (0, K.jsxs)(K.Fragment, { children: [(0, K.jsx)(`p`, { className: `hint`, children: `Choose a camera and lens. Select either again to put it back.` }), (0, K.jsx)(`h2`, { className: `panel-h`, children: `Bodies` }), (0, K.jsx)(`ul`, { className: `tray`, "data-testid": `tray-bodies`, children: k.map((t3) => (0, K.jsx)(`li`, { children: (0, K.jsxs)(`button`, { type: `button`, className: `tray-item`, "aria-pressed": e2 === t3.id, onClick: () => n2(`body`, t3.id), "data-testid": `pick-${t3.id}`, children: [(0, K.jsx)(b, { kind: `body`, id: t3.id, scale: Q }), (0, K.jsx)(`span`, { className: `tray-name`, children: N(t3.id) })] }) }, t3.id)) }), (0, K.jsx)(`h2`, { className: `panel-h`, children: `Lenses` }), (0, K.jsx)(`ul`, { className: `tray`, "data-testid": `tray-lenses`, children: E.map((e3) => (0, K.jsx)(`li`, { children: (0, K.jsxs)(`button`, { type: `button`, className: `tray-item`, "aria-pressed": t2 === e3.id, onClick: () => n2(`lens`, e3.id), "data-testid": `pick-${e3.id}`, children: [(0, K.jsx)(b, { kind: `lens`, id: e3.id, scale: Q }), (0, K.jsx)(`span`, { className: `tray-name`, children: N(e3.id) })] }) }, e3.id)) })] });
}
function Ee() {
  let e2 = H((e3) => e3.status), t2 = H((e3) => e3.ring), n2 = A(e2?.displayed.lensId), r2 = (0, G.useMemo)(() => n2 ? a(n2.id) : null, [n2]), o2 = n2 ? d(n2.id)?.rig : void 0;
  if (!n2 || !r2 || !o2) return (0, K.jsx)(`p`, { className: `empty`, children: `Choose a lens to work its focus and aperture rings.` });
  let l2 = c(r2.minFocusM).map((e3) => ({ pos: C(r2.focalMm, e3, r2.minFocusM) * 1e3, label: Number.isFinite(e3) ? String(Number(e3.toFixed(2))) : `\u221E` })), f2 = u(t2.focusDistanceM), p2 = r2.stops[t2.apertureIndex] ?? r2.stops[0], m2 = (e3) => {
    let t3 = U();
    t3 && (t3.setFocusDistance(s(r2.focalMm, e3 / 1e3, r2.minFocusM)), H.setState({ ring: t3.getRingState() }));
  }, h2 = (e3) => {
    let t3 = U();
    t3 && (t3.setApertureIndex(e3), H.setState({ ring: t3.getRingState() }));
  }, g2 = o2.hood.removable ? t2.hood ? `Remove hood` : `Attach hood` : t2.hood ? `Retract hood` : `Extend hood`, _2 = /half/i.test(n2.aperture.value?.clickStops ?? ``);
  return (0, K.jsxs)(K.Fragment, { children: [(0, K.jsxs)(`p`, { className: `hint`, children: [`Turn a ring here, or switch dragging to `, (0, K.jsx)(`b`, { children: `Rings` }), ` above the stage and turn it on the lens.`] }), (0, K.jsx)(q, { label: `Focus`, value: Math.round(t2.focusT * 1e3), max: 1e3, step: 1, pxPerUnit: 0.62, marks: l2, valueText: f2.metric === `\u221E` ? `Infinity` : `${f2.metric}, ${f2.imperial}`, onChange: m2, testId: `focus` }), (0, K.jsxs)(`div`, { className: `row`, children: [(0, K.jsx)(`button`, { type: `button`, className: `btn btn--small`, onClick: () => m2(0), children: `Infinity` }), (0, K.jsxs)(`button`, { type: `button`, className: `btn btn--small`, onClick: () => m2(1e3), children: [`Closest, `, r2.minFocusM, ` m`] })] }), (0, K.jsx)(q, { label: `Aperture`, value: t2.apertureIndex, max: r2.stops.length - 1, step: 1, pxPerUnit: 40, marks: r2.stops.map((e3, t3) => ({ pos: t3, label: e3.full ? String(Number.isInteger(e3.f) ? e3.f : e3.f < 1 ? e3.f.toFixed(2) : e3.f) : void 0, minor: !e3.full })), valueText: i(p2.f), onChange: h2, testId: `aperture` }), (0, K.jsxs)(`div`, { className: `row`, children: [(0, K.jsx)(`button`, { type: `button`, className: `btn btn--small`, onClick: () => h2(t2.apertureIndex - 1), disabled: t2.apertureIndex <= 0, children: `Open up` }), (0, K.jsx)(`button`, { type: `button`, className: `btn btn--small`, onClick: () => h2(t2.apertureIndex + 1), disabled: t2.apertureIndex >= r2.stops.length - 1, children: `Stop down` })] }), o2.hood.type !== `unknown` && (0, K.jsxs)(`div`, { className: `row row--between`, children: [(0, K.jsxs)(`span`, { children: [`Hood `, (0, K.jsxs)(`span`, { className: `soft`, children: [`(`, o2.hood.type, `)`] })] }), (0, K.jsx)(`button`, { type: `button`, className: `btn btn--small`, "aria-pressed": t2.hood, onClick: () => {
    let e3 = U();
    e3 && (e3.setHood(!t2.hood), H.setState({ ring: e3.getRingState() }));
  }, "data-testid": `hood-toggle`, children: g2 })] }), (0, K.jsxs)(`dl`, { className: `facts facts--notes`, children: [(0, K.jsx)(`dt`, { children: `What is sourced` }), (0, K.jsxs)(`dd`, { children: [`Focus range, infinity to `, r2.minFocusM, ` m, and aperture range, `, i(r2.maxAperture), ` to `, i(r2.stops[r2.stops.length - 1].f), _2 ? `, in half-stop clicks` : ``, `. `, (0, K.jsx)(R, { ids: [...n2.focus.sources, ...n2.aperture.sources] })] }), (0, K.jsx)(`dt`, { children: `What is illustrative` }), (0, K.jsxs)(`dd`, { children: [`How far each ring turns, which way, and the engraved distance marks.`, ` `, _2 ? `` : `The click increment for this lens is not sourced, so only full stops are offered. `, r2.barrelTravel ? `A source reports that this lens lengthens slightly as it focuses closer; the amount shown is a first-order estimate.` : `Whether the barrel lengthens on focusing is not documented for this lens, so only the ring moves.`, ` `, `The iris opening behind the front glass is a simplified drawing.`] })] })] });
}
function $({ label: e2, value: t2, min: n2, max: r2, step: i2, onChange: a2, format: o2, testId: s2 }) {
  return (0, K.jsxs)(`label`, { className: `slider`, children: [(0, K.jsxs)(`span`, { className: `slider-head`, children: [(0, K.jsx)(`span`, { children: e2 }), (0, K.jsx)(`output`, { children: o2(t2) })] }), (0, K.jsx)(`input`, { type: `range`, min: n2, max: r2, step: i2, value: t2, "aria-valuetext": o2(t2), onChange: (e3) => a2(Number(e3.target.value)), "data-testid": s2 })] });
}
function De() {
  let e2 = H((e3) => e3.lighting), t2 = m((e3) => e3.env), n2 = H.getState().setLighting, r2 = (e3) => `${Math.round(e3)}\xB0`;
  return (0, K.jsxs)(K.Fragment, { children: [(0, K.jsxs)(`fieldset`, { className: `field`, children: [(0, K.jsx)(`legend`, { children: `Studio` }), (0, K.jsxs)(`div`, { className: `segrow`, role: `radiogroup`, "aria-label": `Studio`, children: [(0, K.jsx)(`button`, { type: `button`, role: `radio`, "aria-checked": t2 === `dark`, className: `seg`, onClick: () => m.getState().setEnv(`dark`), "data-testid": `env-dark`, children: `Dark Studio` }), (0, K.jsx)(`button`, { type: `button`, role: `radio`, "aria-checked": t2 === `light`, className: `seg`, onClick: () => m.getState().setEnv(`light`), "data-testid": `env-light`, children: `Light Gallery` })] })] }), (0, K.jsxs)(`fieldset`, { className: `field`, children: [(0, K.jsx)(`legend`, { children: `Reflection strip` }), (0, K.jsxs)(`p`, { className: `hint`, children: [`A narrow light that travels across metal, glass and covering. Slide it here, or switch dragging to `, (0, K.jsx)(`b`, { children: `Light` }), ` above the stage.`] }), (0, K.jsx)($, { label: `Position`, value: e2.stripAzimuth, min: -180, max: 180, step: 1, onChange: (e3) => n2({ stripAzimuth: e3 }), format: r2, testId: `strip-azimuth` }), (0, K.jsx)($, { label: `Height`, value: e2.stripHeight, min: -1, max: 1, step: 0.02, onChange: (e3) => n2({ stripHeight: e3 }), format: (e3) => e3 > 0.05 ? `High` : e3 < -0.05 ? `Low` : `Level` }), (0, K.jsxs)(`label`, { className: `check`, children: [(0, K.jsx)(`input`, { type: `checkbox`, checked: e2.stripOn, onChange: (e3) => n2({ stripOn: e3.target.checked }) }), ` Strip on`] })] }), (0, K.jsxs)(`fieldset`, { className: `field`, children: [(0, K.jsx)(`legend`, { children: `Key light` }), (0, K.jsx)($, { label: `Direction`, value: e2.keyAzimuth, min: -180, max: 180, step: 1, onChange: (e3) => n2({ keyAzimuth: e3 }), format: r2, testId: `key-azimuth` }), (0, K.jsx)($, { label: `Height`, value: e2.keyElevation, min: 0, max: 80, step: 1, onChange: (e3) => n2({ keyElevation: e3 }), format: r2 }), (0, K.jsx)($, { label: `Brightness`, value: e2.intensity, min: 0.4, max: 1.8, step: 0.02, onChange: (e3) => n2({ intensity: e3 }), format: (e3) => `${Math.round(e3 * 100)}%`, testId: `intensity` })] })] });
}
var Oe = { front: `Front`, rear: `Rear`, top: `Top`, base: `Base`, left: `Left`, right: `Right`, "three-quarter": `Three-quarter` };
function ke() {
  let e2 = H((e3) => e3.status), t2 = H((e3) => e3.turntable), n2 = H((e3) => e3.detail), r2 = H((e3) => e3.markers), i2 = m((e3) => e3.sound), a2 = te(e2?.displayed.bodyId ?? null, e2?.displayed.lensId ?? null), o2 = m((e3) => e3.reducedMotion), s2 = !!(e2?.displayed.bodyId && e2.displayed.lensId), c2 = e2?.isolation ?? `kit`;
  return (0, K.jsxs)(K.Fragment, { children: [(0, K.jsxs)(`fieldset`, { className: `field`, children: [(0, K.jsx)(`legend`, { children: `Look from` }), (0, K.jsx)(`div`, { className: `chips`, children: Object.keys(le).map((e3) => (0, K.jsx)(`button`, { type: `button`, className: `btn btn--small`, onClick: () => U()?.setPreset(e3), "data-testid": `preset-${e3}`, children: Oe[e3] }, e3)) })] }), (0, K.jsxs)(`fieldset`, { className: `field`, children: [(0, K.jsx)(`legend`, { children: `Show` }), (0, K.jsx)(`div`, { className: `segrow`, role: `radiogroup`, "aria-label": `Show`, children: [[`kit`, `Both`], [`body`, `Body only`], [`lens`, `Lens only`]].map(([e3, t3]) => (0, K.jsx)(`button`, { type: `button`, role: `radio`, "aria-checked": c2 === e3, disabled: e3 !== `kit` && !s2, className: `seg`, onClick: () => U()?.setIsolation(e3), "data-testid": `show-${e3}`, children: t3 }, e3)) }), (0, K.jsx)(`p`, { className: `hint`, children: `With both shown, \u201CRemove lens\u201D gives the separated view of body, lens and hood.` })] }), (0, K.jsxs)(`fieldset`, { className: `field`, children: [(0, K.jsx)(`legend`, { children: `Inspection` }), (0, K.jsxs)(`label`, { className: `check`, children: [(0, K.jsx)(`input`, { type: `checkbox`, checked: n2, onChange: (e3) => H.setState({ detail: e3.target.checked }), "data-testid": `detail-toggle` }), ` Close inspection: finer detail and nearer zoom`] }), (0, K.jsxs)(`label`, { className: `check`, children: [(0, K.jsx)(`input`, { type: `checkbox`, checked: r2, onChange: (e3) => H.setState({ markers: e3.target.checked, activeMarker: null }), "data-testid": `markers-toggle` }), ` Numbered markers on the equipment`] }), (0, K.jsxs)(`label`, { className: `check`, children: [(0, K.jsx)(`input`, { type: `checkbox`, checked: t2, disabled: o2, onChange: (e3) => H.setState({ turntable: e3.target.checked }), "data-testid": `turntable-toggle` }), ` Turntable: stops as soon as you touch the stage`] })] }), (0, K.jsxs)(`fieldset`, { className: `field`, children: [(0, K.jsx)(`legend`, { children: `Sound and motion` }), (0, K.jsxs)(`label`, { className: `check`, children: [(0, K.jsx)(`input`, { type: `checkbox`, checked: i2 && a2.library > 0, disabled: a2.library === 0, "aria-describedby": `sound-status`, onChange: (e3) => {
    let t3 = e3.target.checked ? Y.enable() : (Y.disable(), false);
    m.getState().setSound(t3), e3.target.checked && !t3 && H.getState().toast(`This browser would not start audio.`, `error`);
  }, "data-testid": `sound-toggle` }), ` `, `Recorded camera sounds`] }), (0, K.jsxs)(`p`, { className: `hint`, id: `sound-status`, "data-testid": `sound-status`, children: [a2.library === 0 ? `No recording exists yet of what the workbench does: fitting a lens, turning its aperture ring, moving its hood. The switch stays off until one does. The shutter and the winding of some bodies can be heard in the boutique and on the Sound page.` : a2.audible === 0 ? `No recording is approved for this exact camera and lens, so every action here is silent.` : `${a2.audible} of the ${a2.shown.length} actions shown for this camera and lens have an approved recording. The rest are silent.`, ` `, V.soundRule] }), (0, K.jsxs)(`label`, { className: `check`, children: [(0, K.jsx)(`input`, { type: `checkbox`, checked: o2, onChange: (e3) => m.getState().setReducedMotion(e3.target.checked), "data-testid": `reduced-toggle` }), ` Reduce motion: changes happen at once`] })] })] });
}
function Ae(e2, t2) {
  let n2 = [e2, t2].some((e3) => d(e3)?.class === `supplied`), r2 = [e2, t2].some((e3) => d(e3)?.class === `stand-in`);
  return n2 && r2 ? `On the supplied model a marker sits on the modelled part where the model has one, and otherwise on the general area. On the stand-in it shows the general area only.` : n2 ? `A marker sits on the modelled part where the model has one, and otherwise on the general area.` : `On stand-ins a marker shows the general area, not a modelled part.`;
}
function je({ bodyId: e2, lensId: t2 }) {
  let n2 = [e2, t2].map((e3) => d(e3)).filter((e3) => e3?.class === `supplied`);
  return (0, K.jsxs)(K.Fragment, { children: [(0, K.jsx)(`h2`, { className: `panel-h`, children: `The 3D model` }), (0, K.jsx)(re, { className: `model-note` }), (0, K.jsx)(z, { itemId: e2 ?? void 0, className: `model-note` }), (0, K.jsx)(z, { itemId: t2 ?? void 0, className: `model-note` }), n2.map((e3) => {
    let t3 = _(e3.id), n3 = e3.supplied;
    return t3 ? (0, K.jsxs)(`div`, { className: `model-note`, "data-testid": `model-note-${e3.id}`, children: [(0, K.jsxs)(`p`, { children: [`The `, e3.kind, ` is an artist\u2019s model, `, (0, K.jsxs)(`a`, { href: T(`/models/${t3.id}`), children: [`\u201C`, t3.title, `\u201D by `, t3.creator] }), `, imported and adapted. It is not accepted as this exact variant.`] }), (0, K.jsx)(`ul`, { className: `plain`, children: n3.gaps.slice(1, 4).map((e4, t4) => (0, K.jsx)(`li`, { children: e4 }, t4)) }), n3.partnerId && (0, K.jsx)(`p`, { children: (0, K.jsx)(`a`, { href: T(`/models/${t3.id}`), children: `See it as supplied, with the lens its creator gave it` }) })] }, e3.id) : null;
  })] });
}
function Me() {
  let e2 = H((e3) => e3.status), t2 = H((e3) => e3.activeMarker), n2 = H((e3) => e3.markers), r2 = H((e3) => e3.viewerFailed), i2 = H((e3) => e3.bodyId), a2 = H((e3) => e3.lensId), o2 = i2, s2 = a2, c2 = o2 && s2 ? S(o2, s2) : null, l2 = (0, G.useMemo)(() => J(o2, s2), [o2, s2]);
  return !o2 && !s2 ? (0, K.jsx)(`p`, { className: `empty`, children: `Choose equipment to see how it works together.` }) : (0, K.jsxs)(K.Fragment, { children: [c2 && (0, K.jsxs)(K.Fragment, { children: [(0, K.jsx)(`h2`, { className: `panel-h`, children: `Together` }), (0, K.jsx)(`p`, { className: `lede`, children: c2.overall.headline }), (0, K.jsx)(`ul`, { className: `caps`, children: x.map((e3) => c2.capabilities[e3]).map((e3) => (0, K.jsxs)(`li`, { children: [(0, K.jsxs)(`span`, { className: `caps-head`, children: [(0, K.jsx)(`span`, { children: y[e3.key] }), (0, K.jsx)(F, { state: e3.state })] }), (0, K.jsxs)(`span`, { className: `caps-text`, children: [e3.summary, ` `, (0, K.jsx)(R, { ids: e3.sources }), (e3.state === `verified` || e3.state === `limited`) && e3.strength !== `manufacturer` && (0, K.jsx)(`span`, { className: `tag tag--inline`, title: v[e3.strength], "data-testid": `strength-${e3.key}`, children: e3.strength === `derived` ? `derived` : e3.strength === `reference` ? `reference, not a Leica document` : `community source` })] })] }, e3.key)) }), (0, K.jsx)(`p`, { children: (0, K.jsx)(`a`, { href: T(`/compatibility`, { b: o2, l: s2 }), children: `Full detail for this pair` }) })] }), !c2 && (0, K.jsxs)(`p`, { className: `hint`, children: [`Add `, o2 ? `a lens` : `a body`, ` to see compatibility for the pair.`] }), (0, K.jsx)("h2", { className: "panel-h", children: "Open study notes" }), [o2, s2].filter(Boolean).map((id) => (0, K.jsx)("p", { children: (0, K.jsx)("a", { href: T("/models/study-" + (id === "summilux-m-50-asph-2004" ? "summilux-50" : id) + "-exterior"), children: N(id) }) }, id))] });
}
export { _e as Workbench };
