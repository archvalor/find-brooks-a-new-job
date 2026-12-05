// Study model of the 19 Nov 2026 ranch. Feet. X east, Y up, Z south.
// North porch is negative Z. Finished main floor is 56 by 28.
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.RanchGeometry = api;
})(typeof self !== "undefined" ? self : this, function () {
  const C = {
    sage: [0.52, 0.58, 0.48],
    white: [0.94, 0.93, 0.9],
    trim: [0.97, 0.96, 0.93],
    charcoal: [0.22, 0.23, 0.25],
    brick: [0.58, 0.24, 0.18],
    stone: [0.66, 0.62, 0.56],
    floor: [0.76, 0.61, 0.4],
    green: [0.1, 0.26, 0.18],
    gold: [0.74, 0.58, 0.26],
    counter: [0.96, 0.96, 0.94],
    wood: [0.46, 0.28, 0.15],
    deck: [0.55, 0.38, 0.22],
    glass: [0.62, 0.75, 0.8],
    screen: [0.5, 0.58, 0.48],
    concrete: [0.7, 0.69, 0.66],
    grass: [0.4, 0.5, 0.3],
    bed: [0.91, 0.9, 0.85],
    closet: [0.86, 0.84, 0.78],
    fire: [0.1, 0.07, 0.06],
    metal: [0.72, 0.74, 0.76],
    black: [0.14, 0.14, 0.14],
    tile: [0.8, 0.82, 0.8],
  };

  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function cross(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }
  function norm(a) {
    const L = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / L, a[1] / L, a[2] / L];
  }

  function build() {
    const buckets = new Map();
    function bucket(layer, color, alpha) {
      const k = layer + "|" + color.join(",") + "|" + alpha;
      let B = buckets.get(k);
      if (!B) {
        B = { layer, color, alpha, pos: [], nrm: [], idx: [] };
        buckets.set(k, B);
      }
      return B;
    }
    function tri(layer, color, alpha, a, b, c) {
      const B = bucket(layer, color, alpha);
      const n = norm(cross(sub(b, a), sub(c, a)));
      const base = B.pos.length / 3;
      for (const p of [a, b, c]) {
        B.pos.push(p[0], p[1], p[2]);
        B.nrm.push(n[0], n[1], n[2]);
      }
      B.idx.push(base, base + 1, base + 2);
    }
    function quad(layer, color, alpha, a, b, c, d) {
      tri(layer, color, alpha, a, b, c);
      tri(layer, color, alpha, a, c, d);
    }
    function box(layer, x, z, y, w, d, h, color, alpha) {
      alpha = alpha == null ? 1 : alpha;
      const x1 = x + w, y1 = y + h, z1 = z + d;
      const P = (px, py, pz) => [px, py, pz];
      quad(layer, color, alpha, P(x, y1, z), P(x, y1, z1), P(x1, y1, z1), P(x1, y1, z));
      quad(layer, color, alpha, P(x, y, z1), P(x, y, z), P(x1, y, z), P(x1, y, z1));
      quad(layer, color, alpha, P(x1, y, z), P(x1, y1, z), P(x1, y1, z1), P(x1, y, z1));
      quad(layer, color, alpha, P(x, y, z1), P(x, y1, z1), P(x, y1, z), P(x, y, z));
      quad(layer, color, alpha, P(x1, y, z1), P(x1, y1, z1), P(x, y1, z1), P(x, y, z1));
      quad(layer, color, alpha, P(x, y, z), P(x, y1, z), P(x1, y1, z), P(x1, y, z));
    }
    function iWall(x1, z1, x2, z2, y0, y1) {
      const t = 0.42;
      const y = y0 == null ? 0 : y0;
      const h = (y1 == null ? 8 : y1) - y;
      if (Math.abs(x1 - x2) < 0.02) {
        box("interior", x1 - t / 2, Math.min(z1, z2), y, t, Math.abs(z2 - z1), h, C.white);
      } else {
        box("interior", Math.min(x1, x2), z1 - t / 2, y, Math.abs(x2 - x1), t, h, C.white);
      }
    }
    function runWall(layer, along, fixed, thick, outerPositive, u0, u1, holes, color) {
      const spans = [];
      let cursor = u0;
      const sorted = holes.slice().sort((a, b) => a.u0 - b.u0);
      function push(a, b, yA, yB) {
        if (b - a > 0.04 && yB - yA > 0.04) spans.push([a, b, yA, yB]);
      }
      for (const h of sorted) {
        push(cursor, h.u0, 0, 8);
        push(h.u0, h.u1, 0, h.y0);
        push(h.u0, h.u1, h.y1, 8);
        cursor = Math.max(cursor, h.u1);
      }
      push(cursor, u1, 0, 8);
      for (const [a, b, yA, yB] of spans) {
        if (along === "x") {
          const z = outerPositive ? fixed - thick : fixed;
          box(layer, a, z, yA, b - a, thick, yB - yA, color);
        } else {
          const x = outerPositive ? fixed - thick : fixed;
          box(layer, x, a, yA, thick, b - a, yB - yA, color);
        }
      }
    }
    function windowUnit(along, fixed, thick, outerPositive, u0, u1, sill, head) {
      const mid = (sill + head) / 2;
      const frame = 0.16;
      const glassA = 0.42;
      function put(ua, ub, yA, yB, col, al, layer) {
        if (along === "x") {
          const z = outerPositive ? fixed - thick * 0.55 : fixed + thick * 0.15;
          box(layer || "shell", ua, z, yA, ub - ua, 0.12, yB - yA, col, al);
        } else {
          const x = outerPositive ? fixed - thick * 0.55 : fixed + thick * 0.15;
          box(layer || "shell", x, ua, yA, 0.12, ub - ua, yB - yA, col, al);
        }
      }
      put(u0, u1, sill, sill + frame, C.trim, 1);
      put(u0, u1, head - frame, head, C.trim, 1);
      put(u0, u0 + frame, sill, head, C.trim, 1);
      put(u1 - frame, u1, sill, head, C.trim, 1);
      put(u0 + frame, u1 - frame, mid - 0.06, mid + 0.06, C.trim, 1);
      put(u0 + frame, u1 - frame, sill + frame, mid - 0.06, C.glass, glassA, "glass");
      put(u0 + frame, u1 - frame, mid + 0.06, head - frame, C.glass, glassA, "glass");
    }
    function doorSlab(x, z, w, d) {
      box("shell", x, z, 0, w, d, 6.7, C.wood);
      if (w >= d) {
        box("glass", x + w * 0.28, z - 0.02, 3.2, w * 0.44, d + 0.05, 2.8, C.glass, 0.45);
      } else {
        box("glass", x - 0.02, z + d * 0.28, 3.2, w + 0.05, d * 0.44, 2.8, C.glass, 0.45);
      }
    }

    const T = 0.45;

    runWall("shell", "x", 0, T, false, 0, 56, [
      { u0: 17.4, u1: 26.5, y0: 2.5, y1: 6.7 },
      { u0: 30.2, u1: 33.8, y0: 4.0, y1: 6.4 },
      { u0: 44.1, u1: 47.9, y0: 3.35, y1: 6.6 },
      { u0: 48.5, u1: 51.15, y0: 0, y1: 6.8 },
    ], C.sage);
    windowUnit("x", 0, T, false, 17.4, 26.5, 2.5, 6.7);
    windowUnit("x", 0, T, false, 30.2, 33.8, 4.0, 6.4);
    windowUnit("x", 0, T, false, 44.1, 47.9, 3.35, 6.6);
    doorSlab(48.65, 0.14, 2.35, 0.16);

    runWall("front", "x", 28, T, true, 0, 56, [
      { u0: 3.2, u1: 9.5, y0: 2.2, y1: 6.8 },
      { u0: 18, u1: 29, y0: 2.2, y1: 6.8 },
      { u0: 40, u1: 43, y0: 0, y1: 6.8 },
    ], C.sage);
    windowUnit("x", 28, T, true, 3.2, 9.5, 2.2, 6.8);
    windowUnit("x", 28, T, true, 18, 29, 2.2, 6.8);
    doorSlab(40.15, 27.55, 2.7, 0.16, false);

    runWall("shell", "z", 0, T, false, 0, 28, [], C.sage);
    runWall("shell", "z", 56, T, true, 0, 28, [
      { u0: 20.2, u1: 22.8, y0: 0, y1: 6.8 },
    ], C.sage);
    doorSlab(55.7, 20.35, 0.16, 2.3, false);

    const walls = [
      [10.5, 0, 10.5, 6.6], [10.5, 9.2, 10.5, 10], [0.4, 10, 10.5, 10],
      [16, 0.4, 16, 13.9], [16, 23.1, 16, 28],
      [16, 12, 22, 12], [24.6, 12, 28.8, 12], [28.8, 0.4, 28.8, 12],
      [29.4, 0.4, 29.4, 8], [29.4, 8, 31.2, 8], [33.6, 8, 35, 8], [35, 0.4, 35, 8],
      [51.4, 0.4, 51.4, 13.2], [55.4, 0.4, 55.4, 13.2],
      [48, 17, 48, 19.6], [48, 22.2, 48, 28], [48, 17, 55.6, 17],
    ];
    for (const s of walls) iWall(s[0], s[1], s[2], s[3]);
    const headers = [
      [10.5, 6.6, 10.5, 9.2], [16, 13.9, 16, 16.7], [22, 12, 24.6, 12],
      [31.2, 8, 33.6, 8], [48, 19.6, 48, 22.2],
    ];
    for (const s of headers) iWall(s[0], s[1], s[2], s[3], 6.75, 8);

    box("interior", 0.55, 0.55, 0, 50.55, 26.9, 0.08, C.floor);
    box("interior", 51.35, 13.45, 0, 4.15, 13.95, 0.08, C.floor);
    box("ceiling", 0.55, 0.55, 7.9, 50.55, 26.9, 0.12, C.white);
    box("ceiling", 51.35, 13.45, 7.9, 4.15, 13.95, 0.12, C.white);

    box("interior", 16.35, 12.22, 0, 5.5, 0.04, 8, C.green);
    box("interior", 24.85, 12.22, 0, 3.7, 0.04, 8, C.green);
    box("interior", 2.6, 10.22, 0, 7.6, 0.04, 8, C.green);
    box("interior", 29.55, 8.22, 0, 1.5, 0.04, 8, C.green);
    box("interior", 33.75, 8.22, 0, 1.1, 0.04, 8, C.green);

    box("interior", 0.5, 10.5, 0, 2.25, 6.15, 7.1, C.closet);
    box("interior", 0.5, 17.05, 0, 2.25, 6.15, 7.1, C.closet);
    box("interior", 5.15, 18.55, 0, 6.45, 0.25, 3.6, C.wood);
    box("interior", 5.15, 18.7, 0.4, 6.45, 6.65, 0.7, C.bed);
    box("interior", 5.15, 18.7, 1.1, 6.45, 6.65, 0.28, C.white);
    box("interior", 17.25, 0.55, 0, 4.7, 1.9, 7.1, C.closet);
    box("interior", 19.05, 4.15, 0.35, 4.5, 6.25, 0.55, C.bed);
    box("interior", 19.05, 4.15, 0.9, 4.5, 6.25, 0.22, C.white);
    box("interior", 19.05, 4.05, 0, 4.5, 0.2, 2.6, C.wood);

    box("interior", 0.7, 0.65, 0, 4.1, 5.1, 0.15, C.tile);
    box("interior", 0.7, 0.65, 0.15, 0.12, 5.1, 6.4, C.glass, 0.28);
    box("interior", 4.7, 0.65, 0.15, 0.12, 5.1, 6.4, C.glass, 0.28);
    box("interior", 0.7, 5.6, 0.15, 4.1, 0.12, 6.4, C.glass, 0.28);
    box("glass", 0.85, 0.8, 1.3, 1.3, 3.6, 0.4, C.tile, 1);
    box("interior", 5.45, 0.65, 0, 4.3, 1.65, 2.9, C.green);
    box("interior", 5.4, 0.55, 2.9, 4.5, 1.85, 0.1, C.counter);
    box("interior", 7.2, 0.5, 3.0, 0.35, 0.12, 0.45, C.gold);
    box("interior", 5.5, 3.05, 0, 1.45, 2.05, 1.45, C.white);

    box("interior", 30.3, 0.7, 0, 3.6, 1.4, 2.8, C.green);
    box("interior", 30.2, 0.6, 2.8, 3.8, 1.55, 0.08, C.counter);
    box("interior", 31.6, 2.4, 0, 1.2, 1.7, 1.4, C.white);

    box("interior", 35.55, 0.55, 0, 3.0, 2.75, 6.4, C.metal);
    box("interior", 38.7, 0.55, 0, 2.55, 2.45, 2.95, C.green);
    box("interior", 38.65, 0.45, 2.95, 2.65, 2.6, 0.1, C.counter);
    box("interior", 38.9, 0.5, 3.05, 2.15, 2.0, 0.06, C.black);
    box("interior", 38.85, 0.7, 4.55, 2.25, 1.25, 1.15, C.black);
    box("interior", 41.4, 0.55, 0, 2.5, 2.35, 6.1, C.green);
    box("interior", 41.6, 0.42, 2.15, 2.1, 0.12, 1.7, C.black);
    box("interior", 44.05, 0.55, 0, 4.2, 2.25, 2.95, C.green);
    box("interior", 43.95, 0.45, 2.95, 4.4, 2.45, 0.1, C.counter);
    box("interior", 45.3, 0.5, 3.05, 1.7, 1.35, 0.06, C.metal);

    box("interior", 30.7, 26.25, 0, 7.6, 1.35, 2.95, C.green);
    box("interior", 30.6, 26.05, 2.95, 7.8, 1.55, 0.1, C.counter);
    box("interior", 30.6, 26.02, 2.95, 7.8, 0.06, 0.1, C.gold);
    for (let i = 0; i < 3; i++) box("interior", 31.3 + i * 2.2, 26.18, 1.25, 0.1, 0.06, 0.45, C.gold);

    box("interior", 49.3, 23.5, 0, 2.5, 2.5, 3.3, C.white);
    box("interior", 52.1, 23.5, 0, 2.5, 2.5, 3.3, C.metal);

    const yRidge = 8 + 15 * 7 / 12;
    const roof = C.charcoal;
    quad("roof", roof, 1,
      [-1, 8, -1], [57, 8, -1], [57, yRidge, 14], [-1, yRidge, 14]);
    quad("roof", roof, 1,
      [-1, yRidge, 14], [57, yRidge, 14], [57, 8, 29], [-1, 8, 29]);
    tri("roof", C.sage, 1, [-0.02, 8, 0], [-0.02, yRidge, 14], [-0.02, 8, 28]);
    tri("roof", C.sage, 1, [56.02, 8, 28], [56.02, yRidge, 14], [56.02, 8, 0]);

    quad("roof", roof, 1,
      [34.8, 7.45, 0.15], [51.6, 7.45, 0.15], [51.6, 5.15, -12.3], [34.8, 5.15, -12.3]);
    box("shell", 35.2, -12, -0.67, 16, 12, 0.67, C.sage);
    box("shell", 35.35, -11.85, 0, 15.7, 11.7, 0.12, C.deck);
    for (const [px, pz, ph] of [[35.35, -11.7, 5.05], [50.85, -11.7, 5.05], [35.35, -0.55, 7.35], [50.85, -0.55, 7.35], [43.1, -11.7, 5.05]]) {
      box("shell", px, pz, 0, 0.4, 0.4, ph, C.trim);
    }
    box("glass", 35.75, -11.55, 0.4, 15.1, 0.06, 6.5, C.screen, 0.22);
    box("glass", 35.4, -11.5, 0.4, 0.06, 10.7, 6.5, C.screen, 0.22);
    box("glass", 51.15, -11.5, 0.4, 0.06, 10.7, 6.5, C.screen, 0.22);
    box("interior", 49.4, -2.3, 0.12, 1.6, 1.0, 0.55, C.wood);
    box("interior", 49.55, -2.15, 0.67, 1.3, 0.75, 0.4, C.wood);

    quad("roof", roof, 1,
      [56, 8.15, 7.6], [56, 8.15, 28.4], [68.4, 7.05, 28.4], [68.4, 7.05, 7.6]);
    for (const [px, pz] of [[67.6, 8.1], [67.6, 27.2], [67.6, 17.5]]) {
      box("shell", px, pz, -0.67, 0.45, 0.45, 7.72, C.trim);
    }
    box("ground", 56.1, 8.1, -0.72, 11.8, 19.7, 0.1, C.concrete);

    quad("roof", roof, 1,
      [38.6, 7.5, 27.9], [44.6, 7.5, 27.9], [44.6, 6.7, 31.7], [38.6, 6.7, 31.7]);
    box("ground", 39, 28.05, -0.67, 5, 3.35, 0.62, C.concrete);

    box("shell", -0.3, -0.35, -9, 56.6, 0.75, 9, C.concrete);
    box("shell", -0.3, 27.6, -9, 56.6, 0.75, 9, C.concrete);
    box("shell", -0.35, -0.2, -9, 0.75, 28.4, 9, C.concrete);
    box("shell", 55.6, -0.2, -9, 0.75, 28.4, 9, C.concrete);
    box("interior", 0.5, 0.5, -9, 55, 27, 0.3, C.concrete);
    box("interior", 15.2, 16.9, -9, 2.4, 6.2, 9, C.brick);

    box("interior", 31, 1.5, -8.7, 6, 3, 5.2, C.metal);
    box("interior", 38, 1.5, -8.7, 3, 3, 5.6, C.white);
    box("interior", 42, 1.5, -8.7, 3, 3, 4.2, C.metal);
    box("interior", 46.2, 0.55, -8.7, 3.2, 0.4, 4, C.metal);

    for (let i = 0; i < 13; i++) {
      const z0 = 1.15 + i * (11.1 / 13);
      const yTop = -((i + 1) * 9) / 14;
      box("interior", 51.7, z0, yTop - 0.18, 3.5, 11.1 / 13 - 0.04, 0.18, C.wood);
    }

    box("interior", 14.4, 16.9, 0, 3.2, 6.2, 0.12, C.brick);
    box("interior", 15.45, 18.3, 0.25, 1.1, 3.4, 2.9, C.fire);
    box("shell", 15.35, 17.6, 3.15, 1.3, 4.8, 15.6, C.brick);

    box("ground", -70, -40, -1.15, 180, 27.7, 0.48, C.grass);
    box("ground", -70, 32.1, -1.15, 180, 40, 0.48, C.grass);
    box("ground", -70, -12.2, -1.15, 69.6, 44.3, 0.48, C.grass);
    box("ground", 68.5, -12.2, -1.15, 42, 44.3, 0.48, C.grass);
    box("ground", -0.2, -12.1, -1.15, 35.3, 12, 0.48, C.grass);
    box("ground", 51.5, -12.1, -1.15, 17, 12, 0.48, C.grass);
    box("ground", -0.2, 28.05, -1.15, 39.1, 4, 0.48, C.grass);
    box("ground", 44.1, 28.05, -1.15, 24.4, 4, 0.48, C.grass);

    return [...buckets.values()].map((B) => ({
      layer: B.layer,
      color: B.color,
      alpha: B.alpha,
      positions: B.pos,
      normals: B.nrm,
      indices: B.idx,
    }));
  }

  return { build, colors: C };
});
