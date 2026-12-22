/* Recorded ships for a small model on the homepage stand (the port). Not live: one recorded day of real ships
   (tools/mini/bake-ships.mjs), run on today's New York clock, so the model shows what the port's map shows at the same
   moment. mini.src.js loads this only for a model whose tile names a recording (data-ships), once it is called to the stand.
   Source of assets/mini-ships-<hash>.js; tools/mini/build.py copies it there. */
import * as THREE from './three-0.160.0.module.min.js';

const DAY = 86400;
/* a ship eases in and out over EASE seconds where its signal starts or stops; within RIM of midnight UTC a track counts
   as reaching the end of the recorded day (both as on the port's map) */
const EASE = 14, RIM = 300;
/* ships stand this much taller than life */
const TALL = 1.6;
const turn = (a, b) => ((b - a + 540) % 360) - 180;

/* seconds since midnight on a New York clock */
const nyParts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23' });
function nySeconds(ms) {
  const p = Object.fromEntries(nyParts.formatToParts(ms).map(q => [q.type, +q.value]));
  return p.hour * 3600 + p.minute * 60 + p.second + (ms % 1000) / 1000;
}
/* the second of the recorded (UTC) day that shows the same time on a New York clock as `ms` does */
export function recordedClock(day) {
  const start = nySeconds(Date.parse(day + 'T00:00:00Z'));
  return ms => (nySeconds(ms) - start + DAY) % DAY;
}

/* the baked file, unpacked: sizes as drawn (the bake makes ships a little larger than life), tracks as flat runs of seconds, x, y, heading. `seam`: a ship lying in the same spot at both
   ends of the day stays put across 8 PM and slides the few metres between; any other leaves and comes back. */
export function unpack(rec) {
  return rec.ships.map(([k, len, w, ...packed]) => {
    const tracks = packed.map(g => { const t = g.slice(); for (let i = 4; i < t.length; i++) t[i] += t[i - 4]; return t; });
    const a = tracks[0], l = tracks[tracks.length - 1], e = l.length - 4;
    const x = l[e + 1] - a[1], y = l[e + 2] - a[2], r = turn(a[3], l[e + 3]);
    const seam = a[0] < RIM && l[e] > DAY - RIM && Math.hypot(x, y) < Math.min(20, len / 4) && Math.abs(r) < 12 ? { x, y, r } : null;
    return { kind: rec.kinds[k], len, w, tracks, seam };
  });
}
/* where ship s is at second t: metres, heading in radians counterclockwise from east, and how much of it shows (0 to 1) */
export function shipAt(s, t, out) {
  out.show = 0;
  const first = s.tracks[0], last = s.tracks[s.tracks.length - 1], seam = s.seam;
  for (const g of s.tracks) {
    const n = g.length / 4, a = g[0], b = g[(n - 1) * 4], opens = seam && g === first, closes = seam && g === last;
    if ((t < a && !opens) || (t > b && !closes)) continue;
    const u = Math.min(b, Math.max(a, t));
    let lo = 0, hi = n - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (g[m * 4] <= u) lo = m; else hi = m; }
    const i = lo * 4, j = hi * 4, k = (u - g[i]) / (g[j] - g[i] || 1), rest = opens ? Math.max(0, 1 - t / RIM) : 0;
    out.x = g[i + 1] + (g[j + 1] - g[i + 1]) * k + (seam ? seam.x * rest : 0);
    out.y = g[i + 2] + (g[j + 2] - g[i + 2]) * k + (seam ? seam.y * rest : 0);
    out.a = (90 - g[i + 3] - turn(g[i + 3], g[j + 3]) * k - (seam ? seam.r * rest : 0)) * Math.PI / 180;
    out.show = Math.min(1, opens ? 1 : (t - a) / EASE, closes ? 1 : (b - t) / EASE);
    return out;
  }
  return out;
}

/* ---- the hulls: bow along +x, a unit long and a unit wide, heights in unit lengths (stretched like the model's buildings), waterline at y = 0 ---- */
const BOXES = [0xb8442f, 0x2e6da4, 0x2f8f6b, 0xd9a441, 0x8e4b2f, 0x6b7a8f, 0xe6e4dc, 0x9b3d5a];
const WHITE = 0xf2f0ea, HULLS = { box: [0x2f6fa8, 0x3a4450, 0x2f7a62, 0xa8402f], cars: [0xe9e6dd, 0xdfe3e2], bulk: [0x9a4636, 0x3f6f8f], tanker: [0x4a5560, 0xa04a38], tug: [0x2b3036] };
function hullGeo(s, seed) {
  const P = [], C = [], c = new THREE.Color();
  let sd = seed * 7919 + 13; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  /* a flat-topped solid over an outline of [x, z] points, clockwise from above */
  const slab = (pts, y0, y1, side, top) => {
    const n = pts.length;
    c.setHex(side);
    for (let i = 0; i < n; i++) { const [ax, az] = pts[i], [bx, bz] = pts[(i + 1) % n]; P.push(ax, y0, az, bx, y1, bz, bx, y0, bz, ax, y0, az, ax, y1, az, bx, y1, bz); for (let k = 0; k < 6; k++) C.push(c.r, c.g, c.b); }
    c.setHex(top);
    for (let i = 1; i < n - 1; i++) { P.push(pts[0][0], y1, pts[0][1], pts[i + 1][0], y1, pts[i + 1][1], pts[i][0], y1, pts[i][1]); for (let k = 0; k < 3; k++) C.push(c.r, c.g, c.b); }
  };
  const box = (x0, x1, w, y0, y1, side, top = side) => slab([[x0, -w / 2], [x1, -w / 2], [x1, w / 2], [x0, w / 2]], y0, y1, side, top);
  const hull = (nose, y1, side, deck) => {
    const o = [[-.5, -.4], [-.47, -.5], [nose, -.5], [nose + (.5 - nose) * .55, -.33], [.5, 0], [nose + (.5 - nose) * .55, .33], [nose, .5], [-.47, .5], [-.5, .4]];
    slab(o, -.012, y1 * .22, 0x9a3b30, 0x9a3b30); slab(o, y1 * .22, y1, side, deck);
  };
  const paint = HULLS[s.kind] || HULLS.bulk, side = paint[seed % paint.length];
  if (s.kind === 'box') {
    hull(.34, .038, side, 0x8b3a30);
    /* the bridge stands forward on the biggest ships, aft on the rest; bays of boxes fill the deck round it */
    const fwd = s.len >= 360, at = fwd ? .16 : -.33;
    box(at - .02, at + .02, .96, .038, .105, WHITE); if (fwd) box(-.32, -.285, .5, .038, .098, WHITE);
    for (let x = -.475; x < .36; x += .052) {
      if (Math.abs(x + .023 - at) < .046 || (fwd && Math.abs(x + .023 + .3) < .042)) continue;
      const end = x > .27 ? .7 : .96;
      for (let k = 0; k < 3; k++) { const z = (k - 1) * end / 3, col = BOXES[Math.floor(r() * BOXES.length)], h = .038 + .013 * Math.floor(1.6 + r() * 3);
        slab([[x, z - end / 6], [x + .046, z - end / 6], [x + .046, z + end / 6], [x, z + end / 6]], .038, h, col, col); }
    }
  } else if (s.kind === 'cars') {
    hull(.4, .03, side, side);
    slab([[-.49, -.49], [.36, -.49], [.45, -.2], [.45, .2], [.36, .49], [-.49, .49]], .03, .125, side, 0xd3d0c6);
    box(.28, .33, .9, .125, .142, WHITE); box(-.4, -.34, .25, .125, .15, 0x3f6f8f);
  } else if (s.kind === 'tug' && s.len < 100) {
    hull(.12, .1, side, 0xa9553d);
    box(-.14, .26, .62, .1, .24, WHITE); box(-.02, .2, .46, .24, .36, 0xe0a13a, WHITE); box(-.2, -.12, .2, .1, .32, 0x23262b);
  } else if (s.kind === 'tug') {
    /* a barge with its tug pushing in the notch */
    slab([[-.32, -.5], [.44, -.5], [.5, -.3], [.5, .3], [.44, .5], [-.32, .5]], -.012, .05, 0x7a3428, 0xb0a48f);
    box(-.2, .36, .3, .05, .062, 0x8d9aa3); box(-.5, -.3, .5, -.012, .06, 0x23262b, 0xa9553d); box(-.42, -.34, .36, .06, .13, WHITE);
  } else {
    hull(.38, .042, side, s.kind === 'tanker' ? 0x8f4a3c : 0x9a5a44);
    box(-.44, -.36, .9, .042, .115, WHITE); box(-.47, -.45, .3, .042, .11, 0x2e6da4);
    if (s.kind === 'tanker') { box(-.32, .38, .1, .042, .054, 0xd6cbb9); box(.02, .06, .8, .042, .06, 0xd6cbb9); }
    else for (let x = -.31; x < .34; x += .13) box(x, x + .1, .66, .042, .058, 0xc9b79a);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.computeVertexNormals();
  return g;
}

/* o: {rec (the baked file), box, metres, W, D, y (the waterline), mat (the ships' material), lampMat (the model's lamps)}.
   Returns {group, step(ms, night)}. */
export function recordedShips(o) {
  const group = new THREE.Group(), ships = unpack(o.rec), second = recordedClock(o.rec.day), u = o.W / o.metres;
  /* a ship crossing the edge of the board is cut there, in its picture and its shadow, so it sails off the map */
  const inv = { value: new THREE.Matrix4() }, half = { value: new THREE.Vector2(o.W / 2, o.D / 2) };
  const cut = m => {
    m.onBeforeCompile = sh => {
      sh.uniforms.uLmInv = inv; sh.uniforms.uLmHalf = half;
      sh.vertexShader = 'uniform mat4 uLmInv; varying vec2 vLmAt;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvLmAt = ( uLmInv * modelMatrix * vec4( transformed, 1.0 ) ).xz;');
      sh.fragmentShader = 'uniform vec2 uLmHalf; varying vec2 vLmAt;\n' + sh.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif ( any( greaterThan( abs( vLmAt ), uLmHalf ) ) ) discard;');
    };
    m.customProgramCacheKey = () => 'lm-board-cut'; m.needsUpdate = true;
  };
  const shade = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); cut(shade); cut(o.mat);
  const follow = () => { group.updateWorldMatrix(true, false); inv.value.copy(group.matrixWorld).invert(); };
  const tug = hullGeo({ kind: 'tug', len: 70 }, 0), fix = { x: 0, y: 0, a: 0, show: 0 };
  const hulls = ships.map((s, i) => {
    const small = s.kind === 'tug' && s.len < 100, m = new THREE.Mesh(small ? tug : hullGeo(s, i + 1), o.mat);
    m.castShadow = m.receiveShadow = true; m.customDepthMaterial = shade; m.visible = false; m.raycast = () => {}; m.onBeforeRender = follow; group.add(m);
    return m;
  });
  /* lights at night: bridge, decks and bow on ships, one on working boats */
  const LP = new Float32Array(ships.length * 12), LC = new Float32Array(ships.length * 12), lg = new THREE.BufferGeometry();
  lg.setAttribute('position', new THREE.BufferAttribute(LP, 3)); lg.setAttribute('color', new THREE.BufferAttribute(LC, 3));
  const lamps = new THREE.Points(lg, o.lampMat); lamps.frustumCulled = false; lamps.renderOrder = 2; lamps.raycast = () => {}; lamps.visible = false; group.add(lamps);
  const lamp = (n, x, y, z, k, warm) => {
    if (Math.abs(x) > o.W / 2 - .004 || Math.abs(z) > o.D / 2 - .004) k = 0;
    LP[n * 3] = x; LP[n * 3 + 1] = y; LP[n * 3 + 2] = z; LC[n * 3] = k; LC[n * 3 + 1] = k * (warm ? .68 : .9); LC[n * 3 + 2] = k * (warm ? .36 : .8);
  };
  let last = -1e9;
  return { group, step(ms, night) {
    lamps.visible = night > .01;
    /* real ships at a real pace: a dozen looks a second is more than the eye can tell at this size */
    if (Math.abs(ms - last) < 80) return;
    last = ms;
    const t = second(ms);
    ships.forEach((s, i) => {
      const f = shipAt(s, t, fix), m = hulls[i], l = s.len, w = s.w;
      const x = ((f.x - o.box[0]) / o.metres - .5) * o.W, z = (o.box[3] - f.y) / o.metres * o.W - o.D / 2, r = l * u / 2;
      m.visible = f.show > 0 && Math.abs(x) < o.W / 2 + r && Math.abs(z) < o.D / 2 + r;
      if (!m.visible) { for (let j = 0; j < 4; j++) lamp(i * 4 + j, 0, 0, 0, 0); return; }
      const c = Math.cos(f.a), n = Math.sin(f.a), k = l * u * f.show, small = l < 100;
      m.position.set(x, o.y, z); m.rotation.y = f.a; m.scale.set(k, k * (small ? 1 : TALL), w * u * f.show);
      for (let j = 0; j < 4; j++) { const [at, up, glow] = small ? [0, .4, j ? 0 : .5] : [[-.33, .13, 1], [-.08, .09, .55], [.16, .1, .55], [.44, .06, .45]][j];
        lamp(i * 4 + j, x + c * k * at, o.y + k * up * (small ? 1 : TALL), z - n * k * at, f.show * glow, j < 3); }
    });
    lg.attributes.position.needsUpdate = lg.attributes.color.needsUpdate = true;
  } };
}
