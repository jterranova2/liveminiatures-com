/* Live Miniatures homepage: a small 3D version of a map, for the turntable.
   Built from a bake (tools/mini/bake.py): the painted ground seen from above, a coarse land/water height grid,
   building footprints with heights, and paths for the moving pieces. It sits on a thin board with a slim edge in the
   map's ground colour, water lies a little below the land, buildings stand on their real footprints (taller
   than life so they read from across the room), and things that move: planes taking off and landing on the real
   runways and taxiing, or ships coming up the channel past container stacks and cranes. If the model is given a live
   feed (live), the planes on it are the real ones, placed from their reported positions; otherwise they are simulated.
   Source of assets/mini-<hash>.js; copy it there under its content hash after a change. */
import * as THREE from './three-0.160.0.module.min.js';

const TOWN = [0xf6ecd9, 0xe3dfd7, 0xfaf4e6, 0xb7aa9c, 0x8d9aa3, 0xd98f6b, 0xe6cf9f, 0xc7cdb4, 0xc77a5c];
const TOWN_WALL = [0xe4cda9, 0xd9d2c4, 0xe9d9bd, 0xcfc4b4, 0xdcb995];
const KIND = {
  /* city landmarks, named by the bake: glass towers, brick and stone towers, a white capitol */
  G: [0xdde2e0, 0x6f909a], B: [0xe6ddd0, 0xa9785c], C: [0xffffff, 0xfaf5ea],
  t: [0xf1eade, 0x3f8fa8], p: [0xc9c2b6, 0xd6cbb9], h: [0x8fb0c2, 0xdde3e4], s: [0xe0603f, 0xf4e6cf] };
const BOXES = [0xb8442f, 0x2e6da4, 0x2f8f6b, 0xd9a441, 0x8e4b2f, 0x6b7a8f, 0xe6e4dc, 0x9b3d5a];
const TAILS = [0x1d4f91, 0xc8102e, 0x0b2a5b, 0x2a7de1, 0x00539b, 0x6b2c91];

let sd = 3;
const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;


/* a small airliner, nose along +x, sitting on y = 0 */
function planeGeo(s, tail) {
  const parts = [];
  const box = (w, h, d, x, y, z, col) => { const b = new THREE.BoxGeometry(w, h, d); b.translate(x, y, z); paint(b, col); parts.push(b); };
  const white = 0xf6f4ef;
  box(s, s * .11, s * .11, 0, s * .1, 0, white);
  box(s * .22, s * .025, s * .95, s * .02, s * .08, 0, 0xe2e0da);
  box(s * .13, s * .02, s * .36, -s * .43, s * .12, 0, 0xe2e0da);
  box(s * .16, s * .24, s * .025, -s * .42, s * .24, 0, tail);
  box(s * .12, s * .06, s * .06, s * .04, s * .05, s * .2, 0x9a9da3);
  box(s * .12, s * .06, s * .06, s * .04, s * .05, -s * .2, 0x9a9da3);
  return merge(parts);
}
/* a container ship, bow along +x: dark hull, stacked boxes, a white bridge at the stern */
function shipGeo(L, seed) {
  const parts = [], B = L * .14;
  const box = (w, h, d, x, y, z, col) => { const b = new THREE.BoxGeometry(w, h, d); b.translate(x, y, z); paint(b, col); parts.push(b); };
  box(L, B * .32, B, 0, B * .16, 0, 0x23262b);
  box(L * .14, B * .36, B * .55, L * .5, B * .16, 0, 0x23262b);
  box(L * .98, B * .05, B * .98, 0, B * .33, 0, 0x8b2f2a);
  let s2 = seed + 1;
  const r2 = () => (s2 = (s2 * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 9; k++) {
    const h = B * (.18 + r2() * .3);
    box(L * .075, h, B * .9, -L * .25 + k * L * .085, B * .35 + h / 2, 0, BOXES[Math.floor(r2() * BOXES.length)]);
  }
  box(L * .08, B * .75, B * .95, -L * .4, B * .35 + B * .37, 0, 0xf2f0ea);
  return merge(parts);
}
/* a ship-to-shore crane: legs on the quay, boom out over the water (toward -x) */
function craneGeo(s, col) {
  const parts = [];
  const box = (w, h, d, x, y, z, c) => { const b = new THREE.BoxGeometry(w, h, d); b.translate(x, y, z); paint(b, c); parts.push(b); };
  for (const x of [-s * .14, s * .14]) for (const z of [-s * .12, s * .12]) box(s * .04, s, s * .04, x, s / 2, z, col);
  box(s * .36, s * .06, s * .3, 0, s * .98, 0, col);
  box(s * 1.2, s * .05, s * .07, -s * .45, s * 1.04, 0, col);
  box(s * .2, s * .12, s * .2, s * .12, s * 1.1, 0, 0xe9e5dc);
  return merge(parts);
}
function paint(g, col) {
  const c = new THREE.Color(col), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
}
function merge(list) {
  let n = 0; for (const g of list) n += (g.index ? g.index.count : g.attributes.position.count);
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3);
  let o = 0;
  for (let g of list) {
    if (g.index) g = g.toNonIndexed();
    const m = g.attributes.position.count;
    P.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3); C.set(g.attributes.color.array, o * 3);
    o += m;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(P, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  out.setAttribute('color', new THREE.BufferAttribute(C, 3));
  return out;
}

/* d: the baked JSON. tex: the ground texture. o: {W (model width), top (land height), base (bottom of the slice),
   clip (clipping planes), live (URL of a live plane feed, optional), ships (URL of a recorded day of ships, optional:
   the model then shows only those, and none if the recording doesn't load), planes (false keeps every plane off the model)} */
export function buildMini(d, tex, o) {
  const W = o.W, D = W * d.aspect, TOP = o.top, BASE = o.base, clip = o.clip;
  const EXAG = o.exag || d.exag || 3.4;      /* a bake can set its own height stretch */
  const g = new THREE.Group();
  const gw = d.grid.w, gh = d.grid.h;
  const raw = Uint8Array.from(atob(d.grid.b64), c => c.charCodeAt(0));
  const BED = .016, WL = TOP - .006;
  /* hills (where the bake has elevation): real heights, stretched up so they read at this size */
  const elev = d.grid.elev ? Uint8Array.from(atob(d.grid.elev), c => c.charCodeAt(0)) : null, ek = elev ? d.grid.emax * (W / d.metres) * 2.4 / 255 : 0;
  const hAt = (i, j) => {
    const k = Math.min(gh - 1, Math.max(0, j)) * gw + Math.min(gw - 1, Math.max(0, i));
    return TOP - BED * (1 - raw[k] / 255) + (elev ? elev[k] * ek : 0);
  };
  /* land height at a model point (x, z) */
  const height = (x, z) => {
    const u = (x / W + .5) * (gw - 1), v = (z / D + .5) * (gh - 1), i = Math.floor(u), j = Math.floor(v), fu = u - i, fv = v - j;
    return hAt(i, j) * (1 - fu) * (1 - fv) + hAt(i + 1, j) * fu * (1 - fv) + hAt(i, j + 1) * (1 - fu) * fv + hAt(i + 1, j + 1) * fu * fv;
  };

  /* the ground: a height field draped with the painted map. It is lit, so buildings shade it, with some of its own
     color added back so it stays as bright and clear as the map itself. */
  const geo = new THREE.PlaneGeometry(W, D, gw - 1, gh - 1); geo.rotateX(-Math.PI / 2);
  { const p = geo.attributes.position; for (let k = 0; k < p.count; k++) { const i = k % gw, j = Math.floor(k / gw); p.setY(k, hAt(i, j)); } geo.computeVertexNormals(); }
  tex.colorSpace = THREE.SRGBColorSpace;
  const ground = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: .82, metalness: 0, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: .05, envMapIntensity: .2, clippingPlanes: clip }));
  ground.receiveShadow = true; g.add(ground);

  /* water: a glossy sheet just above the sunken bed, so channels read as water with depth and banks */
  const water = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshPhysicalMaterial({ color: 0x2f879f, roughness: .14, metalness: 0, transparent: true, opacity: .62, envMapIntensity: .9, clearcoat: .6, clearcoatRoughness: .1, clippingPlanes: clip, depthWrite: false }));
  water.rotation.x = -Math.PI / 2; water.position.y = WL; water.receiveShadow = true; water.renderOrder = 1; g.add(water);

  /* a thin board under the map: a slim edge in the map's own ground colour all round (no cut earth: it is the map,
     not a slice of ground), and the water's own edge where a channel meets the side */
  const side = [], uv = [], wside = [], lip = [], LW = .0055;
  const edge = (ax, az, bx, bz, n, nx, nz) => {
    for (let k = 0; k < n; k++) {
      const t0 = k / n, t1 = (k + 1) / n;
      const x0 = ax + (bx - ax) * t0, z0 = az + (bz - az) * t0, x1 = ax + (bx - ax) * t1, z1 = az + (bz - az) * t1;
      const y0 = height(x0 - nx * 1e-4, z0 - nz * 1e-4), y1 = height(x1 - nx * 1e-4, z1 - nz * 1e-4);
      const v = y => (y - BASE) / (TOP - BASE);
      side.push(x0, BASE, z0, x1, BASE, z1, x1, y1, z1, x0, BASE, z0, x1, y1, z1, x0, y0, z0);
      uv.push(t0 * 6, 0, t1 * 6, 0, t1 * 6, v(y1), t0 * 6, 0, t1 * 6, v(y1), t0 * 6, v(y0));
      const w0 = Math.max(y0, WL), w1 = Math.max(y1, WL);
      if (w0 > y0 + 1e-4 || w1 > y1 + 1e-4) wside.push(x0, y0, z0, x1, y1, z1, x1, w1, z1, x0, y0, z0, x1, w1, z1, x0, w0, z0);
      /* the lip: a thin band along the top of the board, over land or water, just inside the edge */
      const l0 = w0 + .0012, l1 = w1 + .0012, ix = -nx * LW, iz = -nz * LW;
      lip.push(x0, l0, z0, x1, l1, z1, x1 + ix, l1, z1 + iz, x0, l0, z0, x1 + ix, l1, z1 + iz, x0 + ix, l0, z0 + iz);
    }
  };
  const hw = W / 2, hd = D / 2;
  edge(-hw, hd, hw, hd, gw * 2, 0, 1);      // south face, looking north
  edge(hw, -hd, -hw, -hd, gw * 2, 0, -1);   // north
  edge(hw, hd, hw, -hd, gh * 2, 1, 0);      // east
  edge(-hw, -hd, -hw, hd, gh * 2, -1, 0);   // west
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.Float32BufferAttribute(side, 3)); sg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); sg.computeVertexNormals();
  /* the board is an object on the table, lit by the room, not by the place: it keeps its colour at night and in any
     weather, so the model's edge always reads on the dark table (Justin, Dec 6) */
  const sides = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ color: 0xcdbf9f, roughness: .9, envMapIntensity: .25, clippingPlanes: clip }));
  sides.material.userData.room = true;
  sides.castShadow = sides.receiveShadow = true; g.add(sides);
  { const lg2 = new THREE.BufferGeometry(); lg2.setAttribute('position', new THREE.Float32BufferAttribute(lip, 3)); lg2.computeVertexNormals();
    const lm = new THREE.MeshStandardMaterial({ color: 0xd9cbab, emissive: 0x3a3226, roughness: .7, envMapIntensity: .3, side: THREE.DoubleSide, clippingPlanes: clip });
    lm.userData.room = true; const l = new THREE.Mesh(lg2, lm); l.receiveShadow = true; l.renderOrder = 2; g.add(l); }
  if (wside.length) {
    const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(wside, 3)); wg.computeVertexNormals();
    const ws = new THREE.Mesh(wg, new THREE.MeshPhysicalMaterial({ color: 0x1f6f86, roughness: .1, transparent: true, opacity: .72, clearcoat: 1, envMapIntensity: .8, clippingPlanes: clip, side: THREE.DoubleSide }));
    ws.material.userData.room = true; g.add(ws);
  }

  /* buildings: real footprints, walls a shade darker than roofs, all in one mesh */
  const P = [], C = [];
  const col = new THREE.Color(), wcol = new THREE.Color();
  const tri = (a, b, c, cl) => { P.push(...a, ...b, ...c); for (let k = 0; k < 3; k++) C.push(cl.r, cl.g, cl.b); };
  const m2u = W / d.metres;
  const roofAt = [];   /* [x, roof y, z, half span] per building, for its lights at night */
  for (const b of d.buildings) {
    const k = b[0];
    if (k === 't' && b.length === 5) continue;      // tanks below
    const h = Math.min(d.cap || .1, Math.max(.004, b[1] * m2u * EXAG));
    const pts = [];
    for (let i = 2; i + 1 < b.length; i += 2) pts.push(new THREE.Vector2(b[i] * W, b[i + 1] * W));
    if (pts.length < 3) continue;
    if (THREE.ShapeUtils.isClockWise(pts)) pts.reverse();
    let cx = 0, cz = 0; for (const p of pts) { cx += p.x; cz += p.y; } cx /= pts.length; cz /= pts.length;
    const y0 = Math.max(height(cx, cz), WL) - .002, y1 = y0 + .002 + h;
    { let r2 = 0; for (const p of pts) r2 = Math.max(r2, Math.hypot(p.x - cx, p.y - cz)); roofAt.push([cx, y1, cz, r2]); }
    const kc = KIND[k], r = Math.floor(Math.abs(Math.sin(cx * 913 + cz * 317)) * 1000);
    col.setHex(kc ? kc[0] : TOWN[r % TOWN.length]); wcol.setHex(kc ? kc[1] : TOWN_WALL[r % TOWN_WALL.length]).multiplyScalar(.92);
    /* in x-z with z south, counter-clockwise in (x, z) is clockwise seen from above; walls face outward either way below */
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], c2 = pts[(i + 1) % pts.length];
      tri([a.x, y0, a.y], [c2.x, y1, c2.y], [c2.x, y0, c2.y], wcol);
      tri([a.x, y0, a.y], [a.x, y1, a.y], [c2.x, y1, c2.y], wcol);
    }
    const tris = THREE.ShapeUtils.triangulateShape(pts, []);
    for (const [i, j, l] of tris) tri([pts[i].x, y1, pts[i].y], [pts[l].x, y1, pts[l].y], [pts[j].x, y1, pts[j].y], col);
  }
  if (P.length) {
    const bg = new THREE.BufferGeometry();
    bg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); bg.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); bg.computeVertexNormals();
    const bm = new THREE.Mesh(bg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, envMapIntensity: .35, emissive: 0x151210, side: THREE.DoubleSide, clippingPlanes: clip }));
    bm.castShadow = bm.receiveShadow = true; g.add(bm);
  }
  /* tanks: short white cylinders */
  const tanks = d.buildings.filter(b => b[0] === 't' && b.length === 5);
  if (tanks.length) {
    const tg = new THREE.CylinderGeometry(1, 1, 1, 14); tg.translate(0, .5, 0);
    const im = new THREE.InstancedMesh(tg, new THREE.MeshStandardMaterial({ color: 0xeeeae2, roughness: .6, clippingPlanes: clip }), tanks.length);
    const mm = new THREE.Matrix4();
    tanks.forEach((t, i) => { const x = t[2] * W, z = t[3] * W, r = t[4] * W; mm.makeScale(r, Math.max(.006, t[1] * m2u * EXAG), r).setPosition(x, height(x, z) - .001, z); im.setMatrixAt(i, mm); });
    im.castShadow = im.receiveShadow = true; g.add(im);
  }

  const mat4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(), ps = new THREE.Vector3();
  const place = (im, i, x, y, z, ry, sx, sy, sz) => { e.set(0, ry, 0); q.setFromEuler(e); mat4.compose(ps.set(x, y, z), q, sc.set(sx, sy, sz)); im.setMatrixAt(i, mat4); };
  /* trees: small rounded crowns in three greens, slightly different sizes */
  if (d.trees && d.trees.length) {
    const tg = new THREE.IcosahedronGeometry(1, 0); tg.translate(0, 1, 0);
    const im = new THREE.InstancedMesh(tg, new THREE.MeshStandardMaterial({ roughness: .9, flatShading: true, envMapIntensity: .2, clippingPlanes: clip }), d.trees.length);
    const greens = [0x5f7d3a, 0x6f8c43, 0x4f6b33].map(c => new THREE.Color(c)), mm = new THREE.Matrix4();
    d.trees.forEach((t, i) => {
      const x = t[0] * W, z = t[1] * W, r = .0045 + ((i * 7919) % 100) / 100 * .003;
      mm.makeScale(r, r * 1.15, r).setPosition(x, height(x, z) - .001, z); im.setMatrixAt(i, mm); im.setColorAt(i, greens[t[2] % 3]);
    });
    im.castShadow = true; im.receiveShadow = true; g.add(im);
  }
  /* a city's small buildings, packed by the bake: rotated boxes on the hills */
  if (d.blocks) {
    const bb = Uint8Array.from(atob(d.blocks), c => c.charCodeAt(0)), dv = new DataView(bb.buffer), step = o.lite ? 2 : 1, nb = Math.floor(bb.length / 8 / step);
    const bx = new THREE.BoxGeometry(1, 1, 1); bx.translate(0, .5, 0);
    const im = new THREE.InstancedMesh(bx, new THREE.MeshStandardMaterial({ roughness: .85, envMapIntensity: .3, clippingPlanes: clip }), nb);
    const roofs = [0xf1ece3, 0xe9e4da, 0xefe7da, 0xe4dfd6, 0xf4efe6, 0xe8dccb, 0xdfdad2, 0xd9d6cf, 0xc3cacc, 0xd6cbb8].map(c => new THREE.Color(c));
    for (let n = 0; n < nb; n++) {
      const i = n * step;
      const x = dv.getInt16(i * 8, true) / 30000 * W, z = dv.getInt16(i * 8 + 2, true) / 30000 * W;
      const w = bb[i * 8 + 4] * .5 * m2u, dd = bb[i * 8 + 5] * .5 * m2u, a = bb[i * 8 + 6] / 256 * Math.PI, h = Math.max(.002, bb[i * 8 + 7] * m2u * EXAG);
      place(im, n, x, height(x, z) - .001, z, a, Math.max(w, .0012), h, Math.max(dd, .0012));
      im.setColorAt(n, roofs[(i * 2654435761 >>> 0) % roofs.length]);
    }
    im.castShadow = true; im.receiveShadow = true; g.add(im);
  }
  /* bridges: a deck on piers between two shores, with towers and a cable line */
  for (const b of d.bridges || []) {
    const ax = b[0] * W, az = b[1] * W, cx = b[2] * W, cz = b[3] * W, L = Math.hypot(cx - ax, cz - az), ang = Math.atan2(-(cz - az), cx - ax);
    const col = b[4], tower = b[6] * m2u * 1.6, deckY = WL + .016;
    const bm = new THREE.MeshStandardMaterial({ color: col, roughness: .5, envMapIntensity: .5, clippingPlanes: clip });
    const grp = new THREE.Group(); grp.position.set(ax, 0, az); grp.rotation.y = ang;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(L, .004, .011), bm); deck.position.set(L / 2, deckY, 0); grp.add(deck);
    const tops = [];
    for (const f of b[5]) {
      for (const side of [-1, 1]) { const t = new THREE.Mesh(new THREE.BoxGeometry(.004, tower, .003), bm); t.position.set(L * f, WL + tower / 2, side * .0065); grp.add(t); }
      tops.push(L * f);
    }
    /* the main cables, sagging between the towers and down to the ends */
    const pts = [[0, deckY + .002]];
    tops.forEach((x, k) => { if (k) pts.push([(tops[k - 1] + x) / 2, deckY + .006]); pts.push([x, WL + tower]); });
    pts.push([L, deckY + .002]);
    for (const side of [-1, 1]) {
      const curve = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, side * .0065)));
      grp.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 80, .0007, 4), bm));
    }
    grp.traverse(o => { if (o.isMesh) o.castShadow = true; }); g.add(grp);
  }
  /* the Port: container stacks on the yards, cranes on the quays, ships at the berths */
  if (d.stacks && d.stacks.length) {
    const bx = new THREE.BoxGeometry(1, 1, 1); bx.translate(0, .5, 0);
    const im = new THREE.InstancedMesh(bx, new THREE.MeshStandardMaterial({ roughness: .75, envMapIntensity: .3, clippingPlanes: clip }), d.stacks.length);
    const tier = 2.6 * m2u * EXAG * .8, c3 = new THREE.Color();
    d.stacks.forEach((s, i) => {
      const x = s[0] * W, z = s[1] * W;
      place(im, i, x, height(x, z) - .001, z, -s[2], s[3] * W, tier * s[5], s[4] * W);
      im.setColorAt(i, c3.setHex(BOXES[s[6] % BOXES.length]));
    });
    im.castShadow = im.receiveShadow = true; g.add(im);
  }
  if (d.cranes && d.cranes.length) {
    const s = .034;
    const geos = [craneGeo(s, 0xc4473a), craneGeo(s, 0x3b6ea8)];
    const mats = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .6, clippingPlanes: clip });
    for (const c of d.cranes) {
      const m = new THREE.Mesh(geos[c[3] % 2], mats); const x = c[0] * W, z = c[1] * W;
      m.position.set(x, height(x, z), z); m.rotation.y = -c[2]; m.castShadow = true; g.add(m);
    }
  }
  const shipMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .7, envMapIntensity: .4, clippingPlanes: clip });
  if (d.berths && !o.ships) for (const b of d.berths) {
    const m = new THREE.Mesh(shipGeo(b[3] * W, b[4]), shipMat); m.position.set(b[0] * W, WL - .004, b[1] * W); m.rotation.y = -b[2]; m.castShadow = true; g.add(m);
  }

  /* moving pieces */
  const movers = [];
  const inside = (x, z, pad = 0) => Math.abs(x) < hw - pad && Math.abs(z) < hd - pad;
  /* ships sailing the lanes, a few at a time, each fading in and out at the edge of the slice */
  for (const lane of o.ships ? [] : d.lanes.ships || []) {
    const pts = []; for (let i = 0; i < lane.length; i += 2) pts.push(new THREE.Vector3(lane[i] * W, WL - .004, lane[i + 1] * W));
    if (pts.length < 2) continue;
    const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal'), len = curve.getLength();
    for (let k = 0; k < 2; k++) {
      const m = new THREE.Mesh(shipGeo(.07 + rnd() * .025, Math.floor(rnd() * 1000)), shipMat); m.castShadow = true; g.add(m);
      movers.push({ m, t: k * .5 + rnd() * .2, step(dt) {
        this.t = (this.t + dt * .018 / len) % 1;
        const p = curve.getPointAt(this.t), a = curve.getTangentAt(this.t);
        m.position.copy(p); m.rotation.y = Math.atan2(-a.z, a.x);
        const vis = inside(p.x, p.z, .03); m.visible = vis;
      } });
    }
  }
  /* planes on the runways and taxiways */
  const planeMats = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5, envMapIntensity: .6, clippingPlanes: clip });
  const PS = .042;
  const planes = TAILS.map(t => planeGeo(PS, t));
  const fleet = [];
  /* a model without planes still makes them, just never shows them: the random numbers are shared, so the other models keep the ones they had */
  const newPlane = () => { const m = new THREE.Mesh(planes[Math.floor(rnd() * planes.length)], planeMats); m.castShadow = true; m.visible = false; if (o.planes !== false) g.add(m); fleet.push(m); return m; };
  const rws = (d.runways || []).map(r => ({ ax: r[0] * W, az: r[1] * W, bx: r[2] * W, bz: r[3] * W })).map(r => ({ ...r, len: Math.hypot(r.bx - r.ax, r.bz - r.az) }));
  let simOn = true;
  /* planes parked at the gates, nose in (made up; hidden while a live feed answers, so every plane shown is real) */
  const gate = [];
  for (const s of d.parked || []) {
    const x = s[0] * W, z = s[1] * W, dx = s[0] - s[2], dz = s[1] - s[3], L = Math.hypot(dx, dz) || 1;
    const m = newPlane(); m.userData.busy = true; m.visible = true; gate.push(m);
    const px = x - dx / L * PS * .55, pz = z - dz / L * PS * .55;
    m.position.set(px, Math.max(height(px, pz), WL), pz); m.rotation.y = Math.atan2(-dz, dx);
  }
  if (rws.length) {
    const flights = [];
    let next = 2;
    /* a takeoff or a landing every so often on a random runway and direction */
    movers.push({ step(dt) {
      if (!simOn) { for (const f of flights) f.m.visible = false; return; }
      next -= dt;
      if (next <= 0 && flights.length < 3) {
        next = 7 + rnd() * 8;
        const r = rws[Math.floor(rnd() * rws.length)], rev = rnd() < .5;
        const a = rev ? [r.bx, r.bz] : [r.ax, r.az], b = rev ? [r.ax, r.az] : [r.bx, r.bz];
        const ux = (b[0] - a[0]) / r.len, uz = (b[1] - a[1]) / r.len;
        const m = fleet.find(p => !p.visible && !p.userData.busy) || newPlane(); m.userData.busy = true;
        flights.push({ m, a, ux, uz, len: r.len, up: rnd() < .5, t: 0 });
      }
      for (let i = flights.length - 1; i >= 0; i--) {
        const f = flights[i]; f.t += dt;
        let s, y;
        if (f.up) {
          /* roll, rotate and climb out past the edge */
          const T = 7; s = f.t < T ? .5 * (f.len * .55 / (T * T / 2)) * f.t * f.t * .5 * 2 : f.len * .55 + (f.t - T) * (f.len * .55 * 2 / T);
          y = f.t < T ? 0 : Math.min(.5, (s - f.len * .55) * .2);
        } else {
          /* come in on a shallow glide, touch down, slow, and fade out on the runway */
          const v0 = f.len * .16, d0 = 1.1;
          const path = f.t * v0 * Math.max(.18, 1 - Math.max(0, f.t - d0 / v0) * .12);
          s = -d0 + path; y = Math.max(0, -s * .2 + .0) * (s < 0 ? 1 : 0);
        }
        const x = f.a[0] + f.ux * s, z = f.a[1] + f.uz * s;
        const ground = height(x, z);
        f.m.position.set(x, Math.max(ground, WL) + y, z);
        f.m.rotation.set(0, Math.atan2(-f.uz, f.ux), 0);
        f.m.rotation.z = f.up && f.t > 7 ? .14 : !f.up && y > 0 ? -.04 : 0;
        const done = f.up ? (!inside(x, z) || y >= .5) : (s > f.len * .75);
        const fadeIn = Math.min(1, f.t / .6), sc2 = done ? 0 : fadeIn * (f.up ? 1 : Math.min(1, (f.len * .75 - s) / (f.len * .1)));
        f.m.scale.setScalar(Math.max(.001, sc2));
        f.m.visible = inside(x, z) && !done;
        if (done || f.t > 40) { f.m.visible = false; f.m.userData.busy = false; flights.splice(i, 1); }
      }
    } });
    /* two planes taxiing slowly back and forth on the longest taxiways */
    for (const lane of (d.lanes.taxi || []).slice(0, 2)) {
      const pts = []; for (let i = 0; i < lane.length; i += 2) pts.push(new THREE.Vector3(lane[i] * W, 0, lane[i + 1] * W));
      if (pts.length < 2) continue;
      const curve = new THREE.CatmullRomCurve3(pts), len = curve.getLength(), m = newPlane(); m.userData.busy = true;
      movers.push({ t: rnd(), dir: 1, step(dt) {
        if (!simOn) { m.visible = false; return; }
        this.t += this.dir * dt * .012 / len;
        if (this.t > 1 || this.t < 0) { this.dir *= -1; this.t = Math.min(1, Math.max(0, this.t)); }
        const p = curve.getPointAt(this.t), a = curve.getTangentAt(this.t).multiplyScalar(this.dir);
        m.position.set(p.x, Math.max(height(p.x, p.z), WL), p.z); m.rotation.y = Math.atan2(-a.z, a.x); m.visible = inside(p.x, p.z);
      } });
    }
  }

  /* live planes: positions from the feed every few seconds, carried forward on their speed and heading between */
  let live = null;
  if (o.live) {
    const lat0 = d.origin.lat, lon0 = d.origin.lon, kx = 111320 * Math.cos(lat0 * Math.PI / 180), ky = 110574;
    const [bx0, , , by1] = d.box;
    const toModel = (lat, lon) => {
      const mx = (lon - lon0) * kx, my = (lat - lat0) * ky;
      return [((mx - bx0) / d.metres - .5) * W, ((by1 - my) / d.metres - .5 * d.aspect) * W];
    };
    const seen = new Map();
    live = { at: 0, ok: false, fails: 0, async pull() {
      try {
        const r = await fetch(o.live, { cache: 'no-store', credentials: 'omit' });
        if (!r.ok) throw 0;
        const j = await r.json(), now = performance.now() / 1000;
        if (!j || !Array.isArray(j.aircraft) || j.state === 'down') throw 0;
        const keep = new Set();
        for (const a of j.aircraft) {
          if (typeof a.lat !== 'number' || typeof a.lon !== 'number') continue;
          const [x, z] = toModel(a.lat, a.lon);
          if (!inside(x, z)) continue;
          keep.add(a.id);
          let p = seen.get(a.id);
          if (!p) { p = { m: newPlane() }; p.m.userData.busy = true; seen.set(a.id, p); }
          Object.assign(p, { x, z, gs: a.gs || 0, hdg: a.hdg || 0, alt: a.ground ? 0 : (a.alt || 0), ground: !!a.ground, t: now - Math.min(30, a.age || 0) });
        }
        /* parked planes the feed knows of: [hex, callsign, reg, type, lat, lon, heading, seen at] */
        if (Array.isArray(j.parked)) for (const q of j.parked) {
          if (!Array.isArray(q) || typeof q[4] !== 'number' || typeof q[5] !== 'number') continue;
          const [x, z] = toModel(q[4], q[5]), id = 'p' + q[0];
          if (!inside(x, z) || keep.has(id)) continue;
          keep.add(id);
          let p = seen.get(id);
          if (!p) { p = { m: newPlane() }; p.m.userData.busy = true; seen.set(id, p); }
          Object.assign(p, { x, z, gs: 0, hdg: q[6] || 0, alt: 0, ground: true, t: now });
        }
        for (const [id, p] of seen) if (!keep.has(id)) { p.m.visible = false; p.m.userData.busy = false; seen.delete(id); }
        this.ok = true; simOn = false; this.fails = 0; for (const m of gate) m.visible = false;
      } catch (err) { this.ok = false; simOn = true; this.fails++; for (const m of gate) m.visible = true; for (const [, p] of seen) { p.m.visible = false; p.m.userData.busy = false; } seen.clear(); }
    }, step() {
      const now = performance.now() / 1000;
      for (const [, p] of seen) {
        const dtp = Math.min(20, now - p.t), sp = p.gs * .5144 * W / d.metres, h = p.hdg * Math.PI / 180;
        const x = p.x + Math.sin(h) * sp * dtp, z = p.z - Math.cos(h) * sp * dtp;
        const y = p.ground ? 0 : Math.min(.45, .015 + p.alt / 3000 * .25);
        p.m.position.set(x, Math.max(height(x, z), WL) + y, z);
        p.m.rotation.set(0, Math.PI / 2 - h, 0); p.m.scale.setScalar(1);
        p.m.visible = inside(x, z);
      }
    } };
  }

  /* day, dusk and night. Every colour on the model is kept as built (daylight) and multiplied by the light at its
     place: warm and lower at dusk, deep blue at night. Lights come on at dusk: runway edges, taxiways, buildings,
     the city's blocks, bridge decks, the yards and the crane tops. Planes keep a little light of their own at night,
     as real ones do, so they still read. */
  /* recorded ships come later (recorded, below); a hidden stand-in lets their material get the light and the table's cut like the rest */
  if (o.ships) { const m = new THREE.Mesh(new THREE.BufferGeometry(), shipMat); m.visible = false; g.add(m); shipMat.side = THREE.DoubleSide; }
  const tints = [];
  g.traverse(o => { for (const q of [].concat(o.material || [])) if (q.color && !q.userData.room && !tints.some(t => t[0] === q)) tints.push([q, q.color.clone(), q.emissive ? q.emissive.clone() : null]); });
  const LP = [], LC = [];
  const lampC = { white: new THREE.Color(0xfff1d6), warm: new THREE.Color(0xffc478), sodium: new THREE.Color(0xff9a40), blue: new THREE.Color(0x7ea6ff), red: new THREE.Color(0xff4632), cool: new THREE.Color(0xe8f0ff) };
  const lamp = (x, y, z, c, k = 1) => { if (!inside(x, z, .004)) return; LP.push(x, y, z); LC.push(c.r * k, c.g * k, c.b * k); };
  /* runway edge lights, both sides, about every 60 m */
  for (const r of rws) {
    const ux = (r.bx - r.ax) / r.len, uz = (r.bz - r.az) / r.len, half = 30 * m2u, n = Math.max(2, Math.round(r.len / (60 * m2u)));
    for (let k = 0; k <= n; k++) { const s = r.len * k / n, x = r.ax + ux * s, z = r.az + uz * s;
      for (const sd of [-1, 1]) { const lx = x - uz * half * sd, lz = z + ux * half * sd; lamp(lx, Math.max(height(lx, lz), WL) + .001, lz, k === 0 || k === n ? lampC.red : lampC.white); } }
  }
  /* taxiway lights along the taxi paths */
  for (const lane of d.lanes.taxi || []) {
    for (let i = 0; i + 3 < lane.length; i += 2) {
      const ax = lane[i] * W, az = lane[i + 1] * W, bx = lane[i + 2] * W, bz = lane[i + 3] * W, L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / (90 * m2u)));
      for (let k = 0; k < n; k++) { const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n; lamp(x, Math.max(height(x, z), WL) + .001, z, lampC.blue); }
    }
  }
  /* buildings: a light over each, more over the big ones (terminals, hangars, warehouses) */
  for (const [x, y, z, r] of roofAt) {
    lamp(x, y + .002, z, lampC.warm, .7);
    const extra = Math.min(6, Math.floor(r / .012));
    for (let k = 0; k < extra; k++) { const a = k / extra * Math.PI * 2 + x * 31, rr = r * .6; lamp(x + Math.cos(a) * rr, y + .002, z + Math.sin(a) * rr, k % 3 ? lampC.warm : lampC.cool, .55); }
  }
  /* a city's small buildings: one in five lit */
  if (d.blocks) {
    const bb = Uint8Array.from(atob(d.blocks), c => c.charCodeAt(0)), dv = new DataView(bb.buffer), nb = Math.floor(bb.length / 8), step = Math.max(5, Math.round(nb / (o.lite ? 2500 : 4500)));
    for (let i = 0; i < nb; i += step) {
      const x = dv.getInt16(i * 8, true) / 30000 * W, z = dv.getInt16(i * 8 + 2, true) / 30000 * W, h = Math.max(.002, bb[i * 8 + 7] * m2u * EXAG);
      lamp(x, height(x, z) + h + .001, z, (i * 2654435761 >>> 0) % 7 ? lampC.warm : lampC.white, .45);
    }
  }
  /* bridge decks and the red lights on the towers */
  for (const b of d.bridges || []) {
    const ax = b[0] * W, az = b[1] * W, cx = b[2] * W, cz = b[3] * W, L = Math.hypot(cx - ax, cz - az), n = Math.max(4, Math.round(L / .012)), deckY = WL + .02;
    const nx = -(cz - az) / L * .006, nz = (cx - ax) / L * .006;
    for (let k = 0; k <= n; k++) { const x = ax + (cx - ax) * k / n, z = az + (cz - az) * k / n; lamp(x + nx, deckY, z + nz, lampC.sodium); lamp(x - nx, deckY, z - nz, lampC.sodium); }
    for (const f of b[5]) lamp(ax + (cx - ax) * f, WL + b[6] * m2u * 1.6 + .002, az + (cz - az) * f, lampC.red);
  }
  /* the Port: yard lights over the stacks, red lights at the top of each crane */
  if (d.stacks) d.stacks.forEach((s, i) => { if (i % 9 === 0) { const x = s[0] * W, z = s[1] * W; lamp(x, height(x, z) + .018, z, lampC.sodium); } });
  if (d.cranes) for (const c of d.cranes) { const x = c[0] * W, z = c[1] * W; lamp(x, height(x, z) + .034 * 1.16, z, lampC.red); }
  const glowC = document.createElement('canvas'); glowC.width = glowC.height = 64;
  { const x = glowC.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.18, 'rgba(255,255,255,.85)'); gr.addColorStop(.45, 'rgba(255,255,255,.18)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64); }
  const lg = new THREE.BufferGeometry();
  lg.setAttribute('position', new THREE.Float32BufferAttribute(LP, 3)); lg.setAttribute('color', new THREE.Float32BufferAttribute(LC, 3));
  const lights = new THREE.Points(lg, new THREE.PointsMaterial({ size: .1 * Math.min(1, 6600 / d.metres) ** .8, map: new THREE.CanvasTexture(glowC), vertexColors: true, transparent: true, opacity: 0,
    depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, clippingPlanes: clip }));
  lights.visible = false; lights.renderOrder = 2; g.add(lights);
  const T = new THREE.Color(), TS = new THREE.Color(1, 1, 1), TW = new THREE.Color(1, 1, 1), TE = new THREE.Color(), WHITE = new THREE.Color(1, 1, 1), DUSK = new THREE.Color(1, .58, .34), NIGHT = new THREE.Color(.03, .045, .095);
  const GREY = new THREE.Color(.74, .77, .82);
  const ease = v => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); };
  let skyAt = null, lampsOn = 0;
  /* the light on the model: the sun's (TS) times the weather's (TW) */
  function relight() {
    T.copy(TS).multiply(TW);
    /* the ground's own glow (the hover light on the stand) keeps half its strength at night, so a dark model still lights up when pointed at */
    TE.copy(T).lerp(WHITE, .5);
    for (const [q, c, em] of tints) { q.color.copy(c).multiply(T); if (em) q.emissive.copy(em).multiply(q.emissiveMap ? TE : T); }
    /* planes carry their own lights */
    planeMats.emissive.setRGB(.5, .5, .55).multiplyScalar(lampsOn * .35);
    if (o.ships) shipMat.emissive.setRGB(.5, .5, .55).multiplyScalar(lampsOn * .07);
    lights.material.opacity = lampsOn; lights.visible = lampsOn > .01;
    wx.relight();
  }
  /* alt: the sun's height in degrees at the model's place, now */
  function sky(alt) {
    const a = Math.round(alt * 4) / 4; if (a === skyAt) return false; skyAt = a;
    const night = ease((4 - alt) / 9), dusk = Math.max(0, 1 - Math.abs(alt - 2) / 7) * (1 - night * .7);
    lampsOn = ease((4 - alt) / 6);
    TS.setRGB(1, 1, 1).lerp(DUSK, dusk * .55).lerp(NIGHT, night);
    relight();
    return true;
  }

  /* the weather at the place, now (Justin, Dec 6: "just be real", even when it makes the map harder to see). Set from
     Open-Meteo's current conditions by the turntable. Cloud cover flattens and greys the light and sends cloud
     shadows drifting over the ground with the wind; wind roughens the water; rain or snow falls from a low cloud
     over the model; low visibility lays fog over it. Everything is cut at the table like the rest of the model. */
  const wx = (() => {
    const tex = (n, cells, oct, seed, fill) => {
      let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
      const v = new Float32Array(n * n); let amp = .5, tot = 0;
      for (let o = 0; o < oct; o++) {
        const c = cells << o, G = new Float32Array(c * c); for (let i = 0; i < G.length; i++) G[i] = r();
        for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
          const u = x / n * c, w = y / n * c, i = Math.floor(u), j = Math.floor(w); let fu = u - i, fv = w - j; fu = fu * fu * (3 - 2 * fu); fv = fv * fv * (3 - 2 * fv);
          const i1 = (i + 1) % c, j1 = (j + 1) % c, a = G[j * c + i], b = G[j * c + i1], cc = G[j1 * c + i], dd = G[j1 * c + i1];
          v[y * n + x] += amp * (a + (b - a) * fu + (cc - a) * fv + (a - b - cc + dd) * fu * fv);
        }
        tot += amp; amp *= .5;
      }
      const px = new Uint8Array(n * n * 4);
      for (let i = 0; i < n * n; i++) fill(px, i, v[i] / tot, v, n, tot);
      const t = new THREE.DataTexture(px, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
      return t;
    };
    const st = { cover: 0, wind: 0, dx: 0, dz: 0, fog: 0, rain: 0, snow: 0, storm: 0 };
    let t = 0;

    /* cloud shadows: the ground darkens where a tiling noise rises past a level set by the cover */
    const csT = tex(128, 4, 4, 77, (p, i, v) => { p[i * 4] = p[i * 4 + 1] = p[i * 4 + 2] = Math.round(v * 255); p[i * 4 + 3] = 255; });
    const csU = { uCs: { value: csT }, uCsK: { value: 0 }, uCsThr: { value: 1 }, uCsO: { value: new THREE.Vector2() }, uCsS: { value: 1.1 / W } };
    ground.material.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, csU);
      sh.vertexShader = 'varying vec2 vLmXZ;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvLmXZ = position.xz;');
      sh.fragmentShader = 'varying vec2 vLmXZ; uniform sampler2D uCs; uniform float uCsK, uCsThr, uCsS; uniform vec2 uCsO;\n' + sh.fragmentShader.replace('#include <map_fragment>',
        '#include <map_fragment>\nfloat lmCs = 1.0 - uCsK * smoothstep( uCsThr, uCsThr + .08, texture2D( uCs, vLmXZ * uCsS + uCsO ).r ); diffuseColor.rgb *= lmCs;')
        /* the ground's own glow is shaded too, or it shows through the shadow */
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= lmCs;');
    };
    ground.material.customProgramCacheKey = () => 'lm-cloud-shadow'; ground.material.userData.cs = csU;

    /* wind on the water: a tiling ripple normal map, rougher and stronger as the wind rises, drifting downwind */
    const wn = tex(128, 8, 3, 191, (p, i, v, raw, n, tot) => {
      const x = i % n, y = (i / n) | 0, h = k => raw[k] / tot;
      const ddx = h(y * n + (x + 1) % n) - h(y * n + (x + n - 1) % n), ddy = h(((y + 1) % n) * n + x) - h(((y + n - 1) % n) * n + x);
      const nx = -ddx * 6, ny = -ddy * 6, l = Math.hypot(nx, ny, 1);
      p[i * 4] = Math.round((nx / l * .5 + .5) * 255); p[i * 4 + 1] = Math.round((ny / l * .5 + .5) * 255); p[i * 4 + 2] = Math.round((1 / l * .5 + .5) * 255); p[i * 4 + 3] = 255;
    });
    wn.repeat.set(9, 9 * d.aspect);
    const wm = water.material, wm0 = { r: wm.roughness, cr: wm.clearcoatRoughness };
    wm.normalMap = wn; wm.normalScale.set(0, 0); wm.needsUpdate = true;

    /* fog: three soft sheets lying over the model, thicker low down; hills and towers rise out of it */
    const fogT = tex(128, 3, 4, 313, (p, i, v) => { p[i * 4] = p[i * 4 + 1] = p[i * 4 + 2] = 255; p[i * 4 + 3] = 255; p[i * 4 + 1] = Math.round(ease((v - .36) / .26) * 255); });
    const fogs = [[.006, .85], [.018, .6], [.034, .4]].map(([y, k], n) => {
      const ft = fogT.clone(); ft.needsUpdate = true; ft.repeat.set(1.2 + n * .4, (1.2 + n * .4) * d.aspect);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshBasicMaterial({ color: 0xdfe3e8, alphaMap: ft, transparent: true, opacity: 0, depthWrite: false, clippingPlanes: clip }));
      m.rotation.x = -Math.PI / 2; m.position.y = TOP + y; m.renderOrder = 3; m.visible = false; m.userData.k = k; g.add(m); return m;
    });

    /* a plain soft dot, for snowflakes */
    const pc = document.createElement('canvas'); pc.width = pc.height = 64;
    { const x = pc.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.45, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); }
    const puffT = new THREE.CanvasTexture(pc);
    const CR = Math.min(W, D) * .36, CY = TOP + .3;
    const cloud = new THREE.Group(); cloud.position.y = CY; cloud.visible = false; g.add(cloud);
    /* the clouds (Justin Dec 6: realistic and wispy, never too opaque): a stack of thin, flat layers that all read
       the same slowly churning noise, so seen from the side they have depth. The noise is warped by itself, which
       tears the edges into wisps and stretches them along the wind. Layers above and below the middle need denser
       cloud to show, which rounds the tops and flattens the base. Thin edges catch the light; the thick, low part is
       greyer. They thin out toward the board's edges so they never read as a ceiling. Broken cover gives scattered
       clouds; rain or snow a darker, fuller deck that still lets the model show through. */
    const CL = o.lite ? 6 : 9, cloudU = {
      uT: { value: 0 }, uShK: { value: 1 }, uCov: { value: .5 }, uK: { value: 0 }, uOp: { value: 0 }, uL: { value: new THREE.Color(1, 1, 1) },
      uDir: { value: new THREE.Vector2(1, 0) }, uOff: { value: new THREE.Vector2() }, uHalf: { value: new THREE.Vector2(W * .5, D * .5) } };
    const CLOUD_VS = `#include <common>
#include <clipping_planes_pars_vertex>
varying vec2 vP;
void main() { vP = position.xy; vec4 mvPosition = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`;
    const CLOUD_FS = `#include <common>
#include <clipping_planes_pars_fragment>
uniform float uT, uShK, uCov, uK, uOp, uH, uSh; uniform vec3 uL; uniform vec2 uDir, uOff, uHalf; varying vec2 vP;
float hs(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hs(i), hs(i + vec2(1, 0)), f.x), mix(hs(i + vec2(0, 1)), hs(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float s = 0., a = .5; mat2 r = mat2(.8, .6, -.6, .8); for (int i = 0; i < 5; i++) { s += a * vn(p); p = r * p * 2.03 + 11.3; a *= .5; } return s; }
void main() {
#include <clipping_planes_fragment>
  vec2 w = normalize(uDir + 1e-4), v = vP + uOff;
  vec2 p = vec2(dot(v, w) * .6, dot(v, vec2(-w.y, w.x))) * 4.6 + uH * .09;
  vec2 q = vec2(fbm(p + vec2(0., uT * .012)), fbm(p + vec2(5.2, 1.3) - uT * .009));
  float d = (fbm(p + 1.7 * q) - .5) * 1.7 + .5;
  float m = uH - .38, c = d - (mix(.66, .38, uCov) + m * m * .22);
  float a = smoothstep(0., .16, c);
  a = max(a, smoothstep(-.09, .1, c) * .55 * smoothstep(.35, .75, fbm(p * 3.3 + q * 2.5 + uT * .02)));   /* the wisps around each cloud */
  vec2 u = abs(vP) / uHalf; a *= (1. - smoothstep(.62, .98, u.x)) * (1. - smoothstep(.62, .98, u.y));
  float lit = clamp(.35 + .6 * uH + .35 * (1. - smoothstep(0., .25, c)), 0., 1.15);
  vec3 col = mix(vec3(.5, .55, .63), vec3(1.), lit);
  col = mix(col, col * vec3(.5, .53, .6), uK);
  gl_FragColor = vec4(col * uL, a * uOp);
  if (uSh > .5) gl_FragColor = vec4(.02, .03, .05, smoothstep(0., .2, c) * uOp * 2.2 * uShK);   /* the cloud's own shadow on the ground */
#include <colorspace_fragment>
}`;
    const cloudMs = [];
    for (let l = 0; l < CL; l++) {
      const h = l / (CL - 1), m = new THREE.ShaderMaterial({ uniforms: { ...cloudU, uH: { value: h }, uSh: { value: 0 } }, vertexShader: CLOUD_VS, fragmentShader: CLOUD_FS,
        transparent: true, depthWrite: false, side: THREE.DoubleSide, clipping: true, clippingPlanes: clip });
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(W, D), m);
      pl.rotation.x = -Math.PI / 2; pl.position.y = -.03 + h * .12; pl.renderOrder = 4 + l; pl.raycast = () => {};
      cloud.add(pl); cloudMs.push(m);
    }
    { /* the shadow: the middle layer's shape, laid on the ground just above the tallest buildings' feet, nudged away from the sun */
      const m = new THREE.ShaderMaterial({ uniforms: { ...cloudU, uH: { value: .38 }, uSh: { value: 1 } }, vertexShader: CLOUD_VS, fragmentShader: CLOUD_FS,
        transparent: true, depthWrite: false, clipping: true, clippingPlanes: clip });
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(W, D), m);
      pl.rotation.x = -Math.PI / 2; pl.position.set(.05, TOP + .004 - CY, .04); pl.renderOrder = 3; pl.raycast = () => {};
      cloud.add(pl);
    }
    const OP1 = 1 - Math.pow(1 - .82, 1 / CL);   /* one layer's share, so the thickest cloud is about 80% opaque */
    let cloudK = 0;   /* how dark the clouds are, 0 fair to 1 storm */
    /* rain: short streaks from the cloud's base to the ground under each one, slanted by the wind */
    const NR = o.lite ? 1100 : 2200, RP = new Float32Array(NR * 6), drops = [];
    for (let i = 0; i < NR; i++) { const a = rnd() * 6.283, r = CR * 1.1 * Math.sqrt(rnd()), x = Math.cos(a) * r * 1.2, z = Math.sin(a) * r; drops.push([x, z, rnd(), Math.max(height(x, z), WL)]); }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(RP, 3));
    const rainM = new THREE.LineBasicMaterial({ color: 0xc9d6ea, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, clippingPlanes: clip });
    const rain = new THREE.LineSegments(rg, rainM); rain.frustumCulled = false; rain.visible = false; rain.renderOrder = 3; g.add(rain);
    /* snow: slow flakes that sway as they fall */
    const NS = o.lite ? 300 : 520, SP = new Float32Array(NS * 3);
    const sg2 = new THREE.BufferGeometry(); sg2.setAttribute('position', new THREE.BufferAttribute(SP, 3));
    const snowM = new THREE.PointsMaterial({ color: 0xf4f7fb, size: .09, map: puffT, transparent: true, opacity: 0, depthWrite: false, clippingPlanes: clip, fog: false });
    const snow = new THREE.Points(sg2, snowM); snow.frustumCulled = false; snow.visible = false; snow.renderOrder = 3; g.add(snow);

    const LC = new THREE.Color();
    return {
      set(w) {
        const c = w.code | 0, wet = (c >= 51 && c <= 67) || (c >= 80 && c <= 82) || c >= 95, white = (c >= 71 && c <= 77) || c === 85 || c === 86;
        const rainMM = (w.rain || 0) + (w.showers || 0);
        st.snow = white || (w.snowfall || 0) > 0 ? Math.min(1, .35 + (w.snowfall || 0) * .6) : 0;
        st.rain = !st.snow && (wet || rainMM > 0) ? Math.min(1, .3 + rainMM / 4 + (c >= 95 ? .4 : 0)) : 0;
        st.storm = c >= 95 ? 1 : 0;
        st.cover = Math.max(Math.min(100, Math.max(0, w.cover || 0)) / 100, st.rain || st.snow ? .85 : 0);
        st.wind = Math.max(0, w.wind || 0);
        const a = (w.dir || 0) * Math.PI / 180; st.dx = -Math.sin(a); st.dz = Math.cos(a);   /* the way the wind blows toward, on the model (x east, z south) */
        const vis = w.vis == null ? 30000 : w.vis;
        st.fog = Math.max(c === 45 || c === 48 ? .75 : 0, ease((6000 - vis) / 5500));
        /* the light: greyer and flatter under cloud, darker in rain and storms, softer in fog */
        const over = ease((st.cover - .3) / .7);
        TW.setRGB(1, 1, 1).lerp(GREY, over * .75).multiplyScalar(1 - .3 * over - .22 * Math.max(st.rain, st.snow * .5) - .15 * st.storm);
        /* cloud shadows: patchy under broken cloud, gone under full overcast (the light is flat instead). Strong on
           purpose: the gallery spot drives the ground past white, so a gentle shade doesn't show. */
        st.csK = .8 * ease(st.cover / .2) * (1 - ease((st.cover - .8) / .2));
        csU.uCsThr.value = .58 - st.cover * .26;
        /* the water: from glassy to choppy at about 12 m/s */
        const k = Math.min(1, st.wind / 12);
        wm.normalScale.set(.04 + k * .9, .04 + k * .9); wm.roughness = wm0.r + k * .3; wm.clearcoatRoughness = wm0.cr + k * .35;
        const wt = Math.max(st.rain, st.snow);
        cloudU.uCov.value = wt > 0 ? Math.max(st.cover, .85) : st.cover; cloudU.uDir.value.set(st.dx || 1, -(st.dz || 0));
        cloudK = Math.min(1, wt * 1.2 + st.storm * .5 + ease((st.cover - .6) / .4) * .3);
        cloud.visible = wt > 0 || st.cover > .15; rain.visible = st.rain > 0; snow.visible = st.snow > 0;
        rg.setDrawRange(0, Math.round(NR * st.rain) * 2); sg2.setDrawRange(0, Math.round(NS * st.snow));
        for (const f of fogs) f.visible = st.fog > .02;
        relight();
        return true;
      },
      /* the weather's own colours follow the light, kept from going black at night so rain and fog still read */
      relight() {
        LC.copy(T).lerp(WHITE, .12 + lampsOn * .1);
        /* clouds cast shadows only while the sun is up */
        csU.uCsK.value = cloud.visible ? 0 : (st.csK || 0) * (1 - lampsOn);   /* the clouds bring their own shadows */
        /* fair clouds near white, rain clouds slate; they take the light's colour (warm at dusk, dim at night) */
        cloudU.uK.value = cloudK; cloudU.uShK.value = 1 - lampsOn;   /* no sun, no cloud shadows */
 cloudU.uL.value.copy(LC).lerp(WHITE, .3);
        cloudU.uOp.value = cloud.visible ? OP1 * (1 + .15 * cloudK) : 0;
        rainM.color.setRGB(.5, .55, .62).multiply(LC.lerp(WHITE, .3)); rainM.opacity = .17 + .15 * st.rain;
        snowM.color.setRGB(.96, .97, .99).multiply(LC); snowM.opacity = .9;
        for (const f of fogs) { f.material.color.setRGB(.86, .88, .91).multiply(LC); f.material.opacity = st.fog * f.userData.k * (1.2 - lampsOn * .3); }
      },
      step(dt) {
        t += dt;
        const drift = .004 + st.wind * .0016;
        csU.uCsO.value.set(-st.dx * drift * t, -st.dz * drift * t);
        if (st.wind > 0) { wn.offset.x = st.dx * t * (.01 + st.wind * .003); wn.offset.y = -st.dz * t * (.01 + st.wind * .003); }
        for (let n = 0; n < fogs.length; n++) { const m = fogs[n].material.alphaMap; m.offset.set(st.dx * t * (.003 + n * .002), -st.dz * t * (.003 + n * .002)); }
        if (cloud.visible) {   /* the clouds ride the wind across the model, slowly, and churn as they go */
          const sp = (.006 + st.wind * .0025) * dt;
          cloudU.uT.value = t; cloudU.uOff.value.x -= (st.dx || 1) * sp; cloudU.uOff.value.y += (st.dz || 0) * sp;
        }
        if (rain.visible) {
          const base = CY - .02, sl = Math.min(.35, st.wind * .03), L = .014;   /* fine, short streaks (Justin Dec 6: delicate, not a rush) */
          const nOn = Math.round(NR * st.rain);
          for (let i = 0; i < nOn; i++) {
            const q = drops[i], span = base - q[3];
            q[2] = (q[2] + dt * (.62 + (i % 7) * .03) / span) % 1;
            const y = base - q[2] * span, back = (1 - q[2]) * span * sl;
            const x = q[0] - st.dx * back, z = q[1] - st.dz * back;
            RP[i * 6] = x; RP[i * 6 + 1] = y; RP[i * 6 + 2] = z; RP[i * 6 + 3] = x - st.dx * L * sl; RP[i * 6 + 4] = y + L; RP[i * 6 + 5] = z - st.dz * L * sl;
          }
          rg.attributes.position.needsUpdate = true;
        }
        if (snow.visible) {
          const base = CY - .02, nOn = Math.round(NS * st.snow);
          for (let i = 0; i < nOn; i++) {
            const q = drops[i % drops.length], span = base - q[3], ph = (i * .618) % 1;
            const f = ((t * .07 / span) + ph) % 1, y = base - f * span, sw = Math.sin(t * 1.3 + i) * .006, push = (1 - f) * span * Math.min(.8, st.wind * .06);
            SP[i * 3] = q[0] + sw - st.dx * push; SP[i * 3 + 1] = y; SP[i * 3 + 2] = q[1] + Math.cos(t * 1.1 + i * 1.7) * .006 - st.dz * push;
          }
          sg2.attributes.position.needsUpdate = true;
        }
      },
      get on() { return st.cover > 0 || st.wind > 0 || st.fog > 0 || st.rain > 0 || st.snow > 0; },
      state: st
    };
  })();

  /* real ships from a recorded day (tools/mini/ships.src.js), asked for once, when the model is first called to the stand */
  let fleetR = null, asked = null, atSkew = null;
  const recorded = () => asked || (asked = Promise.all([import('./mini-ships-79f3a8f1.js'), fetch(o.ships).then(r => { if (!r.ok) throw 0; return r.json(); })]).then(([k, rec]) => {
    const f = k.recordedShips({ rec, box: d.box, metres: d.metres, W, D, y: WL, mat: shipMat, lampMat: lights.material });
    f.step(shipClock(), lampsOn); g.add(f.group); fleetR = f;
  }).catch(() => { setTimeout(() => { asked = null; }, 15e3); })); /* asked again a little later */
  /* ?at=HH:MM (New York time today) or a full date and time starts the ships at another moment, for checking against the map's own ?at= */
  const shipClock = () => {
    if (atSkew == null) {
      const at = new URLSearchParams(location.search).get('at') || '', now = Date.now(), hm = /^(\d{1,2}):(\d{2})$/.exec(at);
      const ny = hm && new Date(now).toLocaleTimeString('en-GB', { timeZone: 'America/New_York' }).split(':');
      const to = hm ? now + ((hm[1] - ny[0]) * 3600 + (hm[2] - ny[1]) * 60 - ny[2]) * 1000 : Date.parse(at);
      atSkew = isFinite(to) ? to - now : 0;
    }
    return Date.now() + atSkew;
  };

  let pullT = 0;
  return {
    group: g,
    sky,
    /* w: {code, cover, wind, dir, vis, rain, showers, snowfall}, as Open-Meteo's current conditions name them */
    weather: w => wx.set(w),
    /* the weather now on the model: {cover, wind, rain, snow, fog, storm}, 0 to 1 (wind in m/s) */
    wx: wx.state,
    origin: d.origin,
    /* the middle of the model, where its weather is asked for (a bake's origin can sit well off the map: SF's is 20 km east) */
    centre: (() => { const [x0, y0, x1, y1] = d.box; return { lat: d.origin.lat + (y0 + y1) / 2 / 110574, lon: d.origin.lon + (x0 + x1) / 2 / (111320 * Math.cos(d.origin.lat * Math.PI / 180)) }; })(),
    /* put the recorded ships where they are now, loading them the first time; null for a model that has none */
    ships: o.ships ? () => recorded().then(() => { if (fleetR) fleetR.step(shipClock(), lampsOn); }) : null,
    /* advance the moving pieces; `on` says whether this model is the one on the stand */
    step(dt, on) {
      for (const m of movers) m.step(dt);
      wx.step(dt);
      if (o.ships) { if (fleetR) fleetR.step(shipClock(), lampsOn); else recorded(); }
      if (live && on) {
        pullT -= dt;
        /* every 10 s while the feed answers; after a failure wait longer each time, up to 5 min, with simulated planes meanwhile */
        if (pullT <= 0) { pullT = 10 * Math.min(30, 2 ** live.fails); live.pull(); }
        live.step();
      }
    },
    get live() { return !!(live && live.ok); }
  };
}
