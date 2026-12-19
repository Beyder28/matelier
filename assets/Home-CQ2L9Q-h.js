import { r as e } from "./rolldown-runtime-XKyaHtl9.js";
import { d as t, f as n, g as r, h as i, p as a, s as o, x as s, y as c } from "./index-BTs-SByb.js";
import { r as l, t as u } from "./react-KPuNr9iS.js";
import { D as d, E as f, N as p, S as m, b as h, d as g, h as _, i as v } from "./preload-helper-DT0xjov4.js";
import { C as y, a as b, b as x, c as S, d as C, g as w, l as T, o as E, p as D, r as O, s as k, x as A } from "./wrapped-BvG8jpug.js";
import { t as ee } from "./sound-wVAMVhIr.js";
import { B as j, C as M, D as N, F as P, N as te, O as F, P as ne, S as I, T as re, V as ie, _ as L, a as ae, b as R, d as oe, g as se, h as z, i as ce, j as le, k as ue, l as de, m as fe, o as pe, p as me, s as he, v as ge, x as B, z as _e } from "./three-D-we_gNU.js";
import { a as ve, c as ye, d as be, f as V, i as xe, l as Se, o as Ce, p as H, r as we, s as Te, u as Ee, v as De } from "./engine-Cfid0VrV.js";
var U = e(l(), 1), W = [{ id: `film`, kind: `body`, label: `Film bodies`, things: `film bodies` }, { id: `digital`, kind: `body`, label: `Digital bodies`, things: `digital bodies` }, { id: `wide`, kind: `lens`, label: `Lenses, 21 to 35 mm`, things: `lenses from 21 to 35 mm` }, { id: `long`, kind: `lens`, label: `Lenses, 50 to 135 mm`, things: `lenses from 50 to 135 mm` }], Oe = (e2) => W.some((t2) => t2.id === e2);
function ke(e2) {
  let t2 = D(e2);
  return t2 ? t2.kind === `body` ? w(t2) ? `digital` : `film` : t2.focalLengthMm <= 35 ? `wide` : `long` : null;
}
function Ae(e2, t2) {
  return ke(t2) ?? (e2 && Oe(e2) ? e2 : e2 === `lenses` ? `wide` : `film`);
}
function G(e2 = `body`, t2 = []) {
  let n2 = e2 === `body` || e2 === `lens` ? e2 : W.find((t3) => t3.id === e2).kind, r2 = n2 === `body` ? T : x;
  return (e2 === `body` || e2 === `lens` ? r2 : r2.filter((t3) => ke(t3.id) === e2)).map((e3) => {
    let r3 = h(e3.id), i2 = t2.includes(e3.id) ? null : p(e3.id).find((e4) => e4.kind === n2) ?? null, a2 = e3.kind === `body` ? e3.dimensions.value : null, o2 = e3.kind === `lens` ? e3.dimensions.value : null, s2 = a2 && a2.widthMm !== null && a2.heightMm !== null && a2.depthMm !== null ? { width: a2.widthMm, height: a2.heightMm, depth: a2.depthMm } : null, c2 = { id: e3.id, kind: n2, name: e3.name, short: A(e3.id), years: y(e3), year: e3.years.value?.from ? String(e3.years.value.from) : ``, sizeMm: s2, sizeText: s2 ? `${s2.width} \xD7 ${s2.height} \xD7 ${s2.depth} mm` : o2 && o2.lengthToFlangeMm !== null && o2.maxDiameterMm !== null ? `${o2.lengthToFlangeMm} mm long, ${o2.maxDiameterMm} mm across` : null };
    if (r3?.class === `model` && r3.readiness === `accepted`) return { ...c2, form: `model`, assetId: r3.id, standing: `An accepted model of this exact ${n2}.`, mark: ``, page: `/collection/${e3.id}`, credit: null, question: null };
    if (i2) {
      let e4 = i2.study?.gaps.find((e5) => /^Its [a-z ]+ is in question\./.test(e5)) ?? null;
      return { ...c2, form: `study`, assetId: i2.id, standing: `An original study in progress, in its own materials. Not accepted and not finished.`, mark: `study`, page: `/models/${i2.id}`, credit: null, question: e4 ? e4.slice(0, e4.indexOf(`.`) + 1) : null };
    }
    let l2 = m(r3?.supplied?.sourceId);
    return { ...c2, form: `maquette`, assetId: e3.id, standing: l2 ? `A maquette holding the place: the form of a community model in one plain finish, at true size. The original model of this ${n2} is still to come.` : `A maquette holding the place: a plain form at true size. The original model of this ${n2} is still to come.`, mark: `maquette`, page: `/collection/${e3.id}`, credit: l2 ? { sourceId: l2.id, text: l2.credit } : null, question: null };
  });
}
function je(e2 = G()) {
  return e2.flatMap((e3) => {
    let t2 = d(e3.assetId), n2 = e3.form === `maquette` ? void 0 : h(e3.assetId)?.study?.parts?.url;
    return t2 ? [{ id: e3.id, asset: t2, finish: e3.form === `maquette` ? `maquette` : `own`, ...n2 ? { partsUrl: n2 } : {} }] : [];
  });
}
function Me(e2 = G()) {
  let t2 = (t3) => e2.filter((e3) => e3.form === t3).length, n2 = t2(`model`), r2 = t2(`study`), i2 = t2(`maquette`), a2 = [];
  return n2 && a2.push(`${n2} accepted ${n2 === 1 ? `model` : `models`}`), r2 && a2.push(`${r2} original ${r2 === 1 ? `study` : `studies`} in progress`), i2 && a2.push(`${i2} ${i2 === 1 ? `maquette` : `maquettes`} holding ${i2 === 1 ? `its place` : `their places`}`), { models: n2, studies: r2, maquettes: i2, text: `On the shelves: ${a2.length > 1 ? `${a2.slice(0, -1).join(`, `)} and ${a2[a2.length - 1]}` : a2[0] ?? `nothing yet`}. ${n2 === e2.length ? `Every one is an accepted model.` : n2 ? `Only the accepted ones are finished models.` : `Not a finished model among them.`}` };
}
var Ne = 0.38, Pe = new Float32Array(1), Fe = new Uint32Array(Pe.buffer), Ie = (e2) => (Pe[0] = e2 === 0 ? 0 : e2, Fe[0]);
function Le(e2, t2) {
  let n2 = Math.floor(e2.length / 3), r2 = new Int32Array(n2);
  if (n2 === 0) return { label: r2, count: 0 };
  let i2 = 1;
  for (; i2 < n2 * 2; ) i2 <<= 1;
  let a2 = new Int32Array(i2).fill(-1), o2 = new Int32Array(n2);
  for (let t3 = 0; t3 < n2; t3++) {
    let n3 = e2[t3 * 3], r3 = e2[t3 * 3 + 1], s3 = e2[t3 * 3 + 2], c3 = (Math.imul(Ie(n3), 73856093) ^ Math.imul(Ie(r3), 19349663) ^ Math.imul(Ie(s3), 83492791)) & i2 - 1;
    for (; ; ) {
      let l3 = a2[c3];
      if (l3 < 0) {
        a2[c3] = t3, o2[t3] = t3;
        break;
      }
      if (e2[l3 * 3] === n3 && e2[l3 * 3 + 1] === r3 && e2[l3 * 3 + 2] === s3) {
        o2[t3] = l3;
        break;
      }
      c3 = c3 + 1 & i2 - 1;
    }
  }
  let s2 = new Int32Array(n2);
  for (let e3 = 0; e3 < n2; e3++) s2[e3] = e3;
  let c2 = (e3) => {
    let t3 = e3;
    for (; s2[t3] !== t3; ) t3 = s2[t3];
    for (; s2[e3] !== t3; ) {
      let n3 = s2[e3];
      s2[e3] = t3, e3 = n3;
    }
    return t3;
  }, l2 = t2 ? t2.length : n2;
  for (let e3 = 0; e3 + 2 < l2; e3 += 3) {
    let n3 = c2(o2[t2 ? t2[e3] : e3]), r3 = c2(o2[t2 ? t2[e3 + 1] : e3 + 1]);
    n3 !== r3 && (s2[r3] = n3);
    let i3 = c2(o2[t2 ? t2[e3 + 2] : e3 + 2]), a3 = c2(n3);
    i3 !== a3 && (s2[i3] = a3);
  }
  let u2 = new Int32Array(n2).fill(-1), d2 = 0;
  for (let e3 = 0; e3 < n2; e3++) {
    let t3 = c2(o2[e3]);
    u2[t3] < 0 && (u2[t3] = d2++), r2[e3] = u2[t3];
  }
  return { label: r2, count: d2 };
}
function Re(e2, t2, n2, r2, i2) {
  let a2 = r2[i2], o2 = r2[i2 + 1], s2 = r2[i2 + 2], c2 = r2[i2 + 3], l2 = r2[i2 + 4], u2 = r2[i2 + 5], d2 = r2[i2 + 6], f2 = r2[i2 + 7], p2 = r2[i2 + 8], m2 = c2 - a2, h2 = l2 - o2, g2 = u2 - s2, _2 = d2 - a2, v2 = f2 - o2, y2 = p2 - s2, b2 = e2 - a2, x2 = t2 - o2, S2 = n2 - s2, C2 = m2 * b2 + h2 * x2 + g2 * S2, w2 = _2 * b2 + v2 * x2 + y2 * S2, T2, E2, D2;
  if (C2 <= 0 && w2 <= 0) T2 = a2, E2 = o2, D2 = s2;
  else {
    let r3 = e2 - c2, i3 = t2 - l2, b3 = n2 - u2, x3 = m2 * r3 + h2 * i3 + g2 * b3, S3 = _2 * r3 + v2 * i3 + y2 * b3;
    if (x3 >= 0 && S3 <= x3) T2 = c2, E2 = l2, D2 = u2;
    else {
      let r4 = C2 * S3 - x3 * w2;
      if (r4 <= 0 && C2 >= 0 && x3 <= 0) {
        let e3 = C2 / (C2 - x3);
        T2 = a2 + m2 * e3, E2 = o2 + h2 * e3, D2 = s2 + g2 * e3;
      } else {
        let i4 = e2 - d2, b4 = t2 - f2, O3 = n2 - p2, k3 = m2 * i4 + h2 * b4 + g2 * O3, A3 = _2 * i4 + v2 * b4 + y2 * O3;
        if (A3 >= 0 && k3 <= A3) T2 = d2, E2 = f2, D2 = p2;
        else {
          let e3 = k3 * w2 - C2 * A3;
          if (e3 <= 0 && w2 >= 0 && A3 <= 0) {
            let e4 = w2 / (w2 - A3);
            T2 = a2 + _2 * e4, E2 = o2 + v2 * e4, D2 = s2 + y2 * e4;
          } else {
            let t3 = x3 * A3 - k3 * S3;
            if (t3 <= 0 && S3 - x3 >= 0 && k3 - A3 >= 0) {
              let e4 = (S3 - x3) / (S3 - x3 + (k3 - A3));
              T2 = c2 + (d2 - c2) * e4, E2 = l2 + (f2 - l2) * e4, D2 = u2 + (p2 - u2) * e4;
            } else {
              let n3 = 1 / (t3 + e3 + r4), i5 = e3 * n3, c3 = r4 * n3;
              T2 = a2 + m2 * i5 + _2 * c3, E2 = o2 + h2 * i5 + v2 * c3, D2 = s2 + g2 * i5 + y2 * c3;
            }
          }
        }
      }
    }
  }
  let O2 = e2 - T2, k2 = t2 - E2, A2 = n2 - D2;
  return O2 * O2 + k2 * k2 + A2 * A2;
}
var ze = class {
  min;
  cell;
  tris = [];
  owner = [];
  grid = /* @__PURE__ */ new Map();
  large = [];
  packed = null;
  constructor(e2, t2) {
    this.min = e2;
    let n2 = Math.max(t2[0] - e2[0], t2[1] - e2[1], t2[2] - e2[2], 1e-6);
    this.cell = n2 / 40;
  }
  key(e2, t2, n2) {
    return (e2 + 2) * 4096 + (t2 + 2) * 64 + (n2 + 2);
  }
  at(e2, t2) {
    return Math.max(-1, Math.min(41, Math.floor((e2 - this.min[t2]) / this.cell)));
  }
  add(e2, t2, n2, r2, i2, a2, o2, s2, c2, l2) {
    let u2 = this.owner.length;
    this.tris.push(t2, n2, r2, i2, a2, o2, s2, c2, l2), this.owner.push(e2);
    let d2 = this.at(Math.min(t2, i2, s2), 0), f2 = this.at(Math.max(t2, i2, s2), 0), p2 = this.at(Math.min(n2, a2, c2), 1), m2 = this.at(Math.max(n2, a2, c2), 1), h2 = this.at(Math.min(r2, o2, l2), 2), g2 = this.at(Math.max(r2, o2, l2), 2);
    if ((f2 - d2 + 1) * (m2 - p2 + 1) * (g2 - h2 + 1) > 48) this.large.push(u2);
    else for (let e3 = d2; e3 <= f2; e3++) for (let t3 = p2; t3 <= m2; t3++) for (let n3 = h2; n3 <= g2; n3++) {
      let r3 = this.key(e3, t3, n3), i3 = this.grid.get(r3);
      i3 ? i3.push(u2) : this.grid.set(r3, [u2]);
    }
  }
  get size() {
    return this.owner.length;
  }
  nearest(e2, t2, n2) {
    if (!this.owner.length) return -1;
    let r2 = this.packed ??= new Float32Array(this.tris), i2 = 1 / 0, a2 = -1, o2 = (o3) => {
      let s3 = Re(e2, t2, n2, r2, o3 * 9);
      s3 < i2 && (i2 = s3, a2 = this.owner[o3]);
    };
    for (let e3 of this.large) o2(e3);
    let s2 = this.at(e2, 0), c2 = this.at(t2, 1), l2 = this.at(n2, 2);
    for (let e3 = 0; e3 <= 42; e3++) {
      for (let t4 = s2 - e3; t4 <= s2 + e3; t4++) for (let n3 = c2 - e3; n3 <= c2 + e3; n3++) for (let r3 = l2 - e3; r3 <= l2 + e3; r3++) {
        if (Math.max(Math.abs(t4 - s2), Math.abs(n3 - c2), Math.abs(r3 - l2)) !== e3) continue;
        let i3 = this.grid.get(this.key(t4, n3, r3));
        if (i3) for (let e4 of i3) o2(e4);
      }
      let t3 = e3 * this.cell;
      if (i2 <= t3 * t3) break;
    }
    return a2;
  }
}, K = (e2, t2) => Math.hypot(t2[0] - e2[0], t2[1] - e2[1], t2[2] - e2[2]);
function Be(e2, t2 = {}) {
  let n2 = t2.minPiece ?? 25e-4, r2 = [], i2 = [], a2 = [], o2 = [1 / 0, 1 / 0, 1 / 0], s2 = [-1 / 0, -1 / 0, -1 / 0];
  e2.forEach((e3, t3) => {
    let n3 = Math.floor(e3.positions.length / 3), c3 = e3.toModel, l3 = new Float32Array(n3 * 3);
    for (let t4 = 0; t4 < n3; t4++) {
      let n4 = e3.positions[t4 * 3], r3 = e3.positions[t4 * 3 + 1], i3 = e3.positions[t4 * 3 + 2];
      l3[t4 * 3] = c3[0] * n4 + c3[4] * r3 + c3[8] * i3 + c3[12], l3[t4 * 3 + 1] = c3[1] * n4 + c3[5] * r3 + c3[9] * i3 + c3[13], l3[t4 * 3 + 2] = c3[2] * n4 + c3[6] * r3 + c3[10] * i3 + c3[14];
    }
    a2.push(l3);
    let { label: u3, count: d3 } = Le(e3.positions, e3.index), f2 = r2.length;
    for (let e4 = 0; e4 < d3; e4++) r2.push({ mesh: t3, min: [1 / 0, 1 / 0, 1 / 0], max: [-1 / 0, -1 / 0, -1 / 0], vertices: 0, piece: -1 });
    let p2 = new Int32Array(n3);
    for (let e4 = 0; e4 < n3; e4++) {
      let t4 = r2[f2 + u3[e4]];
      p2[e4] = f2 + u3[e4], t4.vertices++;
      for (let n4 = 0; n4 < 3; n4++) {
        let r3 = l3[e4 * 3 + n4];
        r3 < t4.min[n4] && (t4.min[n4] = r3), r3 > t4.max[n4] && (t4.max[n4] = r3), r3 < o2[n4] && (o2[n4] = r3), r3 > s2[n4] && (s2[n4] = r3);
      }
    }
    i2.push(p2);
  });
  let c2 = [], l2 = /* @__PURE__ */ new Map(), u2 = (e3, t3) => {
    for (let n3 = 0; n3 < 3; n3++) e3.min[n3] = Math.min(e3.min[n3], t3.min[n3]), e3.max[n3] = Math.max(e3.max[n3], t3.max[n3]);
    e3.vertices += t3.vertices;
  };
  for (let t3 of r2) {
    let r3 = e2[t3.mesh];
    if (r3.carrier !== null) {
      let e3 = l2.get(r3.carrier);
      e3 === void 0 && (e3 = c2.length, l2.set(r3.carrier, e3), c2.push({ min: [...t3.min], max: [...t3.max], vertices: 0, carrier: r3.carrier, riders: 0 })), u2(c2[e3], t3), t3.piece = e3;
    } else r3.role === `surface` && K(t3.min, t3.max) >= n2 && (t3.piece = c2.length, c2.push({ min: [...t3.min], max: [...t3.max], vertices: t3.vertices, carrier: null, riders: 0 }));
  }
  let d2 = r2.filter((e3) => e3.piece < 0);
  if (d2.length && c2.length) {
    let t3 = new ze(o2, s2);
    e2.forEach((e3, n3) => {
      let o3 = a2[n3], s3 = i2[n3], c3 = e3.index ? e3.index.length : o3.length / 3;
      for (let n4 = 0; n4 + 2 < c3; n4 += 3) {
        let i3 = e3.index ? e3.index[n4] : n4, a3 = r2[s3[i3]].piece;
        if (a3 < 0) continue;
        let c4 = e3.index ? e3.index[n4 + 1] : n4 + 1, l3 = e3.index ? e3.index[n4 + 2] : n4 + 2;
        t3.add(a3, o3[i3 * 3], o3[i3 * 3 + 1], o3[i3 * 3 + 2], o3[c4 * 3], o3[c4 * 3 + 1], o3[c4 * 3 + 2], o3[l3 * 3], o3[l3 * 3 + 1], o3[l3 * 3 + 2]);
      }
    });
    for (let e3 of d2) {
      let n3 = t3.nearest((e3.min[0] + e3.max[0]) / 2, (e3.min[1] + e3.max[1]) / 2, (e3.min[2] + e3.max[2]) / 2);
      e3.piece = n3 < 0 ? 0 : n3, c2[e3.piece].riders++, c2[e3.piece].vertices += e3.vertices;
    }
  } else if (d2.length) {
    c2.push({ min: [...o2], max: [...s2], vertices: 0, carrier: null, riders: 0 });
    for (let e3 of d2) e3.piece = 0, c2[0].vertices += e3.vertices;
  }
  return { pieces: c2, pieceOfVertex: i2.map((e3) => {
    let t3 = new Uint16Array(e3.length);
    for (let n3 = 0; n3 < e3.length; n3++) t3[n3] = r2[e3[n3]].piece;
    return t3;
  }), islands: r2.length, min: c2.length ? o2 : [0, 0, 0], max: c2.length ? s2 : [0, 0, 0] };
}
var Ve = (e2, t2, n2) => {
  let r2 = Math.min(1, Math.max(0, (n2 - e2) / (t2 - e2)));
  return r2 * r2 * (3 - 2 * r2);
};
function He(e2, t2 = {}) {
  let n2 = e2.pieces.length, r2 = new Float32Array(n2 * 3), i2 = new Float32Array(n2);
  if (n2 < 2) return { offset: r2, delay: i2, reach: 0, growth: 1 };
  let a2 = t2.spread ?? 1, o2 = [(e2.min[0] + e2.max[0]) / 2, (e2.min[1] + e2.max[1]) / 2, (e2.min[2] + e2.max[2]) / 2], s2 = [Math.max((e2.max[0] - e2.min[0]) / 2, 1e-6), Math.max((e2.max[1] - e2.min[1]) / 2, 1e-6), Math.max((e2.max[2] - e2.min[2]) / 2, 1e-6)], c2 = Math.max(s2[0], s2[1], s2[2]), l2 = [0, 0, 0];
  for (let e3 = 0; e3 < 3; e3++) l2[e3] = 0.85 * Math.min(2.4, Math.sqrt(c2 / s2[e3])) * a2;
  let u2 = c2 * 0.16 * a2, d2 = new Float32Array(n2), f2 = 0, p2 = 0, m2 = [1 / 0, 1 / 0, 1 / 0], h2 = [-1 / 0, -1 / 0, -1 / 0];
  for (let t3 = 0; t3 < n2; t3++) {
    let n3 = e2.pieces[t3], i3 = [(n3.min[0] + n3.max[0]) / 2 - o2[0], (n3.min[1] + n3.max[1]) / 2 - o2[1], (n3.min[2] + n3.max[2]) / 2 - o2[2]], a3 = [i3[0] / s2[0], i3[1] / s2[1], i3[2] / s2[2]], c3 = 0;
    Math.abs(a3[1]) > Math.abs(a3[c3]) && (c3 = 1), Math.abs(a3[2]) > Math.abs(a3[c3]) && (c3 = 2);
    let g3 = [i3[0] * l2[0], i3[1] * l2[1], i3[2] * l2[2]];
    g3[c3] += Math.sign(a3[c3]) * u2 * Ve(0.2, 0.8, Math.abs(a3[c3])), r2.set(g3, t3 * 3), d2[t3] = Math.hypot(a3[0], a3[1], a3[2]), f2 = Math.max(f2, d2[t3]), p2 = Math.max(p2, Math.hypot(g3[0], g3[1], g3[2]));
    for (let e3 = 0; e3 < 3; e3++) m2[e3] = Math.min(m2[e3], n3.min[e3] + g3[e3]), h2[e3] = Math.max(h2[e3], n3.max[e3] + g3[e3]);
  }
  for (let e3 = 0; e3 < n2; e3++) i2[e3] = Ne * (1 - (f2 > 0 ? d2[e3] / f2 : 0));
  let g2 = K(e2.min, e2.max);
  return { offset: r2, delay: i2, reach: p2, growth: g2 > 0 ? K(m2, h2) / g2 : 1 };
}
function Ue(e2, t2, n2) {
  let r2 = new Map(n2.map((e3, t3) => [e3.id, t3])), i2 = n2.map((e3) => ({ min: [1 / 0, 1 / 0, 1 / 0], max: [-1 / 0, -1 / 0, -1 / 0], vertices: 0, carrier: e3.ridesOn, riders: 0 })), a2 = [1 / 0, 1 / 0, 1 / 0], o2 = [-1 / 0, -1 / 0, -1 / 0], s2 = [];
  for (let n3 = 0; n3 < e2.length; n3++) {
    let { positions: c2, toModel: l2 } = e2[n3], u2 = t2[n3], d2 = c2.length / 3;
    if (!u2 || u2.length < d2) return null;
    let f2 = new Uint16Array(d2);
    for (let e3 = 0; e3 < d2; e3++) {
      let t3 = r2.get(Math.round(u2[e3]));
      if (t3 === void 0) return null;
      f2[e3] = t3;
      let n4 = c2[e3 * 3], s3 = c2[e3 * 3 + 1], d3 = c2[e3 * 3 + 2], p2 = i2[t3];
      p2.vertices++;
      for (let e4 = 0; e4 < 3; e4++) {
        let t4 = l2[e4] * n4 + l2[4 + e4] * s3 + l2[8 + e4] * d3 + l2[12 + e4];
        t4 < p2.min[e4] && (p2.min[e4] = t4), t4 > p2.max[e4] && (p2.max[e4] = t4), t4 < a2[e4] && (a2[e4] = t4), t4 > o2[e4] && (o2[e4] = t4);
      }
    }
    s2.push(f2);
  }
  return { pieces: i2, pieceOfVertex: s2, islands: i2.filter((e3) => e3.vertices > 0).length, min: a2, max: o2 };
}
function We(e2, t2) {
  let n2 = t2.length, r2 = new Float32Array(n2 * 3), i2 = new Float32Array(n2), a2 = [...new Set(t2.filter((e3) => e3.distance > 0).map((e3) => e3.order))].sort((e3, t3) => e3 - t3), o2 = 0, s2 = [1 / 0, 1 / 0, 1 / 0], c2 = [-1 / 0, -1 / 0, -1 / 0];
  for (let l3 = 0; l3 < n2; l3++) {
    let n3 = t2[l3], u2 = [n3.direction[0] * n3.distance, n3.direction[1] * n3.distance, n3.direction[2] * n3.distance];
    r2.set(u2, l3 * 3);
    let d2 = a2.indexOf(n3.order);
    i2[l3] = d2 > 0 && a2.length > 1 ? Ne * (d2 / (a2.length - 1)) : 0, o2 = Math.max(o2, n3.distance);
    let f2 = e2.pieces[l3];
    if (f2.vertices) for (let e3 = 0; e3 < 3; e3++) s2[e3] = Math.min(s2[e3], f2.min[e3] + u2[e3], f2.min[e3]), c2[e3] = Math.max(c2[e3], f2.max[e3] + u2[e3], f2.max[e3]);
  }
  let l2 = K(e2.min, e2.max);
  return { offset: r2, delay: i2, reach: o2, growth: l2 > 0 && Number.isFinite(s2[0]) ? K(s2, c2) / l2 : 1 };
}
function Ge(e2, t2) {
  return Ve(t2, t2 + 0.62, e2);
}
var q = `explode`, Ke = `_part`, qe = new R(), Je = new R(), Ye = new j(), Xe = /^(ctl_|part_)/, Ze = /^mark_/;
function Qe(e2, t2) {
  let n2 = null, r2 = false;
  for (let i2 = e2; i2 && i2 !== t2; i2 = i2.parent) Xe.test(i2.name) && (n2 = i2.name), Ze.test(i2.name) && (r2 = true);
  return { carrier: n2, role: r2 ? `mark` : `surface` };
}
var $e = class {
  report;
  amount = { value: 0 };
  meshes = [];
  originals = /* @__PURE__ */ new Map();
  clones = /* @__PURE__ */ new Map();
  culled = /* @__PURE__ */ new Map();
  breakdown;
  plan;
  carriers;
  parts;
  constructor(e2, t2 = e2, n2 = null) {
    let r2 = performance.now();
    e2.updateWorldMatrix(true, true), Je.copy(t2.matrixWorld).invert();
    let i2 = [], a2 = [], o2 = !!n2?.length;
    e2.traverse((t3) => {
      let n3 = t3, r3 = n3.isMesh ? n3.geometry.getAttribute(`position`) : void 0;
      if (!r3) return;
      let s3 = new Float32Array(r3.count * 3);
      for (let e3 = 0; e3 < r3.count; e3++) s3[e3 * 3] = r3.getX(e3), s3[e3 * 3 + 1] = r3.getY(e3), s3[e3 * 3 + 2] = r3.getZ(e3);
      let c2 = n3.geometry.getIndex(), l2 = o2 ? n3.geometry.getAttribute(Ke) : void 0;
      if (l2 && l2.count === r3.count) {
        let e3 = new Float32Array(r3.count);
        for (let t4 = 0; t4 < r3.count; t4++) e3[t4] = l2.getX(t4);
        a2.push(e3);
      } else o2 = false;
      this.meshes.push(n3), i2.push({ positions: s3, index: c2 ? c2.array : null, toModel: qe.multiplyMatrices(Je, n3.matrixWorld).toArray(), ...Qe(n3, e2) });
    });
    let s2 = o2 && n2 ? Ue(i2, a2, n2) : null;
    this.parts = s2 ? n2 : null, this.breakdown = s2 ?? Be(i2), this.plan = s2 && n2 ? We(s2, n2) : He(this.breakdown), this.carriers = this.breakdown.pieces.map((e3) => e3.carrier), this.meshes.forEach((e3, t3) => {
      qe.multiplyMatrices(Je, e3.matrixWorld).invert();
      let n3 = qe.elements, r3 = this.breakdown.pieceOfVertex[t3], i3 = new Float32Array(r3.length * 4), a3 = new Float32Array(this.breakdown.pieces.length * 3).fill(NaN);
      for (let e4 = 0; e4 < r3.length; e4++) {
        let t4 = r3[e4];
        if (Number.isNaN(a3[t4 * 3])) {
          let e5 = this.plan.offset[t4 * 3], r4 = this.plan.offset[t4 * 3 + 1], i4 = this.plan.offset[t4 * 3 + 2];
          a3[t4 * 3] = n3[0] * e5 + n3[4] * r4 + n3[8] * i4, a3[t4 * 3 + 1] = n3[1] * e5 + n3[5] * r4 + n3[9] * i4, a3[t4 * 3 + 2] = n3[2] * e5 + n3[6] * r4 + n3[10] * i4;
        }
        i3[e4 * 4] = a3[t4 * 3], i3[e4 * 4 + 1] = a3[t4 * 3 + 1], i3[e4 * 4 + 2] = a3[t4 * 3 + 2], i3[e4 * 4 + 3] = this.plan.delay[t4];
      }
      e3.geometry.setAttribute(q, new he(i3, 4)), this.originals.set(e3, e3.material), e3.material = Array.isArray(e3.material) ? e3.material.map((e4) => this.cloneOf(e4)) : this.cloneOf(e3.material), this.culled.set(e3, e3.frustumCulled), e3.frustumCulled = false;
    }), this.report = { authored: !!this.parts, pieces: this.breakdown.pieces.filter((e3) => e3.vertices > 0).length, islands: this.breakdown.islands, reachMm: Math.round(this.plan.reach * 1e4) / 10, growth: Math.round(this.plan.growth * 100) / 100, ms: Math.round(performance.now() - r2) };
  }
  cloneOf(e2) {
    let t2 = this.clones.get(e2);
    if (t2) return t2;
    t2 = e2.clone();
    let n2 = e2.onBeforeCompile;
    return t2.onBeforeCompile = (e3, r2) => {
      n2?.call(t2, e3, r2), e3.uniforms.uExplode = this.amount, e3.vertexShader = e3.vertexShader.replace(`#include <common>`, `#include <common>
attribute vec4 ${q};
uniform float uExplode;`).replace(`#include <begin_vertex>`, `#include <begin_vertex>
	transformed += ${q}.xyz * smoothstep(${q}.w, ${q}.w + ${(1 - Ne).toFixed(4)}, uExplode);`);
    }, t2.customProgramCacheKey = () => `${e2.customProgramCacheKey?.() ?? ``}|m-atelier-explode`, this.clones.set(e2, t2), t2;
  }
  get separable() {
    return this.report.pieces > 1 && this.plan.reach > 0;
  }
  get value() {
    return this.amount.value;
  }
  set(e2) {
    this.amount.value = Math.min(1, Math.max(0, e2));
  }
  get swell() {
    return 1 + (this.plan.growth - 1) * this.amount.value;
  }
  positions() {
    return this.breakdown.pieces.map((e2, t2) => {
      let n2 = Ge(this.amount.value, this.plan.delay[t2]);
      return Ye.set(this.plan.offset[t2 * 3], this.plan.offset[t2 * 3 + 1], this.plan.offset[t2 * 3 + 2]).multiplyScalar(n2 * 1e3), { name: this.parts?.[t2]?.name ?? null, carrier: this.carriers[t2], vertices: e2.vertices, riders: e2.riders, mm: [Math.round(Ye.x * 100) / 100, Math.round(Ye.y * 100) / 100, Math.round(Ye.z * 100) / 100] };
    });
  }
  dispose() {
    for (let e2 of this.meshes) {
      e2.geometry.deleteAttribute(q);
      let t2 = this.originals.get(e2);
      t2 && (e2.material = t2), e2.frustumCulled = this.culled.get(e2) ?? true;
    }
    for (let e2 of this.clones.values()) e2.dispose();
    this.clones.clear(), this.originals.clear(), this.meshes.length = 0;
  }
}, J = 24, Y = Math.PI / 180, X = 0.012, Z = 0.26, et = 0.245, tt = -0.42, nt = 0.14, rt = { dark: { clear: 592138, base: [`#0a0a0b`, `#121110`], wash: [`rgba(255,240,224,0.44)`, `rgba(255,226,196,0)`], flute: 0.5, edge: 2055506, edgeGlow: 0.9, slab: 0.14, veil: [0.016, 0.016, 0.018], dim: 0.36, halo: [0.15, 0.135, 0.12], ghost: { color: 14674156, opacity: 0.3 }, key: 1.05, top: 0.9 }, light: { clear: 15328732, base: [`#f1eee7`, `#ddd8cc`], wash: [`rgba(255,255,255,0.95)`, `rgba(255,255,255,0)`], flute: 0.2, edge: 4165503, edgeGlow: 0.35, slab: 0.26, veil: [0.95, 0.94, 0.91], dim: 0.3, halo: [0.07, 0.07, 0.06], ghost: { color: 9148317, opacity: 0.34 }, key: 0.9, top: 0.5 } }, it = new ue().setFromEuler(new fe(-Math.PI / 2, Math.PI, 0, `YXZ`)), Q = new j(), at = new j(), ot = new ae(), st = new R(), ct = new le(), lt = new _e();
function ut(e2) {
  let t2 = [];
  return e2.traverse((e3) => {
    let n2 = e3, r2 = n2.isMesh ? n2.morphTargetDictionary?.IrisClosed : void 0;
    r2 !== void 0 && n2.morphTargetInfluences && t2.push(n2.morphTargetInfluences[r2]);
  }), t2;
}
function dt(e2, t2, n2) {
  let r2 = document.createElement(`canvas`);
  r2.width = e2, r2.height = t2, n2(r2.getContext(`2d`));
  let i2 = new de(r2);
  return i2.colorSpace = te, i2;
}
var ft = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`, pt = `
uniform sampler2D map; uniform vec2 step; varying vec2 vUv;
void main(){
  vec4 c = texture2D(map, vUv) * 0.2270270;
  c += (texture2D(map, vUv + step * 1.3846154) + texture2D(map, vUv - step * 1.3846154)) * 0.3162162;
  c += (texture2D(map, vUv + step * 3.2307692) + texture2D(map, vUv - step * 3.2307692)) * 0.0702703;
  gl_FragColor = c;
}`, mt = `
uniform sampler2D map; uniform float opacity; uniform vec3 tint; uniform float dim; uniform vec3 halo; uniform float aspect; varying vec2 vUv;
void main(){
  vec3 c = texture2D(map, vUv).rgb;
  // Frosted glass: what is behind is soft, a little flatter, and takes some of the glass's own tone.
  vec2 d = (vUv - vec2(0.5, 0.53)) * vec2(aspect, 1.0);
  float near = smoothstep(0.62, 0.0, length(d));
  c = mix(c, tint, dim * mix(1.3, 0.75, near));
  // A soft light behind the body in the hand, so that a black camera stands clear of a dark room.
  c += halo * near * near;
  // A grain of one step of the screen's depth, so that a dark gradient does not show as bands.
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  gl_FragColor = vec4(c, opacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`, ht = class {
  opts;
  canvas;
  renderer;
  scene = new ne();
  focus = new ne();
  camera = new N(J, 1, 0.02, 30);
  studio;
  loader;
  animator = new be();
  cb;
  tier;
  preset;
  reduced;
  items = [];
  display = new z();
  wall = new z();
  shadowMap = Ce();
  owned = [];
  builtFor = ``;
  cols = 5;
  rows = 2;
  pitchX = et;
  footRoom = 0.07;
  centre = new j();
  distance = 2;
  cssW = 1;
  cssH = 1;
  maxDpr;
  phase = `shelf`;
  selected = null;
  hovered = null;
  lift = 0;
  veil = 0;
  yaw = tt;
  pitch = nt;
  spinYaw = 0;
  spinPitch = 0;
  lastMove = 0;
  zoom = 1;
  baseUrl;
  exploder = null;
  partsOf = /* @__PURE__ */ new Map();
  explodeAmount = 0;
  detailToken = 0;
  parallax = new _e();
  parallaxTarget = new _e();
  frozen = new j();
  backdropA = null;
  backdropB = null;
  backdropStale = true;
  quadScene = new ne();
  quadCam = new re(-1, 1, 1, -1, 0, 1);
  quad;
  blurMat;
  veilMat;
  raf = 0;
  lastTime = 0;
  pendingFrames = 0;
  inFrame = false;
  disposed = false;
  contextLost = false;
  contextRestored = false;
  everLost = false;
  resizeObs;
  pointers = /* @__PURE__ */ new Map();
  pinch = 0;
  dragging = false;
  failed = [];
  loaded = 0;
  frames = 0;
  lastLabels = ``;
  constructor(e2) {
    this.opts = e2, this.canvas = e2.canvas, this.cb = e2.callbacks ?? {}, this.tier = e2.tier, this.preset = e2.preset, this.reduced = !!e2.reducedMotion, this.animator.instant = this.reduced, this.maxDpr = e2.tier === `high` ? 2 : 1.5, this.renderer = new ce({ canvas: this.canvas, antialias: true, alpha: false, powerPreference: `high-performance` }), this.renderer.toneMapping = 7, this.renderer.outputColorSpace = te, this.renderer.autoClear = false, this.renderer.transmissionResolutionScale = e2.tier === `high` ? 1 : 0.5, this.studio = new Ee(this.renderer), this.baseUrl = e2.baseUrl ?? ``, this.loader = new ye(e2.entries.length + 1, (e3) => this.disposeModel(e3), this.baseUrl);
    for (let e3 of [this.scene, this.focus]) {
      let t2 = new me(16777215, 1);
      t2.name = `key`, t2.position.set(-0.9, 1.3, 2.4);
      let n2 = new me(16773856, 1);
      n2.name = `top`, n2.position.set(0.15, 3, 0.5);
      let r2 = new L(16777215, 1710102, 0.3);
      if (r2.name = `hemi`, e3.add(t2, n2, r2), e3 === this.focus) {
        let t3 = new me(16777215, 1.5);
        t3.name = `rim`, t3.position.set(-1.3, 1.5, -1.7);
        let n3 = new me(16774374, 0.5);
        n3.name = `fill`, n3.position.set(1.6, 0.2, 1.4), e3.add(t3, n3);
      }
    }
    this.scene.add(this.wall, this.display), this.blurMat = new P({ uniforms: { map: { value: null }, step: { value: new _e() } }, vertexShader: ft, fragmentShader: pt, depthTest: false, depthWrite: false }), this.veilMat = new P({ uniforms: { map: { value: null }, opacity: { value: 0 }, tint: { value: new j() }, dim: { value: 0.4 }, halo: { value: new j() }, aspect: { value: 1 } }, vertexShader: ft, fragmentShader: mt, transparent: true, depthTest: false, depthWrite: false }), this.quad = new B(new F(2, 2), this.veilMat), this.quad.frustumCulled = false, this.quadScene.add(this.quad), e2.entries.forEach((e3, t2) => {
      let n2 = new z(), r2 = new z(), i2 = new z();
      n2.name = `place:${e3.id}`, r2.add(i2), n2.add(r2);
      let a2 = new B(new F(1, 1), new I({ map: this.shadowMap, transparent: true, depthWrite: false, color: 0, opacity: 0 }));
      a2.rotation.x = -Math.PI / 2, a2.renderOrder = 2;
      let o2 = new B(new pe(1, 1, 1), new I({ visible: false }));
      o2.userData.item = t2, n2.add(o2), this.display.add(n2, a2), this.items.push({ entry: e3, index: t2, root: n2, pivot: r2, holder: i2, shadow: a2, proxy: o2, model: null, lod: `lod1`, size: new j(0.14, 0.08, 0.04), maquette: null, home: new j(), hover: 0, triangles: 0 });
    }), this.canvas.addEventListener(`pointerdown`, this.onPointerDown), this.canvas.addEventListener(`pointermove`, this.onPointerMove), this.canvas.addEventListener(`pointerup`, this.onPointerUp), this.canvas.addEventListener(`pointercancel`, this.onPointerUp), this.canvas.addEventListener(`pointerleave`, this.onPointerLeave), this.canvas.addEventListener(`wheel`, this.onWheel, { passive: false }), this.canvas.addEventListener(`keydown`, this.onKeyDown), this.canvas.addEventListener(`webglcontextlost`, this.onContextLost), this.canvas.addEventListener(`webglcontextrestored`, this.onContextRestored), document.addEventListener(`visibilitychange`, this.onVisibility), this.resizeObs = new ResizeObserver(() => this.resize()), this.resizeObs.observe(this.canvas.parentElement ?? this.canvas), this.resize(), this.applyLook(), this.emitStatus(), this.loadAll();
  }
  async loadAll() {
    const queue63=this.items.slice(); await Promise.all(Array.from({length:3},async()=>{while(!this.disposed&&queue63.length)await this.loadItem(queue63.shift())})), this.disposed || (this.emitStatus(), this.invalidate(2));
  }
  async loadItem(e2) {
    let { asset: t2 } = e2.entry;
    try {
      let n2 = await this.loader.load(t2.id, `lod1`, t2.urls.lod1);
      if (this.disposed) return;
      this.place(e2, n2, `lod1`), this.failed = this.failed.filter((t3) => t3.id !== e2.entry.id);
    } catch (t3) {
      if (this.disposed || t3.name === `AbortError`) return;
      this.failed = [...this.failed.filter((t4) => t4.id !== e2.entry.id), { id: e2.entry.id, message: t3 instanceof Te ? t3.message : `This model could not be shown.` }];
    }
    this.loaded = this.items.filter((e3) => e3.model).length, this.emitStatus(), this.invalidate(2);
  }
  retry() {
    let e2 = this.items.filter((e3) => !e3.model);
    Promise.all(e2.map((e3) => this.loadItem(e3)));
  }
  place(e2, t2, n2) {
    let r2 = e2.model;
    r2 && r2 !== t2 && (this.restoreMaterials(r2), r2.scene.removeFromParent()), e2.model = t2, e2.lod = n2;
    let i2 = Math.min(this.tier === `high` ? 16 : 8, this.renderer.capabilities.getMaxAnisotropy()), a2 = 0;
    if (e2.entry.finish === `maquette` && !e2.maquette) {
      let t3 = rt[this.preset].ghost;
      e2.maquette = new M({ color: t3.color, roughness: 0.16, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06, transparent: true, opacity: t3.opacity, envMapIntensity: 1.5 });
    }
    t2.scene.traverse((t3) => {
      let n3 = t3;
      if (!n3.isMesh) return;
      let r3 = n3.geometry;
      a2 += (r3.getIndex()?.count ?? r3.getAttribute(`position`).count) / 3;
      let o3 = n3.morphTargetDictionary?.IrisClosed;
      if (o3 !== void 0 && n3.morphTargetInfluences && (n3.morphTargetInfluences[o3] = 0), e2.maquette) n3.userData.boutiqueOwn ??= n3.material, n3.material = e2.maquette;
      else for (let e3 of Array.isArray(n3.material) ? n3.material : [n3.material]) for (let t4 of ve(e3)) t4.anisotropy !== i2 && (t4.anisotropy = i2, t4.needsUpdate = true);
    }), e2.triangles = Math.round(a2), e2.holder.clear(), e2.holder.position.set(0, 0, 0), e2.entry.asset.kind === `lens` ? e2.holder.quaternion.copy(it) : e2.holder.quaternion.identity(), e2.holder.add(t2.scene);
    let o2 = e2.pivot.quaternion.clone();
    e2.pivot.quaternion.identity(), e2.pivot.position.set(0, 0, 0), e2.root.updateWorldMatrix(true, true), ot.setFromObject(t2.scene, true).applyMatrix4(st.copy(e2.root.matrixWorld).invert()), ot.getSize(e2.size);
    let s2 = ot.getCenter(Q);
    e2.holder.position.set(-s2.x, -s2.y, -s2.z), e2.pivot.position.set(0, e2.size.y / 2, 0), e2.pivot.quaternion.copy(o2), e2.proxy.scale.copy(e2.size).multiplyScalar(1.04), e2.proxy.position.set(0, e2.size.y / 2, 0), e2.shadow.scale.set(e2.size.x * 1.5 + 0.02, e2.size.z * 2.4 + 0.02, 1), this.positionItem(e2), this.backdropStale = true;
    if(e2.entry.asset.kind==='lens'){
      const key=e2.entry.id,datum=datum62[key]
      if(datum){
        const height=datum.seat*.001,dx=s2.x,dz=s2.z
        e2.pivot.position.y+=datum.lift*.001
        e2.baseLift62=datum.lift*.001
        e2.proxy.position.y+=e2.baseLift62
        if(e2.riser62){e2.riser62.removeFromParent();e2.riser62.geometry.dispose();e2.riser62.material.dispose()}
        const geometry = seatGeometry62(height,datum.bore*.001)
        const base=new B(geometry,new M({color:0xb5cfcf,transparent:true,opacity:.18,roughness:.17,depthWrite:false,metalness:.2,clearcoat:1}))
        base.position.set(e2.home.x-dx,height*.5+e2.home.y,e2.home.z-dz)
        base.userData={dx:-dx,h:height*.5,dz:-dz};base.renderOrder=5
        this.display.add(base);e2.riser62=base
      }
    }

  }
  restoreMaterials(e2) {
    e2.scene.traverse((e3) => {
      let t2 = e3;
      t2.isMesh && t2.userData.boutiqueOwn && (t2.material = t2.userData.boutiqueOwn, delete t2.userData.boutiqueOwn);
    });
  }
  disposeModel(e2) {
    this.restoreMaterials(e2), e2.scene.removeFromParent();
    let t2 = this.opts.entries.find((t3) => t3.asset.id === e2.id);
    xe(e2.scene, /* @__PURE__ */ new Set(), t2?.asset.materials === `embedded`);
  }
  shelfY(e2) {
    let t2 = this.rows <= 2 ? 0.3 : 0.205;
    return (this.rows - 1 - e2) * t2;
  }
  slot(e2) {
    let t2 = Math.floor(e2 / this.cols), n2 = e2 % this.cols;
    return new j((n2 - (Math.min(this.cols,this.items.length-t2*this.cols) - 1) / 2) * this.pitchX, this.shelfY(t2), 0);
  }
  positionItem(e2) {
    e2.home.copy(this.slot(e2.index)),e2.riser62&&e2.riser62.position.set(e2.home.x+e2.riser62.userData.dx,e2.home.y+e2.riser62.userData.h,e2.home.z+e2.riser62.userData.dz), e2.shadow.position.set(e2.home.x, e2.home.y + 6e-4, e2.home.z), e2 !== this.selected && (e2.root.position.copy(e2.home), e2.root.position.y += 0, e2.pivot.rotation.set(0, 0, 0), e2.shadow.material.opacity = e2.model ? this.shadowOpacity() : 0);
  }
  shadowOpacity() {
    return this.preset === `dark` ? 0.55 : 0.28;
  }
  build() {
    let e2 = this.cssW / this.cssH, t2 = e2 >= 1 ? Math.max(5, Math.ceil(this.items.length / 2)) : 2, n2 = `${t2}|${this.preset}|${Math.round(e2 * 50)}`;
    if (n2 === this.builtFor) return;
    this.builtFor = n2, this.cols = t2, this.rows = Math.ceil(this.items.length / t2), this.pitchX = t2 > 5 ? 4 * et / (t2 - 1) : et;
    for (let e3 of this.owned) e3.dispose();
    this.owned = [], this.wall.clear();
    for (let e3 of [...this.display.children]) e3.userData.fixture && this.display.remove(e3);
    let r2 = rt[this.preset], i2 = (t2 - 1) * this.pitchX + 0.147 + 0.15, a2 = this.shelfY(0), o2 = this.shelfY(this.rows - 1) - 0.085, s2 = a2 + 0.08 + 0.075;
    this.centre.set(0, (o2 + s2) / 2, 0);
    let c2 = (s2 - o2) / 2, l2 = i2 / 2 + 0.06, u2 = Math.tan(J / 2 * Y);
    this.distance = Math.max(c2 / u2, l2 / (u2 * e2)) * 1.06 + Z / 2;
    let d2 = (e3) => (this.owned.push(e3), e3), f2 = d2(new pe(i2, X, Z)), p2 = d2(new M({ color: 15332849, roughness: 0.03, metalness: 0, transparent: true, opacity: r2.slab, depthWrite: false, envMapIntensity: 1.8, clearcoat: 1, clearcoatRoughness: 0.02 })), m2 = d2(dt(4, 64, (e3) => {
      let t3 = e3.createLinearGradient(0, 0, 0, 64);
      t3.addColorStop(0, `#ffffff`), t3.addColorStop(0.1, `#bfeee2`), t3.addColorStop(0.3, `#5fb7a4`), t3.addColorStop(1, `#2c6b5f`), e3.fillStyle = t3, e3.fillRect(0, 0, 4, 64);
    })), h2 = d2(new F(i2, X)), g2 = d2(new F(Z, X)), _2 = d2(new I({ map: m2, color: new oe(r2.edge).multiplyScalar(r2.edgeGlow * 2.6).addScalar(0.12), transparent: true, opacity: 0.92 })), v2 = (e3) => (e3.userData.fixture = true, this.display.add(e3), e3), y2 = -0.36;
    for (let e3 = 0; e3 < this.rows; e3++) {
      let t3 = this.shelfY(e3) - X / 2, n3 = v2(new B(f2, p2));
      n3.position.set(0, t3, 0), n3.renderOrder = 3;
      let r3 = v2(new B(h2, _2));
      r3.position.set(0, t3, 0.1302), r3.renderOrder = 4;
      for (let e4 of [-1, 1]) {
        let n4 = v2(new B(g2, _2));
        n4.rotation.y = e4 * Math.PI / 2, n4.position.set(e4 * (i2 / 2 + 2e-4), t3, 0), n4.renderOrder = 4;
      }
    }
    let b2 = this.distance - y2, x2 = { w: 2 * b2 * u2 * e2 * 1.2 + 0.3, h: 2 * b2 * u2 * 1.2 + 0.3 }, S2 = b2 / this.distance, C2 = 1536, w2 = Math.max(256, Math.min(2048, Math.round(C2 * x2.h / x2.w))), T2 = (e3) => C2 / 2 + e3 * S2 / x2.w * C2, E2 = (e3) => w2 / 2 - (e3 - this.centre.y) * S2 / x2.h * w2, D2 = d2(dt(C2, w2, (e3) => {
      let t3 = e3.createLinearGradient(0, 0, 0, w2);
      t3.addColorStop(0, r2.base[0]), t3.addColorStop(1, r2.base[1]), e3.fillStyle = t3, e3.fillRect(0, 0, C2, w2);
      for (let t4 = 0; t4 < this.rows; t4++) {
        let n4 = E2(this.shelfY(t4)), a4 = (T2(i2 / 2) - T2(-i2 / 2)) * 0.62, o4 = 0.2 * S2 / x2.h * w2;
        e3.save(), e3.translate(C2 / 2, n4), e3.scale(1, o4 / a4);
        let s4 = e3.createRadialGradient(0, 0, 0, 0, 0, a4);
        s4.addColorStop(0, r2.wash[0]), s4.addColorStop(0.45, r2.wash[0].replace(/[\d.]+\)$/, (e4) => `${(parseFloat(e4) * 0.42).toFixed(3)})`)), s4.addColorStop(1, r2.wash[1]), e3.fillStyle = s4, e3.fillRect(-a4, -a4, a4 * 2, a4 * 2), e3.restore();
      }
      let n3 = Math.max(10, 0.032 * S2 / x2.w * C2), a3 = e3.createLinearGradient(0, 0, n3, 0), o3 = r2.flute;
      a3.addColorStop(0, `rgba(0,0,0,${0.3 * o3})`), a3.addColorStop(0.18, `rgba(255,255,255,${0.16 * o3})`), a3.addColorStop(0.5, `rgba(255,255,255,0)`), a3.addColorStop(0.86, `rgba(0,0,0,${0.22 * o3})`), a3.addColorStop(1, `rgba(0,0,0,${0.3 * o3})`);
      let s3 = document.createElement(`canvas`);
      s3.width = Math.round(n3), s3.height = 4;
      let c3 = s3.getContext(`2d`);
      c3.fillStyle = a3, c3.fillRect(0, 0, n3, 4), e3.fillStyle = e3.createPattern(s3, `repeat`), e3.fillRect(0, 0, C2, w2);
      let l3 = e3.createRadialGradient(C2 / 2, w2 / 2, Math.min(C2, w2) * 0.35, C2 / 2, w2 / 2, Math.hypot(C2, w2) * 0.56);
      l3.addColorStop(0, `rgba(0,0,0,0)`), l3.addColorStop(1, this.preset === `dark` ? `rgba(0,0,0,0.62)` : `rgba(120,110,90,0.22)`), e3.fillStyle = l3, e3.fillRect(0, 0, C2, w2);
    }));
    D2.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    let O2 = new B(d2(new F(x2.w, x2.h)), d2(new I({ map: D2 })));
    O2.position.set(0, this.centre.y, y2), this.wall.add(O2);
    for (let e3 of this.items) this.positionItem(e3);
    this.backdropStale = true;
  }
  applyLook() {
    let e2 = Se[this.preset], t2 = rt[this.preset];
    this.renderer.setClearColor(t2.clear, 1), this.renderer.toneMappingExposure = e2.exposure;
    let n2 = this.studio.bake({ preset: this.preset, keyAzimuth: -28, keyElevation: 46, stripAzimuth: 24, stripHeight: 0.55, stripOn: true });
    for (let r2 of [this.scene, this.focus]) r2.environment = n2, r2.environmentIntensity = e2.envIntensity * (r2 === this.focus ? 1.3 : 1), r2.getObjectByName(`key`).intensity = e2.keyLight * t2.key, r2.getObjectByName(`top`).intensity = t2.top;
    this.veilMat.uniforms.tint.value.set(...t2.veil), this.veilMat.uniforms.dim.value = t2.dim, this.veilMat.uniforms.halo.value.set(...t2.halo);
    for (let e3 of this.items) {
      let n3 = e3.maquette;
      n3 && (n3.color.setHex(t2.ghost.color), n3.opacity = t2.ghost.opacity);
    }
  }
  setPreset(e2) {
    e2 !== this.preset && (this.preset = e2, this.applyLook(), this.build(), this.invalidate(2));
  }
  setReducedMotion(e2) {
    this.reduced = e2, this.animator.instant = e2;
  }
  setFootRoom(e2) {
    let t2 = V(e2, 0.07, 0.45);
    Math.abs(t2 - this.footRoom) < 5e-3 || (this.footRoom = t2, this.invalidate());
  }
  poseCamera() {
    let e2 = this.phase !== `shelf`, t2 = e2 ? this.frozen : Q.set(this.parallax.x * 0.085, this.parallax.y * 0.045, 0);
    e2 || this.frozen.copy(t2), this.camera.position.set(this.centre.x + t2.x, this.centre.y + 0.07 + t2.y, this.distance), this.camera.lookAt(this.centre.x + t2.x * 0.25, this.centre.y + t2.y * 0.25, 0), this.camera.updateMatrixWorld();
  }
  holdDistance(e2) {
    let t2 = Math.tan(J / 2 * Y), n2 = this.cssW / this.cssH, r2 = this.exploder?.swell ?? 1, i2 = e2.entry.asset.kind === `lens` ? 1 + (r2 - 1) * 1.35 : r2, a2 = Math.min(0.5, 0.8 * (1 - this.footRoom)), o2 = Math.max(e2.size.y / (2 * t2 * a2), e2.size.x / (2 * t2 * n2 * 0.7)) * i2;
    return V(o2 / this.zoom, 0.1, this.distance * 0.94);
  }
  applyHold() {
    let e2 = this.selected;
    if (!e2) return;
    let t2 = H.inOut(this.lift), n2 = this.holdDistance(e2);
    this.camera.getWorldDirection(Q);
    let r2 = at.copy(this.camera.position).addScaledVector(Q, n2);
    r2.y += n2 * Math.tan(J / 2 * Y) * this.footRoom * (1 - 0.6 * this.explodeAmount);
    let i2 = Q.copy(e2.home);
    i2.y += e2.size.y / 2 + 0, e2.root.position.lerpVectors(i2, r2, t2), e2.root.position.y += Math.sin(Math.PI * t2) * 0.035 - e2.size.y / 2, e2.pivot.rotation.set(this.pitch * t2, this.yaw * t2, 0, `XYZ`), e2.shadow.material.opacity = this.shadowOpacity() * (1 - t2);
  }
  choose(e2) {
    this.cb.onChoose ? this.cb.onChoose(e2) : this.select(e2);
  }
  select(e2) {
    if (e2 === (this.selected?.entry.id ?? null) && this.phase !== `returning`) return;
    if (e2 === null) {
      this.putBack();
      return;
    }
    let t2 = this.items.find((t3) => t3.entry.id === e2 && t3.model);
    t2 && (this.selected && this.finishReturn(), this.hover(null), this.selected = t2, this.phase = `lifting`, this.yaw = tt, this.pitch = nt, this.spinYaw = this.spinPitch = 0, this.zoom = 1, this.explodeAmount = 0, this.poseCamera(), this.focus.add(t2.root), this.captureBackdrop(), this.animator.to(`lift`, this.lift, 1, 950, (e3) => {
      this.lift = e3, this.veil = e3;
    }, H.linear, () => {
      this.phase = `inspect`, this.emitStatus();
    }), this.emitStatus(), this.invalidate(2));
  }
  putBack() {
    if (!this.selected || this.phase === `returning`) return;
    this.phase = `returning`, this.detailToken++, this.animator.cancel(`lift`);
    let e2 = this.explodeAmount, t2 = () => this.animator.to(`lift`, this.lift, 0, 800, (e3) => {
      this.lift = e3, this.veil = e3;
    }, H.linear, () => this.finishReturn());
    e2 > 1e-3 ? this.animator.to(`explode`, e2, 0, 300 + 500 * e2, (e3) => this.applyExplode(e3), H.inOut, t2) : t2(), this.emitStatus(), this.invalidate(2);
  }
  finishReturn() {
    let e2 = this.selected;
    e2 && (this.animator.cancel(`lift`), this.animator.cancel(`explode`), this.animator.cancel(`spin`), this.exploder?.dispose(), this.exploder = null, this.explodeAmount = 0, this.selected = null, this.lift = this.veil = 0, this.phase = `shelf`, this.display.add(e2.root), e2.lod === `lod0` && this.loader.has(ye.key(e2.entry.asset.id, `lod1`)) && this.loader.load(e2.entry.asset.id, `lod1`, e2.entry.asset.urls.lod1).then((t2) => {
      this.disposed || this.selected === e2 || (this.place(e2, t2, `lod1`), this.trim(), this.invalidate(2));
    }), this.positionItem(e2), this.emitStatus(), this.invalidate(2));
  }
  trim() {
    this.loader.trim(new Set(this.items.filter((e2) => e2.model).map((e2) => e2.model.key)));
  }
  prepareExploder() {
    let e2 = this.selected;
    if (!e2?.model || this.phase !== `inspect`) return;
    let { id: t2, partsUrl: n2 } = e2.entry;
    (!n2 || e2.entry.finish !== `own` || this.partsOf.has(t2)) && (this.exploder?.dispose(), this.exploder = new $e(e2.model.scene, e2.holder, this.partsOf.get(t2) ?? null), this.exploder.set(this.explodeAmount));
  }
  async fetchParts(e2) {
    let { id: t2, partsUrl: n2, finish: r2 } = e2.entry;
    if (!n2 || r2 !== `own` || this.partsOf.has(t2)) return;
    let i2 = null;
    try {
      let e3 = await fetch(this.baseUrl + n2);
      if (e3.ok) {
        let t3 = await e3.json();
        t3.schema === `m-atelier.parts/1` && Array.isArray(t3.parts) && t3.parts.length > 0 && t3.parts.length < 65536 && t3.parts.every((e4) => Number.isInteger(e4.id) && Array.isArray(e4.direction) && e4.direction.length === 3 && e4.direction.every(Number.isFinite) && Number.isFinite(e4.distance) && e4.distance >= 0 && e4.distance < 0.5 && Number.isFinite(e4.order)) && (i2 = t3.parts);
      }
    } catch {
      i2 = null;
    }
    this.disposed || (this.partsOf.set(t2, i2), this.selected === e2 && this.phase === `inspect` && (this.prepareExploder(), this.applyHold(), this.emitStatus(), this.invalidate(2)));
  }
  upgradeDetail() {
    let e2 = this.selected;
    if (!e2 || this.tier !== `high` || e2.lod === `lod0` || e2.entry.finish !== `own`) return;
    let { asset: t2 } = e2.entry;
    if (t2.urls.lod0 === t2.urls.lod1) return;
    let n2 = ++this.detailToken;
    this.loader.load(t2.id, `lod0`, t2.urls.lod0).then((t3) => {
      this.disposed || n2 !== this.detailToken || this.selected !== e2 || this.phase !== `inspect` || (this.exploder?.dispose(), this.exploder = null, this.place(e2, t3, `lod0`), this.prepareExploder(), this.applyHold(), this.emitStatus(), this.invalidate(2));
    }).catch(() => void 0);
  }
  applyExplode(e2) {
    this.explodeAmount = V(e2, 0, 1), this.exploder?.set(this.explodeAmount), this.emitStatus();
  }
  setExplode(e2, t2 = false) {
    if (this.phase !== `inspect` || !this.exploder?.separable) return;
    let n2 = V(e2, 0, 1);
    this.animator.cancel(`explode`), t2 ? this.animator.to(`explode`, this.explodeAmount, n2, 700 + 900 * Math.abs(n2 - this.explodeAmount), (e3) => this.applyExplode(e3), H.inOut) : this.applyExplode(n2), this.invalidate(2);
  }
  turnBy(e2, t2) {
    this.phase === `inspect` && (this.yaw += e2, this.pitch = V(this.pitch + t2, -1.45, 1.45), this.invalidate());
  }
  zoomBy(e2) {
    this.phase === `inspect` && (this.zoom = V(this.zoom * e2, 0.55, 3.2), this.invalidate());
  }
  resetHold() {
    if (this.phase !== `inspect`) return;
    this.spinYaw = this.spinPitch = 0;
    let e2 = this.yaw, t2 = this.pitch, n2 = this.zoom;
    this.animator.to(`spin`, 0, 1, 500, (r2) => {
      this.yaw = e2 + (tt - e2) * r2, this.pitch = t2 + (nt - t2) * r2, this.zoom = n2 + (1 - n2) * r2;
    }, H.inOut), this.invalidate();
  }
  captureBackdrop() {
    let e2 = Math.max(64, Math.round(this.cssW / 3)), t2 = Math.max(64, Math.round(this.cssH / 3));
    if (!this.backdropA || this.backdropA.width !== e2 || this.backdropA.height !== t2) {
      this.backdropA?.dispose(), this.backdropB?.dispose();
      let n3 = () => new ie(e2, t2, { type: se, minFilter: ge, magFilter: ge, depthBuffer: true });
      this.backdropA = n3(), this.backdropB = n3();
    }
    let n2 = this.renderer;
    n2.setRenderTarget(this.backdropA), n2.clear(), n2.render(this.scene, this.camera), this.quad.material = this.blurMat;
    for (let r2 = 0; r2 < 2; r2++) this.blurMat.uniforms.map.value = this.backdropA.texture, this.blurMat.uniforms.step.value.set((1 + r2) / e2, 0), n2.setRenderTarget(this.backdropB), n2.clear(), n2.render(this.quadScene, this.quadCam), this.blurMat.uniforms.map.value = this.backdropB.texture, this.blurMat.uniforms.step.value.set(0, (1 + r2) / t2), n2.setRenderTarget(this.backdropA), n2.clear(), n2.render(this.quadScene, this.quadCam);
    n2.setRenderTarget(null), this.quad.material = this.veilMat, this.veilMat.uniforms.map.value = this.backdropA.texture, this.backdropStale = false;
  }
  itemAt(e2) {
    let t2 = this.canvas.getBoundingClientRect();
    lt.set((e2.clientX - t2.left) / t2.width * 2 - 1, -((e2.clientY - t2.top) / t2.height * 2 - 1)), ct.setFromCamera(lt, this.camera);
    let n2 = ct.intersectObjects(this.items.filter((e3) => e3.model).map((e3) => e3.proxy), false);
    return n2.length ? this.items[n2[0].object.userData.item] : null;
  }
  hover(e2) {
    let t2 = e2 ? this.items.find((t3) => t3.entry.id === e2 && t3.model) ?? null : null;
    if (t2 === this.hovered || t2 && this.phase !== `shelf`) return;
    let n2 = this.hovered;
    this.hovered = t2;
    for (let e3 of [n2, t2]) e3 && this.animator.to(`hover:${e3.index}`, e3.hover, +(e3 === t2), 220, (t3) => {
      e3.hover = t3, this.positionItem(e3);
    }, H.out);
    this.canvas.style.cursor = t2 ? `pointer` : ``, this.emitStatus(), this.invalidate();
  }
  onPointerDown = (e2) => {
    (e2.button === 0 || e2.pointerType !== `mouse`) && (this.pointers.set(e2.pointerId, { x: e2.clientX, y: e2.clientY, x0: e2.clientX, y0: e2.clientY, t0: performance.now() }), this.canvas.setPointerCapture?.(e2.pointerId), this.pinch = 0, this.dragging = false, this.spinYaw = this.spinPitch = 0, this.cb.onUserInteraction?.());
  };
  onPointerMove = (e2) => {
    let t2 = this.pointers.get(e2.pointerId);
    if (!t2) {
      if (e2.pointerType === `mouse` && this.phase === `shelf`) {
        let t3 = this.canvas.getBoundingClientRect();
        this.parallaxTarget.set(V((e2.clientX - t3.left) / t3.width * 2 - 1, -1, 1), V(-((e2.clientY - t3.top) / t3.height * 2 - 1), -1, 1)), this.hover(this.itemAt(e2)?.entry.id ?? null), this.invalidate();
      }
      return;
    }
    let n2 = e2.clientX - t2.x, r2 = e2.clientY - t2.y;
    if (t2.x = e2.clientX, t2.y = e2.clientY, Math.hypot(t2.x - t2.x0, t2.y - t2.y0) > 6 && (this.dragging = true), this.phase !== `inspect`) return;
    if (this.pointers.size >= 2) {
      let [e3, t3] = [...this.pointers.values()], n3 = Math.hypot(e3.x - t3.x, e3.y - t3.y);
      this.pinch > 0 && n3 > 0 && this.zoomBy(n3 / this.pinch), this.pinch = n3;
      return;
    }
    if (!this.dragging) return;
    this.animator.cancel(`spin`);
    let i2 = 2.6 / Math.min(this.cssW, this.cssH);
    this.turnBy(n2 * i2, r2 * i2 * 0.8);
    let a2 = performance.now(), o2 = V(a2 - this.lastMove, 8, 80);
    this.lastMove = a2, this.spinYaw = n2 * i2 / o2, this.spinPitch = r2 * i2 * 0.8 / o2;
  };
  onPointerUp = (e2) => {
    let t2 = this.pointers.get(e2.pointerId);
    if (this.pointers.delete(e2.pointerId), this.pinch = 0, !t2) return;
    let n2 = !this.dragging && performance.now() - t2.t0 < 600 && e2.type === `pointerup`;
    if (this.phase === `shelf` && n2) {
      let t3 = this.itemAt(e2);
      t3 && this.choose(t3.entry.id);
    } else this.phase === `inspect` && this.dragging && !this.reduced && this.pointers.size === 0 && performance.now() - this.lastMove < 90 ? this.invalidate() : this.spinYaw = this.spinPitch = 0;
    this.dragging = false;
  };
  onPointerLeave = () => {
    this.parallaxTarget.set(0, 0), this.hover(null), this.invalidate();
  };
  onWheel = (e2) => {
    this.phase === `inspect` && (e2.preventDefault(), this.zoomBy(Math.exp(-e2.deltaY * 12e-4)), this.cb.onUserInteraction?.());
  };
  onKeyDown = (e2) => {
    if (this.phase !== `inspect` || e2.altKey || e2.ctrlKey || e2.metaKey) return;
    let t2 = 10 * Y, n2 = e2.key;
    if (n2 === `ArrowLeft`) this.turnBy(-t2, 0);
    else if (n2 === `ArrowRight`) this.turnBy(t2, 0);
    else if (n2 === `ArrowUp`) this.turnBy(0, -t2);
    else if (n2 === `ArrowDown`) this.turnBy(0, t2);
    else if (n2 === `+` || n2 === `=`) this.zoomBy(1.2);
    else if (n2 === `-` || n2 === `_`) this.zoomBy(1 / 1.2);
    else if (n2 === `0`) this.resetHold();
    else if (n2 === `Escape`) this.choose(null);
    else return;
    e2.preventDefault(), this.cb.onUserInteraction?.();
  };
  onVisibility = () => {
    document.hidden || this.invalidate(2);
  };
  onContextLost = (e2) => {
    e2.preventDefault(), this.contextLost = true, this.everLost = true, this.raf && cancelAnimationFrame(this.raf), this.raf = 0, this.emitStatus();
  };
  onContextRestored = () => {
    this.contextRestored = true, this.emitStatus();
  };
  invalidate(e2 = 1) {
    this.pendingFrames = Math.max(this.pendingFrames, e2), this.inFrame || this.raf || this.disposed || this.contextLost || document.hidden || (this.raf = requestAnimationFrame(this.loop));
  }
  loop = (e2) => {
    if (this.raf = 0, this.disposed || this.contextLost) return;
    this.inFrame = true;
    let t2 = false;
    try {
      t2 = this.frame(e2);
    } finally {
      this.inFrame = false;
    }
    t2 || this.pendingFrames > 0 ? this.raf = requestAnimationFrame(this.loop) : this.lastTime = 0;
  };
  frame(e2) {
    let t2 = this.lastTime ? Math.min(e2 - this.lastTime, 100) : 16;
    this.lastTime = e2;
    let n2 = this.animator.step(t2);
    if (this.phase === `shelf`) {
      let e3 = this.reduced ? 1 : 1 - Math.exp(-t2 / 140);
      this.parallax.lerp(this.parallaxTarget, e3), this.parallax.distanceTo(this.parallaxTarget) > 2e-3 ? n2 = true : this.parallax.copy(this.parallaxTarget);
    } else if (this.phase === `inspect` && this.pointers.size === 0 && (Math.abs(this.spinYaw) > 2e-5 || Math.abs(this.spinPitch) > 2e-5)) {
      this.yaw += this.spinYaw * t2, this.pitch = V(this.pitch + this.spinPitch * t2, -1.45, 1.45);
      let e3 = Math.exp(-t2 / 220);
      this.spinYaw *= e3, this.spinPitch *= e3, n2 = true;
    }
    this.poseCamera(), this.selected && this.applyHold();
    let r2 = this.renderer;
    return this.phase === `shelf` ? (r2.clear(), r2.render(this.scene, this.camera)) : (this.backdropStale && this.captureBackdrop(), r2.clear(), this.veil < 0.999 && r2.render(this.scene, this.camera), this.veilMat.uniforms.opacity.value = H.inOut(this.veil), r2.render(this.quadScene, this.quadCam), r2.clearDepth(), !this.canvas.parentElement?.hasAttribute("data-instrument") && r2.render(this.focus, this.camera)), this.frames++, this.pendingFrames = Math.max(0, this.pendingFrames - 1), this.emitLabels(), n2;
  }
  resize() {
    if (this.disposed) return;
    let e2 = this.canvas.parentElement ?? this.canvas, t2 = Math.max(1, Math.round(e2.clientWidth)), n2 = Math.max(1, Math.round(e2.clientHeight));
    t2 === this.cssW && n2 === this.cssH && this.builtFor || (this.cssW = t2, this.cssH = n2, this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.maxDpr)), this.renderer.setSize(t2, n2, false), this.camera.aspect = t2 / n2, this.camera.updateProjectionMatrix(), this.veilMat.uniforms.aspect.value = t2 / n2, this.build(), this.backdropStale = true, this.lastLabels = ``, this.invalidate(2));
  }
  emitLabels() {
    if (!this.cb.onLabels) return;
    let e2 = this.items.map((e3) => {
      Q.set(e3.home.x, e3.home.y - X, Z / 2).project(this.camera);
      let t3 = (Q.x * 0.5 + 0.5) * this.cssW, n2 = (-Q.y * 0.5 + 0.5) * this.cssH, r2 = this.camera.position.distanceTo(at.set(e3.home.x, e3.home.y, Z / 2));
      return { id: e3.entry.id, x: Math.round(t3 * 10) / 10, y: Math.round(n2 * 10) / 10, pxPerMm: Math.round(this.cssH / (2 * r2 * Math.tan(J / 2 * Y)) / 1e3 * 1e3) / 1e3 };
    }), t2 = JSON.stringify(e2);
    t2 !== this.lastLabels && (this.lastLabels = t2, this.cb.onLabels(e2));
  }
  getStatus() {
    return { load: this.loaded + this.failed.length >= this.items.length ? `ready` : `loading`, loaded: this.loaded, total: this.items.length, present: this.items.filter((e2) => e2.model).map((e2) => e2.entry.id), failed: this.failed, cols: this.cols, rows: this.rows, phase: this.phase, selected: this.selected?.entry.id ?? null, hovered: this.hovered?.entry.id ?? null, explode: Math.round(this.explodeAmount * 1e3) / 1e3, pieces: this.exploder ? this.exploder.report.pieces : null, authoredParts: this.exploder?.report.authored ?? false, detail: this.selected ? this.selected.lod : null, contextLost: this.contextLost, contextRestored: this.contextRestored };
  }
  lastStatus = ``;
  emitStatus() {
    let e2 = this.getStatus(), t2 = JSON.stringify(e2);
    t2 !== this.lastStatus && (this.lastStatus = t2, this.cb.onStatus?.(e2));
  }
  getDebugState() {
    return { animating: this.animator.active || this.raf !== 0 || this.pendingFrames > 0, frames: this.frames, distance: this.distance, yaw: this.yaw, pitch: this.pitch, zoom: this.zoom, lift: this.lift, camera: this.camera.position.toArray(), items: this.items.map((e2) => ({ id: e2.entry.id, asset: e2.entry.asset.id, finish: e2.entry.finish, loaded: !!e2.model, lod: e2.lod, triangles: e2.triangles, leaves: e2.model ? ut(e2.model.scene) : [], sizeMm: e2.size.toArray().map((e3) => Math.round(e3 * 1e4) / 10), home: e2.home.toArray().map((e3) => Math.round(e3 * 1e4) / 1e4), at: e2.root.position.toArray().map((e3) => Math.round(e3 * 1e4) / 1e4), scale: e2.root.getWorldScale(Q).toArray(), inHand: e2 === this.selected })), exploder: this.exploder ? { ...this.exploder.report, separable: this.exploder.separable, swell: this.exploder.swell, positions: this.exploder.positions() } : null, loader: { ...this.loader.stats, cached: this.loader.size } };
  }
  get explodeReport() {
    return this.exploder?.report ?? null;
  }
  capture(e2 = `image/png`) {
    return this.frame(performance.now()), this.canvas.toDataURL(e2);
  }
  debugLoseContext() {
    this.renderer.getContext().getExtension(`WEBGL_lose_context`)?.loseContext();
  }
  dispose() {
    if (this.disposed = true, this.detailToken++, this.raf && cancelAnimationFrame(this.raf), this.resizeObs.disconnect(), this.canvas.removeEventListener(`pointerdown`, this.onPointerDown), this.canvas.removeEventListener(`pointermove`, this.onPointerMove), this.canvas.removeEventListener(`pointerup`, this.onPointerUp), this.canvas.removeEventListener(`pointercancel`, this.onPointerUp), this.canvas.removeEventListener(`pointerleave`, this.onPointerLeave), this.canvas.removeEventListener(`wheel`, this.onWheel), this.canvas.removeEventListener(`keydown`, this.onKeyDown), this.canvas.removeEventListener(`webglcontextlost`, this.onContextLost), this.canvas.removeEventListener(`webglcontextrestored`, this.onContextRestored), document.removeEventListener(`visibilitychange`, this.onVisibility), this.animator.clear(), this.loader.cancelExcept(/* @__PURE__ */ new Set()), this.exploder?.dispose(), this.exploder = null, !this.everLost) {
      this.loader.clear(), this.studio.dispose();
      for (let e2 of this.owned) e2.dispose();
      for (let e2 of this.items) e2.maquette?.dispose(), e2.shadow.material.dispose(), e2.shadow.geometry.dispose(), e2.proxy.material.dispose(), e2.proxy.geometry.dispose();
      this.shadowMap.dispose(), this.backdropA?.dispose(), this.backdropB?.dispose(), this.blurMat.dispose(), this.veilMat.dispose(), this.quad.geometry.dispose();
    }
    this.renderer.dispose(), De(this.canvas, this.renderer);
  }
}, $ = u(), gt = { model: `accepted model`, study: `original study in progress`, maquette: `maquette, holding the place` };
function _t({ className: e2 = `` }) {
  let t2 = k(), n2 = _((e3) => e3.env), a2 = _((e3) => e3.reducedMotion), o2 = t2.path === `/` ? t2.params.get(`c`) : null, s2 = t2.path === `/` ? Ae(t2.params.get(`s`), o2) : `film`, l2 = W.find((e3) => e3.id === s2), u2 = l2.kind, d2 = (0, U.useMemo)(() => G(s2, O()?.withoutStudy ?? []), [s2]), f2 = (0, U.useMemo)(() => je(d2), [d2]), p2 = l2.things, m2 = (0, U.useRef)(null), h2 = (0, U.useRef)(null), g2 = (0, U.useRef)(/* @__PURE__ */ new Map()), y2 = (0, U.useRef)([]), [x2, S2] = (0, U.useState)(null), [C2, w2] = (0, U.useState)(false), [T2, D2] = (0, U.useState)(0), A2 = (0, U.useRef)(0), j2 = t2.path === `/` ? t2.params.get(`c`) : null, M2 = t2.path === `/` ? Math.min(100, Math.max(0, Number(t2.params.get(`x`)) || 0)) : 0, N2 = (0, U.useRef)(null), P2 = (0, U.useRef)(0), te2 = (0, U.useRef)(() => void 0), F2 = () => {
    for (let e3 of y2.current) {
      let t3 = g2.current.get(e3.id);
      t3 && (t3.style.transform = `translate(${e3.x}px, ${e3.y}px) translate(-50%, 0)`);
    }
  };
  (0, U.useEffect)(() => {
    let e3 = m2.current;
    if (!e3 || !we()) {
      w2(true);
      return;
    }
    let t3;
    try {
      t3 = new ht({ canvas: e3, entries: f2, tier: _.getState().tier, preset: _.getState().env, baseUrl: `./`, reducedMotion: _.getState().reducedMotion, callbacks: { onStatus: S2, onLabels: (e4) => {
        y2.current = e4, F2();
      }, onChoose: (e4) => te2.current(e4) } });
    } catch {
      w2(true);
      return;
    }
    let refresh = () => t3.invalidate(2);
    e3.parentElement.addEventListener("instrument-change", refresh);
    return h2.current = t3, N2.current = null, S2(t3.getStatus()), O() && (window.__boutique = t3), () => {
      e3.parentElement?.removeEventListener("instrument-change", refresh), O() && delete window.__boutique, h2.current = null, t3.dispose();
    };
  }, [T2, s2]), (0, U.useEffect)(() => h2.current?.setPreset(n2), [n2, T2]), (0, U.useEffect)(() => h2.current?.setReducedMotion(a2), [a2, T2]), (0, U.useEffect)(() => {
    !x2?.contextRestored || A2.current >= 3 || (A2.current++, S2(null), D2((e3) => e3 + 1));
  }, [x2?.contextRestored]);
  let ne2 = x2?.loaded ?? 0;
  (0, U.useEffect)(() => {
    let e3 = h2.current;
    if (!e3 || !x2) return;
    let t3 = e3.getStatus();
    (j2 ?? null) === t3.selected && t3.phase !== `returning` || j2 && !d2.some((e4) => e4.id === j2) || e3.select(j2 ?? null);
  }, [j2, ne2, T2, x2?.phase]), (0, U.useEffect)(() => {
    let e3 = h2.current;
    if (!e3 || x2?.phase !== `inspect` || x2.pieces === null || !x2.selected) return;
    let t3 = `${x2.selected}:${M2}`;
    N2.current !== t3 && (N2.current = t3, Math.abs(x2.explode * 100 - M2) > 0.5 && e3.setExplode(M2 / 100, true));
  }, [x2?.phase, x2?.pieces, x2?.selected, M2]);
  let I2 = (e3, t3 = 0) => {
    window.clearTimeout(P2.current), N2.current = e3 ? `${e3}:${t3}` : null, E(`/`, e3 ? { c: e3, ...t3 > 0 ? { x: String(t3) } : {} } : s2 === `film` ? void 0 : { s: s2 }, { replace: !!j2 && !!e3 });
  }, re2 = (e3) => {
    e3 !== s2 && (window.clearTimeout(P2.current), N2.current = null, S2(null), E(`/`, e3 === `film` ? void 0 : { s: e3 }));
  };
  te2.current = I2;
  let ie2 = (e3, t3 = false) => {
    let n3 = h2.current, r2 = x2?.selected;
    n3 && r2 && (n3.setExplode(e3 / 100, t3), window.clearTimeout(P2.current), N2.current = `${r2}:${Math.round(e3)}`, P2.current = window.setTimeout(() => I2(r2, Math.round(e3)), 350));
  };
  (0, U.useEffect)(() => () => window.clearTimeout(P2.current), []);
  const lens61 = x.find((v2) => v2.id === t2.params.get("lens"))?.id, camera61 = T.find((v2) => v2.id === t2.params.get("camera"))?.id;
  let L2 = x2?.selected ? d2.find((e3) => e3.id === x2.selected) ?? null : null, ae2 = !!L2 && (x2?.phase === `inspect` || x2?.phase === `lifting`), R2 = Math.round((x2?.explode ?? 0) * 100), oe2 = x2?.pieces !== null && x2?.pieces !== void 0 && x2.pieces < 2, se2 = f2.length, z2 = (0, U.useMemo)(() => r(L2?.id), [L2?.id]), [ce2, le2] = (0, U.useState)(null);
  (0, U.useEffect)(() => {
    ee.setKit(L2 ? L2.kind === `body` ? { bodyId: L2.id, lensId: null } : { bodyId: null, lensId: L2.id } : { bodyId: null, lensId: null }), le2(null);
  }, [L2?.id, L2?.kind]);
  let ue2 = (e3) => void ee.playNow({ action: e3.action, state: e3.takes[0].state }).then((e4) => e4 && le2(e4)), de2 = ce2 ?? z2[0]?.takes[0] ?? null, fe2 = (0, U.useRef)(null);
  return (0, U.useEffect)(() => {
    let e3 = fe2.current, t3 = m2.current, n3 = h2.current;
    if (!e3 || !t3 || !n3 || typeof ResizeObserver > `u`) return;
    let r2 = () => n3.setFootRoom((e3.offsetHeight + 16) / Math.max(1, t3.clientHeight));
    r2();
    let i2 = new ResizeObserver(r2);
    return i2.observe(e3), i2.observe(t3), () => i2.disconnect();
  }, [L2?.id, T2, s2]), C2 ? (0, $.jsxs)(`div`, { className: `boutique boutique--flat ${e2}`, "data-testid": `boutique`, children: [(0, $.jsx)(`ul`, { className: `boutique-flat`, "data-testid": `boutique-flat`, children: d2.map((e3) => (0, $.jsx)(`li`, { children: (0, $.jsxs)(`a`, { href: b(e3.page), children: [u2 === `body` && (0, $.jsx)(v, { bodyId: e3.id, lensId: null, scale: 1.1 }), (0, $.jsx)(`span`, { children: e3.short })] }) }, e3.id)) }), (0, $.jsx)(`p`, { className: `soft`, children: `Outlines to scale. The glass shelves need WebGL 2.` })] }) : (0, $.jsxs)(`div`, { className: `boutique ${e2}`, "data-testid": `boutique`, "data-kind": u2, "data-case": s2, "data-phase": x2?.phase ?? `shelf`, "data-load": x2?.load ?? `loading`, "data-cols": x2?.cols ?? 0, children: [(0, $.jsx)(`canvas`, { ref: m2, className: `boutique-canvas`, tabIndex: 0, role: `application`, "aria-roledescription": `3D display`, "aria-label": L2 ? `${L2.name} in the hand. Arrow keys turn it, plus and minus bring it nearer or further, zero squares it up, Escape puts it back.` : `${d2.length} Leica M ${p2} on glass shelves, at true size. Choose one by its name to take it down.`, "data-testid": `boutique-canvas` }, `${s2}:${T2}`), (0, $.jsx)(`ul`, { className: `boutique-names`, "aria-label": `The ${p2}`, "aria-hidden": ae2 || x2?.phase === `returning` ? true : void 0, "data-testid": `boutique-names`, children: d2.map((e3) => {
    let t3 = !!x2?.present.includes(e3.id);
    return (0, $.jsx)(`li`, { children: (0, $.jsxs)(`button`, { type: `button`, ref: (t4) => {
      t4 ? g2.current.set(e3.id, t4) : g2.current.delete(e3.id);
    }, className: `boutique-name`, "data-form": e3.form, "data-on": x2?.hovered === e3.id ? `yes` : void 0, disabled: !t3 || x2?.phase !== `shelf`, tabIndex: ae2 ? -1 : 0, "aria-label": `${e3.name}, ${e3.years}. ${e3.form === `maquette` ? `A maquette holds its place.` : e3.form === `study` ? `An original study in progress.` : ``} Take it down.`, onClick: () => I2(e3.id), onFocus: () => h2.current?.hover(e3.id), onBlur: () => h2.current?.hover(null), onPointerEnter: () => h2.current?.hover(e3.id), onPointerLeave: () => h2.current?.hover(null), "data-testid": `boutique-name-${e3.id}`, children: [(0, $.jsx)(`b`, { children: e3.short }), (0, $.jsxs)(`span`, { children: [e3.year, e3.mark && (0, $.jsxs)(`i`, { children: [` `, e3.mark] })] })] }) }, e3.id);
  }) }), !L2 && (0, $.jsx)(`div`, { className: `glass boutique-cases`, role: `group`, "aria-label": `Which shelves`, "data-testid": `boutique-cases`, children: W.map((e3) => (0, $.jsx)(`button`, { type: `button`, className: `glass-btn${e3.id === s2 ? ` glass-btn--strong` : ``}`, "aria-pressed": e3.id === s2, onClick: () => re2(e3.id), "data-case": e3.id, "data-testid": `shelf-${e3.id}`, children: e3.label }, e3.id)) }), x2 && x2.load === `loading` && !x2.contextLost && (0, $.jsxs)(`p`, { className: `glass boutique-note`, "data-testid": `boutique-loading`, children: [`Setting out the shelves: `, x2.loaded, ` of `, se2] }), x2 && x2.failed.length > 0 && !x2.contextLost && (0, $.jsxs)(`div`, { className: `glass boutique-note boutique-note--error`, role: `alert`, "data-testid": `boutique-failed`, children: [(0, $.jsx)(`p`, { children: x2.failed.length === 1 ? `${d2.find((e3) => e3.id === x2.failed[0].id)?.short ?? `One body`} could not be set out.` : `${x2.failed.length} bodies could not be set out.` }), (0, $.jsx)(`button`, { type: `button`, className: `glass-btn`, onClick: () => h2.current?.retry(), children: `Try again` })] }), x2?.contextLost && (0, $.jsxs)(`div`, { className: `glass boutique-note boutique-note--error`, role: `alert`, "data-testid": `boutique-context-lost`, children: [(0, $.jsx)(`p`, { children: `The graphics device paused this view.` }), (0, $.jsx)(`button`, { type: `button`, className: `glass-btn`, onClick: () => {
    S2(null), D2((e3) => e3 + 1);
  }, children: `Restore view` })] }), L2 && (0, $.jsxs)(`div`, { className: `hand`, "data-testid": "in-hand", "data-ready": x2?.phase === `inspect` ? `yes` : `no`, children: [(0, $.jsx)(`button`, { type: `button`, className: `legacy-return glass glass-btn`, "data-testid": "hand-back", onClick: () => I2(null), children: "\u2190 Put it back" }), (x2?.phase === `lifting` || x2?.phase === `inspect`) && (0, $.jsx)(`atelier-instrument`, { "data-place": "home", "data-camera": L2.kind === "body" ? L2.id : camera61, "data-lens": L2.kind === "lens" ? L2.id : lens61, "data-view": (L2.kind === "body" ? lens61 : camera61) ? "kit" : L2.kind, "data-detail": t2.params.get("detail") || "", "data-spread": M2 }, [L2.id, lens61, camera61, t2.params.get("detail"), M2].join("|"))] }), (0, $.jsx)(`p`, { className: `visually-hidden`, "aria-live": `polite`, "data-testid": `boutique-live`, children: L2 && x2?.phase === `inspect` ? `${L2.name} in the hand: ${gt[L2.form]}.` : `` })] });
}
function vt() {
  let e2 = h(`m6-classic`), t2 = h(e2?.supplied?.partnerId);
  return e2?.class === `supplied` && t2 ? { b: e2.id, l: `summicron-m-35-iv` } : { b: S.bodyId, l: S.lensId };
}
var yt = (e2) => e2.charAt(0).toUpperCase() + e2.slice(1), bt = (e2) => {
  let t2 = e2.map((e3) => e3.years.value?.from).filter((e3) => typeof e3 == `number`);
  return t2.length ? `${Math.min(...t2)} to ${Math.max(...t2)}` : `years not sourced`;
};
function xt() {
  let e2 = (0, U.useMemo)(() => T.filter((e3) => !w(e3)), []), r2 = (0, U.useMemo)(() => T.filter((e3) => w(e3)), []), i2 = f(), c2 = g(), l2 = (0, U.useMemo)(vt, []), u2 = (0, U.useMemo)(() => {
    let e3 = O()?.withoutStudy ?? [];
    return [...G(`body`, e3), ...G(`lens`, e3)];
  }, []), d2 = Me(u2), p2 = u2.filter((e3) => e3.credit), m2 = i2.suppliedBodies + i2.suppliedLenses;
  return (0, $.jsxs)(`main`, { className: `home`, children: [(0, $.jsxs)(`section`, { className: `house`, "aria-label": `The boutique`, children: [(0, $.jsxs)(`div`, { className: `house-copy`, children: [(0, $.jsxs)(`div`, { children: [(0, $.jsxs)(`h1`, { children: [yt(o(T.length)), ` bodies, `, o(x.length), ` lenses, one bayonet.`] }), (0, $.jsx)(`p`, { className: `house-lede`, children: `Select a camera or lens. Turn the rings by hand, mount a pair or take it apart.` })] }), (0, $.jsxs)(`p`, { className: `row`, children: [(0, $.jsx)(`a`, { className: `btn btn--primary`, href: b(`/workbench`, { v: `1`, b: l2.b, l: l2.l }), "data-testid": `enter-workbench`, children: `Open the workbench` }), (0, $.jsx)(`a`, { className: `btn`, href: b(`/collection`), children: `Browse the collection` })] })] }), (0, $.jsx)(_t, { className: `house-stage` }), (0, $.jsxs)(`div`, { className: `house-foot`, children: [(0, $.jsxs)(`p`, { className: `hero-standing`, "data-testid": `hero-standing`, children: ["40 original studies \xB7 Independent study \xB7 0 accepted"] })] })] }), (0, $.jsxs)(`div`, { className: `page home-body`, children: [(0, $.jsxs)(`section`, { className: `home-steps`, children: [(0, $.jsx)(`h2`, { children: `How the bench works` }), (0, $.jsxs)(`ol`, { children: [(0, $.jsxs)(`li`, { children: [(0, $.jsx)(`b`, { children: `Choose a body.` }), ` `, yt(o(e2.length)), ` film cameras from `, bt(e2), ` and `, o(r2.length), ` digital ones from `, bt(r2), `.`] }), (0, $.jsxs)(`li`, { children: [(0, $.jsx)(`b`, { children: `Choose a lens.` }), ` From `, Math.min(...x.map((e3) => e3.focalLengthMm)), ` to `, Math.max(...x.map((e3) => e3.focalLengthMm)), ` mm, each a single generation rather than a family.`] }), (0, $.jsxs)(`li`, { children: [(0, $.jsx)(`b`, { children: `Mount it.` }), ` Use Pair to bring a lens and a body together. Check compatibility before trying a real combination.`] }), (0, $.jsxs)(`li`, { children: [(0, $.jsx)(`b`, { children: `Look closely.` }), ` Drag any loose part to inspect it. Choose an angle under Views or use the film controls on a mechanical camera.`] })] })] }), (0, $.jsxs)(`section`, { className: `home-truth`, children: [(0, $.jsx)(`h2`, { children: `What is real here` }), (0, $.jsxs)(`div`, { className: `prose`, children: [(0, $.jsxs)(`p`, { children: [`The research is real: `, C.sources.length, ` source records, with every figure linked to the document it came from, and `, c2.pairs, ` pairings judged one capability at a time. Where nothing was found the page says so.`] }), (0, $.jsxs)(`p`, { "data-testid": `home-models`, children: ["The glass wall and workbench share 40 interactive studies. Measurements, controls and internal details remain under review. This preview is silent."] })] }), (0, $.jsxs)(`p`, { className: `row`, children: [(0, $.jsx)(`a`, { className: `btn`, href: b(`/models`), children: `See every model and its credit` }), (0, $.jsx)(`a`, { className: `btn`, href: b(`/compatibility`), children: `See the compatibility matrix` }), (0, $.jsx)(`a`, { className: `btn`, href: b(`/about`), children: `Method and sources` })] })] })] })] });
}
export { xt as Home };

function seatGeometry62(h,bore){
 const geo=new F(1,1),Attr=geo.attributes.position.constructor
 const v=[],ix=[],uv=[]
 const rings=[[bore,0],[.028,0],[.028,h-.0008],[.0272,h],[bore,h],[bore,0]]
 for(let n=0;n<=80;n++){
  const a=n*Math.PI/40
  for(let j=0;j<6;j++){
   const [r,y]=rings[j]
   v.push(Math.cos(a)*r,y-h*.5,Math.sin(a)*r);uv.push(n/80,j/5)
   if(n<80&&j<5){const i=n*6+j;ix.push(i,i+1,i+6,i+1,i+7,i+6)}
  }
 }
 geo.setAttribute('position',new Attr(new Float32Array(v),3));geo.setAttribute('uv',new Attr(new Float32Array(uv),2));geo.deleteAttribute('normal');geo.setIndex(ix);geo.computeVertexNormals();return geo
}

const datum62={"summilux-m-35-steel-rim": {"seat": 16, "lift": 6.190099999999999, "bore": 24.1745}, "super-elmar-m-21": {"seat": 16, "lift": 4.100099999999999, "bore": 24.1745}, "elmarit-m-28-2016": {"seat": 16, "lift": 3.3199000000000005, "bore": 24.1745}, "summicron-m-35-iv": {"seat": 16, "lift": 3.8000000000000007, "bore": 24.1745}, "summilux-m-35-fle": {"seat": 16, "lift": 3.3499999999999996, "bore": 24.1745}, "summicron-m-50-v": {"seat": 16, "lift": 9.5398, "bore": 24.1745}, "summilux-m-50-asph-2004": {"seat": 16, "lift": 9.350200000000001, "bore": 22.5703}, "noctilux-m-50-095": {"seat": 16, "lift": 9.54, "bore": 24.1745}, "apo-summicron-m-50": {"seat": 16, "lift": 9.540199999999999, "bore": 24.1745}, "apo-summicron-m-75": {"seat": 16, "lift": 9.540199999999999, "bore": 24.1745}, "apo-summicron-m-90": {"seat": 16, "lift": 9.5398, "bore": 24.1745}, "summaron-m-28": {"seat": 16, "lift": 9.5497, "bore": 24.1745}, "summicron-m-28-asph": {"seat": 16, "lift": 3.6799999999999997, "bore": 24.1745}, "summicron-m-35-asph": {"seat": 16, "lift": 3.6102000000000007, "bore": 24.1745}, "apo-summicron-m-35": {"seat": 16, "lift": 2.6297999999999995, "bore": 24.1745}, "noctilux-m-50-12": {"seat": 16, "lift": 8.8001, "bore": 24.1745}, "noctilux-m-50-1": {"seat": 16, "lift": 9.399799999999999, "bore": 24.1745}, "summilux-m-75": {"seat": 16, "lift": 9.350200000000001, "bore": 24.1745}, "noctilux-m-75": {"seat": 16, "lift": 9.3001, "bore": 24.1745}, "apo-telyt-m-135": {"seat": 16, "lift": 9.42, "bore": 24.1745}};
