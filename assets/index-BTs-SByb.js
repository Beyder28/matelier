const __vite__mapDeps = (i2, m2 = __vite__mapDeps, d2 = m2.f || (m2.f = ["./Workbench-CBF4tIcx.js", "./rolldown-runtime-XKyaHtl9.js", "./react-KPuNr9iS.js", "./preload-helper-DT0xjov4.js", "./wrapped-BvG8jpug.js", "./workbench-C5Zh58s0.js", "./ModelCredits-BAhuXtSf.js", "./engine-Cfid0VrV.js", "./three-D-we_gNU.js", "./Compare-C-atkADU.js", "./MiniStage-UQ3QKp9a.js", "./Home-CQ2L9Q-h.js", "./sound-wVAMVhIr.js", "./ModelSource-a6kzYFgP.js", "./Study-DtLqrxWE.js", "./Sound-C9hUxXfL.js"])) => i2.map((i3) => d2[i3]);
import { r as e } from "./rolldown-runtime-XKyaHtl9.js";
import { n as t, r as n, t as r } from "./react-KPuNr9iS.js";
import { E as i, F as a, M as o, N as s, P as c, S as l, _ as u, a as d, b as f, c as p, d as m, g as ee, h as te, k as ne, l as re, m as ie, n as ae, o as h, p as oe, r as se, s as g, t as _, u as v, v as ce, w as le, x as ue, y as de } from "./preload-helper-DT0xjov4.js";
import { C as fe, S as y, _ as pe, a as b, b as x, d as S, f as me, g as he, h as ge, i as _e, l as C, m as ve, n as ye, o as be, p as w, s as T, u as xe, v as E, x as D, y as Se } from "./wrapped-BvG8jpug.js";
(function() {
  let e2 = document.createElement(`link`).relList;
  if (e2 && e2.supports && e2.supports(`modulepreload`)) return;
  for (let e3 of document.querySelectorAll(`link[rel="modulepreload"]`)) n2(e3);
  new MutationObserver((e3) => {
    for (let t3 of e3) if (t3.type === `childList`) for (let e4 of t3.addedNodes) e4.tagName === `LINK` && e4.rel === `modulepreload` && n2(e4);
  }).observe(document, { childList: true, subtree: true });
  function t2(e3) {
    let t3 = {};
    return e3.integrity && (t3.integrity = e3.integrity), e3.referrerPolicy && (t3.referrerPolicy = e3.referrerPolicy), t3.credentials = e3.crossOrigin === `use-credentials` ? `include` : e3.crossOrigin === `anonymous` ? `omit` : `same-origin`, t3;
  }
  function n2(e3) {
    if (e3.ep) return;
    e3.ep = true;
    let n3 = t2(e3);
    fetch(e3.href, n3);
  }
})();
var O = e(n(), 1), Ce = t(), k = { name: `M Atelier`, descriptor: `An independent study of Leica M.`, affiliation: `M Atelier is a personal, non-commercial project. It is not affiliated with, endorsed by or sponsored by Leica Camera AG. \u201CLeica\u201D and the names of its products are trademarks of Leica Camera AG and are used here only to identify the equipment discussed.`, affiliationShort: `Independent study. Not affiliated with Leica Camera AG.`, standInNotice: `The stand-ins are generic forms sized from published dimensions. They are not likenesses of the products.`, placeholderNotice: "All forty original studies are in progress. The archive retains older community models with their credits.", placeholderShort: `All forty studies remain under review.`, soundNotice: `A camera or a lens is heard only where a real recording of that exact model exists and may be used. Everything else is silent, and nothing is synthesized in its place.`, soundRule: `A sound is heard only from a recording of this exact camera or lens doing this exact action, credited to its recordist and played under its licence. Where a recordist does not say a condition, the site says so.` }, we = { schema: `m-atelier.sound-review/1`, package: { name: `Leica_Master_Package_2026-11-28.zip`, bytes: 264298120, sha256: `bb2a751ed5991b9634f1a4cb1745ad8bb3b3aa017aefe40237453d0ac937791f`, manifestSha256: `0746b00b47b3ef45b6f2c5876c7eede48fd0f87bad2976fe7de88b5b6a097e4a`, entries: 518, received: `2026-11-28` }, sources: [{ path: `Sound/interaction-matrix.json`, sha256: `1140317b3ea3e4beeb11f0ee7e22c66230a5316c7d5d50274d47173b214f155e` }, { path: `Sound/recording-candidates.json`, sha256: `f7062dc7c2b67d195e58bdb0c5f11c4cde8cec2b600d82bbad11ac6b09b5f3ca` }, { path: `Sound/approved-recordings.json`, sha256: `37517e5f3dc66819f61f5a7bb8ace1921282415f10551d2defa5c3eb0985b570` }], note: `A checklist of actions to review, one row for each action of each item. A row is not a sound and not a finished interaction. The leads are recordings somebody has pointed to; none has been listened to, matched to the exact item, or cleared for use.`, totals: { rows: 460, approved: 0, documentedSilent: 1, notApproved: 459 }, leads: { total: 19, auditioned: 0, identityApproved: 0, rightsCleared: 0, approvedForPlayback: 0 }, items: [{ id: `m3-ss`, kind: `body`, rows: [{ action: `shutter-half-press`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-full-press`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-release-return`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-speed-clockwise`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-speed-counterclockwise`, status: `recording-not-approved`, leads: 4 }, { action: `lens-release-press`, status: `recording-not-approved`, leads: 4 }, { action: `lens-release-return`, status: `recording-not-approved`, leads: 4 }, { action: `lens-seat`, status: `recording-not-approved`, leads: 4 }, { action: `lens-lock`, status: `recording-not-approved`, leads: 4 }, { action: `lens-unlock`, status: `recording-not-approved`, leads: 4 }, { action: `lens-withdraw`, status: `recording-not-approved`, leads: 4 }, { action: `frameline-selector-move`, status: `recording-not-approved`, leads: 4 }, { action: `frameline-selector-return`, status: `recording-not-approved`, leads: 4 }, { action: `body-cap-fit`, status: `recording-not-approved`, leads: 4 }, { action: `body-cap-remove`, status: `recording-not-approved`, leads: 4 }, { action: `film-advance-outward`, status: `recording-not-approved`, leads: 4 }, { action: `film-advance-return`, status: `recording-not-approved`, leads: 4 }, { action: `rewind-release-engage`, status: `recording-not-approved`, leads: 4 }, { action: `rewind-turn`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-latch-open`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-latch-close`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-remove`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-fit`, status: `recording-not-approved`, leads: 4 }, { action: `rear-door-open`, status: `recording-not-approved`, leads: 4 }, { action: `rear-door-close`, status: `recording-not-approved`, leads: 4 }, { action: `self-timer-set`, status: `recording-not-approved`, leads: 4 }, { action: `self-timer-start`, status: `recording-not-approved`, leads: 4 }, { action: `self-timer-run`, status: `recording-not-approved`, leads: 4 }] }, { id: `m2`, kind: `body`, rows: [{ action: `shutter-half-press`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-full-press`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-release-return`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-speed-clockwise`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-speed-counterclockwise`, status: `recording-not-approved`, leads: 4 }, { action: `lens-release-press`, status: `recording-not-approved`, leads: 4 }, { action: `lens-release-return`, status: `recording-not-approved`, leads: 4 }, { action: `lens-seat`, status: `recording-not-approved`, leads: 4 }, { action: `lens-lock`, status: `recording-not-approved`, leads: 4 }, { action: `lens-unlock`, status: `recording-not-approved`, leads: 4 }, { action: `lens-withdraw`, status: `recording-not-approved`, leads: 4 }, { action: `frameline-selector-move`, status: `recording-not-approved`, leads: 4 }, { action: `frameline-selector-return`, status: `recording-not-approved`, leads: 4 }, { action: `body-cap-fit`, status: `recording-not-approved`, leads: 4 }, { action: `body-cap-remove`, status: `recording-not-approved`, leads: 4 }, { action: `film-advance-outward`, status: `recording-not-approved`, leads: 4 }, { action: `film-advance-return`, status: `recording-not-approved`, leads: 4 }, { action: `rewind-release-engage`, status: `recording-not-approved`, leads: 4 }, { action: `rewind-turn`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-latch-open`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-latch-close`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-remove`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-fit`, status: `recording-not-approved`, leads: 4 }, { action: `rear-door-open`, status: `recording-not-approved`, leads: 4 }, { action: `rear-door-close`, status: `recording-not-approved`, leads: 4 }, { action: `self-timer-set`, status: `recording-not-approved`, leads: 4 }, { action: `self-timer-start`, status: `recording-not-approved`, leads: 4 }, { action: `self-timer-run`, status: `recording-not-approved`, leads: 4 }, { action: `manual-frame-counter-set`, status: `recording-not-approved`, leads: 4 }] }, { id: `m4`, kind: `body`, rows: [{ action: `shutter-half-press`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-full-press`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-release-return`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-speed-clockwise`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-speed-counterclockwise`, status: `recording-not-approved`, leads: 4 }, { action: `lens-release-press`, status: `recording-not-approved`, leads: 4 }, { action: `lens-release-return`, status: `recording-not-approved`, leads: 4 }, { action: `lens-seat`, status: `recording-not-approved`, leads: 4 }, { action: `lens-lock`, status: `recording-not-approved`, leads: 4 }, { action: `lens-unlock`, status: `recording-not-approved`, leads: 4 }, { action: `lens-withdraw`, status: `recording-not-approved`, leads: 4 }, { action: `frameline-selector-move`, status: `recording-not-approved`, leads: 4 }, { action: `frameline-selector-return`, status: `recording-not-approved`, leads: 4 }, { action: `body-cap-fit`, status: `recording-not-approved`, leads: 4 }, { action: `body-cap-remove`, status: `recording-not-approved`, leads: 4 }, { action: `film-advance-outward`, status: `recording-not-approved`, leads: 4 }, { action: `film-advance-return`, status: `recording-not-approved`, leads: 4 }, { action: `rewind-release-engage`, status: `recording-not-approved`, leads: 4 }, { action: `rewind-turn`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-latch-open`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-latch-close`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-remove`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-fit`, status: `recording-not-approved`, leads: 4 }, { action: `rear-door-open`, status: `recording-not-approved`, leads: 4 }, { action: `rear-door-close`, status: `recording-not-approved`, leads: 4 }, { action: `self-timer-set`, status: `recording-not-approved`, leads: 4 }, { action: `self-timer-start`, status: `recording-not-approved`, leads: 4 }, { action: `self-timer-run`, status: `recording-not-approved`, leads: 4 }] }, { id: `m6-classic`, kind: `body`, rows: [{ action: `shutter-half-press`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-full-press`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-release-return`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-speed-clockwise`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-speed-counterclockwise`, status: `recording-not-approved`, leads: 4 }, { action: `lens-release-press`, status: `recording-not-approved`, leads: 4 }, { action: `lens-release-return`, status: `recording-not-approved`, leads: 4 }, { action: `lens-seat`, status: `recording-not-approved`, leads: 4 }, { action: `lens-lock`, status: `recording-not-approved`, leads: 4 }, { action: `lens-unlock`, status: `recording-not-approved`, leads: 4 }, { action: `lens-withdraw`, status: `recording-not-approved`, leads: 4 }, { action: `frameline-selector-move`, status: `recording-not-approved`, leads: 4 }, { action: `frameline-selector-return`, status: `recording-not-approved`, leads: 4 }, { action: `body-cap-fit`, status: `recording-not-approved`, leads: 4 }, { action: `body-cap-remove`, status: `recording-not-approved`, leads: 4 }, { action: `film-advance-outward`, status: `recording-not-approved`, leads: 4 }, { action: `film-advance-return`, status: `recording-not-approved`, leads: 4 }, { action: `rewind-release-engage`, status: `recording-not-approved`, leads: 4 }, { action: `rewind-turn`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-latch-open`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-latch-close`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-remove`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-fit`, status: `recording-not-approved`, leads: 4 }, { action: `rear-door-open`, status: `recording-not-approved`, leads: 4 }, { action: `rear-door-close`, status: `recording-not-approved`, leads: 4 }, { action: `rear-ISO-selector`, status: `recording-not-approved`, leads: 4 }, { action: `meter-battery-cover-open`, status: `recording-not-approved`, leads: 4 }, { action: `meter-battery-cover-close`, status: `recording-not-approved`, leads: 4 }] }, { id: `mp-2003`, kind: `body`, rows: [{ action: `shutter-half-press`, status: `recording-not-approved`, leads: 3 }, { action: `shutter-full-press`, status: `recording-not-approved`, leads: 3 }, { action: `shutter-release-return`, status: `recording-not-approved`, leads: 3 }, { action: `shutter-speed-clockwise`, status: `recording-not-approved`, leads: 3 }, { action: `shutter-speed-counterclockwise`, status: `recording-not-approved`, leads: 3 }, { action: `lens-release-press`, status: `recording-not-approved`, leads: 3 }, { action: `lens-release-return`, status: `recording-not-approved`, leads: 3 }, { action: `lens-seat`, status: `recording-not-approved`, leads: 3 }, { action: `lens-lock`, status: `recording-not-approved`, leads: 3 }, { action: `lens-unlock`, status: `recording-not-approved`, leads: 3 }, { action: `lens-withdraw`, status: `recording-not-approved`, leads: 3 }, { action: `frameline-selector-move`, status: `recording-not-approved`, leads: 3 }, { action: `frameline-selector-return`, status: `recording-not-approved`, leads: 3 }, { action: `body-cap-fit`, status: `recording-not-approved`, leads: 3 }, { action: `body-cap-remove`, status: `recording-not-approved`, leads: 3 }, { action: `film-advance-outward`, status: `recording-not-approved`, leads: 3 }, { action: `film-advance-return`, status: `recording-not-approved`, leads: 3 }, { action: `rewind-release-engage`, status: `recording-not-approved`, leads: 3 }, { action: `rewind-turn`, status: `recording-not-approved`, leads: 3 }, { action: `baseplate-latch-open`, status: `recording-not-approved`, leads: 3 }, { action: `baseplate-latch-close`, status: `recording-not-approved`, leads: 3 }, { action: `baseplate-remove`, status: `recording-not-approved`, leads: 3 }, { action: `baseplate-fit`, status: `recording-not-approved`, leads: 3 }, { action: `rear-door-open`, status: `recording-not-approved`, leads: 3 }, { action: `rear-door-close`, status: `recording-not-approved`, leads: 3 }, { action: `rear-ISO-selector`, status: `recording-not-approved`, leads: 3 }, { action: `meter-battery-cover-open`, status: `recording-not-approved`, leads: 3 }, { action: `meter-battery-cover-close`, status: `recording-not-approved`, leads: 3 }] }, { id: `m8`, kind: `body`, rows: [{ action: `shutter-half-press`, status: `recording-not-approved`, leads: 2 }, { action: `shutter-full-press`, status: `recording-not-approved`, leads: 2 }, { action: `shutter-release-return`, status: `recording-not-approved`, leads: 2 }, { action: `shutter-speed-clockwise`, status: `recording-not-approved`, leads: 2 }, { action: `shutter-speed-counterclockwise`, status: `recording-not-approved`, leads: 2 }, { action: `lens-release-press`, status: `recording-not-approved`, leads: 2 }, { action: `lens-release-return`, status: `recording-not-approved`, leads: 2 }, { action: `lens-seat`, status: `recording-not-approved`, leads: 2 }, { action: `lens-lock`, status: `recording-not-approved`, leads: 2 }, { action: `lens-unlock`, status: `recording-not-approved`, leads: 2 }, { action: `lens-withdraw`, status: `recording-not-approved`, leads: 2 }, { action: `frameline-selector-move`, status: `recording-not-approved`, leads: 2 }, { action: `frameline-selector-return`, status: `recording-not-approved`, leads: 2 }, { action: `body-cap-fit`, status: `recording-not-approved`, leads: 2 }, { action: `body-cap-remove`, status: `recording-not-approved`, leads: 2 }, { action: `power-switch-on`, status: `recording-not-approved`, leads: 2 }, { action: `power-switch-off`, status: `recording-not-approved`, leads: 2 }, { action: `menu-button-press`, status: `recording-not-approved`, leads: 2 }, { action: `menu-button-release`, status: `recording-not-approved`, leads: 2 }, { action: `play-button-press`, status: `recording-not-approved`, leads: 2 }, { action: `play-button-release`, status: `recording-not-approved`, leads: 2 }, { action: `direction-key-press`, status: `recording-not-approved`, leads: 2 }, { action: `direction-key-release`, status: `recording-not-approved`, leads: 2 }, { action: `rear-wheel-detent`, status: `recording-not-approved`, leads: 2 }, { action: `battery-remove`, status: `recording-not-approved`, leads: 2 }, { action: `battery-fit`, status: `recording-not-approved`, leads: 2 }, { action: `sd-card-seat`, status: `recording-not-approved`, leads: 2 }, { action: `sd-card-eject`, status: `recording-not-approved`, leads: 2 }, { action: `baseplate-latch-open`, status: `recording-not-approved`, leads: 2 }, { action: `baseplate-latch-close`, status: `recording-not-approved`, leads: 2 }, { action: `baseplate-remove`, status: `recording-not-approved`, leads: 2 }, { action: `baseplate-fit`, status: `recording-not-approved`, leads: 2 }] }, { id: `m9`, kind: `body`, rows: [{ action: `shutter-half-press`, status: `recording-not-approved`, leads: 2 }, { action: `shutter-full-press`, status: `recording-not-approved`, leads: 2 }, { action: `shutter-release-return`, status: `recording-not-approved`, leads: 2 }, { action: `shutter-speed-clockwise`, status: `recording-not-approved`, leads: 2 }, { action: `shutter-speed-counterclockwise`, status: `recording-not-approved`, leads: 2 }, { action: `lens-release-press`, status: `recording-not-approved`, leads: 2 }, { action: `lens-release-return`, status: `recording-not-approved`, leads: 2 }, { action: `lens-seat`, status: `recording-not-approved`, leads: 2 }, { action: `lens-lock`, status: `recording-not-approved`, leads: 2 }, { action: `lens-unlock`, status: `recording-not-approved`, leads: 2 }, { action: `lens-withdraw`, status: `recording-not-approved`, leads: 2 }, { action: `frameline-selector-move`, status: `recording-not-approved`, leads: 2 }, { action: `frameline-selector-return`, status: `recording-not-approved`, leads: 2 }, { action: `body-cap-fit`, status: `recording-not-approved`, leads: 2 }, { action: `body-cap-remove`, status: `recording-not-approved`, leads: 2 }, { action: `power-switch-on`, status: `recording-not-approved`, leads: 2 }, { action: `power-switch-off`, status: `recording-not-approved`, leads: 2 }, { action: `menu-button-press`, status: `recording-not-approved`, leads: 2 }, { action: `menu-button-release`, status: `recording-not-approved`, leads: 2 }, { action: `play-button-press`, status: `recording-not-approved`, leads: 2 }, { action: `play-button-release`, status: `recording-not-approved`, leads: 2 }, { action: `direction-key-press`, status: `recording-not-approved`, leads: 2 }, { action: `direction-key-release`, status: `recording-not-approved`, leads: 2 }, { action: `rear-wheel-detent`, status: `recording-not-approved`, leads: 2 }, { action: `battery-remove`, status: `recording-not-approved`, leads: 2 }, { action: `battery-fit`, status: `recording-not-approved`, leads: 2 }, { action: `sd-card-seat`, status: `recording-not-approved`, leads: 2 }, { action: `sd-card-eject`, status: `recording-not-approved`, leads: 2 }, { action: `baseplate-latch-open`, status: `recording-not-approved`, leads: 2 }, { action: `baseplate-latch-close`, status: `recording-not-approved`, leads: 2 }, { action: `baseplate-remove`, status: `recording-not-approved`, leads: 2 }, { action: `baseplate-fit`, status: `recording-not-approved`, leads: 2 }, { action: `shutter-discreet-release-and-recock`, status: `recording-not-approved`, leads: 2 }] }, { id: `m-monochrom-2012`, kind: `body`, rows: [{ action: `shutter-half-press`, status: `recording-not-approved`, leads: 1 }, { action: `shutter-full-press`, status: `recording-not-approved`, leads: 1 }, { action: `shutter-release-return`, status: `recording-not-approved`, leads: 1 }, { action: `shutter-speed-clockwise`, status: `recording-not-approved`, leads: 1 }, { action: `shutter-speed-counterclockwise`, status: `recording-not-approved`, leads: 1 }, { action: `lens-release-press`, status: `recording-not-approved`, leads: 1 }, { action: `lens-release-return`, status: `recording-not-approved`, leads: 1 }, { action: `lens-seat`, status: `recording-not-approved`, leads: 1 }, { action: `lens-lock`, status: `recording-not-approved`, leads: 1 }, { action: `lens-unlock`, status: `recording-not-approved`, leads: 1 }, { action: `lens-withdraw`, status: `recording-not-approved`, leads: 1 }, { action: `frameline-selector-move`, status: `recording-not-approved`, leads: 1 }, { action: `frameline-selector-return`, status: `recording-not-approved`, leads: 1 }, { action: `body-cap-fit`, status: `recording-not-approved`, leads: 1 }, { action: `body-cap-remove`, status: `recording-not-approved`, leads: 1 }, { action: `power-switch-on`, status: `recording-not-approved`, leads: 1 }, { action: `power-switch-off`, status: `recording-not-approved`, leads: 1 }, { action: `menu-button-press`, status: `recording-not-approved`, leads: 1 }, { action: `menu-button-release`, status: `recording-not-approved`, leads: 1 }, { action: `play-button-press`, status: `recording-not-approved`, leads: 1 }, { action: `play-button-release`, status: `recording-not-approved`, leads: 1 }, { action: `direction-key-press`, status: `recording-not-approved`, leads: 1 }, { action: `direction-key-release`, status: `recording-not-approved`, leads: 1 }, { action: `rear-wheel-detent`, status: `recording-not-approved`, leads: 1 }, { action: `battery-remove`, status: `recording-not-approved`, leads: 1 }, { action: `battery-fit`, status: `recording-not-approved`, leads: 1 }, { action: `sd-card-seat`, status: `recording-not-approved`, leads: 1 }, { action: `sd-card-eject`, status: `recording-not-approved`, leads: 1 }, { action: `baseplate-latch-open`, status: `recording-not-approved`, leads: 1 }, { action: `baseplate-latch-close`, status: `recording-not-approved`, leads: 1 }, { action: `baseplate-remove`, status: `recording-not-approved`, leads: 1 }, { action: `baseplate-fit`, status: `recording-not-approved`, leads: 1 }, { action: `shutter-discreet-release-and-recock`, status: `recording-not-approved`, leads: 1 }] }, { id: `m10`, kind: `body`, rows: [{ action: `shutter-half-press`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-full-press`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-release-return`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-speed-clockwise`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-speed-counterclockwise`, status: `recording-not-approved`, leads: 4 }, { action: `lens-release-press`, status: `recording-not-approved`, leads: 4 }, { action: `lens-release-return`, status: `recording-not-approved`, leads: 4 }, { action: `lens-seat`, status: `recording-not-approved`, leads: 4 }, { action: `lens-lock`, status: `recording-not-approved`, leads: 4 }, { action: `lens-unlock`, status: `recording-not-approved`, leads: 4 }, { action: `lens-withdraw`, status: `recording-not-approved`, leads: 4 }, { action: `frameline-selector-move`, status: `recording-not-approved`, leads: 4 }, { action: `frameline-selector-return`, status: `recording-not-approved`, leads: 4 }, { action: `body-cap-fit`, status: `recording-not-approved`, leads: 4 }, { action: `body-cap-remove`, status: `recording-not-approved`, leads: 4 }, { action: `power-switch-on`, status: `recording-not-approved`, leads: 4 }, { action: `power-switch-off`, status: `recording-not-approved`, leads: 4 }, { action: `menu-button-press`, status: `recording-not-approved`, leads: 4 }, { action: `menu-button-release`, status: `recording-not-approved`, leads: 4 }, { action: `play-button-press`, status: `recording-not-approved`, leads: 4 }, { action: `play-button-release`, status: `recording-not-approved`, leads: 4 }, { action: `direction-key-press`, status: `recording-not-approved`, leads: 4 }, { action: `direction-key-release`, status: `recording-not-approved`, leads: 4 }, { action: `rear-wheel-detent`, status: `recording-not-approved`, leads: 4 }, { action: `battery-remove`, status: `recording-not-approved`, leads: 4 }, { action: `battery-fit`, status: `recording-not-approved`, leads: 4 }, { action: `sd-card-seat`, status: `recording-not-approved`, leads: 4 }, { action: `sd-card-eject`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-latch-open`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-latch-close`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-remove`, status: `recording-not-approved`, leads: 4 }, { action: `baseplate-fit`, status: `recording-not-approved`, leads: 4 }, { action: `ISO-dial-lift`, status: `recording-not-approved`, leads: 4 }, { action: `ISO-dial-turn`, status: `recording-not-approved`, leads: 4 }, { action: `ISO-dial-push`, status: `recording-not-approved`, leads: 4 }] }, { id: `m11`, kind: `body`, rows: [{ action: `shutter-half-press`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-full-press`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-release-return`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-speed-clockwise`, status: `recording-not-approved`, leads: 4 }, { action: `shutter-speed-counterclockwise`, status: `recording-not-approved`, leads: 4 }, { action: `lens-release-press`, status: `recording-not-approved`, leads: 4 }, { action: `lens-release-return`, status: `recording-not-approved`, leads: 4 }, { action: `lens-seat`, status: `recording-not-approved`, leads: 4 }, { action: `lens-lock`, status: `recording-not-approved`, leads: 4 }, { action: `lens-unlock`, status: `recording-not-approved`, leads: 4 }, { action: `lens-withdraw`, status: `recording-not-approved`, leads: 4 }, { action: `frameline-selector-move`, status: `recording-not-approved`, leads: 4 }, { action: `frameline-selector-return`, status: `recording-not-approved`, leads: 4 }, { action: `body-cap-fit`, status: `recording-not-approved`, leads: 4 }, { action: `body-cap-remove`, status: `recording-not-approved`, leads: 4 }, { action: `power-switch-on`, status: `recording-not-approved`, leads: 4 }, { action: `power-switch-off`, status: `recording-not-approved`, leads: 4 }, { action: `menu-button-press`, status: `recording-not-approved`, leads: 4 }, { action: `menu-button-release`, status: `recording-not-approved`, leads: 4 }, { action: `play-button-press`, status: `recording-not-approved`, leads: 4 }, { action: `play-button-release`, status: `recording-not-approved`, leads: 4 }, { action: `direction-key-press`, status: `recording-not-approved`, leads: 4 }, { action: `direction-key-release`, status: `recording-not-approved`, leads: 4 }, { action: `rear-wheel-detent`, status: `recording-not-approved`, leads: 4 }, { action: `battery-remove`, status: `recording-not-approved`, leads: 4 }, { action: `battery-fit`, status: `recording-not-approved`, leads: 4 }, { action: `sd-card-seat`, status: `recording-not-approved`, leads: 4 }, { action: `sd-card-eject`, status: `recording-not-approved`, leads: 4 }, { action: `ISO-dial-lift`, status: `recording-not-approved`, leads: 4 }, { action: `ISO-dial-turn`, status: `recording-not-approved`, leads: 4 }, { action: `ISO-dial-push`, status: `recording-not-approved`, leads: 4 }, { action: `battery-release-lever`, status: `recording-not-approved`, leads: 4 }, { action: `top-function-button`, status: `recording-not-approved`, leads: 4 }, { action: `FN-button`, status: `recording-not-approved`, leads: 4 }, { action: `electronic-shutter-exposure`, status: `documented-silent`, leads: 4, evidence: `M11 instructions p104: noiseless electronic shutter` }, { action: `touchscreen-tap`, status: `recording-not-approved`, leads: 4 }] }, { id: `super-elmar-m-21`, kind: `lens`, rows: [{ action: `focus-toward-near`, status: `recording-not-approved`, leads: 0 }, { action: `focus-toward-infinity`, status: `recording-not-approved`, leads: 0 }, { action: `focus-near-stop`, status: `recording-not-approved`, leads: 0 }, { action: `focus-infinity-stop`, status: `recording-not-approved`, leads: 0 }, { action: `aperture-opening-detent`, status: `recording-not-approved`, leads: 0 }, { action: `aperture-closing-detent`, status: `recording-not-approved`, leads: 0 }, { action: `hood-fit-or-extend`, status: `recording-not-approved`, leads: 0 }, { action: `hood-remove-or-retract`, status: `recording-not-approved`, leads: 0 }, { action: `front-cap-fit`, status: `recording-not-approved`, leads: 0 }, { action: `front-cap-remove`, status: `recording-not-approved`, leads: 0 }, { action: `rear-cap-fit`, status: `recording-not-approved`, leads: 0 }, { action: `rear-cap-remove`, status: `recording-not-approved`, leads: 0 }, { action: `mount-seat`, status: `recording-not-approved`, leads: 0 }, { action: `mount-lock`, status: `recording-not-approved`, leads: 0 }, { action: `mount-unlock`, status: `recording-not-approved`, leads: 0 }] }, { id: `elmarit-m-28-2016`, kind: `lens`, rows: [{ action: `focus-toward-near`, status: `recording-not-approved`, leads: 0 }, { action: `focus-toward-infinity`, status: `recording-not-approved`, leads: 0 }, { action: `focus-near-stop`, status: `recording-not-approved`, leads: 0 }, { action: `focus-infinity-stop`, status: `recording-not-approved`, leads: 0 }, { action: `aperture-opening-detent`, status: `recording-not-approved`, leads: 0 }, { action: `aperture-closing-detent`, status: `recording-not-approved`, leads: 0 }, { action: `hood-fit-or-extend`, status: `recording-not-approved`, leads: 0 }, { action: `hood-remove-or-retract`, status: `recording-not-approved`, leads: 0 }, { action: `front-cap-fit`, status: `recording-not-approved`, leads: 0 }, { action: `front-cap-remove`, status: `recording-not-approved`, leads: 0 }, { action: `rear-cap-fit`, status: `recording-not-approved`, leads: 0 }, { action: `rear-cap-remove`, status: `recording-not-approved`, leads: 0 }, { action: `mount-seat`, status: `recording-not-approved`, leads: 0 }, { action: `mount-lock`, status: `recording-not-approved`, leads: 0 }, { action: `mount-unlock`, status: `recording-not-approved`, leads: 0 }] }, { id: `summicron-m-35-iv`, kind: `lens`, rows: [{ action: `focus-toward-near`, status: `recording-not-approved`, leads: 0 }, { action: `focus-toward-infinity`, status: `recording-not-approved`, leads: 0 }, { action: `focus-near-stop`, status: `recording-not-approved`, leads: 0 }, { action: `focus-infinity-stop`, status: `recording-not-approved`, leads: 0 }, { action: `aperture-opening-detent`, status: `recording-not-approved`, leads: 0 }, { action: `aperture-closing-detent`, status: `recording-not-approved`, leads: 0 }, { action: `hood-fit-or-extend`, status: `recording-not-approved`, leads: 0 }, { action: `hood-remove-or-retract`, status: `recording-not-approved`, leads: 0 }, { action: `front-cap-fit`, status: `recording-not-approved`, leads: 0 }, { action: `front-cap-remove`, status: `recording-not-approved`, leads: 0 }, { action: `rear-cap-fit`, status: `recording-not-approved`, leads: 0 }, { action: `rear-cap-remove`, status: `recording-not-approved`, leads: 0 }, { action: `mount-seat`, status: `recording-not-approved`, leads: 0 }, { action: `mount-lock`, status: `recording-not-approved`, leads: 0 }, { action: `mount-unlock`, status: `recording-not-approved`, leads: 0 }] }, { id: `summilux-m-35-fle`, kind: `lens`, rows: [{ action: `focus-toward-near`, status: `recording-not-approved`, leads: 1 }, { action: `focus-toward-infinity`, status: `recording-not-approved`, leads: 1 }, { action: `focus-near-stop`, status: `recording-not-approved`, leads: 1 }, { action: `focus-infinity-stop`, status: `recording-not-approved`, leads: 1 }, { action: `aperture-opening-detent`, status: `recording-not-approved`, leads: 1 }, { action: `aperture-closing-detent`, status: `recording-not-approved`, leads: 1 }, { action: `hood-fit-or-extend`, status: `recording-not-approved`, leads: 1 }, { action: `hood-remove-or-retract`, status: `recording-not-approved`, leads: 1 }, { action: `front-cap-fit`, status: `recording-not-approved`, leads: 1 }, { action: `front-cap-remove`, status: `recording-not-approved`, leads: 1 }, { action: `rear-cap-fit`, status: `recording-not-approved`, leads: 1 }, { action: `rear-cap-remove`, status: `recording-not-approved`, leads: 1 }, { action: `mount-seat`, status: `recording-not-approved`, leads: 1 }, { action: `mount-lock`, status: `recording-not-approved`, leads: 1 }, { action: `mount-unlock`, status: `recording-not-approved`, leads: 1 }] }, { id: `summicron-m-50-v`, kind: `lens`, rows: [{ action: `focus-toward-near`, status: `recording-not-approved`, leads: 0 }, { action: `focus-toward-infinity`, status: `recording-not-approved`, leads: 0 }, { action: `focus-near-stop`, status: `recording-not-approved`, leads: 0 }, { action: `focus-infinity-stop`, status: `recording-not-approved`, leads: 0 }, { action: `aperture-opening-detent`, status: `recording-not-approved`, leads: 0 }, { action: `aperture-closing-detent`, status: `recording-not-approved`, leads: 0 }, { action: `hood-fit-or-extend`, status: `recording-not-approved`, leads: 0 }, { action: `hood-remove-or-retract`, status: `recording-not-approved`, leads: 0 }, { action: `front-cap-fit`, status: `recording-not-approved`, leads: 0 }, { action: `front-cap-remove`, status: `recording-not-approved`, leads: 0 }, { action: `rear-cap-fit`, status: `recording-not-approved`, leads: 0 }, { action: `rear-cap-remove`, status: `recording-not-approved`, leads: 0 }, { action: `mount-seat`, status: `recording-not-approved`, leads: 0 }, { action: `mount-lock`, status: `recording-not-approved`, leads: 0 }, { action: `mount-unlock`, status: `recording-not-approved`, leads: 0 }] }, { id: `summilux-m-50-asph-2004`, kind: `lens`, rows: [{ action: `focus-toward-near`, status: `recording-not-approved`, leads: 0 }, { action: `focus-toward-infinity`, status: `recording-not-approved`, leads: 0 }, { action: `focus-near-stop`, status: `recording-not-approved`, leads: 0 }, { action: `focus-infinity-stop`, status: `recording-not-approved`, leads: 0 }, { action: `aperture-opening-detent`, status: `recording-not-approved`, leads: 0 }, { action: `aperture-closing-detent`, status: `recording-not-approved`, leads: 0 }, { action: `hood-fit-or-extend`, status: `recording-not-approved`, leads: 0 }, { action: `hood-remove-or-retract`, status: `recording-not-approved`, leads: 0 }, { action: `front-cap-fit`, status: `recording-not-approved`, leads: 0 }, { action: `front-cap-remove`, status: `recording-not-approved`, leads: 0 }, { action: `rear-cap-fit`, status: `recording-not-approved`, leads: 0 }, { action: `rear-cap-remove`, status: `recording-not-approved`, leads: 0 }, { action: `mount-seat`, status: `recording-not-approved`, leads: 0 }, { action: `mount-lock`, status: `recording-not-approved`, leads: 0 }, { action: `mount-unlock`, status: `recording-not-approved`, leads: 0 }] }, { id: `noctilux-m-50-095`, kind: `lens`, rows: [{ action: `focus-toward-near`, status: `recording-not-approved`, leads: 0 }, { action: `focus-toward-infinity`, status: `recording-not-approved`, leads: 0 }, { action: `focus-near-stop`, status: `recording-not-approved`, leads: 0 }, { action: `focus-infinity-stop`, status: `recording-not-approved`, leads: 0 }, { action: `aperture-opening-detent`, status: `recording-not-approved`, leads: 0 }, { action: `aperture-closing-detent`, status: `recording-not-approved`, leads: 0 }, { action: `hood-fit-or-extend`, status: `recording-not-approved`, leads: 0 }, { action: `hood-remove-or-retract`, status: `recording-not-approved`, leads: 0 }, { action: `front-cap-fit`, status: `recording-not-approved`, leads: 0 }, { action: `front-cap-remove`, status: `recording-not-approved`, leads: 0 }, { action: `rear-cap-fit`, status: `recording-not-approved`, leads: 0 }, { action: `rear-cap-remove`, status: `recording-not-approved`, leads: 0 }, { action: `mount-seat`, status: `recording-not-approved`, leads: 0 }, { action: `mount-lock`, status: `recording-not-approved`, leads: 0 }, { action: `mount-unlock`, status: `recording-not-approved`, leads: 0 }] }, { id: `apo-summicron-m-50`, kind: `lens`, rows: [{ action: `focus-toward-near`, status: `recording-not-approved`, leads: 0 }, { action: `focus-toward-infinity`, status: `recording-not-approved`, leads: 0 }, { action: `focus-near-stop`, status: `recording-not-approved`, leads: 0 }, { action: `focus-infinity-stop`, status: `recording-not-approved`, leads: 0 }, { action: `aperture-opening-detent`, status: `recording-not-approved`, leads: 0 }, { action: `aperture-closing-detent`, status: `recording-not-approved`, leads: 0 }, { action: `hood-fit-or-extend`, status: `recording-not-approved`, leads: 0 }, { action: `hood-remove-or-retract`, status: `recording-not-approved`, leads: 0 }, { action: `front-cap-fit`, status: `recording-not-approved`, leads: 0 }, { action: `front-cap-remove`, status: `recording-not-approved`, leads: 0 }, { action: `rear-cap-fit`, status: `recording-not-approved`, leads: 0 }, { action: `rear-cap-remove`, status: `recording-not-approved`, leads: 0 }, { action: `mount-seat`, status: `recording-not-approved`, leads: 0 }, { action: `mount-lock`, status: `recording-not-approved`, leads: 0 }, { action: `mount-unlock`, status: `recording-not-approved`, leads: 0 }] }, { id: `apo-summicron-m-75`, kind: `lens`, rows: [{ action: `focus-toward-near`, status: `recording-not-approved`, leads: 0 }, { action: `focus-toward-infinity`, status: `recording-not-approved`, leads: 0 }, { action: `focus-near-stop`, status: `recording-not-approved`, leads: 0 }, { action: `focus-infinity-stop`, status: `recording-not-approved`, leads: 0 }, { action: `aperture-opening-detent`, status: `recording-not-approved`, leads: 0 }, { action: `aperture-closing-detent`, status: `recording-not-approved`, leads: 0 }, { action: `hood-fit-or-extend`, status: `recording-not-approved`, leads: 0 }, { action: `hood-remove-or-retract`, status: `recording-not-approved`, leads: 0 }, { action: `front-cap-fit`, status: `recording-not-approved`, leads: 0 }, { action: `front-cap-remove`, status: `recording-not-approved`, leads: 0 }, { action: `rear-cap-fit`, status: `recording-not-approved`, leads: 0 }, { action: `rear-cap-remove`, status: `recording-not-approved`, leads: 0 }, { action: `mount-seat`, status: `recording-not-approved`, leads: 0 }, { action: `mount-lock`, status: `recording-not-approved`, leads: 0 }, { action: `mount-unlock`, status: `recording-not-approved`, leads: 0 }] }, { id: `apo-summicron-m-90`, kind: `lens`, rows: [{ action: `focus-toward-near`, status: `recording-not-approved`, leads: 0 }, { action: `focus-toward-infinity`, status: `recording-not-approved`, leads: 0 }, { action: `focus-near-stop`, status: `recording-not-approved`, leads: 0 }, { action: `focus-infinity-stop`, status: `recording-not-approved`, leads: 0 }, { action: `aperture-opening-detent`, status: `recording-not-approved`, leads: 0 }, { action: `aperture-closing-detent`, status: `recording-not-approved`, leads: 0 }, { action: `hood-fit-or-extend`, status: `recording-not-approved`, leads: 0 }, { action: `hood-remove-or-retract`, status: `recording-not-approved`, leads: 0 }, { action: `front-cap-fit`, status: `recording-not-approved`, leads: 0 }, { action: `front-cap-remove`, status: `recording-not-approved`, leads: 0 }, { action: `rear-cap-fit`, status: `recording-not-approved`, leads: 0 }, { action: `rear-cap-remove`, status: `recording-not-approved`, leads: 0 }, { action: `mount-seat`, status: `recording-not-approved`, leads: 0 }, { action: `mount-lock`, status: `recording-not-approved`, leads: 0 }, { action: `mount-unlock`, status: `recording-not-approved`, leads: 0 }] }] }, Te = [], Ee = [`shutter-release`, `shutter-burst`, `film-advance`, `shutter-dial-click`, `lens-seat`, `lens-lock`, `lens-unlock`, `lens-withdraw`, `aperture-opening-detent`, `aperture-closing-detent`, `hood-fit-or-extend`, `hood-remove-or-retract`], De = `not-stated`, Oe = { "shutter-release": [`speed`], "shutter-burst": [`speed`], "film-advance": [], "shutter-dial-click": [`direction`], "lens-seat": [], "lens-lock": [], "lens-unlock": [], "lens-withdraw": [], "aperture-opening-detent": [`fromF`, `toF`], "aperture-closing-detent": [`fromF`, `toF`], "hood-fit-or-extend": [`hood`], "hood-remove-or-retract": [`hood`] }, A = { "shutter-release": `body`, "shutter-burst": `body`, "film-advance": `body`, "shutter-dial-click": `body`, "lens-seat": `pair`, "lens-lock": `pair`, "lens-unlock": `pair`, "lens-withdraw": `pair`, "aperture-opening-detent": `lens`, "aperture-closing-detent": `lens`, "hood-fit-or-extend": `lens`, "hood-remove-or-retract": `lens` }, j = Te, ke = /^audio\/[a-zA-Z0-9_./-]+\.(wav|mp3|ogg|m4a)$/, M = (e2) => typeof e2 == `string` && e2.trim().length > 0;
function N(e2) {
  let t2 = Oe[e2.action];
  return Ee.includes(e2.action) && !!t2 && typeof e2.state == `object` && e2.state !== null && t2.every((t3) => t3 in e2.state) && e2.recordingType === `real-recording` && e2.identityVerified === true && e2.actionAudited === true && e2.rightsCleared === true && /^https:\/\//.test(e2.sourceUrl) && M(e2.permissionEvidence) && ke.test(e2.file) && !e2.file.includes(`..`) && /^[a-f0-9]{64}$/.test(e2.sha256) && Number.isFinite(e2.gain) && e2.gain > 0 && e2.gain <= 4 && Number.isFinite(e2.peak) && e2.peak > 0 && e2.peak <= 1 && e2.gain * e2.peak <= 0.705 && M(e2.recordist) && M(e2.equipmentAsStated) && M(e2.licence) && /^https:\/\//.test(e2.licenceUrl ?? ``) && M(e2.attribution);
}
function P(e2, t2) {
  if (!N(e2)) return false;
  let n2 = A[e2.action];
  return n2 === `body` ? e2.bodyId !== null && e2.bodyId === t2.bodyId : n2 === `lens` ? e2.lensId !== null && e2.lensId === t2.lensId && e2.bodyId === t2.bodyId : e2.bodyId !== null && e2.lensId !== null && e2.bodyId === t2.bodyId && e2.lensId === t2.lensId;
}
function Ae(e2, t2, n2) {
  return e2.action === t2.action && P(e2, n2) && Oe[t2.action].every((e3) => e3 in t2.state) && Object.entries(e2.state).every(([e3, n3]) => n3 === `not-stated` || t2.state[e3] === n3);
}
var je = (e2) => Object.entries(e2.state).filter(([, e3]) => e3 === De).map(([e3]) => e3);
function Me(e2) {
  let t2 = typeof e2 == `object` && e2 ? e2.audio : void 0;
  if (typeof t2 != `string` || t2.length === 0) throw Error(`not a wrapped recording`);
  let n2 = atob(t2), r2 = new Uint8Array(n2.length);
  for (let e3 = 0; e3 < n2.length; e3++) r2[e3] = n2.charCodeAt(e3);
  return r2.buffer;
}
var Ne = class {
  recordings;
  baseUrl;
  ctx = null;
  kit = { bodyId: null, lensId: null };
  buffers = /* @__PURE__ */ new Map();
  voices = /* @__PURE__ */ new Set();
  generation = 0;
  abort = null;
  loading = null;
  turn = /* @__PURE__ */ new Map();
  played = [];
  enabled = false;
  constructor(e2 = j, t2 = ``) {
    this.recordings = [], this.baseUrl = t2;
  }
  get librarySize() {
    return this.recordings.filter(N).length;
  }
  get availableForKit() {
    return this.recordings.filter((e2) => P(e2, this.kit)).length;
  }
  get available() {
    return this.availableForKit > 0;
  }
  matching(e2) {
    return this.recordings.filter((t2) => Ae(t2, e2, this.kit));
  }
  setKit(e2) {
    (e2.bodyId !== this.kit.bodyId || e2.lensId !== this.kit.lensId) && (this.cancel(), this.kit = { ...e2 }, this.buffers.clear(), this.enabled && (this.loading = this.preload()));
  }
  enable() {
    if (this.librarySize === 0) return false;
    try {
      let e2 = window.AudioContext ?? window.webkitAudioContext;
      return e2 ? (this.ctx ??= new e2(), this.enabled = true, this.loading = this.ctx.resume().then(() => this.preload()).catch(() => this.disable()), true) : false;
    } catch {
      return this.enabled = false, false;
    }
  }
  disable() {
    this.enabled = false, this.cancel();
  }
  cancel() {
    ++this.generation, this.abort?.abort(), this.abort = null;
    for (let e2 of this.voices) try {
      e2.stop();
    } catch {
    }
    this.voices.clear();
  }
  async preload() {
    let e2 = this.ctx;
    if (!e2 || !this.enabled) return;
    let t2 = this.generation;
    this.abort?.abort();
    let n2 = this.abort = new AbortController(), r2 = ye(), i2 = [...this.buffers.values()].reduce((e3, t3) => e3 + t3.length * t3.numberOfChannels * 4, 0);
    for (let a2 of this.recordings.filter((e3) => P(e3, this.kit))) if (!this.buffers.has(a2.id)) try {
      let o2 = await fetch(`${this.baseUrl}${a2.file}${r2}`, { signal: n2.signal });
      if (!o2.ok) continue;
      let s2 = r2 ? Me(await o2.json()) : await o2.arrayBuffer();
      if (s2.byteLength > 4194304) continue;
      let c2 = await crypto.subtle.digest(`SHA-256`, s2);
      if ([...new Uint8Array(c2)].map((e3) => e3.toString(16).padStart(2, `0`)).join(``) !== a2.sha256) continue;
      let l2 = await e2.decodeAudioData(s2), u2 = l2.length * l2.numberOfChannels * 4;
      if (t2 !== this.generation || !this.enabled || n2.signal.aborted) return;
      if (i2 + u2 > 16777216) continue;
      this.buffers.set(a2.id, l2), i2 += u2;
    } catch {
      if (n2.signal.aborted) return;
    }
  }
  play(e2) {
    let t2 = this.ctx;
    if (!this.enabled || !t2 || t2.state !== `running` || this.voices.size >= 6) return null;
    let n2 = this.matching(e2).filter((e3) => this.buffers.has(e3.id));
    if (!n2.length) return null;
    let r2 = `${e2.action}|${this.kit.bodyId}|${this.kit.lensId}`, i2 = ((this.turn.get(r2) ?? -1) + 1) % n2.length;
    return this.turn.set(r2, i2), this.start(n2[i2]);
  }
  start(e2) {
    let t2 = this.ctx, n2 = this.buffers.get(e2.id);
    if (!t2 || !n2) return null;
    let r2 = t2.createBufferSource(), i2 = t2.createGain();
    return r2.buffer = n2, i2.gain.value = e2.gain, r2.connect(i2).connect(t2.destination), this.voices.add(r2), r2.onended = () => {
      this.voices.delete(r2), r2.disconnect(), i2.disconnect();
    }, r2.start(), this.played.push(e2.id), e2;
  }
  async playExactly(e2) {
    return !this.recordings.includes(e2) || !P(e2, this.kit) || !this.enabled && !this.enable() || (await this.loading, !this.enabled || this.ctx?.state !== `running` || this.voices.size >= 6) ? null : this.start(e2);
  }
  async playNow(e2) {
    return !this.matching(e2).length || !this.enabled && !this.enable() ? null : (await this.loading, this.play(e2));
  }
  dispose() {
    this.disable(), this.buffers.clear(), this.ctx?.close(), this.ctx = null;
  }
}, Pe = we, Fe = (e2) => e2 ? Pe.items.find((t2) => t2.id === e2) ?? null : null, Ie = { "shutter-release": { body: `shutter-full-press` }, "shutter-burst": {}, "film-advance": { body: `film-advance-outward` }, "shutter-dial-click": { body: `shutter-speed-clockwise` }, "lens-seat": { body: `lens-seat`, lens: `mount-seat` }, "lens-lock": { body: `lens-lock`, lens: `mount-lock` }, "lens-unlock": { body: `lens-unlock`, lens: `mount-unlock` }, "lens-withdraw": { body: `lens-withdraw` }, "aperture-opening-detent": { lens: `aperture-opening-detent` }, "aperture-closing-detent": { lens: `aperture-closing-detent` }, "hood-fit-or-extend": { lens: `hood-fit-or-extend` }, "hood-remove-or-retract": { lens: `hood-remove-or-retract` } }, Le = { iso: `ISO`, sd: `SD`, fn: `FN`, usb: `USB`, lcd: `LCD` };
function Re(e2) {
  let t2 = e2.split(`-`).map((e3) => Le[e3.toLowerCase()] ?? e3.toLowerCase()).join(` `);
  return t2.charAt(0).toUpperCase() + t2.slice(1);
}
var ze = { "shutter-release": { press: `Release the shutter`, what: `the shutter being released` }, "shutter-burst": { press: `Fire a burst`, what: `a burst of exposures` }, "film-advance": { press: `Wind on`, what: `the film being wound on` }, "shutter-dial-click": { press: `Turn the speed dial a click`, what: `one click of the shutter-speed dial` }, "lens-seat": { press: `Seat the lens`, what: `the lens being seated` }, "lens-lock": { press: `Lock the lens`, what: `the lens locking` }, "lens-unlock": { press: `Unlock the lens`, what: `the lens being unlocked` }, "lens-withdraw": { press: `Take the lens off`, what: `the lens coming off` }, "aperture-opening-detent": { press: `Open the aperture a click`, what: `one click of the aperture ring, opening` }, "aperture-closing-detent": { press: `Close the aperture a click`, what: `one click of the aperture ring, closing` }, "hood-fit-or-extend": { press: `Pull out the hood`, what: `the hood going on or out` }, "hood-remove-or-retract": { press: `Push in the hood`, what: `the hood coming off or in` } }, Be = { speed: `the shutter speed`, direction: `which way it was turned`, fromF: `which stop it started from`, toF: `which stop it went to`, hood: `which hood` };
function F(e2) {
  if (!e2) return [];
  let t2 = j.filter((t3) => N(t3) && A[t3.action] !== `pair` && (A[t3.action] === `body` ? t3.bodyId === e2 : t3.lensId === e2));
  return Ee.flatMap((e3) => {
    let n2 = t2.filter((t3) => t3.action === e3);
    return n2.length ? [{ action: e3, ...ze[e3], takes: n2 }] : [];
  });
}
function Ve(e2) {
  return `A recording of a ${e2.equipmentAsStated.replace(/^Leica /, `Leica `)} by ${e2.recordist}, from ${e2.host}, ${e2.licence}.`;
}
function He(e2) {
  let t2 = [...je(e2).map((e3) => Be[e3] ?? e3), ...e2.variantStated ? [] : [`which version of the model`]];
  return t2.length ? `Its recordist does not say ${t2.length > 1 ? `${t2.slice(0, -1).join(`, `)} or ${t2[t2.length - 1]}` : t2[0]}.` : ``;
}
function I(e2) {
  let t2 = e2.filter((e3) => F(e3).length > 0), n2 = j.filter(N);
  return { items: e2.length, heardItems: t2.length, takes: n2.length, recordings: new Set(n2.map((e3) => e3.sourceUrl)).size };
}
function Ue(e2) {
  let t2 = Fe(e2);
  if (!t2) return null;
  let n2 = t2.rows.filter((e3) => e3.status === `documented-silent`), r2 = j.filter(N).filter((e3) => e3.bodyId === t2.id || e3.lensId === t2.id), i2 = t2.rows.filter((e3) => e3.status !== `documented-silent` && r2.some((t3) => Object.values(Ie[t3.action]).includes(e3.action))).map((e3) => e3.action);
  return { rows: t2.rows.length, approved: i2.length, silentByDesign: n2, waiting: t2.rows.length - i2.length - n2.length, heardRows: i2 };
}
function We(e2, t2) {
  let n2 = (e3) => A[e3] !== `body`, r2 = Ee.filter((r3) => n2(r3) && (A[r3] === `pair` ? !!e2 && !!t2 : !!t2)), i2 = { bodyId: e2, lensId: t2 };
  return { shown: r2, audible: new Set(j.filter((e3) => n2(e3.action) && P(e3, i2)).map((e3) => e3.action)).size, library: j.filter((e3) => N(e3) && n2(e3.action)).length };
}
var L = r(), Ge = { "CC-BY-4.0": `CC BY 4.0`, "CC-BY-NC-SA-4.0": `CC BY-NC-SA 4.0` }, Ke = (e2) => Ge[e2.licence.id];
function qe({ sourceId: e2, alt: t2, className: n2 = `` }) {
  let r2 = te((e3) => e3.env);
  return (0, L.jsx)(`img`, { className: `poster ${n2}`, src: `./posters/${e2}-${r2}.webp`, alt: t2, width: 960, height: 720, loading: `lazy`, decoding: `async` });
}
function R({ status: e2 }) {
  return (0, L.jsx)(`b`, { className: `gate gate--${e2.toLowerCase().replace(` `, `-`)}`, children: e2 === `PASS` ? `Pass` : e2 === `FAIL` ? `Fail` : e2 === `BLOCKED` ? `Blocked` : `Not run` });
}
function Je(e2) {
  return e2.supplied?.role === `collection` ? `${e2.kind === `body` ? `Body` : `Lens`}: on show for the collection\u2019s ${D(e2.id)}` : e2.supplied?.partnerId ? `${e2.kind === `body` ? `Body` : `Lens`}: additional model, outside the forty` : `Additional model, outside the forty`;
}
function Ye({ sources: e2 }) {
  return (0, L.jsx)(`ul`, { className: `model-cards`, "data-testid": `source-cards`, children: e2.map((e3) => (0, L.jsxs)(`li`, { className: `model-card`, children: [(0, L.jsx)(`a`, { className: `model-card-poster`, href: b(`/models/${e3.id}`), "aria-label": `${e3.title} by ${e3.creator}`, children: (0, L.jsx)(qe, { sourceId: e3.id, alt: `` }) }), (0, L.jsxs)(`div`, { className: `model-card-text`, children: [(0, L.jsx)(`h3`, { children: (0, L.jsxs)(`a`, { href: b(`/models/${e3.id}`), children: [`\u201C`, e3.title, `\u201D`] }) }), (0, L.jsxs)(`p`, { className: `model-card-by`, children: [`by `, e3.creator, ` `, (0, L.jsx)(`span`, { className: `tag tag--inline`, children: Ke(e3) })] }), (0, L.jsx)(`ul`, { className: `model-card-use`, children: de(e3.id).map((e4) => (0, L.jsx)(`li`, { children: Je(e4) }, e4.id)) })] })] }, e3.id)) });
}
function Xe({ className: e2 = `` }) {
  return (0, L.jsx)(`p`, { className: `notice ${e2}`, "data-testid": `placeholder-note`, children: k.placeholderNotice });
}
function Ze({ itemId: e2, className: t2 = `` }) {
  let n2 = e2 ? s(e2) : o;
  return n2.length ? (0, L.jsx)(`p`, { className: `studyline ${t2}`, "data-testid": `study-links`, children: n2.map((e3) => (0, L.jsxs)(`span`, { children: [`An original study of the `, w(e3.study.itemId)?.name ?? e3.study.itemId, ` is in progress: `, (0, L.jsx)(`a`, { href: b(`/models/${e3.id}`), children: `look at it as it stands` }), `. The same study appears on the glass wall and on the workbench.`, ` `] }, e3.id)) }) : null;
}
function Qe() {
  return o.length ? (0, L.jsx)(`ul`, { className: `model-cards`, "data-testid": `study-cards`, children: o.map((e2) => {
    let t2 = e2.study;
    return (0, L.jsxs)(`li`, { className: `model-card`, children: [(0, L.jsx)(`a`, { className: `model-card-poster`, href: b(`/models/${e2.id}`), "aria-label": `${t2.title}, work in progress`, children: (0, L.jsx)(qe, { sourceId: e2.id, alt: `` }) }), (0, L.jsxs)(`div`, { className: `model-card-text`, children: [(0, L.jsx)(`h3`, { children: (0, L.jsx)(`a`, { href: b(`/models/${e2.id}`), children: t2.title }) }), (0, L.jsxs)(`p`, { className: `model-card-by`, children: [`by `, t2.author, ` `, (0, L.jsx)(`span`, { className: `tag tag--inline`, children: `Work in progress` })] }), (0, L.jsxs)(`ul`, { className: `model-card-use`, children: [(0, L.jsx)(`li`, { children: `Not accepted, and not one of the forty on show` }), (0, L.jsxs)(`li`, { children: [t2.remaining.modelAudit.length + t2.remaining.webExport.length, ` things its author lists as still to do`] })] })] })] }, e2.id);
  }) }) : null;
}
function z({ testId: e2 = "sound-line" }) {
  return (0, L.jsx)("span", { "data-testid": e2, children: "Silent study" });
}
function $e({ itemId: e2 }) {
  let t2 = F(e2), n2 = Ue(e2), r2 = Pe.items.find((t3) => t3.id === e2), i2 = w(e2)?.kind === `lens` ? `lens` : `body`;
  return (0, L.jsxs)(`div`, { "data-testid": `sound-standing`, "data-heard": t2.length ? `yes` : `no`, children: [t2.length > 0 ? (0, L.jsxs)(L.Fragment, { children: [(0, L.jsxs)(`p`, { className: `prose`, children: [(0, L.jsxs)(`b`, { "data-testid": `sound-heard`, children: [`This `, i2, ` can be heard:`] }), ` `, t2.map((e3) => e3.what).join(`, `), `. `, k.soundRule] }), (0, L.jsx)(`ul`, { className: `plain`, "data-testid": `sound-credits`, children: t2.flatMap((e3) => e3.takes).filter((e3, t3, n3) => n3.findIndex((t4) => t4.sourceUrl === e3.sourceUrl) === t3).map((t3) => (0, L.jsxs)(`li`, { children: [(0, L.jsxs)(`a`, { href: t3.sourceUrl, rel: `noreferrer`, children: [`\u201C`, t3.title, `\u201D`] }), ` `, `by `, t3.recordist, `, `, t3.host, `,`, ` `, (0, L.jsx)(`a`, { href: t3.licenceUrl, rel: `noreferrer`, children: t3.licence }), `. `, He(t3), ` `, (0, L.jsx)(`a`, { href: b(`/sound`, { i: e2 }), children: `How it was cut and checked` })] }, t3.sourceUrl)) })] }) : (0, L.jsxs)(`p`, { className: `prose`, "data-testid": `sound-silent`, children: [(0, L.jsxs)(`b`, { children: [`This `, i2, ` is silent.`] }), ` No recording of this exact `, i2, ` that may be used has been found. `, k.soundRule, ` `, (0, L.jsx)(`a`, { href: b(`/sound`, { i: e2 }), children: `What was found` })] }), n2 && r2 && (0, L.jsxs)(L.Fragment, { children: [(0, L.jsxs)(`p`, { className: `prose`, children: [(0, L.jsxs)(`b`, { "data-testid": `sound-approved`, children: [n2.approved, ` of `, n2.rows] }), ` `, `actions on the review list for this `, i2, ` can be heard.`] }), n2.silentByDesign.length > 0 && (0, L.jsx)(`ul`, { className: `plain`, "data-testid": `sound-silent-by-design`, children: n2.silentByDesign.map((e3) => (0, L.jsxs)(`li`, { children: [Re(e3.action), `: documented as silent, so no recording will be attached. `, e3.evidence && (0, L.jsxs)(`span`, { className: `soft`, children: [`(`, e3.evidence, `)`] })] }, e3.action)) }), (0, L.jsxs)(`details`, { className: `soundlist`, children: [(0, L.jsxs)(`summary`, { children: [`The `, n2.rows, ` actions on the review list`] }), (0, L.jsx)(`p`, { className: `hint`, children: `A list of things to check, not a list of sounds and not a list of finished interactions.` }), (0, L.jsx)(`ul`, { className: `soundrows`, "data-testid": `sound-rows`, children: r2.rows.map((e3) => {
    let t3 = n2.heardRows.includes(e3.action);
    return (0, L.jsxs)(`li`, { "data-status": t3 ? `approved` : e3.status, children: [(0, L.jsx)(`span`, { children: Re(e3.action) }), (0, L.jsx)(`span`, { className: `soft`, children: e3.status === `documented-silent` ? `Silent by design` : t3 ? `A recording is played` : `No recording that may be used: silent` })] }, e3.action);
  }) })] })] })] });
}
var B = (e2, t2 = `, `) => e2.filter(Boolean).join(t2) || null, et = (e2, t2, n2) => e2 === true ? t2 : e2 === false ? n2 : null;
function tt(e2) {
  let t2 = e2.dimensions.value, n2 = e2.finder.value, r2 = e2.medium.value, i2 = ie(e2), a2 = n2?.framelineSets?.length ? n2.framelineSets.map((e3) => e3.join(` + `)).join(`; `) + ` mm` : null;
  return [{ label: `Variant`, fact: e2.variant, text: e2.variant.value }, { label: `Years`, fact: e2.years, text: e2.years.value?.from ? fe(e2) : null, note: e2.years.value?.from && !e2.years.value.to ? `No end year was found in the sources read.` : null }, { label: `Order numbers`, fact: e2.productCodes, text: e2.productCodes.value?.map((e3) => `${e3.code} (${e3.finish})`).join(`; `) ?? null }, { label: `Finish`, fact: e2.finish, text: B([e2.finish.value?.selected, e2.finish.value?.topPlateMaterial && `top plate: ${e2.finish.value.topPlateMaterial}`, e2.finish.value?.covering && `covering: ${e2.finish.value.covering}`], `; `) }, { label: `Size, width \xD7 height \xD7 depth`, fact: e2.dimensions, text: t2?.widthMm ? `${t2.widthMm} \xD7 ${t2.heightMm} \xD7 ${t2.depthMm} mm` : null, note: t2?.basis }, { label: `Weight`, fact: e2.weight, text: e2.weight.value?.grams ? `${e2.weight.value.grams} g` : null, note: e2.weight.value?.basis }, { label: `Finder magnification`, fact: e2.finder, text: n2?.magnification ? `${n2.magnification}\xD7` : null }, { label: `Frame lines`, fact: e2.finder, text: a2, note: n2?.framelineSelection }, { label: `Rangefinder base`, fact: e2.finder, text: n2?.rangefinderBaseMm ? B([`${n2.rangefinderBaseMm} mm`, n2.effectiveBaseMm ? `${n2.effectiveBaseMm} mm effective` : null]) : null }, { label: `Closest coupled distance`, fact: e2.rangefinderNearLimit, text: i2.m === null ? oe(e2.id) ? null : `None: this body has no rangefinder` : `${i2.m} m`, note: i2.note }, { label: `Frame illumination`, fact: e2.finder, text: n2?.framelineIllumination ?? null }, { label: `Shutter`, fact: e2.shutter, text: B([e2.shutter.value?.type, e2.shutter.value?.speeds, e2.shutter.value?.flashSync && `sync ${e2.shutter.value.flashSync}`], `; `) }, { label: `Metering`, fact: e2.metering, text: e2.metering.value }, { label: he(e2) ? `Sensor` : `Medium`, fact: e2.medium, text: B([r2?.type, r2?.megapixels ? `${r2.megapixels} MP` : null, r2?.sensorSizeMm ? `${r2.sensorSizeMm[0]} \xD7 ${r2.sensorSizeMm[1]} mm` : null, r2?.cropFactor && r2.cropFactor !== 1 ? `crop factor ${r2.cropFactor}` : null]), note: r2?.note }, { label: `Live View`, fact: e2.liveView, text: B([et(e2.liveView.value?.available, `Yes`, `No`), e2.liveView.value?.evfAccessory]) }, { label: `Lens code reader`, fact: e2.mount, text: e2.mount.value?.lensCodeReader ?? null }, { label: `Power`, fact: e2.power, text: e2.power.value }, { label: `Changing lenses`, fact: e2.lensChange, text: e2.lensChange.value }];
}
function nt(e2) {
  let t2 = e2.optics.value, n2 = e2.dimensions.value, r2 = e2.focus.value, i2 = e2.aperture.value, o2 = a(e2.focalLengthMm), s2 = t2?.angleOfViewDeg?.diagonal ? B([`${t2.angleOfViewDeg.diagonal}\xB0 diagonal`, t2.angleOfViewDeg.horizontal ? `${t2.angleOfViewDeg.horizontal}\xB0 horizontal` : null, t2.angleOfViewDeg.vertical ? `${t2.angleOfViewDeg.vertical}\xB0 vertical` : null]) : null;
  return [{ label: `Variant`, fact: e2.variant, text: e2.variant.value }, { label: `Years`, fact: e2.years, text: e2.years.value?.from ? fe(e2) : null, note: e2.years.value?.from && !e2.years.value.to ? `Still listed by the maker when researched, or no end year found.` : null }, { label: `Order numbers`, fact: e2.productCodes, text: e2.productCodes.value?.map((e3) => `${e3.code} (${e3.finish})`).join(`; `) ?? null }, { label: `Finish`, fact: e2.finish, text: B([e2.finish.value?.selected, e2.finish.value?.barrelMaterial], `; `) }, { label: `Optical construction`, fact: e2.optics, text: t2?.elements ? B([`${t2.elements} elements in ${t2.groups} groups`, t2.asphericalSurfaces ? `${t2.asphericalSurfaces} aspherical surface${t2.asphericalSurfaces > 1 ? `s` : ``}` : null, t2.floatingElement ? `floating element` : null]) : null }, { label: `Angle of view`, fact: e2.optics, text: s2, note: s2 ? null : `Not sourced. For reference, ${e2.focalLengthMm} mm on 35 mm film works out to about ${o2.diagonal.toFixed(0)}\xB0 diagonally.` }, { label: `Focus range`, fact: e2.focus, text: r2?.minFocusM ? `Infinity to ${r2.minFocusM} m` : null, note: B([r2?.scale && `scale: ${r2.scale}`, r2?.maxReproductionRatio && `largest reproduction ratio ${r2.maxReproductionRatio}`]) }, { label: `Focusing aid`, fact: e2.focus, text: r2?.focusAid ?? null }, { label: `Aperture range`, fact: e2.aperture, text: i2?.max ? `f/${i2.max} to f/${i2.min}` : null, note: B([i2?.clickStops ? `${i2.clickStops}-stop clicks` : `click increment not sourced`, i2?.blades ? `${i2.blades} blades` : null]) }, { label: `Filter`, fact: e2.filter, text: e2.filter.value }, { label: `Hood`, fact: e2.hood, text: B([e2.hood.value?.type, e2.hood.value?.hoodCode && `order no. ${e2.hood.value.hoodCode}`]), note: e2.hood.value?.note }, { label: `Length \xD7 diameter`, fact: e2.dimensions, text: n2?.lengthToFlangeMm ? B([`${n2.lengthToFlangeMm} \xD7 ${n2.maxDiameterMm} mm`, n2.lengthWithHoodMm ? `${n2.lengthWithHoodMm} mm with hood` : null]) : null, note: n2?.basis }, { label: `Weight`, fact: e2.weight, text: e2.weight.value?.grams ? `${e2.weight.value.grams} g` : null, note: e2.weight.value?.basis }, { label: `6-bit coding`, fact: e2.sixBit, text: e2.sixBit.value ? { yes: `Coded from the factory`, no: `Not coded from the factory`, "from-date": `Coded on copies made from July 2006` }[e2.sixBit.value.factory] ?? e2.sixBit.value.factory : null, note: e2.sixBit.value?.note }, { label: `Finder intrusion`, fact: e2.finderBlockage, text: e2.finderBlockage.value }, { label: `Barrel on focusing`, fact: e2.barrelMovement, text: e2.barrelMovement.value }];
}
var rt = (e2) => e2.kind === `body` ? tt(e2) : nt(e2), it = (e2) => e2.text === null || e2.text === ``;
function at() {
  return [...C, ...x].flatMap((e2) => rt(e2).filter(it).map((t2) => ({ itemId: e2.id, label: t2.label })));
}
var ot = { manufacturer: `Manufacturer documents`, reference: `Reference works`, retailer: `Retailer listings`, community: `Community sources` };
function st() {
  let e2 = 0, t2 = 0, n2 = 0, r2 = 0, i2 = (a2) => {
    if (Array.isArray(a2)) a2.forEach(i2);
    else if (a2 && typeof a2 == `object`) {
      let o2 = a2;
      `value` in o2 && `basis` in o2 && `sources` in o2 ? (o2.value === null ? n2++ : o2.basis === `source` ? e2++ : t2++, Array.isArray(o2.conflicts) && (r2 += o2.conflicts.length)) : Object.values(o2).forEach(i2);
    }
  };
  return i2(S.bodies), i2(S.lenses), i2(S.system), { sourced: e2, derived: t2, empty: n2, conflicts: r2 };
}
function ct() {
  let e2 = T().params.get(`s`), t2 = e2 ? xe(e2) : null, n2 = i(), r2 = st(), a2 = m(), o2 = at();
  return (0, O.useEffect)(() => {
    if (!t2) return;
    let e3 = document.getElementById(`src-${t2}`);
    e3?.scrollIntoView({ block: `center` }), e3?.focus({ preventScroll: true });
  }, [t2]), (0, L.jsxs)(`main`, { className: `page`, children: [(0, L.jsx)(`h1`, { children: `About, method and sources` }), (0, L.jsx)(`p`, { className: `page-lede`, children: k.affiliation }), (0, L.jsxs)(`section`, { className: `psection`, children: [(0, L.jsx)(`h2`, { children: `What is real here, and what is not` }), (0, L.jsxs)(`div`, { className: `prose`, children: [(0, L.jsx)(`p`, { children: `The facts are researched: variants, dimensions, finders, focus and aperture ranges, and the compatibility rules all point to source records listed below. Where no figure was found the page says \u201CNot sourced\u201D. Where sources disagree, both figures are shown.` }), (0, L.jsxs)(`p`, { "data-testid": `about-models`, children: ["The wall and workbench show all forty original studies. ", `Each asset record tracks geometry, rigging and licensing separately, and only a pass on all three counts as accepted. `, (0, L.jsx)(`a`, { href: b(`/models`), children: `The state of every model` })] }), (0, L.jsx)(Xe, {}), (0, L.jsx)(Ze, {}), (0, L.jsx)(`p`, { children: (0, L.jsx)(z, { testId: `about-sound` }) })] }), (0, L.jsxs)(`dl`, { className: `stats`, "data-testid": `readiness`, children: [(0, L.jsxs)(`div`, { children: [(0, L.jsx)(`dt`, { children: `Bodies accepted` }), (0, L.jsxs)(`dd`, { children: [n2.bodies, ` of `, n2.bodiesTotal] })] }), (0, L.jsxs)(`div`, { children: [(0, L.jsx)(`dt`, { children: `Lenses accepted` }), (0, L.jsxs)(`dd`, { children: [n2.lenses, ` of `, n2.lensesTotal] })] }), (0, L.jsxs)(`div`, { children: [(0, L.jsx)(`dt`, { children: `Earlier models in the archive` }), (0, L.jsxs)(`dd`, { "data-testid": `about-supplied`, children: [n2.suppliedBodies + n2.suppliedLenses, ` of `, n2.bodiesTotal + n2.lensesTotal] })] }), (0, L.jsxs)(`div`, { children: [(0, L.jsx)(`dt`, { children: `Interactive studies under review` }), (0, L.jsx)(`dd`, { "data-testid": `about-studies`, children: n2.studies })] }), (0, L.jsxs)(`div`, { children: [(0, L.jsx)(`dt`, { children: `Recordings in this silent edition` }), (0, L.jsx)(`dd`, { "data-testid": `about-recordings`, children: I(E.map((e3) => e3.id)).heardItems })] }), (0, L.jsxs)(`div`, { children: [(0, L.jsx)(`dt`, { children: `Sourced facts` }), (0, L.jsx)(`dd`, { children: r2.sourced })] }), (0, L.jsxs)(`div`, { children: [(0, L.jsx)(`dt`, { children: `Derived facts` }), (0, L.jsx)(`dd`, { children: r2.derived })] }), (0, L.jsxs)(`div`, { children: [(0, L.jsx)(`dt`, { children: `Specification lines with no figure found` }), (0, L.jsx)(`dd`, { "data-testid": `not-sourced-count`, children: o2.length })] }), (0, L.jsxs)(`div`, { children: [(0, L.jsx)(`dt`, { children: `Recorded disagreements` }), (0, L.jsx)(`dd`, { children: r2.conflicts })] }), (0, L.jsxs)(`div`, { children: [(0, L.jsx)(`dt`, { children: `Pairs fully resolved` }), (0, L.jsxs)(`dd`, { children: [a2.fullyResolvedPairs, ` of `, a2.pairs] })] }), (0, L.jsxs)(`div`, { children: [(0, L.jsx)(`dt`, { children: `Pairs with an unresolved point` }), (0, L.jsx)(`dd`, { children: a2.overall.partial + a2.overall.unverified })] }), (0, L.jsxs)(`div`, { children: [(0, L.jsx)(`dt`, { children: `Source records` }), (0, L.jsx)(`dd`, { children: S.sources.length })] })] })] }), c.length > 0 && (0, L.jsxs)(`section`, { className: `psection`, id: `model-credits`, children: [(0, L.jsx)(`h2`, { children: `3D model credits` }), (0, L.jsxs)(`p`, { className: `hint`, children: [`Each model below is its creator\u2019s work, used under the licence shown and adapted for this site. The changes are listed on each model\u2019s page. None is an official Leica model, and no creator has endorsed this project. The same credits are kept`, ` `, (0, L.jsx)(`a`, { href: `./third-party-models.txt`, "data-testid": `credits-file`, children: `as a plain text file` }), ` `, `with the site.`] }), (0, L.jsx)(`ul`, { className: `features`, "data-testid": `model-credits-list`, children: c.map((e3) => (0, L.jsxs)(`li`, { children: [(0, L.jsxs)(`a`, { href: e3.pageUrl, target: `_blank`, rel: `noopener noreferrer`, children: [`\u201C`, e3.title, `\u201D`] }), ` `, `by`, ` `, (0, L.jsx)(`a`, { href: e3.creatorUrl, target: `_blank`, rel: `noopener noreferrer`, children: e3.creator }), `, licensed under`, ` `, (0, L.jsx)(`a`, { href: e3.licence.url, target: `_blank`, rel: `noopener noreferrer`, children: e3.licence.name }), `. Modified: `, de(e3.id).length === 1 ? `one adapted file` : `${de(e3.id).length} adapted files`, `, `, (0, L.jsx)(`a`, { href: b(`/models/${e3.id}`), children: `changes listed here` }), `.`, e3.thirdParty && (0, L.jsx)(`span`, { className: `facts-note`, children: e3.thirdParty })] }, e3.id)) })] }), (0, L.jsxs)(`section`, { className: `psection`, children: [(0, L.jsx)(`h2`, { children: `Method` }), (0, L.jsxs)(`div`, { className: `prose`, children: [(0, L.jsx)(`p`, { children: `Each item is fixed to one exact variant, and figures from neighbouring variants are not borrowed. Manufacturer manuals and data sheets come first, then established reference works; retailer and community pages are used only where nothing better exists and are marked as such.` }), (0, L.jsx)(`p`, { children: `Compatibility is judged capability by capability: physical attachment, rangefinder coupling, frame lines, lens recognition, Live View, metering and digital-body limits. A body\u2019s own list of restricted lenses outranks any general statement about the system. A capability without evidence is \u201Cunverified\u201D and stays open, and a pair with any such capability is \u201Cpartly verified\u201D, never \u201Cverified\u201D.` }), (0, L.jsx)(`p`, { children: `A manual cannot vouch for a lens that did not exist when it was written. A body\u2019s manual counts as manufacturer evidence only for lenses introduced by then. For a later lens the conclusion is marked as derived from sourced facts, or left unverified where a derivation would be a guess, as with whether an older body\u2019s firmware recognises a newer lens.` }), (0, L.jsxs)(`p`, { children: [`On the workbench, ranges and click-stops are sourced; how far a ring turns, and which way, is not, and the controls say so. The lens turn on mounting uses the documented direction; the angle is an estimate (`, le.mount.insertAngleDeg, `\xB0).`] })] })] }), (0, L.jsxs)(`section`, { className: `psection`, children: [(0, L.jsx)(`h2`, { children: `Sources` }), (0, L.jsx)(`p`, { className: `hint`, children: `Numbers match the small source markers across the site. \u201CRead in full\u201D means the page or document was opened; \u201Csearch result only\u201D means only its listing was seen.` }), [`manufacturer`, `reference`, `retailer`, `community`].map((e3) => {
    let n3 = S.sources.filter((t3) => t3.tier === e3);
    return n3.length ? (0, L.jsxs)(`div`, { className: `sources-tier`, children: [(0, L.jsxs)(`h3`, { children: [ot[e3], ` `, (0, L.jsxs)(`span`, { className: `soft`, children: [`(`, n3.length, `)`] })] }), (0, L.jsx)(`ol`, { className: `sources`, children: n3.map((e4) => {
      let n4 = S.sources.indexOf(e4) + 1;
      return (0, L.jsxs)(`li`, { id: `src-${e4.id}`, tabIndex: -1, "data-focus": t2 === e4.id ? `true` : void 0, value: n4, children: [(0, L.jsx)(`a`, { href: e4.url, target: `_blank`, rel: `noopener noreferrer`, children: e4.title }), (0, L.jsxs)(`span`, { className: `soft`, children: [` `, e4.publisher, e4.docVersion ? `, ${e4.docVersion}` : ``, `. `, e4.retrieval === `fetched` ? `Read in full` : `Search result only`, e4.accessed ? `, ${e4.accessed}` : ``, `.`] }), e4.supports && (0, L.jsxs)(`span`, { className: `sources-use`, children: [` Used for: `, e4.supports] })] }, e4.id);
    }) })] }, e3) : null;
  })] }), (0, L.jsxs)(`section`, { className: `psection`, children: [(0, L.jsx)(`h2`, { children: `Open research questions` }), (0, L.jsxs)(`details`, { children: [(0, L.jsxs)(`summary`, { children: [S.openQuestions.length, ` points the research could not settle`] }), (0, L.jsx)(`ul`, { className: `features`, children: S.openQuestions.map((e3, t3) => (0, L.jsx)(`li`, { children: e3 }, t3)) })] })] })] });
}
var lt = { bodyId: null, lensId: null, mounted: false, env: null, camera: null, focusM: null, apertureIndex: 0, hood: null, light: null }, V = { az: [-360, 360], el: [-89, 89], zoom: [0.3, 12], focusM: [0.3, 1e3], aperture: [0, 40], lightEl: [-10, 85], intensity: [0.2, 2.5], stripHeight: [-1, 1] }, H = (e2, t2 = 1) => Number(e2.toFixed(t2)), ut = (e2, [t2, n2]) => Math.min(n2, Math.max(t2, e2)), U = (e2, t2) => {
  if (e2 === void 0 || e2.trim() === ``) return null;
  let n2 = Number(e2);
  return Number.isFinite(n2) ? ut(n2, t2) : null;
}, W = (e2, t2) => typeof e2 == `number` && Number.isFinite(e2) ? ut(e2, t2) : null, dt = (e2) => typeof e2 == `object` && !!e2 && !Array.isArray(e2);
function ft(e2) {
  let t2 = {};
  if (!dt(e2)) return t2;
  if (typeof e2.mounted == `boolean` && (t2.mounted = e2.mounted), (e2.env === `dark` || e2.env === `light`) && (t2.env = e2.env), dt(e2.camera)) {
    let n3 = W(e2.camera.az, V.az), r3 = W(e2.camera.el, V.el), i2 = W(e2.camera.zoom, V.zoom);
    n3 !== null && r3 !== null && i2 !== null && (t2.camera = { az: n3, el: r3, zoom: i2 });
  }
  let n2 = W(e2.focusM, V.focusM);
  n2 !== null && (t2.focusM = n2);
  let r2 = W(e2.apertureIndex, V.aperture);
  if (r2 !== null && (t2.apertureIndex = Math.round(r2)), typeof e2.hood == `boolean` && (t2.hood = e2.hood), dt(e2.light)) {
    let n3 = W(e2.light.az, V.az), r3 = W(e2.light.el, V.lightEl), i2 = W(e2.light.intensity, V.intensity), a2 = W(e2.light.strip, V.az), o2 = W(e2.light.stripHeight, V.stripHeight);
    n3 !== null && r3 !== null && i2 !== null && a2 !== null && o2 !== null && (t2.light = { az: n3, el: r3, intensity: i2, strip: a2, stripHeight: o2 });
  }
  return t2;
}
function pt(e2) {
  let t2 = { ...lt, ...ft(e2), bodyId: typeof e2.bodyId == `string` ? e2.bodyId : null, lensId: typeof e2.lensId == `string` ? e2.lensId : null }, n2 = new URLSearchParams();
  return n2.set(`v`, `1`), t2.bodyId && n2.set(`b`, t2.bodyId), t2.lensId && n2.set(`l`, t2.lensId), t2.mounted && n2.set(`m`, `1`), t2.env && n2.set(`env`, t2.env === `light` ? `l` : `d`), t2.camera && n2.set(`cam`, [H(t2.camera.az), H(t2.camera.el), H(t2.camera.zoom, 2)].join(`,`)), t2.focusM !== null && n2.set(`f`, String(H(t2.focusM, 2))), t2.apertureIndex > 0 && n2.set(`a`, String(t2.apertureIndex)), t2.hood !== null && n2.set(`h`, t2.hood ? `1` : `0`), t2.light && n2.set(`li`, [H(t2.light.az), H(t2.light.el), H(t2.light.intensity, 2), H(t2.light.strip), H(t2.light.stripHeight, 2)].join(`,`)), n2;
}
function mt(e2) {
  let t2 = [], n2 = { ...lt }, r2 = (t3) => e2.get(t3) ?? void 0, i2 = r2(`v`), a2 = i2 === void 0 ? 0 : Number(i2);
  (!Number.isInteger(a2) || a2 < 0) && (t2.push(`This link has an unreadable version tag; it was read as the current format.`), a2 = 1), a2 > 1 && t2.push(`This link was made with a newer version of M Atelier. Settings this version does not know were ignored.`);
  let o2 = a2 === 0 && (e2.has(`body`) || e2.has(`lens`));
  o2 && t2.push(`This is an older link format. The kit was restored; view settings were not part of that format.`);
  let s2 = r2(o2 ? `body` : `b`), c2 = r2(o2 ? `lens` : `l`);
  for (let [e3, r3] of [[s2, `body`], [c2, `lens`]]) {
    if (!e3) continue;
    let i3 = pe(e3) ? w(e3) : null;
    i3 ? i3.kind === r3 ? r3 === `body` ? n2.bodyId = e3 : n2.lensId = e3 : t2.push(`\u201C${e3}\u201D is a ${i3.kind}, not a ${r3}; it was left out.`) : t2.push(`\u201C${e3.slice(0, 60)}\u201D is not in this collection, so it was left out.`);
  }
  if (o2) return { view: n2, notices: t2 };
  n2.mounted = r2(`m`) === `1` && !!n2.bodyId && !!n2.lensId;
  let l2 = r2(`env`);
  n2.env = l2 === `l` ? `light` : l2 === `d` ? `dark` : null;
  let u2 = r2(`cam`)?.split(`,`);
  if (u2) {
    let e3 = U(u2[0], V.az), r3 = U(u2[1], V.el), i3 = U(u2[2], V.zoom);
    e3 !== null && r3 !== null && i3 !== null ? n2.camera = { az: e3, el: r3, zoom: i3 } : t2.push(`The camera position in this link could not be read; the default view is used.`);
  }
  let d2 = r2(`f`);
  d2 !== void 0 && d2 !== `inf` && (n2.focusM = U(d2, V.focusM)), n2.apertureIndex = Math.round(U(r2(`a`), V.aperture) ?? 0);
  let f2 = r2(`h`);
  (f2 === `1` || f2 === `0`) && (n2.hood = f2 === `1`);
  let p2 = r2(`li`)?.split(`,`);
  if (p2) {
    let e3 = U(p2[0], V.az), r3 = U(p2[1], V.lightEl), i3 = U(p2[2], V.intensity), a3 = U(p2[3], V.az), o3 = U(p2[4], V.stripHeight);
    e3 !== null && r3 !== null && i3 !== null && a3 !== null && o3 !== null ? n2.light = { az: e3, el: r3, intensity: i3, strip: a3, stripHeight: o3 } : t2.push(`The lighting in this link could not be read; the default lighting is used.`);
  }
  return { view: n2, notices: t2 };
}
var G = `m-atelier.shelf`, ht = 500, gt = 200, _t = 2e3, vt = 120, K = () => ({ version: 1, kits: [], favorites: [] }), q = () => `k${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`, yt = (e2) => typeof e2 == `object` && !!e2 && !Array.isArray(e2), bt = (e2, t2, n2 = ``) => typeof e2 == `string` ? e2.slice(0, t2) : n2, xt = (e2) => typeof e2 == `string` && e2.length > 0 && e2.length <= 80 ? e2 : null;
function St(e2) {
  if (typeof e2 == `string` && e2.length <= 40) {
    let t2 = Date.parse(e2);
    if (!Number.isNaN(t2)) return new Date(t2).toISOString();
  }
  return (/* @__PURE__ */ new Date()).toISOString();
}
function Ct(e2, t2, n2) {
  if (!yt(e2)) return null;
  let r2 = xt(e2.bodyId), i2 = xt(e2.lensId), a2 = (e3) => e3 ? w(e3)?.kind ?? null : null, o2 = a2(r2) === `lens` ? r2 : null, s2 = a2(i2) === `body` ? i2 : null;
  if ((o2 || s2) && (o2 && (r2 = null), s2 && (i2 = null), s2 && !r2 && (r2 = s2), o2 && !i2 && (i2 = o2), n2.repaired++), !r2 && !i2) return null;
  for (let e3 of [r2, i2]) e3 && !pe(e3) && t2.add(e3);
  let c2 = { id: bt(e2.id, 40) || q(), name: bt(e2.name, vt).trim() || `Untitled kit`, bodyId: r2, lensId: i2, note: bt(e2.note, _t), createdAt: St(e2.createdAt) }, l2 = ft(e2.view);
  return Object.keys(l2).length && (c2.view = l2), c2;
}
function wt(e2) {
  return { version: 1, kits: Array.isArray(e2.kits) ? e2.kits.map((e3) => Array.isArray(e3) ? { bodyId: e3[0], lensId: e3[1], name: e3[2] } : e3) : [], favorites: Array.isArray(e2.favourites) ? e2.favourites : Array.isArray(e2.favorites) ? e2.favorites : [] };
}
function Tt(e2, t2 = {}) {
  let n2;
  try {
    n2 = JSON.parse(e2);
  } catch {
    return { ok: false, error: `This file is not valid JSON, so nothing was imported.` };
  }
  if (!yt(n2)) return { ok: false, error: `This file does not contain a shelf, so nothing was imported.` };
  if (t2.requireAppTag && n2.app !== `m-atelier`) return { ok: false, error: `This is not an M Atelier shelf file, so nothing was imported.` };
  let r2 = n2.version === void 0 ? 0 : Number(n2.version);
  if (!Number.isInteger(r2) || r2 < 0) return { ok: false, error: `This shelf file has an unreadable version, so nothing was imported.` };
  if (r2 > 1) return { ok: false, error: `This shelf file was made by a newer version of M Atelier (format ${r2}). Update the site to import it.` };
  let i2 = null;
  r2 < 1 && (n2 = wt(n2), i2 = r2);
  let a2 = n2, o2 = /* @__PURE__ */ new Set(), s2 = Array.isArray(a2.kits) ? a2.kits.slice(0, ht) : [], c2 = [], l2 = /* @__PURE__ */ new Set(), u2 = 0, d2 = Array.isArray(a2.kits) ? Math.max(0, a2.kits.length - ht) : 0, f2 = { repaired: 0 };
  for (let e3 of s2) {
    let t3 = Ct(e3, o2, f2);
    t3 ? (l2.has(t3.id) && (t3.id = q()), l2.add(t3.id), c2.push(t3)) : u2++;
  }
  let p2 = /* @__PURE__ */ new Set();
  for (let e3 of Array.isArray(a2.favorites) ? a2.favorites : []) {
    let t3 = xt(e3);
    t3 ? p2.size >= gt && !p2.has(t3) ? d2++ : (pe(t3) || o2.add(t3), p2.add(t3)) : u2++;
  }
  return { ok: true, data: { version: 1, kits: c2, favorites: [...p2] }, report: { kits: c2.length, favorites: p2.size, skipped: u2, overLimit: d2, repaired: f2.repaired, unknownIds: [...o2], migratedFrom: i2 } };
}
function Et(e2) {
  let t2 = { app: `m-atelier`, kind: `shelf`, version: 1, exportedAt: (/* @__PURE__ */ new Date()).toISOString(), kits: e2.kits, favorites: e2.favorites };
  return JSON.stringify(t2, null, 2);
}
function Dt(e2, t2) {
  let n2 = new Set(e2.kits.map((e3) => e3.id)), r2 = (e3, t3) => e3.name === t3.name && e3.bodyId === t3.bodyId && e3.lensId === t3.lensId && e3.note === t3.note, i2 = [...e2.kits];
  for (let e3 of t2.kits) {
    if (i2.some((t4) => r2(t4, e3))) continue;
    let t3 = n2.has(e3.id) ? { ...e3, id: q() } : e3;
    n2.add(t3.id), i2.push(t3);
  }
  return { version: 1, kits: i2.slice(0, ht), favorites: [.../* @__PURE__ */ new Set([...e2.favorites, ...t2.favorites])].slice(0, gt) };
}
function Ot(e2) {
  if (!e2) return { data: K(), persistent: false, recoveredFrom: null };
  let t2;
  try {
    t2 = e2.getItem(G), e2.setItem(`${G}.probe`, `1`);
  } catch {
    return { data: K(), persistent: false, recoveredFrom: null };
  }
  if (t2 === null) return { data: K(), persistent: true, recoveredFrom: null };
  let n2 = Tt(t2);
  if (n2.ok) return { data: n2.data, persistent: true, recoveredFrom: null };
  try {
    e2.setItem(`${G}.unreadable`, t2);
  } catch {
  }
  return { data: K(), persistent: true, recoveredFrom: n2.error };
}
function kt(e2, t2) {
  if (!e2) return false;
  try {
    return e2.setItem(G, JSON.stringify(t2)), true;
  } catch {
    return false;
  }
}
function At() {
  try {
    return typeof window < `u` ? window.localStorage : null;
  } catch {
    return null;
  }
}
var jt = At(), Mt = Ot(jt), J = ee((e2, t2) => {
  let n2 = (n3) => {
    let r2 = kt(jt, n3);
    e2({ data: n3, writeFailed: t2().persistent && !r2 });
  };
  return { data: Mt.data, persistent: Mt.persistent, recovery: Mt.recoveredFrom, writeFailed: false, addKit(e3) {
    let r2 = { id: q(), name: e3.name.trim().slice(0, 120) || `Untitled kit`, bodyId: e3.bodyId, lensId: e3.lensId, note: e3.note.slice(0, 2e3), createdAt: (/* @__PURE__ */ new Date()).toISOString(), view: e3.view }, i2 = t2().data;
    return n2({ ...i2, kits: [r2, ...i2.kits] }), r2;
  }, updateKit(e3, r2) {
    let i2 = t2().data;
    n2({ ...i2, kits: i2.kits.map((t3) => t3.id === e3 ? { ...t3, ...r2 } : t3) });
  }, removeKit(e3) {
    let r2 = t2().data;
    n2({ ...r2, kits: r2.kits.filter((t3) => t3.id !== e3) });
  }, toggleFavorite(e3) {
    let r2 = t2().data;
    n2({ ...r2, favorites: r2.favorites.includes(e3) ? r2.favorites.filter((t3) => t3 !== e3) : [...r2.favorites, e3] });
  }, importData(e3) {
    n2(Dt(t2().data, e3));
  }, clear() {
    n2(K());
  } };
}), Nt = [{ key: `all`, label: `All forty` }, { key: `film`, label: `Film bodies` }, { key: `digital`, label: `Digital bodies` }, { key: `lenses`, label: `Lenses` }], Pt = 1.05;
function Ft({ id: e2 }) {
  let t2 = J((t3) => t3.data.favorites.includes(e2));
  return (0, L.jsx)(`button`, { type: `button`, className: `fav`, "aria-pressed": t2, onClick: () => J.getState().toggleFavorite(e2), "data-testid": `fav-${e2}`, children: t2 ? `On my shelf` : `Add to my shelf` });
}
function It({ id: e2 }) {
  let t2 = f(e2);
  if (!t2) return null;
  let n2 = ne(e2);
  return (0, L.jsx)(`span`, { className: `card-model`, "data-class": t2.class, "data-testid": `model-mark-${e2}`, title: n2 ? `${n2.credit}. Imported, not accepted as this exact variant.` : void 0, children: u[t2.class] });
}
function Lt({ item: e2 }) {
  return (0, L.jsxs)(`li`, { className: `card`, children: [(0, L.jsx)(`a`, { className: `card-draw`, href: b(`/collection/${e2.id}`), "aria-label": `${e2.name}, ${y(e2.id)}`, children: (0, L.jsx)(se, { kind: e2.kind, id: e2.id, scale: Pt }) }), (0, L.jsx)(`h3`, { className: `card-name`, children: (0, L.jsx)(`a`, { href: b(`/collection/${e2.id}`), children: D(e2.id) }) }), (0, L.jsx)(`p`, { className: `card-tag`, children: y(e2.id) }), (0, L.jsxs)(`p`, { className: `card-meta`, children: [fe(e2), (0, L.jsx)(It, { id: e2.id })] }), (0, L.jsx)(Ft, { id: e2.id })] });
}
function Rt() {
  let e2 = T().params.get(`show`), t2 = e2 === `film` || e2 === `digital` || e2 === `lenses` ? e2 : `all`, n2 = C.filter((e3) => !he(e3)), r2 = C.filter(he), i2 = [{ title: `Film bodies`, items: n2, show: t2 === `all` || t2 === `film` }, { title: `Digital bodies`, items: r2, show: t2 === `all` || t2 === `digital` }, { title: `Lenses`, items: x, show: t2 === `all` || t2 === `lenses` }];
  return (0, L.jsxs)(`main`, { className: `page`, children: [(0, L.jsx)(`h1`, { children: `The collection` }), (0, L.jsx)(`p`, { className: `page-lede`, children: `Twenty bodies and twenty lenses, each fixed to one exact variant. A curated selection, not a popularity ranking. Every outline on this page is drawn to the same scale, from documented dimensions.` }), (0, L.jsx)(`div`, { className: `segrow segrow--inline`, role: `radiogroup`, "aria-label": `Show`, children: Nt.map((e3) => (0, L.jsx)(`button`, { type: `button`, role: `radio`, "aria-checked": t2 === e3.key, className: `seg`, onClick: () => be(`/collection`, e3.key === `all` ? void 0 : { show: e3.key }, { replace: true }), "data-testid": `filter-${e3.key}`, children: e3.label }, e3.key)) }), i2.filter((e3) => e3.show).map((e3) => (0, L.jsxs)(`section`, { className: `group`, children: [(0, L.jsx)(`h2`, { children: e3.title }), (0, L.jsx)(`ul`, { className: `cards`, "data-testid": `cards-${e3.title.split(` `)[0].toLowerCase()}`, children: e3.items.map((e4) => (0, L.jsx)(Lt, { item: e4 }, e4.id)) })] }, e3.title)), t2 === `all` && c.length > 0 && (0, L.jsxs)(`section`, { className: `group`, "data-testid": `supplied-section`, children: [(0, L.jsx)(`h2`, { children: `Supplied models` }), (0, L.jsxs)(`p`, { className: `hint`, children: [`Artists\u2019 3D models that have been imported. Where one fits an item above it is on show for that item; the rest are shown as what they are, outside the forty. None is accepted as an exact variant. `, (0, L.jsx)(`a`, { href: b(`/models`), children: `The state of every model` })] }), (0, L.jsx)(Ye, { sources: c })] })] });
}
var zt = [`no`, `one`, `two`, `three`, `four`, `five`, `six`, `seven`, `eight`, `nine`, `ten`, `eleven`, `twelve`, `thirteen`, `fourteen`, `fifteen`, `sixteen`, `seventeen`, `eighteen`, `nineteen`], Bt = [``, ``, `twenty`, `thirty`, `forty`, `fifty`, `sixty`, `seventy`, `eighty`, `ninety`];
function Vt(e2) {
  if (!Number.isInteger(e2) || e2 < 0 || e2 > 999) return String(e2);
  if (e2 < 20) return zt[e2];
  if (e2 < 100) return `${Bt[Math.floor(e2 / 10)]}${e2 % 10 ? `-${zt[e2 % 10]}` : ``}`;
  let t2 = e2 % 100;
  return `${zt[Math.floor(e2 / 100)]} hundred${t2 ? ` and ${Vt(t2)}` : ``}`;
}
var Y = new Map(S.sources.map((e2, t2) => [e2.id, t2 + 1]));
function X({ ids: e2, max: t2 = 3 }) {
  let n2 = [...new Set(e2.map(xe))].filter((e3) => Y.has(e3));
  if (!n2.length) return null;
  let r2 = n2.slice(0, t2);
  return (0, L.jsxs)(`span`, { className: `refs`, children: [r2.map((e3) => {
    let t3 = ge(e3);
    return (0, L.jsx)(`a`, { href: b(`/about`, { s: e3 }), title: `${t3.title} (${t3.publisher})`, "aria-label": `Source ${Y.get(e3)}: ${t3.title}`, children: Y.get(e3) }, e3);
  }), n2.length > t2 && (0, L.jsxs)(`span`, { title: `${n2.length - t2} more sources are listed on the item's page`, children: [`+`, n2.length - t2] })] });
}
function Ht({ state: e2 }) {
  let t2 = { width: 12, height: 12, viewBox: `0 0 12 12`, "aria-hidden": true, focusable: false }, n2 = { fill: `none`, stroke: `currentColor`, strokeWidth: 1.8, strokeLinecap: `round`, strokeLinejoin: `round` };
  switch (e2) {
    case `verified`:
      return (0, L.jsx)(`svg`, { ...t2, children: (0, L.jsx)(`path`, { d: `M2 6.4 4.8 9 10 3.2`, ...n2 }) });
    case `limited`:
      return (0, L.jsxs)(`svg`, { ...t2, children: [(0, L.jsx)(`circle`, { cx: `6`, cy: `6`, r: `4.4`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.4` }), (0, L.jsx)(`path`, { d: `M6 1.6a4.4 4.4 0 0 0 0 8.8z`, fill: `currentColor` })] });
    case `partial`:
      return (0, L.jsxs)(`svg`, { ...t2, children: [(0, L.jsx)(`path`, { d: `M9.6 3.4A4.4 4.4 0 1 0 10.4 6`, ...n2, strokeWidth: 1.5 }), (0, L.jsx)(`circle`, { cx: `6`, cy: `6`, r: `1.3`, fill: `currentColor` })] });
    case `incompatible`:
      return (0, L.jsx)(`svg`, { ...t2, children: (0, L.jsx)(`path`, { d: `M2.6 2.6 9.4 9.4M9.4 2.6 2.6 9.4`, ...n2 }) });
    case `unverified`:
      return (0, L.jsxs)(`svg`, { ...t2, children: [(0, L.jsx)(`path`, { d: `M4 4.2a2 2 0 1 1 3 1.8c-.6.4-1 .8-1 1.6`, ...n2, strokeWidth: 1.5 }), (0, L.jsx)(`circle`, { cx: `6`, cy: `10`, r: `0.9`, fill: `currentColor` })] });
    default:
      return (0, L.jsx)(`svg`, { ...t2, children: (0, L.jsx)(`path`, { d: `M3 6h6`, ...n2 }) });
  }
}
function Z({ state: e2, compact: t2 = false }) {
  return (0, L.jsxs)(`span`, { className: `chip chip--${e2 === `n/a` ? `na` : e2}`, title: t2 ? p[e2] : void 0, children: [(0, L.jsx)(Ht, { state: e2 }), t2 ? (0, L.jsx)(`span`, { className: `visually-hidden`, children: p[e2] }) : (0, L.jsx)(`span`, { children: p[e2] })] });
}
function Ut() {
  let e2 = T(), t2 = e2.params.get(`cap`), n2 = g.includes(t2) ? t2 : `overall`, r2 = me(e2.params.get(`b`)), i2 = ve(e2.params.get(`l`)), a2 = r2 && i2 ? v(r2.id, i2.id) : null, o2 = m(), s2 = (t3) => {
    if (_e().path !== `/compatibility`) return;
    let n3 = new URLSearchParams(e2.params);
    for (let [e3, r3] of Object.entries(t3)) r3 ? n3.set(e3, r3) : n3.delete(e3);
    be(`/compatibility`, n3, { replace: true });
  }, c2 = (e3, t3) => {
    let r3 = v(e3, t3);
    return n2 === `overall` ? r3.overall.state : r3.capabilities[n2].state;
  }, l2 = n2 === `overall` ? [`verified`, `limited`, `partial`, `incompatible`, `unverified`] : [`verified`, `limited`, `incompatible`, `unverified`, `n/a`];
  return (0, L.jsxs)(`main`, { className: `page page--wide`, children: [(0, L.jsx)(`h1`, { children: `Compatibility` }), (0, L.jsxs)(`p`, { className: `page-lede`, children: [`All `, Vt(C.length * x.length), ` pairings, judged one capability at a time. Fitting the mount does not mean every function works, and a function without evidence is marked unverified rather than assumed. A pair with any unverified capability is shown as partly verified, never as verified.`] }), (0, L.jsxs)(`div`, { className: `matrix-controls`, children: [(0, L.jsxs)(`label`, { children: [(0, L.jsx)(`span`, { children: `Show` }), (0, L.jsxs)(`select`, { value: n2, onChange: (e3) => s2({ cap: e3.target.value === `overall` ? null : e3.target.value }), "data-testid": `cap-select`, children: [(0, L.jsx)(`option`, { value: `overall`, children: `Overall` }), g.map((e3) => (0, L.jsx)(`option`, { value: e3, children: h[e3] }, e3))] })] }), (0, L.jsx)(`ul`, { className: `legend`, "aria-label": `Legend`, children: l2.map((e3) => (0, L.jsx)(`li`, { children: (0, L.jsx)(Z, { state: e3 }) }, e3)) })] }), (0, L.jsx)(`div`, { className: `table-wrap`, children: (0, L.jsxs)(`table`, { className: `matrix`, "data-testid": `matrix`, children: [(0, L.jsxs)(`caption`, { className: `visually-hidden`, children: [`Compatibility of each lens (rows) with each body (columns): `, n2 === `overall` ? `overall` : h[n2]] }), (0, L.jsx)(`thead`, { children: (0, L.jsxs)(`tr`, { children: [(0, L.jsx)(`td`, {}), C.map((e3) => (0, L.jsx)(`th`, { scope: `col`, children: (0, L.jsx)(`a`, { href: b(`/collection/${e3.id}`), children: D(e3.id) }) }, e3.id))] }) }), (0, L.jsx)(`tbody`, { children: x.map((e3) => (0, L.jsxs)(`tr`, { children: [(0, L.jsx)(`th`, { scope: `row`, children: (0, L.jsx)(`a`, { href: b(`/collection/${e3.id}`), children: D(e3.id) }) }), C.map((t3) => {
    let a3 = c2(t3.id, e3.id), o3 = v(t3.id, e3.id), l3 = r2?.id === t3.id && i2?.id === e3.id;
    return (0, L.jsx)(`td`, { children: (0, L.jsx)(`button`, { type: `button`, className: `cell`, "data-state": a3, "aria-pressed": l3, "aria-label": `${D(t3.id)} with ${D(e3.id)}: ${p[a3]}${n2 === `overall` && o3.overall.openItems ? `, ${o3.overall.openItems} unresolved` : ``}`, onClick: () => s2({ b: t3.id, l: e3.id }), "data-testid": `cell-${t3.id}-${e3.id}`, children: (0, L.jsx)(Z, { state: a3, compact: true }) }) }, t3.id);
  })] }, e3.id)) })] }) }), (0, L.jsxs)(`p`, { className: `hint`, children: [`Overall: `, o2.overall.verified, ` verified, `, o2.overall.limited, ` limited, `, o2.overall.partial, ` partly verified, `, o2.overall.incompatible, ` incompatible, `, o2.overall.unverified, ` unverified. Choose a capability above to see where the open points are.`] }), (0, L.jsx)(`section`, { className: `pairdetail`, "aria-live": `polite`, "data-testid": `pair-detail`, children: a2 && r2 && i2 ? (0, L.jsxs)(L.Fragment, { children: [(0, L.jsxs)(`h2`, { children: [r2.name, ` with `, i2.name.replace(/^Leica /, ``)] }), (0, L.jsxs)(`p`, { className: `lede`, children: [(0, L.jsx)(Z, { state: a2.overall.state }), ` `, a2.overall.headline] }), (0, L.jsxs)(`p`, { className: `row`, children: [(0, L.jsx)(`a`, { className: `btn btn--primary`, href: b(`/workbench`, { v: `1`, b: r2.id, l: i2.id }), children: `Put this pair on the workbench` }), !a2.canPresentMounted && (0, L.jsx)(`span`, { className: `soft`, children: `Shown side by side there, not mounted.` })] }), (0, L.jsx)(`div`, { className: `capgrid`, children: g.map((e3) => a2.capabilities[e3]).map((e3) => (0, L.jsxs)(`article`, { className: `capcard`, "data-state": e3.state, children: [(0, L.jsxs)(`h3`, { children: [h[e3.key], ` `, (0, L.jsx)(Z, { state: e3.state })] }), (0, L.jsx)(`p`, { children: e3.summary }), e3.details.length > 0 && (0, L.jsx)(`ul`, { children: e3.details.map((e4, t3) => (0, L.jsx)(`li`, { children: e4 }, t3)) }), (0, L.jsxs)(`p`, { className: `capcard-meta`, children: [e3.state !== `n/a` && (0, L.jsxs)(`span`, { "data-testid": `evidence-${e3.key}`, children: [`Evidence: `, re[e3.strength], `.`] }), ` `, (0, L.jsxs)(`span`, { children: [`Rule `, e3.rule, `.`] }), ` `, (0, L.jsx)(X, { ids: e3.sources, max: 6 })] })] }, e3.key)) })] }) : (0, L.jsx)(`p`, { className: `empty`, children: `Choose a cell to see the evidence for that pairing.` }) }), (0, L.jsxs)(`section`, { className: `psection`, children: [(0, L.jsx)(`h2`, { children: `Coverage` }), (0, L.jsxs)(`p`, { className: `hint`, children: [o2.fullyResolvedPairs, ` of `, o2.pairs, ` pairs have every capability resolved. Unverified entries are open work and are never counted as coverage. The last four columns say what the resolved entries rest on: a state worked out from sourced facts is counted as derived, not as documented.`] }), (0, L.jsx)(`div`, { className: `table-wrap`, children: (0, L.jsxs)(`table`, { className: `table`, "data-testid": `coverage`, children: [(0, L.jsx)(`thead`, { children: (0, L.jsxs)(`tr`, { children: [(0, L.jsx)(`th`, { scope: `col`, children: `Capability` }), (0, L.jsx)(`th`, { scope: `col`, children: `Verified` }), (0, L.jsx)(`th`, { scope: `col`, children: `Limited` }), (0, L.jsx)(`th`, { scope: `col`, children: `Incompatible` }), (0, L.jsx)(`th`, { scope: `col`, children: `Unverified` }), (0, L.jsx)(`th`, { scope: `col`, children: `Not applicable` }), (0, L.jsx)(`th`, { scope: `col`, children: `Manufacturer document` }), (0, L.jsx)(`th`, { scope: `col`, children: `Reference or press` }), (0, L.jsx)(`th`, { scope: `col`, children: `Community only` }), (0, L.jsx)(`th`, { scope: `col`, children: `Derived` })] }) }), (0, L.jsx)(`tbody`, { children: o2.rows.map((e3) => (0, L.jsxs)(`tr`, { children: [(0, L.jsx)(`th`, { scope: `row`, children: h[e3.key] }), (0, L.jsx)(`td`, { children: e3.verified }), (0, L.jsx)(`td`, { children: e3.limited }), (0, L.jsx)(`td`, { children: e3.incompatible }), (0, L.jsx)(`td`, { children: e3.unverified }), (0, L.jsx)(`td`, { children: e3.notApplicable }), (0, L.jsx)(`td`, { children: e3.byStrength.manufacturer }), (0, L.jsx)(`td`, { children: e3.byStrength.reference }), (0, L.jsx)(`td`, { children: e3.byStrength.community }), (0, L.jsx)(`td`, { children: e3.byStrength.derived })] }, e3.key)) })] }) }), (0, L.jsx)(`p`, { className: `hint`, children: `A manual counts as manufacturer evidence only for lenses that existed when it was written. For a lens newer than the body\u2019s manual, a conclusion is either marked derived or left unverified.` })] })] });
}
var Wt = { about: `Frames and notes shown on the Field notes page. Every entry marked sample is a generated placeholder, not a photograph. See docs/MAINTENANCE.md for how to add your own.`, frames: [{ id: `s01`, sample: true, src: null, title: `Sample frame`, caption: `Placeholder tone study. Replace with a photograph.`, date: null, bodyId: null, lensId: null }, { id: `s02`, sample: true, src: null, title: `Sample frame`, caption: `Placeholder tone study. Replace with a photograph.`, date: null, bodyId: null, lensId: null }, { id: `s03`, sample: true, src: null, title: `Sample frame`, caption: `Placeholder tone study. Replace with a photograph.`, date: null, bodyId: null, lensId: null }, { id: `s04`, sample: true, src: null, title: `Sample frame`, caption: `Placeholder tone study. Replace with a photograph.`, date: null, bodyId: null, lensId: null }, { id: `s05`, sample: true, src: null, title: `Sample frame`, caption: `Placeholder tone study. Replace with a photograph.`, date: null, bodyId: null, lensId: null }, { id: `s06`, sample: true, src: null, title: `Sample frame`, caption: `Placeholder tone study. Replace with a photograph.`, date: null, bodyId: null, lensId: null }, { id: `s07`, sample: true, src: null, title: `Sample frame`, caption: `Placeholder tone study. Replace with a photograph.`, date: null, bodyId: null, lensId: null }, { id: `s08`, sample: true, src: null, title: `Sample frame`, caption: `Placeholder tone study. Replace with a photograph.`, date: null, bodyId: null, lensId: null }, { id: `s09`, sample: true, src: null, title: `Sample frame`, caption: `Placeholder tone study. Replace with a photograph.`, date: null, bodyId: null, lensId: null }, { id: `s10`, sample: true, src: null, title: `Sample frame`, caption: `Placeholder tone study. Replace with a photograph.`, date: null, bodyId: null, lensId: null }, { id: `s11`, sample: true, src: null, title: `Sample frame`, caption: `Placeholder tone study. Replace with a photograph.`, date: null, bodyId: null, lensId: null }, { id: `s12`, sample: true, src: null, title: `Sample frame`, caption: `Placeholder tone study. Replace with a photograph.`, date: null, bodyId: null, lensId: null }], notes: [{ id: `n01`, sample: true, title: `Sample note: how this page fills up`, date: null, paragraphs: [`This is placeholder text. A field note is a short piece about one outing or one idea, with the frames it refers to.`, `Add a photograph by placing the file in public/notes and adding an entry to src/content/field-notes.json. Name the body and lens only when you know them; leave them empty otherwise and the page will say the equipment was not recorded.`] }] }, Q = Wt.frames, Gt = Wt.notes;
function Kt({ index: e2 }) {
  let t2 = (t3) => {
    let n3 = Math.sin((e2 + 1) * 12.9898 + t3 * 78.233) * 43758.5453;
    return n3 - Math.floor(n3);
  }, n2 = (e3) => {
    let t3 = Math.round(28 + e3 * 190);
    return `rgb(${t3},${t3 - 2},${t3 - 6})`;
  }, r2 = 30 + t2(1) * 40;
  return (0, L.jsxs)(`svg`, { viewBox: `0 0 150 100`, preserveAspectRatio: `xMidYMid slice`, "aria-hidden": `true`, children: [(0, L.jsx)(`rect`, { width: `150`, height: `100`, fill: n2(0.15 + t2(2) * 0.5) }), (0, L.jsx)(`rect`, { y: r2, width: `150`, height: 100 - r2, fill: n2(0.05 + t2(3) * 0.35) }), (0, L.jsx)(`circle`, { cx: 20 + t2(4) * 110, cy: r2 * (0.3 + t2(5) * 0.5), r: 6 + t2(6) * 16, fill: n2(0.6 + t2(7) * 0.4), opacity: `0.85` }), (0, L.jsx)(`rect`, { x: t2(8) * 100, y: r2 - 8 - t2(9) * 24, width: 18 + t2(10) * 34, height: 8 + t2(9) * 24, fill: n2(t2(11) * 0.3) }), (0, L.jsx)(`rect`, { x: t2(12) * 120, y: r2 + 6, width: 30 + t2(13) * 60, height: 2 + t2(14) * 5, fill: n2(0.5 + t2(15) * 0.4), opacity: `0.6` })] });
}
function qt({ frame: e2, index: t2 }) {
  return e2.src ? (0, L.jsx)(`img`, { src: `./${e2.src}`, alt: e2.title, loading: `lazy` }) : (0, L.jsx)(Kt, { index: t2 });
}
function Jt(e2) {
  let t2 = w(e2.bodyId), n2 = w(e2.lensId);
  return !t2 && !n2 ? `Equipment not recorded` : [t2 && D(t2.id), n2 && D(n2.id)].filter(Boolean).join(` with `);
}
function Yt() {
  let [e2, t2] = (0, O.useState)(null), n2 = (0, O.useRef)(null), r2 = Q.some((e3) => e3.sample);
  (0, O.useEffect)(() => {
    let t3 = n2.current;
    t3 && (e2 !== null && !t3.open && t3.showModal(), e2 === null && t3.open && t3.close());
  }, [e2]);
  let i2 = (e3) => t2((t3) => t3 === null ? t3 : (t3 + e3 + Q.length) % Q.length), a2 = e2 === null ? null : Q[e2];
  return (0, L.jsxs)(`main`, { className: `page`, children: [(0, L.jsx)(`h1`, { children: `Field notes` }), (0, L.jsx)(`p`, { className: `page-lede`, children: `A contact sheet and short notes. Photographs appear here with the equipment that made them, when that is known.` }), r2 && (0, L.jsx)(`p`, { className: `notice`, "data-testid": `sample-notice`, children: `The frames below are generated placeholders, not photographs. They hold the layout until real pictures are added.` }), (0, L.jsx)(`ul`, { className: `contact`, "data-testid": `contact-sheet`, children: Q.map((e3, n3) => (0, L.jsx)(`li`, { children: (0, L.jsxs)(`button`, { type: `button`, className: `contact-frame`, onClick: () => t2(n3), "aria-label": `Open frame ${n3 + 1}: ${e3.title}${e3.sample ? ` (sample)` : ``}`, "data-testid": `frame-${n3}`, children: [(0, L.jsx)(qt, { frame: e3, index: n3 }), (0, L.jsxs)(`span`, { className: `contact-edge`, children: [(0, L.jsx)(`span`, { children: String(n3 + 1).padStart(2, `0`) }), e3.sample && (0, L.jsx)(`span`, { children: `Sample` })] })] }) }, e3.id)) }), (0, L.jsx)(`dialog`, { ref: n2, className: `lightbox`, "aria-label": `Frame viewer`, onClose: () => t2(null), onKeyDown: (e3) => {
    e3.key === `ArrowRight` && i2(1), e3.key === `ArrowLeft` && i2(-1);
  }, onClick: (e3) => {
    e3.target === n2.current && t2(null);
  }, "data-testid": `lightbox`, children: a2 && e2 !== null && (0, L.jsxs)(`figure`, { children: [(0, L.jsx)(`div`, { className: `lightbox-image`, children: (0, L.jsx)(qt, { frame: a2, index: e2 }) }), (0, L.jsxs)(`figcaption`, { children: [(0, L.jsxs)(`p`, { className: `lightbox-title`, children: [a2.title, ` `, a2.sample && (0, L.jsx)(`span`, { className: `tag`, children: `Sample, not a photograph` })] }), (0, L.jsx)(`p`, { children: a2.caption }), (0, L.jsxs)(`p`, { className: `soft`, children: [Jt(a2), a2.date ? `, ${a2.date}` : ``, `. Frame `, e2 + 1, ` of `, Q.length, `.`] }), (0, L.jsxs)(`div`, { className: `row`, children: [(0, L.jsx)(`button`, { type: `button`, className: `btn`, onClick: () => i2(-1), "data-testid": `lightbox-prev`, children: `Previous` }), (0, L.jsx)(`button`, { type: `button`, className: `btn`, onClick: () => i2(1), "data-testid": `lightbox-next`, children: `Next` }), (0, L.jsx)(`button`, { type: `button`, className: `btn btn--primary`, onClick: () => t2(null), "data-testid": `lightbox-close`, children: `Close` })] })] })] }) }), (0, L.jsxs)(`section`, { className: `psection`, children: [(0, L.jsx)(`h2`, { children: `Notes` }), Gt.map((e3) => (0, L.jsxs)(`article`, { className: `note`, children: [(0, L.jsxs)(`h3`, { children: [e3.title, ` `, e3.sample && (0, L.jsx)(`span`, { className: `tag`, children: `Sample` })] }), e3.date && (0, L.jsx)(`p`, { className: `soft`, children: e3.date }), (0, L.jsx)(`div`, { className: `prose`, children: e3.paragraphs.map((e4, t3) => (0, L.jsx)(`p`, { children: e4 }, t3)) })] }, e3.id)), (0, L.jsxs)(`p`, { className: `hint`, children: [`Looking for the equipment itself? It lives in the `, (0, L.jsx)(`a`, { href: b(`/collection`), children: `collection` }), `.`] })] })] });
}
function Xt() {
  let e2 = [];
  for (let t3 of E) {
    let n3 = t3.years.value?.from;
    n3 && e2.push({ year: n3, kind: t3.kind, id: t3.id, title: t3.name, tag: y(t3.id), text: t3.history.value, sources: [...t3.years.sources, ...t3.history.sources] });
  }
  let t2 = S.system.mount;
  t2.value?.introducedYear && e2.push({ year: t2.value.introducedYear, kind: `system`, title: `The M bayonet`, tag: `The mount every item in this collection shares`, text: `The bayonet mount arrives with the first M body. Seven decades later the newest lens here still attaches to the oldest body in the same way.`, sources: t2.sources });
  let n2 = S.system.sixBitCoding;
  return n2.value?.introducedYear && e2.push({ year: n2.value.introducedYear, kind: `system`, title: `6-bit lens coding`, tag: `Lenses begin to identify themselves to digital bodies`, text: n2.value.effect ?? null, sources: n2.sources }), e2.sort((e3, t3) => e3.year - t3.year || (e3.kind === `system` ? -1 : 1));
}
function Zt() {
  let e2 = Xt(), t2 = [...new Set(e2.map((e3) => Math.floor(e3.year / 10) * 10))];
  return (0, L.jsxs)(`main`, { className: `page`, children: [(0, L.jsx)(`h1`, { children: `Heritage` }), (0, L.jsx)(`p`, { className: `page-lede`, children: `The forty items in order of introduction, with the two system milestones that tie them together. Years are for the exact variant in the collection, which is not always the model\u2019s first year.` }), (0, L.jsxs)(`p`, { className: `hint timeline-key`, children: [(0, L.jsx)(`span`, { className: `tl-dot tl-dot--body` }), ` body `, (0, L.jsx)(`span`, { className: `tl-dot tl-dot--lens` }), ` lens `, (0, L.jsx)(`span`, { className: `tl-dot tl-dot--system` }), ` system`] }), (0, L.jsx)(`div`, { className: `timeline`, "data-testid": `timeline`, children: t2.map((t3) => (0, L.jsxs)(`section`, { className: `tl-decade`, children: [(0, L.jsxs)(`h2`, { children: [t3, `s`] }), (0, L.jsx)(`ol`, { children: e2.filter((e3) => Math.floor(e3.year / 10) * 10 === t3).map((e3, t4) => (0, L.jsxs)(`li`, { className: `tl-item`, children: [(0, L.jsx)(`span`, { className: `tl-dot tl-dot--${e3.kind}`, "aria-hidden": `true` }), (0, L.jsx)(`span`, { className: `tl-year`, children: e3.year }), (0, L.jsxs)(`div`, { children: [(0, L.jsx)(`h3`, { children: e3.id ? (0, L.jsx)(`a`, { href: b(`/collection/${e3.id}`), children: e3.title }) : e3.title }), (0, L.jsx)(`p`, { className: `soft`, children: e3.id ? `${D(e3.id)}: ${e3.tag}` : e3.tag }), e3.text && (0, L.jsxs)(`details`, { children: [(0, L.jsx)(`summary`, { children: `History` }), (0, L.jsxs)(`p`, { children: [e3.text, ` `, (0, L.jsx)(X, { ids: e3.sources, max: 4 })] })] })] })] }, `${e3.title}-${t4}`)) })] }, t3)) })] });
}
function Qt() {
  let e2 = i(), t2 = e2.suppliedBodies + e2.suppliedLenses;
  return (0, L.jsxs)(`main`, { className: `page`, "data-testid": `models-page`, children: [(0, L.jsx)(`h1`, { children: `Models` }), (0, L.jsxs)(`p`, { className: `page-lede`, "data-testid": `models-lede`, children: ["All 40 items are interactive studies. No model is accepted yet."] }), e2.studies > 0 && (0, L.jsxs)(`section`, { className: `psection`, "data-testid": `studies-section`, children: [(0, L.jsx)(`h2`, { children: `Original studies in progress` }), (0, L.jsx)(`p`, { className: `hint`, children: `Open a study for a closer look and the reference notes recorded during development.` }), (0, L.jsx)(Qe, {})] }), c.length > 0 && (0, L.jsxs)(`section`, { className: `psection`, children: [(0, L.jsx)(`h2`, { children: `Archive \xB7 Community models and credits` }), (0, L.jsx)(`p`, { className: `hint`, children: `Polygon models made by their creators by eye and shared under Creative Commons licences. They are not manufacturer CAD, and none is an official Leica model. They were brought in on 17 November 2026 and set aside as final assets on 28 November: each stays on show only until an original model replaces it. Each page lists the credit, the licence and every change made here.` }), (0, L.jsx)(Ye, { sources: c })] }), (0, L.jsxs)(`section`, { className: `psection`, children: [(0, L.jsx)(`h2`, { children: `The forty, one by one` }), (0, L.jsx)(`p`, { className: `hint`, children: `\u201CSupplied model\u201D means an artist\u2019s model has been imported and is on show. It does not mean the model matches the exact variant: that is the first review line, and only a pass on all three counts as accepted.` }), (0, L.jsx)(`div`, { className: `table-wrap`, children: (0, L.jsxs)(`table`, { className: `table table--models`, "data-testid": `forty-table`, children: [(0, L.jsx)(`thead`, { children: (0, L.jsxs)(`tr`, { children: [(0, L.jsx)(`th`, { scope: `col`, children: `Item` }), (0, L.jsx)(`th`, { scope: `col`, children: `On show` }), (0, L.jsx)(`th`, { scope: `col`, children: `Geometry and fidelity` }), (0, L.jsx)(`th`, { scope: `col`, children: `Rigging` }), (0, L.jsx)(`th`, { scope: `col`, children: `Licensing` })] }) }), (0, L.jsx)(`tbody`, { children: le.assets.map((e3) => {
    let t3 = l(e3.supplied?.sourceId);
    return (0, L.jsxs)(`tr`, { "data-class": e3.class, children: [(0, L.jsx)(`th`, { scope: `row`, children: (0, L.jsx)(`a`, { href: b(`/collection/${e3.id}`), children: w(e3.id)?.name ?? e3.id }) }), (0, L.jsxs)(`td`, { children: [(0, L.jsx)("a", { href: b("/", { c: e3.id }), children: "Open on glass shelf" })] }), (0, L.jsx)(`td`, { children: (0, L.jsx)(R, { status: e3.review.geometryFidelity.status }) }), (0, L.jsx)(`td`, { children: (0, L.jsx)(R, { status: e3.review.rigging.status }) }), (0, L.jsx)(`td`, { children: (0, L.jsx)(R, { status: e3.review.licensing.status }) })] }, e3.id);
  }) })] }) })] })] });
}
function $t({ rows: e2 }) {
  return (0, L.jsx)(`dl`, { className: `facts facts--spec`, children: e2.map((e3, t2) => {
    let n2 = it(e3);
    return (0, L.jsxs)(`div`, { className: `facts-row`, children: [(0, L.jsx)(`dt`, { children: e3.label }), (0, L.jsxs)(`dd`, { children: [n2 ? (0, L.jsx)(`span`, { className: `soft`, children: `Not sourced` }) : e3.text, !n2 && e3.fact.basis !== `source` && (0, L.jsx)(`span`, { className: `tag tag--inline`, children: e3.fact.basis }), !n2 && e3.fact.confidence === `low` && (0, L.jsx)(`span`, { className: `tag tag--inline`, children: `low confidence` }), ` `, (0, L.jsx)(X, { ids: e3.fact.sources }), e3.note && (0, L.jsx)(`span`, { className: `facts-note`, children: e3.note }), !n2 && e3.fact.conflicts && e3.fact.conflicts.length > 0 && (0, L.jsxs)(`span`, { className: `facts-note`, children: [`Sources differ: `, e3.fact.conflicts.map((e4, t3) => (0, L.jsxs)(`span`, { children: [t3 > 0 ? `; ` : ``, e4.note ?? JSON.stringify(e4.value), ` `, (0, L.jsx)(X, { ids: e4.sources, max: 2 })] }, t3))] })] })] }, t2);
  }) });
}
function $({ title: e2, children: t2 }) {
  return (0, L.jsxs)(`section`, { className: `psection`, children: [(0, L.jsx)(`h2`, { children: e2 }), t2] });
}
function en({ item: e2 }) {
  let t2 = e2.kind === `body` ? x : C;
  return (0, L.jsx)(`ul`, { className: `pairs`, children: t2.map((t3) => {
    let n2 = e2.kind === `body` ? v(e2.id, t3.id) : v(t3.id, e2.id), r2 = e2.kind === `body` ? { b: e2.id, l: t3.id } : { b: t3.id, l: e2.id };
    return (0, L.jsxs)(`li`, { children: [(0, L.jsx)(`a`, { href: b(`/compatibility`, r2), children: D(t3.id) }), (0, L.jsx)(Z, { state: n2.overall.state }), (0, L.jsx)(`span`, { className: `pairs-text`, children: n2.overall.headline })] }, t3.id);
  }) });
}
function tn({ id: e2 }) {
  let t2 = w(e2);
  if (!t2) return (0, L.jsxs)(`main`, { className: `page page--narrow`, children: [(0, L.jsx)(`h1`, { children: `Not in this collection` }), (0, L.jsxs)(`p`, { children: [`There is no item called `, (0, L.jsx)(`code`, { children: e2.slice(0, 80) }), ` here. The collection holds twenty bodies and twenty lenses.`] }), (0, L.jsx)(`p`, { children: (0, L.jsx)(`a`, { className: `btn btn--primary`, href: b(`/collection`), children: `Browse the collection` }) })] });
  let n2 = f(t2.id), r2 = ne(t2.id), i2 = rt(t2), a2 = t2.kind === `body` ? { v: `1`, b: t2.id } : { v: `1`, l: t2.id }, o2 = [...new Set([t2.variant, t2.years, t2.productCodes, t2.dimensions, t2.weight, t2.history].flatMap((e3) => e3.sources).concat(t2.features.flatMap((e3) => e3.sources)))];
  return (0, L.jsxs)(`main`, { className: `page product`, "data-testid": `product-page`, children: [(0, L.jsxs)(`p`, { className: `crumbs`, children: [(0, L.jsx)(`a`, { href: b(`/collection`), children: `Collection` }), ` / `, t2.kind === `body` ? `Body` : `Lens`] }), (0, L.jsxs)(`header`, { className: `product-head`, children: [(0, L.jsxs)(`div`, { children: [(0, L.jsx)(`h1`, { children: t2.name }), (0, L.jsx)(`p`, { className: `page-lede`, children: t2.variant.value ?? `Variant not yet documented.` }), (0, L.jsxs)(`p`, { className: `row`, children: [(0, L.jsx)(`a`, { className: `btn btn--primary`, href: b(`/workbench`, a2), "data-testid": `inspect`, children: `Inspect on the workbench` }), (0, L.jsx)(Ft, { id: t2.id })] })] }), (0, L.jsxs)(`div`, { className: `product-figures`, children: [(0, L.jsxs)(`figure`, { className: `product-figure`, children: [(0, L.jsx)(se, { kind: t2.kind, id: t2.id, scale: t2.kind === `body` ? 2.1 : 2.6, showDimensions: true }), (0, L.jsx)(`figcaption`, { children: `Outline to scale from the sourced envelope. Not a likeness.` })] })] })] }), t2.history.value && (0, L.jsx)($, { title: `History`, children: (0, L.jsxs)(`p`, { className: `prose`, children: [t2.history.value, ` `, (0, L.jsx)(X, { ids: t2.history.sources, max: 4 })] }) }), t2.distinctions.length > 0 && (0, L.jsx)($, { title: `Telling it apart`, children: (0, L.jsx)(`dl`, { className: `facts`, children: t2.distinctions.map((e3, t3) => (0, L.jsxs)(`div`, { className: `facts-row`, children: [(0, L.jsxs)(`dt`, { children: [`From the `, e3.versus] }), (0, L.jsxs)(`dd`, { children: [e3.text, ` `, (0, L.jsx)(X, { ids: e3.sources })] })] }, t3)) }) }), t2.features.length > 0 && (0, L.jsx)($, { title: `Points of interest`, children: (0, L.jsx)(`ul`, { className: `features`, children: t2.features.map((e3) => (0, L.jsxs)(`li`, { children: [(0, L.jsxs)(`b`, { children: [e3.title, `.`] }), ` `, e3.text, ` `, (0, L.jsx)(X, { ids: e3.sources })] }, e3.key)) }) }), (0, L.jsxs)($, { title: `Specifications`, children: [(0, L.jsx)(`p`, { className: `hint`, children: `Each figure links to the source records it rests on. \u201CNot sourced\u201D means no figure was found; nothing has been filled in from neighbouring variants.` }), (0, L.jsx)($t, { rows: i2 })] }), (0, L.jsx)($, { title: t2.kind === `body` ? `With each lens` : `On each body`, children: (0, L.jsx)(en, { item: t2 }) }), t2.kind === `body` && t2.lensRestrictions.length > 0 && (0, L.jsxs)($, { title: `Lenses its manual restricts`, children: [(0, L.jsx)(`p`, { className: `hint`, children: `Listed as documented. Several names resemble lenses in this collection but are different lenses; none of the ten is excluded here unless the pairing above says so.` }), (0, L.jsx)(`dl`, { className: `facts`, children: t2.lensRestrictions.map((e3, t3) => (0, L.jsxs)(`div`, { className: `facts-row`, children: [(0, L.jsx)(`dt`, { children: e3.lens }), (0, L.jsxs)(`dd`, { children: [e3.restriction, ` `, (0, L.jsx)(X, { ids: e3.sources })] })] }, t3)) })] }), (0, L.jsx)($, { title: `Photographs`, children: (0, L.jsx)(`p`, { className: `empty`, children: `No photographs are attributed to this item yet. Add one in the field notes file and name this item as its equipment.` }) }), (0, L.jsx)($, { title: "3D study", children: (0, L.jsx)("a", { href: b("/", { c: t2.id }), children: "Inspect on the glass shelf" }) }), (0, L.jsx)($, { title: `Sound`, children: (0, L.jsx)($e, { itemId: t2.id }) }), (0, L.jsxs)(`p`, { className: `hint`, children: [o2.length, ` source records support the headline facts on this page. `, (0, L.jsx)(`a`, { href: b(`/about`), children: `All sources` })] })] });
}
function nn({ title: e2, onClose: t2, children: n2, testId: r2 }) {
  let i2 = (0, O.useRef)(null);
  return (0, O.useEffect)(() => {
    let e3 = i2.current;
    e3 && !e3.open && e3.showModal();
  }, []), (0, L.jsxs)(`dialog`, { ref: i2, className: `modal`, "aria-label": e2, onClose: t2, onClick: (e3) => {
    e3.target === i2.current && i2.current?.close();
  }, "data-testid": r2, children: [(0, L.jsx)(`h2`, { children: e2 }), n2, (0, L.jsx)(`div`, { className: `row modal-foot`, children: (0, L.jsx)(`button`, { type: `button`, className: `btn btn--primary`, onClick: () => i2.current?.close(), "data-testid": r2 ? `${r2}-close` : void 0, children: `Close` }) })] });
}
function rn({ value: e2, multiline: t2 = false, label: n2 }) {
  let r2 = (0, O.useRef)(null);
  return (0, L.jsxs)(`div`, { className: `copyfield`, children: [t2 ? (0, L.jsx)(`textarea`, { ref: r2, readOnly: true, value: e2, rows: 10, "aria-label": n2, onFocus: (e3) => e3.target.select() }) : (0, L.jsx)(`input`, { ref: r2, readOnly: true, value: e2, "aria-label": n2, onFocus: (e3) => e3.target.select() }), (0, L.jsx)(`button`, { type: `button`, className: `btn`, onClick: async () => {
    try {
      await navigator.clipboard.writeText(e2);
    } catch {
      r2.current?.select(), document.execCommand?.(`copy`);
    }
  }, children: `Copy` })] });
}
async function an(e2, t2, n2 = 2400, r2 = 1600) {
  await document.fonts?.ready;
  let i2 = e2.capture(n2, r2), a2 = Math.round(r2 * 0.17), o2 = document.createElement(`canvas`);
  o2.width = n2, o2.height = r2 + a2;
  let s2 = o2.getContext(`2d`);
  if (!s2) throw Error(`This browser could not create the image.`);
  let c2 = t2.theme === `dark`, l2 = c2 ? `#131110` : `#ece6d8`, u2 = c2 ? `#ece6d8` : `#1b1a17`, d2 = c2 ? `#a8a295` : `#55524a`;
  s2.drawImage(i2, 0, 0), s2.fillStyle = l2, s2.fillRect(0, r2, n2, a2), s2.fillStyle = c2 ? `#3a3631` : `#bdb6a5`, s2.fillRect(0, r2, n2, 2);
  let f2 = Math.round(n2 * 0.035);
  s2.textBaseline = `alphabetic`, s2.fillStyle = u2, s2.font = `400 ${Math.round(a2 * 0.27)}px "Newsreader Variable", Georgia, serif`, s2.fillText(t2.title, f2, r2 + a2 * 0.42, n2 * 0.56), s2.fillStyle = d2, s2.font = `400 ${Math.round(a2 * 0.125)}px "Barlow", Arial, sans-serif`, t2.lines.slice(0, 2).forEach((e3, t3) => s2.fillText(e3, f2, r2 + a2 * (0.62 + t3 * 0.17), n2 * 0.56)), s2.textAlign = `right`, s2.fillStyle = u2, s2.font = `500 ${Math.round(a2 * 0.125)}px "Barlow", Arial, sans-serif`, s2.fillText(t2.site, n2 - f2, r2 + a2 * 0.36, n2 * 0.32), s2.fillStyle = d2, s2.font = `400 ${Math.round(a2 * 0.105)}px "Barlow", Arial, sans-serif`, s2.fillText(t2.credit, n2 - f2, r2 + a2 * 0.56, n2 * 0.32), t2.notice && s2.fillText(t2.notice, n2 - f2, r2 + a2 * 0.74, n2 * 0.32);
  let p2 = t2.modelCredits ?? [];
  if (p2.length) {
    let e3 = Math.round(a2 * 0.095);
    s2.font = `400 ${e3}px "Barlow", Arial, sans-serif`, s2.textAlign = `left`;
    let t3 = p2.join(`  `), i3 = Math.min(s2.measureText(t3).width, n2 - f2 * 2), o3 = r2 - Math.round(e3 * 0.9);
    s2.fillStyle = c2 ? `rgba(16,15,13,0.72)` : `rgba(236,230,216,0.78)`, s2.fillRect(f2 - e3 * 0.6, o3 - e3 * 1.15, i3 + e3 * 1.2, e3 * 1.6), s2.fillStyle = u2, s2.fillText(t3, f2, o3, n2 - f2 * 2);
  }
  return new Promise((e3, t3) => o2.toBlob((n3) => n3 ? e3(n3) : t3(Error(`The image could not be encoded.`)), `image/png`));
}
function on(e2, t2) {
  let n2 = URL.createObjectURL(e2), r2 = document.createElement(`a`);
  r2.href = n2, r2.download = t2, document.body.appendChild(r2), r2.click(), r2.remove(), window.setTimeout(() => URL.revokeObjectURL(n2), 4e3);
}
function sn(e2) {
  let t2 = { ...lt, ...e2.view ?? {}, bodyId: w(e2.bodyId) ? e2.bodyId : null, lensId: w(e2.lensId) ? e2.lensId : null };
  return b(`/workbench`, pt(t2));
}
function cn({ kit: e2 }) {
  let [t2, n2] = (0, O.useState)(``), r2 = [e2.bodyId, e2.lensId].filter((e3) => !!e3 && !w(e3)), i2 = !!(w(e2.bodyId) || w(e2.lensId));
  return (0, L.jsxs)(`li`, { className: `shelfkit`, "data-testid": `shelf-kit`, children: [(0, L.jsxs)(`div`, { className: `shelfkit-main`, children: [(0, L.jsx)(`input`, { className: `shelfkit-name`, "aria-label": `Kit name`, value: e2.name, maxLength: 120, onChange: (t3) => J.getState().updateKit(e2.id, { name: t3.target.value }) }), (0, L.jsx)(`p`, { className: `soft`, children: Se(w(e2.bodyId) ? e2.bodyId : null, w(e2.lensId) ? e2.lensId : null) }), r2.length > 0 && (0, L.jsxs)(`p`, { className: `notice`, "data-testid": `unknown-items`, children: [`Not in this collection: `, r2.join(`, `), `. The kit is kept as saved`, i2 ? `; the rest of it still opens` : ``, `.`] }), (0, L.jsxs)(`label`, { className: `shelfkit-note`, children: [(0, L.jsx)(`span`, { children: `Private note` }), (0, L.jsx)(`textarea`, { value: e2.note, maxLength: 2e3, rows: 2, onChange: (t3) => J.getState().updateKit(e2.id, { note: t3.target.value }) })] })] }), (0, L.jsxs)(`div`, { className: `shelfkit-actions`, children: [i2 && (0, L.jsx)(`a`, { className: `btn btn--primary`, href: sn(e2), "data-testid": `shelf-open`, children: `Open on the workbench` }), i2 && (0, L.jsx)(`button`, { type: `button`, className: `btn`, onClick: async () => {
    let t3 = `${window.location.origin}${window.location.pathname}${sn(e2)}`;
    try {
      await navigator.clipboard.writeText(t3), n2(`Link copied. It carries the equipment and view, not the name or note.`);
    } catch {
      n2(`Copy this link by hand: ${t3}`);
    }
  }, children: `Copy link` }), (0, L.jsx)(`button`, { type: `button`, className: `btn`, onClick: () => J.getState().removeKit(e2.id), "data-testid": `shelf-remove`, children: `Remove` }), t2 && (0, L.jsx)(`p`, { className: `hint`, role: `status`, children: t2 })] })] });
}
function ln() {
  let e2 = `(max-width: 480px)`, [t2, n2] = (0, O.useState)(() => typeof window < `u` && !!window.matchMedia?.(e2).matches);
  return (0, O.useEffect)(() => {
    let t3 = window.matchMedia?.(e2);
    if (!t3) return;
    let r2 = () => n2(t3.matches);
    return t3.addEventListener(`change`, r2), () => t3.removeEventListener(`change`, r2);
  }, []), t2 ? 0.84 : 1;
}
function un({ kind: e2, ids: t2, scale: n2 }) {
  let r2 = e2 === `body` ? `cameras` : `lenses`, i2 = e2 === `body` ? `camera` : `lens`, a2 = b(`/collection`, e2 === `lens` ? { show: `lenses` } : void 0);
  return (0, L.jsxs)(`section`, { className: `bay`, "aria-labelledby": `bay-${r2}`, "data-testid": `shelf-${r2}`, children: [(0, L.jsxs)(`header`, { className: `bay-head`, children: [(0, L.jsx)(`h2`, { id: `bay-${r2}`, children: e2 === `body` ? `Cameras` : `Lenses` }), (0, L.jsx)(`p`, { className: `bay-count`, "data-testid": `shelf-${r2}-count`, children: t2.length === 0 ? `Empty` : `${t2.length} of ${(e2 === `body` ? C : x).length} on the shelf` }), (0, L.jsxs)(`a`, { className: `bay-add`, href: a2, children: [`Add a `, i2] })] }), (0, L.jsxs)(`ul`, { className: `shelf shelf--${e2}`, style: { "--shelf-scale": n2 }, children: [t2.map((t3) => {
    let r3 = w(t3);
    return (0, L.jsxs)(`li`, { className: `shelf-item`, "data-testid": `shelf-item-${t3}`, children: [(0, L.jsx)(`a`, { className: `shelf-object`, href: b(`/collection/${t3}`), "aria-label": `${r3.name}: ${y(t3)}`, children: e2 === `body` ? (0, L.jsx)(ae, { id: t3, scale: n2 }) : (0, L.jsx)(d, { id: t3, scale: n2 }) }), (0, L.jsxs)(`div`, { className: `shelf-label`, children: [(0, L.jsx)(`a`, { href: b(`/collection/${t3}`), tabIndex: -1, "aria-hidden": `true`, children: D(t3) }), (0, L.jsx)(`button`, { type: `button`, className: `shelf-remove`, "aria-label": `Take the ${D(t3)} off the shelf`, title: `Take off the shelf`, onClick: () => J.getState().toggleFavorite(t3), "data-testid": `shelf-remove-${t3}`, children: (0, L.jsx)(`svg`, { width: `10`, height: `10`, viewBox: `0 0 10 10`, "aria-hidden": `true`, focusable: `false`, children: (0, L.jsx)(`path`, { d: `M1.5 1.5 8.5 8.5M8.5 1.5 1.5 8.5`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.5`, strokeLinecap: `round` }) }) })] })] }, t3);
  }), t2.length === 0 && (0, L.jsx)(`li`, { className: `shelf-empty`, children: (0, L.jsxs)(`p`, { children: [`No `, r2, ` on this shelf yet. Find one in the `, (0, L.jsx)(`a`, { href: a2, children: `collection` }), ` and choose \u201CAdd to my shelf\u201D.`] }) })] })] });
}
function dn() {
  let { data: e2, persistent: t2, recovery: n2, writeFailed: r2 } = J(), i2 = ln(), a2 = (e3) => w(e3)?.kind ?? null, o2 = e2.favorites.filter((e3) => a2(e3) === `body`), s2 = e2.favorites.filter((e3) => a2(e3) === `lens`), c2 = e2.favorites.filter((e3) => a2(e3) === null), l2 = (0, O.useRef)(null), [u2, d2] = (0, O.useState)(null), [f2, p2] = (0, O.useState)(null), m2 = `m-atelier-shelf-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, ee2 = async (e3) => {
    if (!e3) return;
    if (e3.size > 2e6) {
      d2({ tone: `error`, text: `That file is larger than a shelf export can be, so nothing was imported.` });
      return;
    }
    let t3 = Tt(await e3.text(), { requireAppTag: true });
    if (!t3.ok) {
      d2({ tone: `error`, text: t3.error });
      return;
    }
    J.getState().importData(t3.data);
    let n3 = t3.report, r3 = [`Imported ${n3.kits} kit${n3.kits === 1 ? `` : `s`} and ${n3.favorites} favourite${n3.favorites === 1 ? `` : `s`}.`];
    if (n3.migratedFrom !== null && r3.push(`The file used an older format (version ${n3.migratedFrom}) and was converted.`), n3.skipped && r3.push(`${n3.skipped} unreadable entr${n3.skipped === 1 ? `y was` : `ies were`} skipped.`), n3.overLimit && r3.push(`${n3.overLimit} more entr${n3.overLimit === 1 ? `y was` : `ies were`} left out: a shelf holds 500 kits and 200 favourites.`), n3.repaired && r3.push(`${n3.repaired} kit${n3.repaired === 1 ? ` had` : `s had`} a body or lens saved in the wrong place; ${n3.repaired === 1 ? `it was` : `they were`} put right.`), n3.unknownIds.length) {
      let e4 = n3.unknownIds.slice(0, 8).map((e5) => e5.length > 40 ? `${e5.slice(0, 40)}\u2026` : e5), t4 = n3.unknownIds.length - e4.length;
      r3.push(`Not in this collection, kept as saved: ${e4.join(`, `)}${t4 > 0 ? `, and ${t4} more` : ``}.`);
    }
    r3.push(`Nothing already on the shelf was replaced.`), d2({ tone: `ok`, text: r3.join(` `) });
  };
  return (0, L.jsxs)(`main`, { className: `page`, children: [(0, L.jsx)(`h1`, { children: `My shelf` }), (0, L.jsx)(`p`, { className: `page-lede`, children: `Cameras on one shelf, lenses on another, and the kits you have named. All of it is kept in this browser: there is no account and nothing is sent anywhere, which also means the shelf does not follow you to another device. Export a file to move or back it up.` }), !t2 && (0, L.jsx)(`p`, { className: `notice notice--error`, role: `status`, "data-testid": `storage-unavailable`, children: `This browser is not allowing storage, so the shelf will last only until you close this page. Export a file if you want to keep it.` }), r2 && (0, L.jsx)(`p`, { className: `notice notice--error`, role: `status`, children: `The last change could not be written to storage. It is held for this visit; export a file to keep it.` }), n2 && (0, L.jsxs)(`p`, { className: `notice notice--error`, role: `status`, "data-testid": `storage-recovery`, children: [`Saved shelf data was found but could not be read (`, n2.replace(/, so nothing was imported\.$/, `.`), `) It has been set aside untouched and a fresh shelf started.`] }), (0, L.jsxs)(`div`, { className: `row shelf-io`, children: [(0, L.jsx)(`button`, { type: `button`, className: `btn`, onClick: () => {
    let t3 = Et(e2);
    on(new Blob([t3], { type: `application/json` }), m2), p2(t3);
  }, disabled: !e2.kits.length && !e2.favorites.length, "data-testid": `shelf-export`, children: `Export shelf file` }), (0, L.jsx)(`button`, { type: `button`, className: `btn`, onClick: () => l2.current?.click(), "data-testid": `shelf-import`, children: `Import shelf file` }), (0, L.jsx)(`input`, { ref: l2, type: `file`, accept: `application/json,.json`, className: `visually-hidden`, tabIndex: -1, "aria-label": `Shelf file to import`, onChange: (e3) => {
    ee2(e3.target.files?.[0]), e3.target.value = ``;
  }, "data-testid": `shelf-file` })] }), f2 && (0, L.jsxs)(nn, { title: `Shelf file`, testId: `shelf-export-dialog`, onClose: () => p2(null), children: [(0, L.jsxs)(`p`, { className: `hint`, children: [`A file named `, m2, ` should have downloaded. If it did not, copy the text below into a file with that name; it imports the same way. It includes your private notes.`] }), (0, L.jsx)(rn, { value: f2, multiline: true, label: `Shelf file contents` })] }), u2 && (0, L.jsx)(`p`, { className: `notice${u2.tone === `error` ? ` notice--error` : ``}`, role: `status`, "data-testid": `import-result`, children: u2.text }), (0, L.jsxs)(`div`, { className: `shelves`, "data-testid": `shelf-favorites`, children: [(0, L.jsx)(un, { kind: `body`, ids: o2, scale: i2 }), (0, L.jsx)(un, { kind: `lens`, ids: s2, scale: i2 }), (0, L.jsx)(`p`, { className: `hint shelves-note`, children: `Both shelves are drawn to one scale, from documented dimensions. An outline is not a likeness.` }), c2.length > 0 && (0, L.jsxs)(`div`, { className: `notice`, "data-testid": `shelf-strangers`, children: [(0, L.jsx)(`p`, { children: `Saved, but not in this collection, so it has no place on a shelf:` }), (0, L.jsx)(`ul`, { className: `plain`, children: c2.map((e3) => (0, L.jsxs)(`li`, { children: [`\u201C`, e3.length > 60 ? `${e3.slice(0, 60)}\u2026` : e3, `\u201D`, ` `, (0, L.jsx)(`button`, { type: `button`, className: `fav`, onClick: () => J.getState().toggleFavorite(e3), children: `Remove` })] }, e3)) })] })] }), (0, L.jsxs)(`section`, { className: `psection`, children: [(0, L.jsx)(`h2`, { children: `Saved kits` }), e2.kits.length === 0 ? (0, L.jsxs)(`p`, { className: `empty`, children: [`No kits yet. Build one on the `, (0, L.jsx)(`a`, { href: b(`/workbench`), children: `workbench` }), ` and choose \u201CSave kit\u201D.`] }) : (0, L.jsx)(`ul`, { className: `shelfkits`, children: e2.kits.map((e3) => (0, L.jsx)(cn, { kit: e3 }, e3.id)) })] })] });
}
var fn = class extends O.Component {
  state = { error: null };
  static getDerivedStateFromError(e2) {
    return { error: e2 };
  }
  componentDidCatch(e2, t2) {
    console.error(`Page failed to render`, e2, t2.componentStack);
  }
  render() {
    return this.state.error ? (0, L.jsx)(mn, { error: this.state.error, retry: () => this.setState({ error: null }) }) : this.props.children;
  }
};
function pn() {
  try {
    return window.localStorage.getItem(G);
  } catch {
    return null;
  }
}
function mn({ error: e2, retry: t2 }) {
  let [n2, r2] = (0, O.useState)(pn), [i2, a2] = (0, O.useState)(false), [o2, s2] = (0, O.useState)(false);
  return (0, L.jsxs)(`main`, { className: `page page--narrow`, "data-testid": `page-failed`, children: [(0, L.jsx)(`h1`, { children: `This page could not be shown` }), (0, L.jsx)(`p`, { children: `Something on this page failed while it was being drawn. The rest of the site still works.` }), (0, L.jsxs)(`p`, { className: `soft`, children: [`What the browser reported: `, (0, L.jsx)(`code`, { children: e2.message || String(e2) })] }), (0, L.jsxs)(`p`, { className: `row`, children: [(0, L.jsx)(`button`, { type: `button`, className: `btn btn--primary`, onClick: t2, "data-testid": `page-retry`, children: `Try this page again` }), (0, L.jsx)(`a`, { className: `btn`, href: b(`/collection`), children: `Browse the collection` }), (0, L.jsx)(`a`, { className: `btn`, href: b(`/workbench`), children: `Open the workbench` })] }), n2 && (0, L.jsxs)(`section`, { className: `psection`, children: [(0, L.jsx)(`h2`, { children: `Your saved shelf` }), (0, L.jsx)(`p`, { children: `Kits and favourites saved in this browser are untouched. If this page keeps failing, the saved data may be the cause. Copy it first so nothing is lost, then clear it and reload.` }), (0, L.jsx)(rn, { value: n2, multiline: true, label: `Saved shelf data` }), (0, L.jsx)(`p`, { className: `row`, children: i2 ? (0, L.jsxs)(L.Fragment, { children: [(0, L.jsx)(`button`, { type: `button`, className: `btn btn--danger`, onClick: () => {
    try {
      window.localStorage.removeItem(G), r2(null), s2(true);
    } catch {
    }
    a2(false);
  }, "data-testid": `shelf-clear-confirm`, children: `Clear it. This cannot be undone` }), (0, L.jsx)(`button`, { type: `button`, className: `btn`, onClick: () => a2(false), children: `Keep it` })] }) : (0, L.jsx)(`button`, { type: `button`, className: `btn`, onClick: () => a2(true), "data-testid": `shelf-clear`, children: `Clear the saved shelf` }) })] }), o2 && (0, L.jsxs)(`p`, { className: `notice`, role: `status`, children: [`The saved shelf was cleared. Reload so the site starts from the empty shelf.`, ` `, (0, L.jsx)(`button`, { type: `button`, className: `btn btn--small`, onClick: () => window.location.reload(), "data-testid": `page-reload`, children: `Reload` })] })] });
}
var hn = (0, O.lazy)(() => _(() => import("./Workbench-CBF4tIcx.js").then((e2) => ({ default: e2.Workbench })), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]), import.meta.url)), gn = (0, O.lazy)(() => _(() => import("./Compare-C-atkADU.js").then((e2) => ({ default: e2.Compare })), __vite__mapDeps([9, 1, 2, 3, 4, 5, 10, 7, 8, 6]), import.meta.url)), _n = (0, O.lazy)(() => _(() => import("./Home-CQ2L9Q-h.js").then((e2) => ({ default: e2.Home })), __vite__mapDeps([11, 1, 2, 3, 4, 12, 8, 7]), import.meta.url)), vn = (0, O.lazy)(() => _(() => import("./ModelSource-a6kzYFgP.js").then((e2) => ({ default: e2.ModelSource })), __vite__mapDeps([13, 1, 2, 3, 4, 5, 10, 7, 8]), import.meta.url)), yn = (0, O.lazy)(() => _(() => import("./Study-DtLqrxWE.js").then((e2) => ({ default: e2.Study })), __vite__mapDeps([14, 1, 2, 3, 4, 7, 8, 12, 13, 5, 10]), import.meta.url)), bn = (0, O.lazy)(() => _(() => import("./Sound-C9hUxXfL.js").then((e2) => ({ default: e2.Sound })), __vite__mapDeps([15, 1, 2, 4, 12]), import.meta.url)), xn = [{ to: `/`, label: `Boutique` }, { to: `/workbench`, label: `Workbench` }, { to: `/collection`, label: `Collection` }, { to: `/models`, label: `Models` }, { to: `/compatibility`, label: `Compatibility` }, { to: `/sound`, label: `Sound` }, { to: `/compare`, label: `Compare` }, { to: `/shelf`, label: `My shelf` }, { to: `/notes`, label: `Field notes` }, { to: `/heritage`, label: `Heritage` }];
function Sn({ path: e2 }) {
  return (0, L.jsxs)(`main`, { className: `page page--narrow`, id: `main`, children: [(0, L.jsx)(`h1`, { children: `This page does not exist` }), (0, L.jsxs)(`p`, { children: [`Nothing lives at `, (0, L.jsx)(`code`, { children: e2 }), `. It may be an old link.`] }), (0, L.jsxs)(`p`, { className: `row`, children: [(0, L.jsx)(`a`, { className: `btn btn--primary`, href: b(`/workbench`), children: `Open the workbench` }), (0, L.jsx)(`a`, { className: `btn`, href: b(`/collection`), children: `Browse the collection` })] })] });
}
function Cn(e2) {
  try {
    return decodeURIComponent(e2);
  } catch {
    return e2;
  }
}
function wn() {
  let e2 = T(), t2 = te((e3) => e3.env), n2 = (0, O.useRef)(e2.path), r2 = i(), [a2, o2] = (0, O.useState)(false), s2 = (0, O.useRef)(null);
  (0, O.useEffect)(() => o2(false), [e2.path]), (0, O.useEffect)(() => {
    if (!a2) return;
    let e3 = (e4) => {
      e4.key === `Escape` && (o2(false), s2.current?.focus());
    }, t3 = (e4) => {
      e4.target?.closest?.(`.top`) || o2(false);
    };
    return window.addEventListener(`keydown`, e3), window.addEventListener(`pointerdown`, t3), () => {
      window.removeEventListener(`keydown`, e3), window.removeEventListener(`pointerdown`, t3);
    };
  }, [a2]), (0, O.useEffect)(() => {
    n2.current !== e2.path && (n2.current = e2.path, window.scrollTo(0, 0), document.getElementById(`main`)?.focus({ preventScroll: true }));
  }, [e2.path]);
  let c2 = e2.path, l2 = `/${c2.split(`/`)[1] ?? ``}`, u2;
  if (c2 === `/`) u2 = (0, L.jsx)(_n, {});
  else if (c2 === `/workbench`) u2 = (0, L.jsx)(hn, {});
  else if (c2 === `/collection`) u2 = (0, L.jsx)(Rt, {});
  else if (c2.startsWith(`/collection/`)) u2 = (0, L.jsx)(tn, { id: Cn(c2.slice(12)) });
  else if (c2 === `/models`) u2 = (0, L.jsx)(Qt, {});
  else if (c2.startsWith(`/models/`)) {
    let e3 = Cn(c2.slice(8));
    u2 = ue(e3) ? (0, L.jsx)(yn, { id: e3 }) : (0, L.jsx)(vn, { id: e3 });
  } else u2 = c2 === `/compatibility` ? (0, L.jsx)(Ut, {}) : c2 === `/sound` ? (0, L.jsx)(bn, {}) : c2 === `/compare` ? (0, L.jsx)(gn, {}) : c2 === `/shelf` ? (0, L.jsx)(dn, {}) : c2 === `/notes` ? (0, L.jsx)(Yt, {}) : c2 === `/heritage` ? (0, L.jsx)(Zt, {}) : c2 === `/about` ? (0, L.jsx)(ct, {}) : (0, L.jsx)(Sn, { path: c2 });
  let d2 = c2 === `/workbench`;
  return (0, O.useEffect)(() => {
    let e3 = { "/": k.name, "/workbench": `Workbench`, "/collection": `Collection`, "/models": `Models`, "/compatibility": `Compatibility`, "/compare": `Compare`, "/shelf": `My shelf`, "/notes": `Field notes`, "/heritage": `Heritage`, "/about": `About and sources` }[l2] ?? `Not found`;
    document.title = e3 === k.name ? `${k.name}. ${k.descriptor}` : `${e3} \xB7 ${k.name}`;
  }, [l2]), (0, L.jsxs)(`div`, { className: `app${d2 ? ` app--bench` : ``}`, children: [(0, L.jsx)(`a`, { className: `skip`, href: `#main`, onClick: (e3) => {
    e3.preventDefault(), document.getElementById(`main`)?.focus();
  }, children: `Skip to content` }), (0, L.jsxs)(`header`, { className: `top`, children: [(0, L.jsxs)(`a`, { className: `wordmark`, href: b(`/`), "aria-label": `${k.name}, home`, children: [(0, L.jsx)(`span`, { className: `wordmark-mark`, "aria-hidden": `true` }), k.name] }), (0, L.jsx)(`button`, { ref: s2, type: `button`, className: `menu-toggle`, "aria-expanded": a2, "aria-controls": `site-nav`, onClick: () => o2((e3) => !e3), "data-testid": `menu-toggle`, children: `Menu` }), (0, L.jsx)(`nav`, { id: `site-nav`, "aria-label": `Main`, "data-open": a2, children: (0, L.jsx)(`ul`, { children: xn.map((e3) => (0, L.jsx)(`li`, { children: (0, L.jsx)(`a`, { href: b(e3.to), "aria-current": l2 === e3.to ? `page` : void 0, onClick: () => o2(false), children: e3.label }) }, e3.to)) }) }), (0, L.jsxs)(`button`, { type: `button`, className: `env-toggle`, onClick: () => te.getState().setEnv(t2 === `dark` ? `light` : `dark`), "aria-label": `Switch to ${t2 === `dark` ? `Light Gallery` : `Dark Studio`}`, "data-testid": `env-toggle`, children: [t2 === `dark` ? `Light` : `Dark`, (0, L.jsxs)(`span`, { className: `env-toggle-rest`, children: [` `, t2 === `dark` ? `Gallery` : `Studio`] })] })] }), (0, L.jsx)(`div`, { id: `main`, tabIndex: -1, className: `main`, children: (0, L.jsx)(fn, { children: (0, L.jsx)(O.Suspense, { fallback: (0, L.jsx)(`div`, { className: `page`, children: (0, L.jsx)(`p`, { className: `soft`, children: `Loading` }) }), children: u2 }) }, c2) }), !d2 && (0, L.jsxs)(`footer`, { className: `foot`, children: [(0, L.jsx)(`p`, { children: k.affiliation }), (0, L.jsxs)(`p`, { "data-testid": `foot-models`, children: [`Models accepted: `, r2.bodies, ` of `, r2.bodiesTotal, ` bodies, `, r2.lenses, ` of `, r2.lensesTotal, ` lenses.`, ` `, "All 40 interactive studies remain under review. ", (0, L.jsx)(`a`, { href: b(`/models`), children: `Models and credits` }), `. `, (0, L.jsx)(`a`, { href: b(`/about`), children: `About, method and sources` })] }), (0, L.jsx)(`p`, { children: (0, L.jsx)(z, { testId: `foot-sound` }) })] })] });
}
(0, Ce.createRoot)(document.getElementById(`root`)).render((0, L.jsx)(O.StrictMode, { children: (0, L.jsx)(wn, {}) }));
export { We as _, Z as a, Ne as b, J as c, Xe as d, z as f, F as g, Ve as h, nn as i, mt as l, R as m, an as n, X as o, Ze as p, rn as r, Vt as s, on as t, pt as u, I as v, k as x, He as y };
