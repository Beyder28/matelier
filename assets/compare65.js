// compare65/stage.js
var angles = { "three-quarter": [-0.49, 0.24], front: [0, 0], rear: [Math.PI, 0], top: [Math.PI, Math.PI / 2], base: [0, -Math.PI / 2], left: [-Math.PI / 2, 0], right: [Math.PI / 2, 0] };
var clamp = (v, min, max) => Math.min(max, Math.max(min, v));
var mix = (a, b, t) => a + (b - a) * t;
function stage(surface, studio, show, loaded) {
  const { T } = studio, canvas = surface.querySelector("canvas"), scene = new T.Scene();
  const gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  const probe = studio.light(gl, scene);
  gl.autoClear = false;
  const pc = new T.PerspectiveCamera(30, 1, 2e-3, 2), oc = new T.OrthographicCamera(-1, 1, 1, -1, 2e-3, 2);
  const v = (...x) => new T.Vector3(...x), q = new T.Quaternion();
  const state = { yaw: -0.49, pitch: 0.24, z: 1, x: 0, y: 0 };
  let frame, anim, split = 0.5, tool = "rotate", options = {}, models = [], ready = false, dead = false, lost = false, generation = 0;
  let w = 1, h = 1, currentView = "three-quarter", moving = false;
  const pool = /* @__PURE__ */ new Map(), abort = new AbortController(), pointers = /* @__PURE__ */ new Map();
  const on = (obj, ev, fn, opt) => obj.addEventListener(ev, fn, { ...opt, signal: abort.signal });
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const free = (m) => {
    if (!m) return;
    scene.remove(m.group);
    const materials = /* @__PURE__ */ new Set(), textures = /* @__PURE__ */ new Set(), geoms = /* @__PURE__ */ new Set();
    m.group.traverse((o) => {
      if (o.isMesh) {
        geoms.add(o.geometry);
        materials.add(o.material);
      }
    });
    for (const mat of materials) {
      for (const t of Object.values(mat)) if (t?.isTexture) textures.add(t);
      mat.dispose();
    }
    for (const t of textures) {
      t.dispose();
      t.image?.close?.();
    }
    for (const g of geoms) g.dispose();
  };
  function retire(item) {
    item.controller.abort();
    free(item.model);
  }
  function acquire(id, lod) {
    const key2 = id + "/" + lod;
    if (!pool.has(key2)) {
      const controller = new AbortController(), item = { controller };
      const signal = controller.signal;
      item.job = studio.reader({ signal }, lod)(id).then((m) => {
        if (signal.aborted) {
          free(m);
          throw new Error("Changed selection");
        }
        item.model = m;
        m.group.visible = false;
        scene.add(m.group);
        m.group.updateMatrixWorld(true);
        const root = m.group.getObjectByName(m.body ? "mount_anchor" : "lens_root");
        if (!root || root.getWorldPosition(v()).length() > 1e-6) throw Error("Check mount origin");
        m.bounds = new T.Box3();
        m.group.visible = true;
        m.group.traverseVisible((o) => {
          if (!o.isMesh) return;
          const g = o.geometry;
          const a = g.attributes.position, pt = v();
          for (let j = 0; j < (g.index?.count ?? a.count); j++) {
            pt.fromBufferAttribute(a, g.index ? g.index.getX(j) : j).applyMatrix4(o.matrixWorld);
            m.bounds.expandByPoint(pt);
          }
        });
        m.group.visible = false;
        return m;
      });
      pool.set(key2, item);
    }
    return pool.get(key2).job;
  }
  function load(ids, lod, retry = false) {
    const token = ++generation, needed = new Set(ids.flat().map((k) => k + "/" + lod));
    ready = false;
    surface.dataset.ready = "no";
    loaded({ pending: true });
    for (const [key2, item] of pool) if (retry || !needed.has(key2)) {
      retire(item);
      pool.delete(key2);
    }
    gl.setScissorTest(false);
    gl.clear();
    Promise.all(ids.map((list) => Promise.all(list.map((k) => acquire(k, lod))))).then((groups) => {
      if (token !== generation || dead) return;
      models = groups.map((group) => {
        const box = new T.Box3();
        group.forEach((m) => box.union(m.bounds));
        return { group, box };
      });
      const shared = models[0].box.clone().union(models[1].box);
      for (const m of models) m.shared = shared;
      surface.dataset.left = ids[0].join("+");
      surface.dataset.right = ids[1].join("+");
      ready = true;
      loaded({ fallback: groups.flat().some((m) => m.rig.loaded !== lod) });
      paint();
    }).catch((e) => {
      if (token !== generation || dead) return;
      ready = false;
      loaded({ error: e.message });
    });
  }
  function draw() {
    if (!frame && !dead && !lost) frame = requestAnimationFrame(paint);
  }
  function resize() {
    const W = surface.clientWidth, H = surface.clientHeight;
    if (!W || !H) return;
    if (w > 1) {
      state.x *= W / w;
      state.y *= H / h;
    }
    w = W;
    h = H;
    const res = Math.min(devicePixelRatio || 1, 2.4, Math.sqrt(445e4 / (w * h)));
    gl.setPixelRatio(res);
    gl.setSize(w, h, false);
    draw();
  }
  function paint(now = performance.now()) {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (dead || lost || !ready || w < 2 || h < 2) return;
    if (anim) {
      const t = clamp((now - anim.start) / 310, 0, 1);
      for (const k of Object.keys(state)) state[k] = mix(anim.from[k], anim.to[k], t * t * (3 - 2 * t));
      if (t < 1) draw();
      else anim = null;
    }
    const { yaw, pitch, x, y, z } = state;
    q.setFromEuler(new T.Euler(-pitch, yaw, 0, "YXZ"));
    const inv = q.clone().invert(), distance = 0.52, cam = options.persp ? pc : oc;
    const W = options.wipe ? w : w / 2, H = h, half = w / 2;
    const scales = [];
    gl.setScissorTest(false);
    gl.clear();
    gl.setScissorTest(true);
    for (let i = 0; i < 2; i++) {
      const obj = models[i], b = options.fit && !options.wipe ? obj.box : obj.shared;
      const center = b.getCenter(v()), size = b.getSize(v());
      let spanX = 0, spanY = 0;
      for (const X of [-1, 1]) for (const Y of [-1, 1]) for (const Z of [-1, 1]) {
        const pt = v(size.x * X, size.y * Y, size.z * Z).multiplyScalar(0.5).applyQuaternion(inv);
        const factor = options.persp ? distance / (distance - pt.z) : 1;
        spanX = Math.max(spanX, Math.abs(pt.x) * 2 * factor);
        spanY = Math.max(spanY, Math.abs(pt.y) * 2 * factor);
      }
      const units = Math.max(spanX / (W * 0.924), spanY / (H * 0.9), size.x / (W * 0.956), size.y / (H * 0.932)) / z;
      const ppm = 1e-3 / units;
      scales.push(ppm);
      cam.clearViewOffset();
      if (options.persp) {
        pc.fov = 2 * Math.atan(units * H / (2 * distance)) * 180 / Math.PI;
        pc.aspect = W / H;
      } else {
        oc.left = -units * W / 2;
        oc.right = -oc.left;
        oc.top = units * H / 2;
        oc.bottom = -oc.top;
      }
      cam.setViewOffset(W, H, -x, -y, W, H);
      cam.quaternion.copy(q);
      cam.position.set(0, 0, distance).applyQuaternion(q).add(center);
      cam.updateProjectionMatrix();
      cam.updateMatrixWorld();
      const stop2 = options.wipe ? Math.round(split * w) : half;
      const x0 = i ? stop2 : 0;
      gl.setViewport(options.wipe ? 0 : W * i, 0, W, H);
      gl.setScissor(x0, 0, i ? w - stop2 : stop2, H);
      for (const m of obj.group) m.group.visible = true;
      gl.render(scene, cam);
      for (const m of obj.group) m.group.visible = false;
    }
    gl.setScissorTest(false);
    Object.assign(surface.dataset, { ready: "yes", yaw: yaw.toFixed(5), pitch: pitch.toFixed(5), zoom: z.toFixed(5), leftScale: scales[0].toFixed(5), rightScale: scales[1].toFixed(5) });
    surface.style.setProperty("--cx-zoom", z);
    show({ zoom: z, view: currentView, ppm: scales[0], panX: x, panY: y });
  }
  function stop() {
    anim = null;
  }
  function setView(key2, reset = false) {
    const a = angles[key2] || angles["three-quarter"];
    const diff = a[0] - state.yaw;
    currentView = key2;
    const to = { yaw: state.yaw + Math.atan2(Math.sin(diff), Math.cos(diff)), pitch: a[1], z: reset ? 1 : state.z, x: reset ? 0 : state.x, y: reset ? 0 : state.y };
    if (reduced.matches) {
      stop();
      Object.assign(state, to);
    } else anim = { from: { ...state }, to, start: performance.now() };
    draw();
  }
  function constrain() {
    const W = options.wipe ? w : w * 0.5;
    const lim = Math.max(0.105, (state.z - 1) / 2 + 0.12);
    state.x = clamp(state.x, -W * lim, W * lim);
    state.y = clamp(state.y, -h * lim, h * lim);
  }
  function coords(e) {
    const r = surface.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }
  function anchor([x, y]) {
    return [x - (options.wipe ? w * 0.5 : x < w * 0.5 ? w * 0.25 : w * 0.75), y - h * 0.5];
  }
  function zoom(n, focus = [0, 0], dx = 0, dy = 0) {
    stop();
    const z = clamp(n, 0.65, 9), r = z / state.z;
    state.x = focus[0] + (state.x - focus[0]) * r + dx;
    state.y = focus[1] + (state.y - focus[1]) * r + dy;
    state.z = z;
    constrain();
    draw();
  }
  function move(x, y, pan) {
    if (!x && !y) return;
    stop();
    if (pan) {
      state.x += x;
      state.y += y;
      constrain();
    } else {
      const s = 3.55 / Math.max(195, Math.min(w * (options.wipe ? 1 : 0.5), h * 1.3)) / Math.sqrt(state.z);
      state.yaw -= x * s;
      state.pitch = clamp(state.pitch + y * s, -Math.PI / 2, Math.PI / 2);
      currentView = "";
    }
    draw();
  }
  const span = () => {
    const [a, b] = [...pointers.values()];
    return { mid: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], len: Math.max(5, Math.hypot(a[0] - b[0], a[1] - b[1])) };
  };
  let safari = null;
  on(canvas, "pointerdown", (e) => {
    if (pointers.size >= 2 || !ready) return;
    stop();
    pointers.set(e.pointerId, coords(e));
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
    }
    moving = e.button === 1 || e.button === 2 || e.shiftKey;
    canvas.focus({ preventScroll: true });
    canvas.classList.add("dragging");
  });
  on(canvas, "pointermove", (e) => {
    const old = pointers.get(e.pointerId);
    if (!old) return;
    const p = coords(e), before = pointers.size === 2 ? span() : null;
    pointers.set(e.pointerId, p);
    if (before) {
      const next = span();
      zoom(state.z * next.len / before.len, anchor(before.mid), next.mid[0] - before.mid[0], next.mid[1] - before.mid[1]);
    } else move(p[0] - old[0], p[1] - old[1], moving || tool === "pan" || e.shiftKey);
  });
  function end(e) {
    pointers.delete(e.pointerId);
    if (!pointers.size) canvas.classList.remove("dragging");
  }
  for (const ev of ["pointerup", "lostpointercapture", "pointercancel"]) on(canvas, ev, end);
  on(window, "blur", () => {
    safari = null;
    pointers.clear();
    canvas.classList.remove("dragging");
  });
  on(canvas, "contextmenu", (e) => e.preventDefault());
  on(canvas, "wheel", (e) => {
    e.preventDefault();
    if (safari || pointers.size > 1) return;
    const d = clamp(e.deltaY * (e.deltaMode ? 15 : 1), -180, 180);
    zoom(state.z * Math.exp(-d * (e.ctrlKey ? 9e-3 : 26e-4)), anchor(coords(e)));
  }, { passive: false });
  for (const ev of ["gesturestart", "gesturechange", "gestureend"]) on(canvas, ev, (e) => {
    e.preventDefault();
    if (ev === "gesturestart") safari = { z: state.z, point: anchor(coords(e)) };
    if (ev === "gesturechange" && safari && pointers.size < 2 && e.scale > 0) zoom(safari.z * e.scale, safari.point);
    if (ev === "gestureend") safari = null;
  }, { passive: false });
  on(canvas, "dblclick", (e) => zoom(state.z > 1.25 ? 1 : 2.4, anchor(coords(e))));
  on(canvas, "keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const delta = { ArrowLeft: [-26, 0], ArrowRight: [26, 0], ArrowUp: [0, -26], ArrowDown: [0, 26] }[e.key];
    if (delta) move(...delta, e.shiftKey || tool === "pan");
    else if (["+", "=", "-", "_"].includes(e.key)) zoom(state.z * ("+-".indexOf(e.key) === 1 || e.key === "_" ? 0.8 : 1.25));
    else if (e.key === "0") setView("three-quarter", true);
    else return;
    e.preventDefault();
  });
  on(canvas, "webglcontextlost", (e) => {
    e.preventDefault();
    lost = true;
    loaded({ error: "The graphics context was interrupted." });
  });
  on(canvas, "webglcontextrestored", () => {
    lost = false;
    loaded({});
    resize();
  });
  const resizer = new ResizeObserver(resize);
  resizer.observe(surface);
  resize();
  return {
    load,
    setView,
    zoomBy: (k) => zoom(k * state.z),
    reset: () => setView("three-quarter", true),
    sync(next) {
      if (!!options.wipe !== !!next.wipe) {
        state.x *= next.wipe ? 2 : 0.5;
        stop();
      }
      options = next;
      tool = next.tool;
      split = next.split;
      draw();
    },
    dispose() {
      dead = true;
      generation++;
      abort.abort();
      resizer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      for (const m of pool.values()) retire(m);
      pool.clear();
      probe.dispose();
      gl.dispose();
      gl.forceContextLoss();
    }
  };
}

// compare65/specs.jsx
var tags = ["A", "B"];
var number = (n) => Number(n.toFixed(2));
var numeric = Number.isFinite;
var val = (v, unit = "") => numeric(v) ? number(v) + (unit === "\xD7" ? unit : unit ? " " + unit : "") : null;
var kitName = (side) => [side.body?.short, side.lens?.short].filter(Boolean).join(" + ") || "No selection";
var statusLabel = { verified: "Verified", partial: "Partly verified", limited: "Limited", incompatible: "Incompatible", unverified: "Unverified" };
var frames = (finder) => finder.framelineSets.length ? finder.framelineSets.map((group) => group.join(" + ")).join("  /  ") + " mm" : "Electronic viewfinder";
var icons = {
  width: "M3 6v12M21 6v12M3 12h18M6 9l-3 3 3 3m12-6 3 3-3 3",
  height: "M6 3h12M6 21h12M12 3v18M9 6l3-3 3 3m-6 12 3 3 3-3",
  finder: "M3 9V5h5m8 0h5v4m0 6v4h-5m-8 0H3v-4m5-3h8m-4-3v6",
  length: "M4 6v12h13V6H4zm13 2h3v8h-3m-9-10v12m5-12v12",
  focal: "M21 4 3 12l18 8m-1-8H3m13-5.75q2.75 5.75 0 11.5",
  focus: "M3 8V5m0 7h18m0 4v3M6 5v4m3-4v2m3-2v4m3-4v2m3-2v4M3 17h10m-2-2 2 2-2 2",
  elements: "M4 4q-2 8 0 16 5-8 0-16Zm5 1q3 7 0 14h4q-2-7 0-14Zm8 1q5 6 0 12h4V6Z",
  angle: "M21 3 3 12l18 9M14 6.5Q17 12 14 17.5M3 12h18"
};
var bodyMeasures = [
  ["width", "Body width", "dimensions", (d) => d.widthMm, "mm"],
  ["height", "Body height", "dimensions", (d) => d.heightMm, "mm"],
  ["width", "Body depth", "dimensions", (d) => d.depthMm, "mm"],
  ["finder", "Finder magnification", "finder", (f) => f.magnification, "\xD7"]
];
var lensMeasures = [
  ["focal", "Focal length", null, (_, lens) => lens.focalLengthMm, "mm"],
  ["length", "Lens length", "dimensions", (d) => d.lengthToFlangeMm, "mm"],
  ["focus", "Closest focus", "focus", (f) => f.minFocusM, "m"],
  ["elements", "Glass elements", "optics", (f) => f.elements, ""],
  ["angle", "Horizontal view", "optics", (o) => o.angleOfViewDeg?.horizontal, "\xB0"]
];
var bodyRows = [
  ["Introduced", "years", (v) => v.from],
  ["Body width", "dimensions", (v) => val(v.widthMm, "mm")],
  ["Body height", "dimensions", (v) => val(v.heightMm, "mm")],
  ["Body depth", "dimensions", (v) => val(v.depthMm, "mm")],
  ["Medium", "medium", (v) => v.type + (v.megapixels ? " \xB7 " + v.megapixels + " MP" : "")],
  ["Image area", "medium", (v) => v.sensorSizeMm?.join(" \xD7 ") + " mm"],
  ["Finder magnification", "finder", (v) => val(v.magnification, "\xD7")],
  ["Frame lines", "finder", frames],
  ["Live View", "liveView", (v) => v.available ? "Yes" : "No"],
  ["Body weight", "weight", (v) => val(v.grams, "g")]
];
var lensRows = [
  ["Introduced", "years", (v) => v.from],
  ["Focal length", "optics", (_, l) => val(l.focalLengthMm, "mm")],
  ["Aperture", "aperture", (v) => "\u0192/" + v.max + " \u2013 \u0192/" + v.min],
  ["Closest focus", "focus", (v) => val(v.minFocusM, "m")],
  ["Lens length", "dimensions", (v) => val(v.lengthToFlangeMm, "mm")],
  ["Listed diameter", "dimensions", (v) => val(v.maxDiameterMm, "mm")],
  ["Elements / groups", "optics", (v) => v.elements + " / " + v.groups],
  ["Aperture blades", "aperture", (v) => v.blades],
  ["Horizontal view\xB9", "optics", (v) => numeric(v.angleOfViewDeg?.horizontal) ? v.angleOfViewDeg.horizontal + "\xB0" : null],
  ["Filter", "filter", (v) => v],
  ["Hood", "hood", (v) => v.type],
  ["Lens weight", "weight", (v) => val(v.grams, "g")]
];
function chartRows(records, type, fields) {
  if (!records.every((r) => r[type])) return [];
  return fields.map(([icon, label, key2, read, unit]) => {
    const values = records.map((r) => read(r[type][key2]?.value, r[type]));
    return { icon, label, values, unit, low: records.map((r) => r[type][key2]?.confidence === "low") };
  }).filter((row) => row.values.every(numeric));
}
function makeRows(records, type, fields) {
  if (!records.some((r) => r[type])) return [];
  return fields.map(([name, key2, read]) => {
    const cells = records.map((r) => {
      const item = r[type];
      if (!item) return null;
      const fact = item[key2];
      const text = fact?.value == null ? null : read(fact.value, item);
      return { fact, text };
    });
    return { name, cells, diff: cells[0]?.text !== cells[1]?.text || cells[0]?.fact?.confidence !== cells[1]?.fact?.confidence };
  });
}
function makeSpecs(React, bodyById, lensById, pairAt, Refs) {
  function Meter({ row }) {
    const { label, icon, values, unit, low } = row;
    const largest = Math.max(...values);
    const fmt = (x) => unit === "\xB0" ? number(x) + "\xB0" : val(x, unit);
    const delta = number(Math.abs(values[0] - values[1]));
    return /* @__PURE__ */ React.createElement("div", { className: "cf-meter" }, /* @__PURE__ */ React.createElement("div", { className: "cf-label" }, /* @__PURE__ */ React.createElement("svg", { "aria-hidden": "true", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { d: icons[icon] })), /* @__PURE__ */ React.createElement("span", null, label), /* @__PURE__ */ React.createElement("small", { "aria-label": delta ? "Difference of " + fmt(delta) : "Same value" }, delta ? "\u0394 " + fmt(delta) : "Equal")), values.map((n, i) => /* @__PURE__ */ React.createElement("div", { className: "cf-read", key: i }, /* @__PURE__ */ React.createElement("span", null, tags[i]), /* @__PURE__ */ React.createElement("div", { className: "cf-rule", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("div", { style: { transform: "scaleX(" + n / largest + ")" } })), /* @__PURE__ */ React.createElement("b", null, fmt(n), low[i] && /* @__PURE__ */ React.createElement("sup", null, "\u2020")))));
  }
  function Group({ label, rows, differences }) {
    const list = differences ? rows.filter((r) => r.diff) : rows;
    if (!list.length) return null;
    return /* @__PURE__ */ React.createElement("tbody", null, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("th", { className: "cf-band", scope: "rowgroup", colSpan: 3 }, label)), list.map((row) => /* @__PURE__ */ React.createElement("tr", { key: row.name }, /* @__PURE__ */ React.createElement("th", { scope: "row" }, row.name), row.cells.map((cell, i) => /* @__PURE__ */ React.createElement("td", { key: i }, !cell ? "\u2014" : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", null, cell.text ?? "Not specified", cell.text != null && cell.fact?.confidence === "low" && /* @__PURE__ */ React.createElement("sup", null, "\u2020")), " ", !!cell.fact?.sources?.length && /* @__PURE__ */ React.createElement(Refs, { ids: cell.fact.sources, max: 2 })))))));
  }
  function Notes({ side, record, index }) {
    return /* @__PURE__ */ React.createElement("div", { className: "cf-notes" }, /* @__PURE__ */ React.createElement("b", null, tags[index], " \xB7 ", kitName(side)), ["body", "lens"].map((kind) => {
      const item = record[kind];
      if (!item) return null;
      return /* @__PURE__ */ React.createElement("div", { key: kind }, /* @__PURE__ */ React.createElement("a", { href: side[kind].href }, side[kind].name, " \u2197"), /* @__PURE__ */ React.createElement("p", null, item.weight.value?.basis, " ", /* @__PURE__ */ React.createElement(Refs, { ids: item.weight.sources, max: 4 })), item.id === "m-a-typ-127" && /* @__PURE__ */ React.createElement("p", null, "The early specification rounds the width to 138 mm. The study follows the later 138.6 mm drawing."), item.id === "summilux-m-35-steel-rim" && /* @__PURE__ */ React.createElement("p", null, "Leica lists 66.5 mm without the hood. The endpoints are unclear, so this figure does not set the barrel width in the study."));
    }));
  }
  return function Specs({ sides }) {
    const [differences, filter] = React.useState(false);
    const records = sides.map((s) => ({
      body: s.body && bodyById(s.body.id),
      lens: s.lens && lensById(s.lens.id),
      pair: s.body && s.lens && pairAt(s.body.id, s.lens.id)
    }));
    const bodies2 = makeRows(records, "body", bodyRows), lenses2 = makeRows(records, "lens", lensRows);
    const b = chartRows(records, "body", bodyMeasures), l = chartRows(records, "lens", lensMeasures);
    const choices = [b[2], l[1], b[3], l[0], b[1], l[2], b[0], l[3], l[4]].filter(Boolean);
    const charts = [...choices.filter((r) => r.values[0] !== r.values[1]), ...choices.filter((r) => r.values[0] === r.values[1])].slice(0, 3);
    const hasLow = [...bodies2, ...lenses2].some((r) => r.cells.some((c) => c?.fact?.confidence === "low" && c.text != null));
    const rowsDiffer = [...bodies2, ...lenses2].some((r) => r.diff);
    if (!bodies2.length && !lenses2.length) return null;
    return /* @__PURE__ */ React.createElement("section", { className: "cx-facts", "aria-label": "Specifications" }, /* @__PURE__ */ React.createElement("div", { className: "cf-heading" }, /* @__PURE__ */ React.createElement("h2", null, "At a glance"), records.some((r) => r.pair) && /* @__PURE__ */ React.createElement("div", { className: "cf-pairs" }, records.map(({ pair }, i) => pair && /* @__PURE__ */ React.createElement("a", { key: i, href: "#/compatibility?b=" + pair.bodyId + "&l=" + pair.lensId }, tags[i], " \xB7 ", statusLabel[pair.overall.state], " \u2197")))), records.map(({ pair }, i) => {
      const mount = pair?.capabilities.physical;
      return mount && mount.state !== "verified" && /* @__PURE__ */ React.createElement("p", { className: "cf-caution", key: i }, /* @__PURE__ */ React.createElement("b", null, tags[i], " \xB7 "), mount.details[0] || mount.summary, " ", /* @__PURE__ */ React.createElement(Refs, { ids: mount.deciding, max: 2 }));
    }), charts.length ? /* @__PURE__ */ React.createElement("div", { className: "cf-charts" }, charts.map((row) => /* @__PURE__ */ React.createElement(Meter, { row, key: row.label }))) : /* @__PURE__ */ React.createElement("div", { className: "cf-split" }, records.map(({ body, lens }, i) => /* @__PURE__ */ React.createElement("div", { key: i }, /* @__PURE__ */ React.createElement("b", null, tags[i], " \xB7 ", kitName(sides[i])), body && /* @__PURE__ */ React.createElement("p", null, body.medium.value.type, " \xB7 ", body.finder.value.magnification, "\xD7 finder"), lens && /* @__PURE__ */ React.createElement("p", null, lens.focalLengthMm, " mm \xB7 \u0192/", lens.maxAperture)))), /* @__PURE__ */ React.createElement("p", { className: "cf-caption" }, "Catalog figures", charts.length ? " \xB7 Each pair of bars starts at zero." : "", hasLow ? " \u2020 Lower confidence." : ""), /* @__PURE__ */ React.createElement("details", { className: "cf-specs" }, /* @__PURE__ */ React.createElement("summary", null, "Specifications & sources ", /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" })), /* @__PURE__ */ React.createElement("div", { className: "cf-toolbar" }, /* @__PURE__ */ React.createElement("label", null, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: differences, onChange: (e) => filter(e.target.checked) }), " Differences only")), /* @__PURE__ */ React.createElement("table", { "aria-label": "Side-by-side specifications" }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("th", { scope: "col" }, "Measure"), sides.map((s, i) => /* @__PURE__ */ React.createElement("th", { key: i, scope: "col", "data-testid": "cmp-drawn-" + tags[i] }, tags[i], " \xB7 ", kitName(s))))), /* @__PURE__ */ React.createElement(Group, { label: "Camera body", rows: bodies2, differences }), /* @__PURE__ */ React.createElement(Group, { label: "Lens", rows: lenses2, differences }), differences && !rowsDiffer && /* @__PURE__ */ React.createElement("tbody", null, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("td", { colSpan: 3 }, "The listed specifications match.")))), !!lenses2.length && /* @__PURE__ */ React.createElement("p", { className: "cf-caption" }, "\xB9 The horizontal angle uses a 36 \xD7 24 mm frame. Lens lengths exclude extended or detachable hoods."), /* @__PURE__ */ React.createElement("h3", null, "Weight basis as stated"), /* @__PURE__ */ React.createElement("div", { className: "cf-split" }, records.map((record, i) => /* @__PURE__ */ React.createElement(Notes, { key: i, record, side: sides[i], index: i })))));
  };
}

// compat64/modeldata.json
var bodies = [{ id: "m3-ss", kind: "body", name: "Leica M3", short: "M3", tag: "Single-stroke, silver chrome", year: 1958, years: "1958\u20131966", slug: "m3-ss", poster: "./posters/study-m3-ss-exterior.jpg", href: "#/collection/m3-ss", digital: false, title: "M3 \xB7 Single stroke", sensor: [36, 24], rf: [["50"], ["50", "90"], ["50", "135"]], mag: 0.91, coupled: 1, mono: false, live: false }, { id: "m2", kind: "body", name: "Leica M2", short: "M2", tag: "Lever rewind release, silver chrome", year: 1957, years: "1957\u20131968", slug: "m2", poster: "./posters/study-m2-exterior.jpg", href: "#/collection/m2", digital: false, title: "M2", sensor: [36, 24], rf: [["35"], ["50"], ["90"]], mag: 0.72, coupled: null, mono: false, live: false }, { id: "m4", kind: "body", name: "Leica M4", short: "M4", tag: "Original 1967 generation, silver chrome", year: 1967, years: "1967\u20131975", slug: "m4", poster: "./posters/study-m4-exterior.jpg", href: "#/collection/m4", digital: false, title: "M4", sensor: [36, 24], rf: [["35", "135"], ["50"], ["90"]], mag: 0.72, coupled: null, mono: false, live: false }, { id: "m5", kind: "body", name: "Leica M5", short: "M5", tag: "Two-lug body, black chrome", year: 1971, years: "1971\u20131975", slug: "m5", poster: "./posters/study-m5-exterior.jpg", href: "#/collection/m5", digital: false, title: "M5", sensor: [36, 24], rf: [["35", "135"], ["50"], ["90"]], mag: 0.72, coupled: null, mono: false, live: false }, { id: "m4-p", kind: "body", name: "Leica M4-P", short: "M4-P", tag: "Early brass top plate, black chrome", year: 1981, years: "1981\u20131986", slug: "m4-p", poster: "./posters/study-m4-p-exterior.jpg", href: "#/collection/m4-p", digital: false, title: "M4-P", sensor: [36, 24], rf: [["28", "90"], ["35", "135"], ["50", "75"]], mag: 0.72, coupled: null, mono: false, live: false }, { id: "m6-classic", kind: "body", name: "Leica M6", short: "M6", tag: "Original \u201CClassic\u201D, black chrome, 0.72 finder", year: 1984, years: "1984\u20131998", slug: "m6-classic", poster: "./posters/study-m6-classic-exterior.jpg", href: "#/collection/m6-classic", digital: false, title: "M6 \xB7 1984", sensor: [36, 24], rf: [["28", "90"], ["35", "135"], ["50", "75"]], mag: 0.72, coupled: null, mono: false, live: false }, { id: "m6-ttl", kind: "body", name: "Leica M6 TTL", short: "M6 TTL", tag: "Silver chrome, 0.72 finder", year: 1998, years: "1998\u20132002", slug: "m6-ttl", poster: "./posters/study-m6-ttl-exterior.jpg", href: "#/collection/m6-ttl", digital: false, title: "M6 TTL", sensor: [36, 24], rf: [["28", "90"], ["35", "135"], ["50", "75"]], mag: 0.72, coupled: 0.7, mono: false, live: false }, { id: "m7", kind: "body", name: "Leica M7", short: "M7", tag: "Later production, black chrome, 0.72 finder", year: 2002, years: "2002\u20132018", slug: "m7", poster: "./posters/study-m7-exterior.jpg", href: "#/collection/m7", digital: false, title: "M7", sensor: [36, 24], rf: [["28", "90"], ["35", "135"], ["50", "75"]], mag: 0.72, coupled: 0.7, mono: false, live: false }, { id: "mp-2003", kind: "body", name: "Leica MP", short: "MP", tag: "2003 model, black paint, 0.72 finder", year: 2003, years: "2003\u2013", slug: "mp-2003", poster: "./posters/study-mp-2003-exterior.jpg", href: "#/collection/mp-2003", digital: false, title: "MP \xB7 2003", sensor: [36, 24], rf: [["28", "90"], ["35", "135"], ["50", "75"]], mag: 0.72, coupled: 0.7, mono: false, live: false }, { id: "m-a-typ-127", kind: "body", name: "Leica M-A (Typ 127)", short: "M-A", tag: "Typ 127, silver chrome", year: 2014, years: "2014\u2013", slug: "m-a-typ-127", poster: "./posters/study-m-a-typ-127-exterior.jpg", href: "#/collection/m-a-typ-127", digital: false, title: "M-A", sensor: [36, 24], rf: [["28", "90"], ["35", "135"], ["50", "75"]], mag: 0.72, coupled: null, mono: false, live: false }, { id: "m8", kind: "body", name: "Leica M8", short: "M8", tag: "Original 2006 version, black", year: 2006, years: "2006\u2013", slug: "m8", poster: "./posters/study-m8-exterior.jpg", href: "#/collection/m8", digital: true, title: "M8", sensor: [27, 18], rf: [["24", "35"], ["28", "90"], ["50", "75"]], mag: 0.68, coupled: 0.7, mono: false, live: false }, { id: "m9", kind: "body", name: "Leica M9", short: "M9", tag: "Original 2009 version, black paint", year: 2009, years: "2009\u20132012", slug: "m9", poster: "./posters/study-m9-exterior.jpg", href: "#/collection/m9", digital: true, title: "M9", sensor: [35.8, 23.9], rf: [["35", "135"], ["28", "90"], ["50", "75"]], mag: 0.68, coupled: 0.7, mono: false, live: false }, { id: "m-monochrom-2012", kind: "body", name: "Leica M Monochrom", short: "M Monochrom", tag: "Original 2012 CCD generation, black chrome", year: 2012, years: "2012\u2013", slug: "m-monochrom-2012", poster: "./posters/study-m-monochrom-2012-exterior.jpg", href: "#/collection/m-monochrom-2012", digital: true, title: "M Monochrom \xB7 2012", sensor: [35.8, 23.9], rf: [["35", "135"], ["28", "90"], ["50", "75"]], mag: 0.68, coupled: 0.7, mono: true, live: false }, { id: "m-typ-240", kind: "body", name: "Leica M (Typ 240)", short: "M (Typ 240)", tag: "Original Typ 240, black paint", year: 2012, years: "2012\u2013", slug: "m-typ-240", poster: "./posters/study-m-typ-240-exterior.jpg", href: "#/collection/m-typ-240", digital: true, title: "M \xB7 Typ 240", sensor: [35.8, 23.9], rf: [["35", "135"], ["28", "90"], ["50", "75"]], mag: 0.68, coupled: 0.7, mono: false, live: true }, { id: "m10", kind: "body", name: "Leica M10", short: "M10", tag: "Original 2017 version, black chrome", year: 2017, years: "2017\u2013", slug: "m10", poster: "./posters/study-m10-exterior.jpg", href: "#/collection/m10", digital: true, title: "M10", sensor: [35.8, 23.9], rf: [["35", "135"], ["28", "90"], ["50", "75"]], mag: 0.73, coupled: 0.7, mono: false, live: true }, { id: "m10-p", kind: "body", name: "Leica M10-P", short: "M10-P", tag: "Black chrome", year: 2018, years: "2018\u2013", slug: "m10-p", poster: "./posters/study-m10-p-exterior.jpg", href: "#/collection/m10-p", digital: true, title: "M10-P", sensor: [35.8, 23.9], rf: [["35", "135"], ["28", "90"], ["50", "75"]], mag: 0.73, coupled: 0.7, mono: false, live: true }, { id: "m10-d", kind: "body", name: "Leica M10-D", short: "M10-D", tag: "No screen, black chrome", year: 2018, years: "2018\u2013", slug: "m10-d", poster: "./posters/study-m10-d-exterior.jpg", href: "#/collection/m10-d", digital: true, title: "M10-D", sensor: [35.8, 23.9], rf: [["35", "135"], ["28", "90"], ["50", "75"]], mag: 0.73, coupled: 0.7, mono: false, live: false }, { id: "m11", kind: "body", name: "Leica M11", short: "M11", tag: "Original 2022 version, black", year: 2022, years: "2022\u2013", slug: "m11", poster: "./posters/study-m11-exterior.jpg", href: "#/collection/m11", digital: true, title: "M11", sensor: [35.8, 23.9], rf: [["35", "135"], ["28", "90"], ["50", "75"]], mag: 0.73, coupled: 0.7, mono: false, live: true }, { id: "m11-monochrom", kind: "body", name: "Leica M11 Monochrom", short: "M11 Monochrom", tag: "Black", year: 2023, years: "2023\u2013", slug: "m11-monochrom", poster: "./posters/study-m11-monochrom-exterior.jpg", href: "#/collection/m11-monochrom", digital: true, title: "M11 Monochrom", sensor: [35.8, 23.9], rf: [["35", "135"], ["28", "90"], ["50", "75"]], mag: 0.73, coupled: 0.7, mono: true, live: true }, { id: "m-ev1", kind: "body", name: "Leica M EV1", short: "M EV1", tag: "Electronic viewfinder, black", year: 2025, years: "2025\u2013", slug: "m-ev1", poster: "./posters/study-m-ev1-exterior.jpg", href: "#/collection/m-ev1", digital: true, title: "M EV1", sensor: [35.8, 23.8], rf: [], mag: 0.76, coupled: null, mono: false, live: true }];
var lenses = [{ id: "super-elmar-m-21", kind: "lens", name: "Leica Super-Elmar-M 21 mm f/3.4 ASPH.", short: "Super-Elmar 21", tag: "21 mm f/3.4 ASPH.", year: 2011, years: "2011\u2013", slug: "super-elmar-m-21", poster: "./posters/study-super-elmar-m-21-exterior.jpg", href: "#/collection/super-elmar-m-21", focal: 21, aperture: 3.4, title: "Super-Elmar-M 21 mm \u0192/3.4", near: 0.7, angle: 80, blades: 9, optics: { id: "super-elmar-m-21", units: "mm", groups: 7, count: 8, elements: [{ element: 1, group: 1, radius: 14.45, front_sag: 1.7785, thickness: 2.2231, back_sag: 6.2246, z: 40.18 }, { element: 2, group: 2, radius: 12.4492, front_sag: -0.8892, thickness: 1.7785, back_sag: 1.5562, z: 30.8431 }, { element: 3, group: 3, radius: 11.56, front_sag: 1.5562, thickness: 5.1131, back_sag: -0.8892, z: 28.3977 }, { element: 4, group: 4, radius: 8.8923, front_sag: 2.0008, thickness: 6.0023, back_sag: -0.4446, z: 17.5046 }, { element: 5, group: 4, radius: 6.4469, front_sag: 0.6669, thickness: 4.4462, back_sag: -0.4446, z: 11.5023 }, { element: 6, group: 5, radius: 7.5585, front_sag: 0, thickness: 1.5562, back_sag: 0.4446, z: 2.1654 }, { element: 7, group: 6, radius: 8.0031, front_sag: 0.4446, thickness: 4.4462, back_sag: -2.89, z: -0.28 }, { element: 8, group: 7, radius: 10.8931, front_sag: -1.7785, thickness: 1.7785, back_sag: -0.4446, z: -8.0608 }], frontOfIris: 3, separation: "Front and rear optical stations interpolated on each side of the iris. Mechanical intervals use the decoded closed-part bounds. Expanded clearances are illustrative. Optical elements stay coaxial until manually moved." } }, { id: "summaron-m-28", kind: "lens", name: "Leica Summaron-M 28 mm f/5.6", short: "Summaron 28", tag: "28 mm f/5.6, 2016 re-issue, silver chrome", year: 2016, years: "2016\u2013", slug: "summaron-m-28", poster: "./posters/study-summaron-m-28-exterior.jpg", href: "#/collection/summaron-m-28", focal: 28, aperture: 5.6, title: "Summaron-M 28 mm \u0192/5.6", near: 1, angle: 65, blades: 8, optics: { id: "summaron-m-28", units: "mm", groups: 4, count: 6, elements: [{ element: 1, group: 1, radius: 6.91, front_sag: 1.9434, thickness: 3.8869, back_sag: -0.4319, z: 7 }, { element: 2, group: 2, radius: 5.7223, front_sag: 0, thickness: 1.5116, back_sag: 0.6478, z: 3.1131 }, { element: 3, group: 2, radius: 3.8869, front_sag: 0.6478, thickness: 2.9152, back_sag: 0.108, z: 1.6016 }, { element: 4, group: 3, radius: 4.5347, front_sag: -0.108, thickness: 2.0514, back_sag: -0.5398, z: -3.9048 }, { element: 5, group: 3, radius: 7.8817, front_sag: -0.3239, thickness: 2.2673, back_sag: 0.2159, z: -5.9563 }, { element: 6, group: 4, radius: 7.8817, front_sag: 0.2159, thickness: 3.9948, back_sag: -2.4833, z: -8.3316 }], frontOfIris: 3, separation: "Front and rear optical stations interpolated on each side of the iris. Mechanical intervals use the decoded closed-part bounds. Expanded clearances are illustrative. Optical elements stay coaxial until manually moved." } }, { id: "elmarit-m-28-2016", kind: "lens", name: "Leica Elmarit-M 28 mm f/2.8 ASPH.", short: "Elmarit 28", tag: "28 mm f/2.8 ASPH., 2016 generation", year: 2016, years: "2016\u2013", slug: "elmarit-m-28-2016", poster: "./posters/study-elmarit-m-28-2016-exterior.jpg", href: "#/collection/elmarit-m-28-2016", focal: 28, aperture: 2.8, title: "Elmarit-M 28 mm \u0192/2.8 \xB7 2016", near: 0.7, angle: 65, blades: 10, optics: { id: "elmarit-m-28-2016", units: "mm", groups: 6, count: 8, elements: [{ element: 1, group: 1, radius: 11.1, front_sag: 0.888, thickness: 1.184, back_sag: 3.552, z: 25.17 }, { element: 2, group: 2, radius: 8.88, front_sag: 2.22, thickness: 2.96, back_sag: 0.296, z: 21.618 }, { element: 3, group: 3, radius: 6.216, front_sag: -0.74, thickness: 1.48, back_sag: 1.036, z: 14.958 }, { element: 4, group: 3, radius: 5.624, front_sag: 1.036, thickness: 2.516, back_sag: -0.296, z: 13.478 }, { element: 5, group: 4, radius: 5.92, front_sag: 0.296, thickness: 1.776, back_sag: -0.148, z: 6.522 }, { element: 6, group: 5, radius: 6.66, front_sag: 0.888, thickness: 3.7, back_sag: -1.48, z: 4.302 }, { element: 7, group: 5, radius: 7.252, front_sag: -1.48, thickness: 2.96, back_sag: 0.592, z: 0.602 }, { element: 8, group: 6, radius: 9.472, front_sag: -1.628, thickness: 2.368, back_sag: -1.48, z: -6.798 }], frontOfIris: 4, separation: "Front and rear optical stations interpolated on each side of the iris. Mechanical intervals use the decoded closed-part bounds. Expanded clearances are illustrative. Optical elements stay coaxial until manually moved." } }, { id: "summicron-m-28-asph", kind: "lens", name: "Leica Summicron-M 28 mm f/2 ASPH.", short: "Summicron 28 ASPH.", tag: "28 mm f/2 ASPH., 2016 generation", year: 2016, years: "2016\u20132023", slug: "summicron-m-28-asph", poster: "./posters/study-summicron-m-28-asph-exterior.jpg", href: "#/collection/summicron-m-28-asph", focal: 28, aperture: 2, title: "Summicron-M 28 mm \u0192/2 ASPH.", near: 0.7, angle: 65, blades: 10, optics: { id: "summicron-m-28-asph", units: "mm", groups: 6, count: 9, elements: [{ element: 1, group: 1, radius: 14.5951, front_sag: -0.4423, thickness: 2.5856, back_sag: 4.5929, z: 37 }, { element: 2, group: 2, radius: 11.227, front_sag: 2.2454, thickness: 4.1505, back_sag: -0.136, z: 30.8762 }, { element: 3, group: 3, radius: 10.0023, front_sag: -1.1225, thickness: 2.0415, back_sag: 1.5649, z: 24.6163 }, { element: 4, group: 3, radius: 8.9815, front_sag: 1.5649, thickness: 3.4019, back_sag: -0.136, z: 22.5748 }, { element: 5, group: 4, radius: 8.3692, front_sag: 0.7826, thickness: 3.9805, back_sag: -1.2586, z: 11.5521 }, { element: 6, group: 4, radius: 8.2672, front_sag: -1.2586, thickness: 2.858, back_sag: -0.5105, z: 7.5716 }, { element: 7, group: 5, radius: 8.1651, front_sag: 0.6463, thickness: 5.9536, back_sag: -1.5991, z: 4.6115 }, { element: 8, group: 5, radius: 8.6755, front_sag: -1.5991, thickness: 3.3682, back_sag: 1.4288, z: -1.342 }, { element: 9, group: 6, radius: 10.2065, front_sag: -1.361, thickness: 2.1775, back_sag: -1.0889, z: -8.6226 }], frontOfIris: 4, separation: "Coaxial sections, 1.7 mm presentation gap inside groups. The iris register follows the authored mesh.", url: "https://s1dd90f6861ab9900.jimcontent.com/download/version/1699264009/module/14248922288/name/pm-55612-Datenblatt_Summicron-M%202_28mm_d_0.pdf", english: "https://leica-camera.com/sites/default/files/pm-70671-pm-55613-Datenblatt_Summicron-M%202_28mm_e_0.pdf" } }, { id: "summicron-m-35-iv", kind: "lens", name: "Leica Summicron-M 35 mm f/2", short: "Summicron 35 IV", tag: "35 mm f/2, version IV, pre-ASPH.", year: 1979, years: "1979\u20131996", slug: "summicron-m-35-iv", poster: "./posters/study-summicron-m-35-iv-exterior.jpg", href: "#/collection/summicron-m-35-iv", focal: 35, aperture: 2, title: "Summicron-M 35 mm \u0192/2 \xB7 IV", near: 0.7, angle: null, blades: 10, optics: { id: "summicron-m-35-iv", units: "mm", groups: 5, count: 7, elements: [{ element: 1, group: 1, radius: 11.85, front_sag: 2.8902, thickness: 2.6735, back_sag: 0.8671, z: 23 }, { element: 2, group: 2, radius: 8.5985, front_sag: 4.0463, thickness: 3.5405, back_sag: 1.5174, z: 20.2543 }, { element: 3, group: 2, radius: 8.5985, front_sag: 1.5174, thickness: 0.8671, back_sag: 2.0232, z: 16.7137 }, { element: 4, group: 3, radius: 5.7805, front_sag: -0.2168, thickness: 1.5896, back_sag: -0.7226, z: 9.6326 }, { element: 5, group: 4, radius: 9.032, front_sag: -1.8787, thickness: 1.3006, back_sag: -1.3006, z: 6.8146 }, { element: 6, group: 4, radius: 9.032, front_sag: -1.3006, thickness: 3.4683, back_sag: -3.396, z: 5.514 }, { element: 7, group: 5, radius: 11.1997, front_sag: -0.1445, thickness: 3.5405, back_sag: -2.818, z: 1.7567 }], frontOfIris: 3, separation: "Front and rear optical stations interpolated on each side of the iris. Mechanical intervals use the decoded closed-part bounds. Expanded clearances are illustrative. Optical elements stay coaxial until manually moved." } }, { id: "summilux-m-35-fle", kind: "lens", name: "Leica Summilux-M 35 mm f/1.4 ASPH.", short: "Summilux 35 FLE", tag: "35 mm f/1.4 ASPH., 2010 floating element", year: 2010, years: "2010\u20132022", slug: "summilux-m-35-fle", poster: "./posters/study-summilux-m-35-fle-exterior.jpg", href: "#/collection/summilux-m-35-fle", focal: 35, aperture: 1.4, title: "Summilux-M 35 mm \u0192/1.4 \xB7 FLE", near: 0.7, angle: 54, blades: 9, optics: { id: "summilux-m-35-fle", units: "mm", groups: 5, count: 9, elements: [{ element: 1, group: 1, radius: 16.8, front_sag: -3.57, thickness: 1.68, back_sag: 5.46, z: 38.39 }, { element: 2, group: 2, radius: 16.17, front_sag: 5.67, thickness: 7.77, back_sag: -0.84, z: 36.71 }, { element: 3, group: 2, radius: 12.6, front_sag: 2.31, thickness: 6.51, back_sag: -1.68, z: 28.94 }, { element: 4, group: 3, radius: 10.29, front_sag: -1.26, thickness: 1.26, back_sag: 2.1, z: 22.43 }, { element: 5, group: 4, radius: 9.87, front_sag: -1.05, thickness: 1.89, back_sag: -1.47, z: 15.29 }, { element: 6, group: 4, radius: 10.71, front_sag: -0.21, thickness: 3.57, back_sag: -0.21, z: 13.4 }, { element: 7, group: 4, radius: 10.71, front_sag: 0.84, thickness: 5.88, back_sag: -2.94, z: 9.83 }, { element: 8, group: 5, radius: 11.97, front_sag: 1.89, thickness: 5.88, back_sag: -2.73, z: 3.32 }, { element: 9, group: 5, radius: 12.18, front_sag: -2.73, thickness: 1.68, back_sag: 3.36, z: -2.56 }], frontOfIris: 4, separation: "Front and rear optical stations interpolated on each side of the iris. Mechanical intervals use the decoded closed-part bounds. Expanded clearances are illustrative. Optical elements stay coaxial until manually moved." } }, { id: "summicron-m-35-asph", kind: "lens", name: "Leica Summicron-M 35 mm f/2 ASPH.", short: "Summicron 35 ASPH.", tag: "35 mm f/2 ASPH., 2016 generation", year: 2016, years: "2016\u2013", slug: "summicron-m-35-asph", poster: "./posters/study-summicron-m-35-asph-exterior.jpg", href: "#/collection/summicron-m-35-asph", focal: 35, aperture: 2, title: "Summicron-M 35 mm \u0192/2 ASPH.", near: 0.7, angle: 54, blades: 11, optics: { id: "summicron-m-35-asph", units: "mm", groups: 5, count: 7, elements: [{ element: 1, group: 1, radius: 13.92, front_sag: -1.392, thickness: 2.3863, back_sag: -0.5966, z: 29.37 }, { element: 2, group: 2, radius: 10.9371, front_sag: 2.3863, thickness: 7.3577, back_sag: -1.5909, z: 26.9837 }, { element: 3, group: 2, radius: 10.5394, front_sag: -1.5909, thickness: 1.7897, back_sag: 0.9943, z: 19.626 }, { element: 4, group: 3, radius: 8.5509, front_sag: -0.7954, thickness: 2.1874, back_sag: 0, z: 12.0694 }, { element: 5, group: 4, radius: 10.3406, front_sag: -1.5909, thickness: 4.7726, back_sag: -2.9829, z: 7.2969 }, { element: 6, group: 5, radius: 13.3234, front_sag: 1.5909, thickness: 7.9543, back_sag: -3.5794, z: 2.3254 }, { element: 7, group: 5, radius: 14.7154, front_sag: -3.5794, thickness: 8.352, back_sag: 2.5851, z: -5.6289 }], frontOfIris: 3, separation: "Front and rear optical stations interpolated on each side of the iris. Mechanical intervals use the decoded closed-part bounds. Expanded clearances are illustrative. Optical elements stay coaxial until manually moved." } }, { id: "apo-summicron-m-35", kind: "lens", name: "Leica APO-Summicron-M 35 mm f/2 ASPH.", short: "APO-Summicron 35", tag: "35 mm f/2 ASPH.", year: 2021, years: "2021\u2013", slug: "apo-summicron-m-35", poster: "./posters/study-apo-summicron-m-35-exterior.jpg", href: "#/collection/apo-summicron-m-35", focal: 35, aperture: 2, title: "APO-Summicron-M 35 mm \u0192/2", near: 0.3, angle: 53.6, blades: 11, optics: { id: "apo-summicron-m-35", units: "mm", groups: 5, count: 10, elements: [{ element: 1, group: 1, radius: 14.29, front_sag: 1.4783, thickness: 6.8986, back_sag: -3.6957, z: 38.09 }, { element: 2, group: 1, radius: 13.5509, front_sag: -3.6957, thickness: 1.2319, back_sag: 1.4783, z: 31.1914 }, { element: 3, group: 2, radius: 10.3479, front_sag: -1.2319, thickness: 2.2174, back_sag: 2.2174, z: 25.771 }, { element: 4, group: 2, radius: 10.3479, front_sag: 2.2174, thickness: 5.6667, back_sag: -0.9855, z: 23.5536 }, { element: 5, group: 3, radius: 10.3479, front_sag: 0.2464, thickness: 8.1305, back_sag: -1.4783, z: 14.684 }, { element: 6, group: 3, radius: 11.0871, front_sag: -1.4783, thickness: 0.9855, back_sag: 2.9566, z: 6.5534 }, { element: 7, group: 3, radius: 11.0871, front_sag: 2.9566, thickness: 5.9131, back_sag: -1.4783, z: 5.5679 }, { element: 8, group: 4, radius: 13.5509, front_sag: 3.2029, thickness: 9.3624, back_sag: -4.1884, z: -1.0843 }, { element: 9, group: 4, radius: 13.5509, front_sag: -4.1884, thickness: 1.2319, back_sag: 2.9566, z: -10.4467 }, { element: 10, group: 5, radius: 14.29, front_sag: -2.2174, thickness: 0.9855, back_sag: 0.2464, z: -19.07 }], frontOfIris: 4, separation: "Front and rear optical stations interpolated on each side of the iris. Mechanical intervals use the decoded closed-part bounds. Expanded clearances are illustrative. Optical elements stay coaxial until manually moved." } }, { id: "summilux-m-35-steel-rim", kind: "lens", name: "Leica Summilux-M 35 mm f/1.4", short: "Summilux 35 Steel Rim", tag: "35 mm f/1.4, 2022 re-issue, silver chrome", year: 2022, years: "2022\u2013", slug: "summilux-m-35-steel-rim", poster: "./posters/study-summilux-m-35-steel-rim-exterior.jpg", href: "#/collection/summilux-m-35-steel-rim", focal: 35, aperture: 1.4, title: "Summilux-M 35 mm \u0192/1.4 \xB7 Steel Rim", near: 1, angle: 53.6, blades: 10, optics: { id: "summilux-m-35-steel-rim", units: "mm", groups: 5, count: 7, elements: [{ element: 1, group: 1, radius: 14.73, front_sag: 4.7407, thickness: 3.7248, back_sag: 1.8624, z: 23.5827 }, { element: 2, group: 2, radius: 10.8359, front_sag: 5.5872, thickness: 4.2328, back_sag: 2.0317, z: 19.8579 }, { element: 3, group: 2, radius: 10.8359, front_sag: 2.0317, thickness: 1.1852, back_sag: 4.4021, z: 15.6251 }, { element: 4, group: 3, radius: 8.8041, front_sag: -0.3386, thickness: 1.5238, back_sag: -0.8466, z: 7.1596 }, { element: 5, group: 4, radius: 10.4972, front_sag: -2.3703, thickness: 1.3545, back_sag: -1.1852, z: 3.7734 }, { element: 6, group: 4, radius: 10.4972, front_sag: -1.0159, thickness: 3.8941, back_sag: -4.2328, z: 2.4189 }, { element: 7, group: 5, radius: 13.5448, front_sag: -0.1693, thickness: 4.7407, back_sag: -3.3862, z: -1.8139 }], frontOfIris: 3, separation: "Front and rear optical stations interpolated on each side of the iris. Mechanical intervals use the decoded closed-part bounds. Expanded clearances are illustrative. Optical elements stay coaxial until manually moved." } }, { id: "noctilux-m-50-1", kind: "lens", name: "Leica Noctilux-M 50 mm f/1", short: "Noctilux f/1", tag: "50 mm f/1, last version, built-in hood", year: 1994, years: "1994\u20132008", slug: "noctilux-m-50-1", poster: "./posters/study-noctilux-m-50-1-exterior.jpg", href: "#/collection/noctilux-m-50-1", focal: 50, aperture: 1, title: "Noctilux-M 50 mm \u0192/1", near: 1, angle: 40, blades: 10, optics: { id: "noctilux-m-50-1", units: "mm", groups: 6, count: 7, elements: [{ element: 1, group: 1, radius: 26.5711, front_sag: 6.1373, thickness: 7.9174, back_sag: -0.0927, z: 53.2903 }, { element: 2, group: 2, radius: 21.2229, front_sag: 9.7952, thickness: 7.0743, back_sag: 3.8092, z: 45.7214 }, { element: 3, group: 3, radius: 16.8695, front_sag: 2.7209, thickness: 3.5371, back_sag: 7.3464, z: 36.4704 }, { element: 4, group: 4, radius: 16.5974, front_sag: -5.1697, thickness: 1.0884, back_sag: 1.3604, z: 18.2406 }, { element: 5, group: 4, radius: 16.5974, front_sag: 1.3604, thickness: 7.8905, back_sag: -4.6255, z: 17.1522 }, { element: 6, group: 5, radius: 15.509, front_sag: 1.6325, thickness: 3.5371, back_sag: 0.8163, z: 8.7175 }, { element: 7, group: 6, radius: 14.9648, front_sag: 1.0884, thickness: 2.993, back_sag: -0.2721, z: 4.6362 }], frontOfIris: 3, separation: "Front and rear optical stations interpolated on each side of the iris. Mechanical intervals use the decoded closed-part bounds. Expanded clearances are illustrative. Optical elements stay coaxial until manually moved." } }, { id: "summicron-m-50-v", kind: "lens", name: "Leica Summicron-M 50 mm f/2", short: "Summicron 50 V", tag: "50 mm f/2, version V, built-in hood", year: 1994, years: "1994\u2013", slug: "summicron-m-50-v", poster: "./posters/study-summicron-m-50-v-exterior.jpg", href: "#/collection/summicron-m-50-v", focal: 50, aperture: 2, title: "Summicron-M 50 mm \u0192/2 \xB7 V", near: 0.7, angle: 40, blades: 10, optics: { id: "summicron-m-50-v", units: "mm", groups: 4, count: 6, elements: [{ element: 1, group: 1, radius: 14.5, front_sag: 3.5779, thickness: 4.5195, back_sag: 1.3182, z: 39.41 }, { element: 2, group: 2, radius: 11.8636, front_sag: 3.5779, thickness: 7.1558, back_sag: 0, z: 34.7022 }, { element: 3, group: 2, radius: 12.0519, front_sag: 0, thickness: 1.5065, back_sag: 3.013, z: 27.5464 }, { element: 4, group: 3, radius: 10.7338, front_sag: -2.0714, thickness: 0.9416, back_sag: 0, z: 14.1762 }, { element: 5, group: 3, radius: 9.7922, front_sag: 0, thickness: 3.7662, back_sag: -2.2597, z: 13.2347 }, { element: 6, group: 4, radius: 11.6753, front_sag: 0, thickness: 4.1429, back_sag: -2.6364, z: 9.2801 }], frontOfIris: 3, separation: "Front and rear optical stations interpolated on each side of the iris. Mechanical intervals use the decoded closed-part bounds. Expanded clearances are illustrative. Optical elements stay coaxial until manually moved." } }, { id: "summilux-m-50-asph-2004", kind: "lens", name: "Leica Summilux-M 50 mm f/1.4 ASPH.", short: "Summilux 50 ASPH.", tag: "50 mm f/1.4 ASPH., 2004 generation", year: 2004, years: "2004\u20132023", slug: "summilux-50", poster: "./posters/study-summilux-50-exterior.jpg", href: "#/collection/summilux-m-50-asph-2004", focal: 50, aperture: 1.4, title: "Summilux-M 50 mm \u0192/1.4 \xB7 2004", near: 0.7, angle: 40, blades: 9, optics: { id: "summilux-m-50-asph-2004", units: "mm", groups: 5, count: 8, elements: [{ element: 1, group: 1, radius: 18.2, front_sag: 4.7106, thickness: 5.3529, back_sag: 1.9271, z: 48.7 }, { element: 2, group: 2, radius: 15.4165, front_sag: 5.1388, thickness: 7.4941, back_sag: 0, z: 43.1329 }, { element: 3, group: 2, radius: 16.2729, front_sag: 0.2141, thickness: 2.5694, back_sag: 3.8541, z: 35.6388 }, { element: 4, group: 3, radius: 12.2047, front_sag: -1.0706, thickness: 2.1412, back_sag: -0.4282, z: 25.7894 }, { element: 5, group: 4, radius: 13.0612, front_sag: -1.9271, thickness: 2.9976, back_sag: 1.2847, z: 20.6506 }, { element: 6, group: 4, radius: 13.0612, front_sag: 1.2847, thickness: 5.9953, back_sag: -2.9976, z: 17.6529 }, { element: 7, group: 5, radius: 12.4188, front_sag: 2.1412, thickness: 5.7812, back_sag: -1.4988, z: 11.2294 }, { element: 8, group: 5, radius: 12.4188, front_sag: -1.4988, thickness: 4.4965, back_sag: 2.3553, z: 5.4482 }], frontOfIris: 3, separation: "Front and rear optical stations interpolated on each side of the iris. Mechanical intervals use the decoded closed-part bounds. Expanded clearances are illustrative. Optical elements stay coaxial until manually moved." } }, { id: "noctilux-m-50-095", kind: "lens", name: "Leica Noctilux-M 50 mm f/0.95 ASPH.", short: "Noctilux 0.95", tag: "50 mm f/0.95 ASPH.", year: 2008, years: "2008\u2013", slug: "noctilux-m-50-095", poster: "./posters/study-noctilux-m-50-095-exterior.jpg", href: "#/collection/noctilux-m-50-095", focal: 50, aperture: 0.95, title: "Noctilux-M 50 mm \u0192/0.95", near: 1, angle: 40, blades: 11, optics: { id: "noctilux-m-50-095", units: "mm", groups: 5, count: 8, elements: [{ element: 1, group: 1, radius: 27.554, front_sag: 3.7823, thickness: 4.8373, back_sag: 10.106, z: 73.1749 }, { element: 2, group: 2, radius: 26.2244, front_sag: 9.5642, thickness: 10.7983, back_sag: 0, z: 65.544 }, { element: 3, group: 3, radius: 24.0648, front_sag: 6.1705, thickness: 11.1068, back_sag: -4.0108, z: 54.1286 }, { element: 4, group: 3, radius: 24.0648, front_sag: -4.0108, thickness: 2.4682, back_sag: 8.3301, z: 43.0218 }, { element: 5, group: 4, radius: 20.054, front_sag: -4.3193, thickness: 2.4682, back_sag: 4.3193, z: 26.3616 }, { element: 6, group: 4, radius: 20.054, front_sag: 4.3193, thickness: 10.4898, back_sag: -5.5534, z: 23.8934 }, { element: 7, group: 5, radius: 17.8943, front_sag: 2.4682, thickness: 10.4898, back_sag: -5.2449, z: 12.7866 }, { element: 8, group: 5, radius: 17.8943, front_sag: -5.2449, thickness: 1.5426, back_sag: 0.9256, z: 2.2968 }], frontOfIris: 4, separation: "Front and rear optical stations interpolated on each side of the iris. Mechanical intervals use the decoded closed-part bounds. Expanded clearances are illustrative. Optical elements stay coaxial until manually moved." } }, { id: "apo-summicron-m-50", kind: "lens", name: "Leica APO-Summicron-M 50 mm f/2 ASPH.", short: "APO-Summicron 50", tag: "50 mm f/2 ASPH.", year: 2012, years: "2012\u2013", slug: "apo-summicron-m-50", poster: "./posters/study-apo-summicron-m-50-exterior.jpg", href: "#/collection/apo-summicron-m-50", focal: 50, aperture: 2, title: "APO-Summicron-M 50 mm \u0192/2", near: 0.7, angle: 40, blades: 11, optics: { id: "apo-summicron-m-50", units: "mm", groups: 5, count: 8, elements: [{ element: 1, group: 1, radius: 15.1, front_sag: 4.3768, thickness: 3.5014, back_sag: 2.4072, z: 44.98 }, { element: 2, group: 2, radius: 12.0362, front_sag: 5.0333, thickness: 3.5014, back_sag: 3.2826, z: 41.2597 }, { element: 3, group: 2, radius: 12.0362, front_sag: 3.2826, thickness: 1.7507, back_sag: 4.3768, z: 37.7583 }, { element: 4, group: 3, radius: 9.4101, front_sag: -1.0942, thickness: 2.1884, back_sag: -1.9696, z: 25.2843 }, { element: 5, group: 4, radius: 10.5043, front_sag: -2.4072, thickness: 4.8145, back_sag: 3.2826, z: 22.0017 }, { element: 6, group: 4, radius: 10.5043, front_sag: 3.2826, thickness: 6.7841, back_sag: -1.9696, z: 17.1872 }, { element: 7, group: 5, radius: 13.3493, front_sag: 0.8754, thickness: 7.0029, back_sag: -4.158, z: 9.9655 }, { element: 8, group: 5, radius: 13.3493, front_sag: -4.158, thickness: 3.0638, back_sag: 3.2826, z: 2.9626 }], frontOfIris: 4, separation: "Front and rear optical stations interpolated on each side of the iris. Mechanical intervals use the decoded closed-part bounds. Expanded clearances are illustrative. Optical elements stay coaxial until manually moved." } }, { id: "noctilux-m-50-12", kind: "lens", name: "Leica Noctilux-M 50 mm f/1.2 ASPH.", short: "Noctilux 1.2", tag: "50 mm f/1.2 ASPH., 2021 re-issue", year: 2021, years: "2021\u2013", slug: "noctilux-m-50-12", poster: "./posters/study-noctilux-m-50-12-exterior.jpg", href: "#/collection/noctilux-m-50-12", focal: 50, aperture: 1.2, title: "Noctilux-M 50 mm \u0192/1.2", near: 1, angle: 38.6, blades: 16, optics: { id: "noctilux-m-50-12", units: "mm", groups: 4, count: 6, elements: [{ element: 1, group: 1, radius: 21.2841, front_sag: 5.0017, thickness: 5.7824, back_sag: 1.5607, z: 49.5878 }, { element: 2, group: 2, radius: 18.8088, front_sag: 6.9567, thickness: 9.2756, back_sag: 1.2883, z: 43.2262 }, { element: 3, group: 2, radius: 17.7781, front_sag: 1.2883, thickness: 3.3495, back_sag: 5.6684, z: 33.9506 }, { element: 4, group: 3, radius: 13.6557, front_sag: -3.8648, thickness: 1.8036, back_sag: 0.773, z: 15.9148 }, { element: 5, group: 3, radius: 13.6557, front_sag: 0.773, thickness: 6.9567, back_sag: -3.8648, z: 14.1113 }, { element: 6, group: 4, radius: 13.9133, front_sag: 1.8036, thickness: 5.4107, back_sag: -1.8036, z: 6.8969 }], frontOfIris: 3, separation: "Front and rear optical stations interpolated on each side of the iris. Mechanical intervals use the decoded closed-part bounds. Expanded clearances are illustrative. Optical elements stay coaxial until manually moved." } }, { id: "summilux-m-75", kind: "lens", name: "Leica Summilux-M 75 mm f/1.4", short: "Summilux 75", tag: "75 mm f/1.4, built-in hood", year: 1982, years: "1982\u20132007", slug: "summilux-m-75", poster: "./posters/study-summilux-m-75-exterior.jpg", href: "#/collection/summilux-m-75", focal: 75, aperture: 1.4, title: "Summilux-M 75 mm \u0192/1.4", near: 0.75, angle: 27, blades: 10, optics: { id: "summilux-m-75", units: "mm", groups: 5, count: 7, elements: [{ element: 1, group: 1, radius: 26.64, front_sag: 5.328, thickness: 6.3936, back_sag: 0.7104, z: 74.7599 }, { element: 2, group: 2, radius: 23.088, front_sag: 8.5248, thickness: 9.5904, back_sag: 3.9072, z: 65.1695 }, { element: 3, group: 3, radius: 20.2464, front_sag: 3.1968, thickness: 3.9072, back_sag: 7.104, z: 53.4479 }, { element: 4, group: 4, radius: 17.76, front_sag: -5.6832, thickness: 1.4208, back_sag: 0, z: 33.2015 }, { element: 5, group: 4, radius: 17.76, front_sag: 0, thickness: 6.0384, back_sag: -4.9728, z: 31.7807 }, { element: 6, group: 5, radius: 17.76, front_sag: 0.7104, thickness: 10.3008, back_sag: -7.104, z: 25.3871 }, { element: 7, group: 5, radius: 17.76, front_sag: -7.104, thickness: 2.4864, back_sag: -2.4864, z: 15.0863 }], frontOfIris: 3, separation: "Front and rear optical stations interpolated on each side of the iris. Mechanical intervals use the decoded closed-part bounds. Expanded clearances are illustrative. Optical elements stay coaxial until manually moved." } }, { id: "apo-summicron-m-75", kind: "lens", name: "Leica APO-Summicron-M 75 mm f/2 ASPH.", short: "APO-Summicron 75", tag: "75 mm f/2 ASPH.", year: 2005, years: "2005\u2013", slug: "apo-summicron-m-75", poster: "./posters/study-apo-summicron-m-75-exterior.jpg", href: "#/collection/apo-summicron-m-75", focal: 75, aperture: 2, title: "APO-Summicron-M 75 mm \u0192/2", near: 0.7, angle: 27, blades: 9, optics: { id: "apo-summicron-m-75", units: "mm", groups: 5, count: 7, elements: [{ element: 1, group: 1, radius: 20.8, front_sag: 4.875, thickness: 6.5, back_sag: 0.975, z: 62.9099 }, { element: 2, group: 2, radius: 16.9, front_sag: 5.85, thickness: 9.75, back_sag: 0, z: 56.0849 }, { element: 3, group: 2, radius: 17.225, front_sag: 0, thickness: 2.6, back_sag: 3.25, z: 46.3349 }, { element: 4, group: 3, radius: 12.675, front_sag: -1.625, thickness: 2.275, back_sag: -0.325, z: 34.9599 }, { element: 5, group: 4, radius: 13.975, front_sag: -0.325, thickness: 4.225, back_sag: -2.275, z: 27.4849 }, { element: 6, group: 5, radius: 14.3, front_sag: 2.275, thickness: 5.525, back_sag: -0.975, z: 22.2849 }, { element: 7, group: 5, radius: 14.3, front_sag: -0.975, thickness: 2.6, back_sag: 2.6, z: 16.7599 }], frontOfIris: 3, separation: "Front and rear optical stations interpolated on each side of the iris. Mechanical intervals use the decoded closed-part bounds. Expanded clearances are illustrative. Optical elements stay coaxial until manually moved." } }, { id: "noctilux-m-75", kind: "lens", name: "Leica Noctilux-M 75 mm f/1.25 ASPH.", short: "Noctilux 75", tag: "75 mm f/1.25 ASPH.", year: 2017, years: "2017\u2013", slug: "noctilux-m-75", poster: "./posters/study-noctilux-m-75-exterior.jpg", href: "#/collection/noctilux-m-75", focal: 75, aperture: 1.25, title: "Noctilux-M 75 mm \u0192/1.25", near: 0.85, angle: 27, blades: 11, optics: { id: "noctilux-m-75", units: "mm", groups: 6, count: 9, elements: [{ element: 1, group: 1, radius: 29.77, front_sag: 5.7994, thickness: 6.5726, back_sag: 7.7325, z: 88.0999 }, { element: 2, group: 2, radius: 28.6101, front_sag: 10.4388, thickness: 12.7586, back_sag: 1.1599, z: 80.7541 }, { element: 3, group: 3, radius: 24.3573, front_sag: 9.279, thickness: 11.5987, back_sag: 0, z: 67.2222 }, { element: 4, group: 3, radius: 22.8108, front_sag: 0, thickness: 3.8662, back_sag: 7.3458, z: 55.6235 }, { element: 5, group: 4, radius: 17.3981, front_sag: -2.7064, thickness: 5.7994, back_sag: 0, z: 34.3593 }, { element: 6, group: 4, radius: 18.1713, front_sag: 0, thickness: 7.7325, back_sag: -1.9331, z: 28.5599 }, { element: 7, group: 5, radius: 17.0114, front_sag: 3.4796, thickness: 8.8923, back_sag: -3.093, z: 20.0542 }, { element: 8, group: 5, radius: 16.6248, front_sag: -3.093, thickness: 3.4796, back_sag: 3.093, z: 11.1618 }, { element: 9, group: 6, radius: 16.2382, front_sag: 2.3197, thickness: 8.5057, back_sag: 1.5465, z: 4.5893 }], frontOfIris: 4, separation: "Front and rear optical stations interpolated on each side of the iris. Mechanical intervals use the decoded closed-part bounds. Expanded clearances are illustrative. Optical elements stay coaxial until manually moved." } }, { id: "apo-summicron-m-90", kind: "lens", name: "Leica APO-Summicron-M 90 mm f/2 ASPH.", short: "APO-Summicron 90", tag: "90 mm f/2 ASPH.", year: 1998, years: "1998\u2013", slug: "apo-summicron-m-90", poster: "./posters/study-apo-summicron-m-90-exterior.jpg", href: "#/collection/apo-summicron-m-90", focal: 90, aperture: 2, title: "APO-Summicron-M 90 mm \u0192/2", near: 1, angle: 23, blades: 11, optics: { id: "apo-summicron-m-90", units: "mm", groups: 5, count: 5, elements: [{ element: 1, group: 1, radius: 23.5, front_sag: 5.9494, thickness: 6.8418, back_sag: 1.7848, z: 75.9099 }, { element: 2, group: 2, radius: 20.5253, front_sag: 7.4367, thickness: 6.5443, back_sag: 3.8671, z: 68.4732 }, { element: 3, group: 3, radius: 17.8481, front_sag: 5.6519, thickness: 12.1962, back_sag: 5.6519, z: 60.739 }, { element: 4, group: 4, radius: 13.3861, front_sag: -3.2722, thickness: 4.462, back_sag: -2.6772, z: 27.4226 }, { element: 5, group: 5, radius: 15.1709, front_sag: 0, thickness: 4.7595, back_sag: -3.2722, z: 22.3656 }], frontOfIris: 3, separation: "Front and rear optical stations interpolated on each side of the iris. Mechanical intervals use the decoded closed-part bounds. Expanded clearances are illustrative. Optical elements stay coaxial until manually moved." } }, { id: "apo-telyt-m-135", kind: "lens", name: "Leica APO-Telyt-M 135 mm f/3.4", short: "APO-Telyt 135", tag: "135 mm f/3.4", year: 1998, years: "1998\u2013", slug: "apo-telyt-m-135", poster: "./posters/study-apo-telyt-m-135-exterior.jpg", href: "#/collection/apo-telyt-m-135", focal: 135, aperture: 3.4, title: "APO-Telyt-M 135 mm \u0192/3.4", near: 1.5, angle: 15, blades: 10, optics: { id: "apo-telyt-m-135", units: "mm", groups: 4, count: 5, elements: [{ element: 1, group: 1, radius: 21.1, front_sag: 4.9383, thickness: 5.8362, back_sag: 0.4489, z: 100.4899 }, { element: 2, group: 2, radius: 18.4064, front_sag: 4.4894, thickness: 6.734, back_sag: 1.3468, z: 86.1239 }, { element: 3, group: 2, radius: 18.4064, front_sag: 1.3468, thickness: 4.0404, back_sag: 2.2447, z: 79.3899 }, { element: 4, group: 3, radius: 15.2638, front_sag: 0.4489, thickness: 4.0404, back_sag: 3.5915, z: 71.758 }, { element: 5, group: 4, radius: 15.7128, front_sag: 1.3468, thickness: 2.6936, back_sag: 0, z: 38.5367 }], frontOfIris: 4, separation: "Front and rear optical stations interpolated on each side of the iris. Mechanical intervals use the decoded closed-part bounds. Expanded clearances are illustrative. Optical elements stay coaxial until manually moved." } }];

// compare65/page.jsx
var icons2 = {
  body: "M2 7h5l2-3h6l2 3h5v13H2z M16.5 13.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0M18 10h1",
  lens: "M5 5a7 2.5 0 1 1 14 0 7 2.5 0 1 1-14 0M5 5v14a7 2.5 0 1 0 14 0V5M5 10q7 4 14 0M5 14q7 4 14 0",
  kit: "M2 8h4l1-3h5l2 3h3v12H2z M14 14a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M17 11h4v9h-4M19 5h3v5",
  swap: "M3 8h17l-4-4m5 12H4l4 4",
  chevron: "M6 9l6 6 6-6",
  link: "M14 7h2a5 5 0 1 1 0 10h-2M10 7H8a5 5 0 1 0 0 10h2M7 12h10",
  split: "M2 4h8v16H2zM14 4h8v16h-8z",
  wipe: "M9 5H2v14h7M15 5h7v14h-7M12 2v20M5 12h3m8 0h3",
  minus: "M5 12h14",
  plus: "M5 12h14M12 5v14",
  reset: "M3 11a9 9 0 1 1 2.2 7M3 4v7h7",
  expand: "M3 9V3h6M3 15v6h6M21 9V3h-6m6 12v6h-6",
  close: "M5 5l14 14M19 5 5 19",
  rotate: "M5 7C-4 12 7 19 19 15L15 13M19 15l-3 4M19 17C28 12 17 5 5 9l4 2M5 9l3-4",
  pan: "M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3",
  settings: "M3 7h4m4 0h10M7 4h4v6H7zM3 17h10m4 0h4m-8-3h4v6h-4z",
  check: "M4 12l5 5L20 6",
  slide: "M8 7l-4 5 4 5M16 7l4 5-4 5",
  find: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",
  open: "M6 18 18 6M7 6h11v11"
};
var sidesFor = (params) => {
  const items = ["a", "b"].map((p) => ({ body: bodies.find((b) => b.id === params.get(p + "b")), lens: lenses.find((l) => l.id === params.get(p + "l")) }));
  const filled = items.find((s) => s.body || s.lens);
  return items.map((s, i) => s.body || s.lens ? s : {
    body: !filled || filled.body ? bodies.find((b) => b.id === (["m3-ss", "m11"][i] === filled?.body?.id ? ["m11", "m3-ss"][i] : ["m3-ss", "m11"][i])) : null,
    lens: filled?.lens ? lenses.find((l) => l.id === (filled.lens.id === "noctilux-m-50-095" ? "summicron-m-50-v" : "noctilux-m-50-095")) : null
  });
};
var modes = [["body", "Cameras"], ["lens", "Lenses"], ["kit", "Kits"]];
var faces = [["three-quarter", "3/4"], ["front", "Front"], ["rear", "Back"], ["top", "Top"], ["left", "Left"], ["right", "Right"], ["base", "Base"]];
var key = (s) => [s.body?.id, s.lens?.id].filter(Boolean).join("+");
var short = (item) => item.kind === "body" ? item.name : item.short;
function createCompare({ React, useRoute, current, navigate, bodyById, lensById, pairAt, Refs }) {
  const { useRef: ref, useState: state, useEffect: effect, useLayoutEffect: layout } = React;
  const Specs = makeSpecs(React, bodyById, lensById, pairAt, Refs);
  const Icon = ({ k, s = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.65", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { d: icons2[k] }));
  function Select({ item, side, open }) {
    return /* @__PURE__ */ React.createElement("button", { className: "cx-sel", "aria-label": "Change " + (item.kind === "body" ? "camera" : "lens") + " " + side + " \xB7 " + item.name, onClick: open, "aria-haspopup": "dialog", "data-testid": "cmp-" + side + "-" + item.kind }, /* @__PURE__ */ React.createElement("img", { alt: "", src: item.poster }), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("b", null, short(item)), /* @__PURE__ */ React.createElement("small", null, item.kind === "body" ? item.digital ? "Digital" : "Film" : item.aperture ? "\u0192/" + item.aperture : "Lens", " \xB7 ", item.year)), /* @__PURE__ */ React.createElement(Icon, { k: "chevron", s: 16 }));
  }
  function Picker({ target, close, select }) {
    const dialog = ref(null), [q, search] = state(""), [filter, change] = state("All");
    const isBody = target.item.kind === "body";
    const matches = (isBody ? bodies : lenses).filter((b) => {
      const t = (b.name + " " + b.short + " " + b.tag + " " + b.year + " " + b.id).toLowerCase();
      if (!q.toLowerCase().trim().split(/\s+/).every((word) => t.includes(word))) return false;
      return filter === "All" || (isBody ? filter === "Film" ? !b.digital : b.digital : filter === "Wide" ? b.focal < 50 : filter === "50 mm" ? b.focal === 50 : b.focal > 50);
    });
    layout(() => {
      const d = dialog.current;
      d.showModal();
      return () => d.close();
    }, []);
    return /* @__PURE__ */ React.createElement("dialog", { ref: dialog, className: "cx-picker", onClick: (e) => {
      if (e.target === dialog.current) close();
    }, onCancel: close, "aria-label": "Choose equipment" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("header", null, /* @__PURE__ */ React.createElement("h2", null, "Choose ", isBody ? "camera" : "lens", " ", "AB"[target.i]), /* @__PURE__ */ React.createElement("button", { "aria-label": "Close picker", onClick: close }, /* @__PURE__ */ React.createElement(Icon, { k: "close" }))), /* @__PURE__ */ React.createElement("label", null, /* @__PURE__ */ React.createElement(Icon, { k: "find" }), /* @__PURE__ */ React.createElement("input", { type: "search", placeholder: "Search by model or year", "aria-label": "Find a model", value: q, onChange: (e) => search(e.target.value) })), /* @__PURE__ */ React.createElement("div", { className: "cx-seg" }, (isBody ? ["All", "Film", "Digital"] : ["All", "Wide", "50 mm", "Tele"]).map((f) => /* @__PURE__ */ React.createElement("button", { key: f, "aria-pressed": f === filter, onClick: () => change(f) }, f))), /* @__PURE__ */ React.createElement("div", { className: "cx-cards" }, matches.map((b) => /* @__PURE__ */ React.createElement("button", { key: b.id, onClick: () => select(b), "aria-pressed": b.id === target.item.id }, /* @__PURE__ */ React.createElement("img", { alt: "", src: b.poster }), /* @__PURE__ */ React.createElement("strong", null, short(b)), /* @__PURE__ */ React.createElement("small", null, b.year, " \xB7 ", isBody ? b.tag : "\u0192/" + b.aperture))), !matches.length && /* @__PURE__ */ React.createElement("p", null, "No results. Try a different model or year."))));
  }
  function Viewer({ sides, mode, select, swap, project, fit, persp }) {
    const surface = ref(null), engine = ref(null), zout = ref(null), ruler = ref(null), dialog = ref(null);
    const [full, enlarge] = state(false), [tool, pick] = state("rotate"), [wipe, toggle] = state(false), [split, divide] = state(0.5);
    const [status, load] = state({ pending: true }), [retry, again] = state(0), [hi, detail] = state(false), [view, chosen] = state("three-quarter");
    const [studio, setStudio] = state(() => customElements.get("atelier-instrument")?.compareStudio);
    const signature = sides.map(key).join("|");
    const shared = wipe || !fit;
    effect(() => {
      if (!studio) customElements.whenDefined("atelier-instrument").then(() => setStudio(customElements.get("atelier-instrument").compareStudio));
    }, [studio]);
    effect(() => {
      if (!full) return;
      const last = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const exit = (e) => {
        if (e.key === "Escape" && !document.querySelector("dialog[open]")) enlarge(false);
      };
      window.addEventListener("keydown", exit);
      return () => {
        document.body.style.overflow = last;
        window.removeEventListener("keydown", exit);
      };
    }, [full]);
    layout(() => {
      if (!studio) return;
      try {
        let previous;
        const controller = stage(surface.current, studio, (p) => {
          if (previous !== p.view) {
            chosen(p.view);
            previous = p.view;
          }
          zout.current.textContent = Number(p.zoom.toFixed(2)) + "\xD7";
          const value = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100].filter((n) => n * p.ppm < 78).at(-1) ?? 0.1;
          ruler.current.style.width = value * p.ppm + "px";
          ruler.current.textContent = value + " mm";
        }, load);
        engine.current = controller;
        return () => {
          engine.current = null;
          controller.dispose();
        };
      } catch (e) {
        load({ error: "3D is unavailable in this browser." });
      }
    }, [studio, retry]);
    layout(() => {
      engine.current?.sync({ fit, persp, wipe, split, tool });
    }, [studio, retry, fit, persp, wipe, split, tool]);
    layout(() => {
      engine.current?.load(signature.split("|").map((s) => s.split("+")), hi ? "lod0" : "lod1");
    }, [signature, hi, retry, studio]);
    const reset = () => {
      engine.current?.reset();
      divide(0.5);
      pick("rotate");
    };
    const shift = (e) => {
      const r = surface.current.getBoundingClientRect();
      divide(Math.min(0.98, Math.max(0.02, (e.clientX - r.left) / r.width)));
    };
    return /* @__PURE__ */ React.createElement("section", { "aria-label": "Linked 3D comparison", className: "cx-bench" + (full ? " cx-full" : ""), "data-mode": mode }, /* @__PURE__ */ React.createElement("div", { className: "cx-pair" }, sides.map((s, i) => /* @__PURE__ */ React.createElement("div", { className: "cx-slot", key: i, "data-testid": "cmp-stage-" + "AB"[i] }, /* @__PURE__ */ React.createElement("span", { className: "cx-mark" }, "AB"[i]), ["body", "lens"].map((k) => s[k] ? /* @__PURE__ */ React.createElement(Select, { key: k, item: s[k], side: "AB"[i], open: () => select({ i, item: s[k] }) }) : null))), /* @__PURE__ */ React.createElement("button", { className: "cx-swap", title: "Swap sides", "aria-label": "Swap sides", onClick: swap }, /* @__PURE__ */ React.createElement(Icon, { k: "swap" }))), /* @__PURE__ */ React.createElement("div", { className: "cx-stage" }, /* @__PURE__ */ React.createElement("div", { className: "cx-bar" }, /* @__PURE__ */ React.createElement("div", { className: "cx-seg", "aria-label": "Comparison layout" }, [["split", "Side by side"], ["wipe", "Overlay"]].map(([k, n], i) => /* @__PURE__ */ React.createElement("button", { key: k, "aria-pressed": wipe === !!i, onClick: () => {
      toggle(!!i);
      divide(0.5);
    } }, /* @__PURE__ */ React.createElement(Icon, { k, s: 16 }), n))), /* @__PURE__ */ React.createElement("div", { className: "cx-seg cx-views", "aria-label": "View both models" }, faces.map(([k, n]) => /* @__PURE__ */ React.createElement("button", { key: k, "aria-label": k === "three-quarter" ? "Three-quarter" : n, "data-testid": "cmp-preset-" + k, "aria-pressed": view === k, onClick: () => engine.current?.setView(k) }, n))), /* @__PURE__ */ React.createElement("div", { className: "cx-utility" }, /* @__PURE__ */ React.createElement("button", { title: "View options", "aria-label": "View options", onClick: () => dialog.current.showModal() }, /* @__PURE__ */ React.createElement(Icon, { k: "settings" })), /* @__PURE__ */ React.createElement("button", { title: full ? "Exit expanded view" : "Expand view", "aria-label": full ? "Exit expanded view" : "Expand view", onClick: () => enlarge(!full) }, /* @__PURE__ */ React.createElement(Icon, { k: full ? "close" : "expand" })))), /* @__PURE__ */ React.createElement("div", { className: "cx-screen", "data-pan": tool === "pan", ref: surface, "data-wipe": wipe }, /* @__PURE__ */ React.createElement("canvas", { tabIndex: 0, role: "application", "aria-label": "Linked 3D models. Drag or use the arrow keys to rotate. Pinch, scroll or press plus or minus to zoom both. Shift and drag to pan. Press zero to reset." }), wipe ? /* @__PURE__ */ React.createElement("div", { className: "cx-divider", role: "slider", "aria-label": "Overlay divider", "aria-valuenow": Math.round(split * 100), "aria-valuemin": "2", "aria-valuemax": "98", tabIndex: 0, style: { left: split * 100 + "%" }, onKeyDown: (e) => {
      if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
        e.preventDefault();
        divide(Math.min(0.98, Math.max(0.02, e.key === "Home" ? 0.02 : e.key === "End" ? 0.98 : split + (e.key === "ArrowLeft" ? -0.03 : 0.03))));
      }
    }, onPointerDown: (e) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      shift(e);
    }, onPointerMove: (e) => {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) shift(e);
    } }, /* @__PURE__ */ React.createElement("i", null, /* @__PURE__ */ React.createElement(Icon, { k: "slide", s: 20 }))) : /* @__PURE__ */ React.createElement("i", { className: "cx-mid" }), (status.pending || status.error) && /* @__PURE__ */ React.createElement("div", { className: "cx-status", role: "status" }, status.error ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", null, status.error), /* @__PURE__ */ React.createElement("button", { onClick: () => again((v) => v + 1) }, "Retry")) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("i", null), "Loading both models\u2026"))), /* @__PURE__ */ React.createElement("div", { className: "cx-floor" }, /* @__PURE__ */ React.createElement("span", { className: "cx-scale", "data-testid": "cmp-scale-note" }, /* @__PURE__ */ React.createElement(Icon, { k: "link", s: 16 }), !shared ? "Fit each" : persp ? "Perspective" : "Same scale", /* @__PURE__ */ React.createElement("span", { ref: ruler, hidden: !shared || persp || !!status.pending || !!status.error })), /* @__PURE__ */ React.createElement("div", { className: "cx-seg cx-zoom" }, /* @__PURE__ */ React.createElement("button", { title: "Zoom out", "aria-label": "Zoom out", onClick: () => engine.current?.zoomBy(0.8) }, /* @__PURE__ */ React.createElement(Icon, { k: "minus" })), /* @__PURE__ */ React.createElement("output", { "aria-label": "Magnification", ref: zout }, "1\xD7"), /* @__PURE__ */ React.createElement("button", { title: "Zoom in", "aria-label": "Zoom in", onClick: () => engine.current?.zoomBy(1.25) }, /* @__PURE__ */ React.createElement(Icon, { k: "plus" }))), /* @__PURE__ */ React.createElement("div", { className: "cx-utility" }, /* @__PURE__ */ React.createElement("button", { "aria-pressed": tool === "pan", title: "Switch between panning and rotating", "aria-label": "Pan both", onClick: () => pick(tool === "pan" ? "rotate" : "pan") }, /* @__PURE__ */ React.createElement(Icon, { k: "pan" }), /* @__PURE__ */ React.createElement("span", null, "Pan")), /* @__PURE__ */ React.createElement("button", { title: "Reset both views", "aria-label": "Reset both views", onClick: reset }, /* @__PURE__ */ React.createElement(Icon, { k: "reset" }))))), /* @__PURE__ */ React.createElement("div", { className: "cx-hint" }, /* @__PURE__ */ React.createElement("span", null, status.fallback ? "Full detail unavailable \xB7 Showing lighter models" : wipe ? "Slide the divider to reveal each model" : tool === "pan" ? "Drag to move both \xB7 Tap Pan again to rotate" : "Drag either model to rotate both", " ", /* @__PURE__ */ React.createElement("i", null, "\xB7"), " Pinch or scroll to zoom"), /* @__PURE__ */ React.createElement("button", { "aria-pressed": hi, onClick: () => detail(!hi) }, hi ? "Full detail" : "Standard detail", /* @__PURE__ */ React.createElement(Icon, { k: hi ? "check" : "plus", s: 15 }))), /* @__PURE__ */ React.createElement("dialog", { className: "cx-picker cx-settings", ref: dialog, onClick: (e) => {
      if (e.target === dialog.current) dialog.current.close();
    }, "aria-label": "View options" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("header", null, /* @__PURE__ */ React.createElement("h2", null, "View options"), /* @__PURE__ */ React.createElement("button", { "aria-label": "Close options", onClick: () => dialog.current.close() }, /* @__PURE__ */ React.createElement(Icon, { k: "close" }))), /* @__PURE__ */ React.createElement("p", null, "Scale"), /* @__PURE__ */ React.createElement("div", { className: "cx-seg" }, /* @__PURE__ */ React.createElement("button", { "data-testid": "cmp-same", "aria-pressed": shared, onClick: () => project({ scale: null }) }, "Same scale"), /* @__PURE__ */ React.createElement("button", { disabled: wipe, "data-testid": "cmp-fit", "aria-pressed": !shared, onClick: () => project({ scale: "fit" }) }, "Fit each")), /* @__PURE__ */ React.createElement("small", null, wipe ? "Overlay aligns both lens mounts at the same scale." : fit ? "Each model fills its half. Relative sizes will differ from life." : "Both sides use the same magnification."), /* @__PURE__ */ React.createElement("p", null, "Projection"), /* @__PURE__ */ React.createElement("div", { className: "cx-seg" }, /* @__PURE__ */ React.createElement("button", { "aria-pressed": !persp, "data-testid": "cmp-ortho", onClick: () => project({ proj: null }) }, "Orthographic"), /* @__PURE__ */ React.createElement("button", { "aria-pressed": persp, "data-testid": "cmp-persp", onClick: () => project({ proj: "p" }) }, "Perspective")), /* @__PURE__ */ React.createElement("small", null, persp ? "Nearby details appear larger." : "Parallel projection keeps measurements consistent at any depth."))));
  }
  return function Compare() {
    const route = useRoute(), q = route.params, sides = sidesFor(q);
    const [target, edit] = state(null), history = ref([{}, {}]);
    const mode = sides.every((s) => s.body && s.lens) ? "kit" : sides.every((s) => s.body && !s.lens) ? "body" : sides.every((s) => !s.body && s.lens) ? "lens" : "mixed";
    const update = (next = sides, opts = {}) => {
      if (current().path !== "/compare") return;
      const p = new URLSearchParams(q);
      for (const [i, s] of next.entries()) {
        for (const kind of ["body", "lens"]) {
          const k = "ab"[i] + kind[0];
          if (s[kind]) p.set(k, s[kind].id);
          else p.delete(k);
        }
      }
      for (const [k, v] of Object.entries(opts)) v ? p.set(k, v) : p.delete(k);
      navigate("/compare", p, { replace: true });
    };
    const step = (m) => {
      const next = sides.map((side, i) => {
        for (const k of ["body", "lens"]) if (side[k]) history.current[i][k] = side[k];
        const b = history.current[i].body || bodies.find((x) => x.id === ["m3-ss", "m11"][i]);
        const l = history.current[i].lens || lenses.find((x) => x.id === ["summicron-m-50-v", "noctilux-m-50-095"][i]);
        return { body: m !== "lens" ? b : null, lens: m !== "body" ? l : null };
      });
      update(next);
    };
    function select(item) {
      update(sides.map((s, i) => target.i === i ? { ...s, [item.kind]: item } : s));
      edit(null);
    }
    return /* @__PURE__ */ React.createElement("main", { className: "cx" }, /* @__PURE__ */ React.createElement("div", { className: "cx-heading" }, /* @__PURE__ */ React.createElement("h1", null, "Compare"), /* @__PURE__ */ React.createElement("div", { className: "cx-seg" }, modes.map(([m, label]) => /* @__PURE__ */ React.createElement("button", { key: m, "aria-pressed": mode === m, onClick: () => step(m) }, /* @__PURE__ */ React.createElement(Icon, { k: m, s: 17 }), label)))), /* @__PURE__ */ React.createElement(Viewer, { ...{ sides, mode, select: edit, swap: () => {
      history.current.reverse();
      update([...sides].reverse());
    }, project: (p) => update(sides, p), fit: q.get("scale") === "fit", persp: q.get("proj") === "p" } }), /* @__PURE__ */ React.createElement(Specs, { sides }), /* @__PURE__ */ React.createElement("p", { className: "cx-note" }, "The models are independent studies. Scale reflects the 3D geometry. Published dimensions can use different measurement points."), target && /* @__PURE__ */ React.createElement(Picker, { target, close: () => edit(null), select }));
  };
}
export {
  createCompare
};
