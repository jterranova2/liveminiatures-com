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
const KIND = { t: [0xf1eade, 0x3f8fa8], p: [0xc9c2b6, 0xd6cbb9], h: [0x8fb0c2, 0xdde3e4], s: [0xe0603f, 0xf4e6cf] };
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
   clip (clipping planes), live (URL of a live plane feed, optional)} */
export function buildMini(d, tex, o) {
  const W = o.W, D = W * d.aspect, TOP = o.top, BASE = o.base, clip = o.clip;
  const EXAG = o.exag || 3.4;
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
  const ground = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: .92, metalness: 0, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: .16, envMapIntensity: .25, clippingPlanes: clip }));
  ground.receiveShadow = true; g.add(ground);

  /* water: a glossy sheet just above the sunken bed, so channels read as water with depth and banks */
  const water = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshPhysicalMaterial({ color: 0x3c9db6, roughness: .14, metalness: 0, transparent: true, opacity: .62, envMapIntensity: .9, clearcoat: .6, clearcoatRoughness: .1, clippingPlanes: clip, depthWrite: false }));
  water.rotation.x = -Math.PI / 2; water.position.y = WL; water.receiveShadow = true; water.renderOrder = 1; g.add(water);

  /* a thin board under the map: a slim edge in the map's own ground colour all round (no cut earth: it is the map,
     not a slice of ground), and the water's own edge where a channel meets the side */
  const side = [], uv = [], wside = [];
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
    }
  };
  const hw = W / 2, hd = D / 2;
  edge(-hw, hd, hw, hd, gw * 2, 0, 1);      // south face, looking north
  edge(hw, -hd, -hw, -hd, gw * 2, 0, -1);   // north
  edge(hw, hd, hw, -hd, gh * 2, 1, 0);      // east
  edge(-hw, -hd, -hw, hd, gh * 2, -1, 0);   // west
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.Float32BufferAttribute(side, 3)); sg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); sg.computeVertexNormals();
  const sides = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ color: 0xcdbf9f, roughness: .9, envMapIntensity: .25, clippingPlanes: clip }));
  sides.castShadow = sides.receiveShadow = true; g.add(sides);
  if (wside.length) {
    const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(wside, 3)); wg.computeVertexNormals();
    g.add(new THREE.Mesh(wg, new THREE.MeshPhysicalMaterial({ color: 0x1f6f86, roughness: .1, transparent: true, opacity: .72, clearcoat: 1, envMapIntensity: .8, clippingPlanes: clip, side: THREE.DoubleSide })));
  }

  /* buildings: real footprints, walls a shade darker than roofs, all in one mesh */
  const P = [], C = [];
  const col = new THREE.Color(), wcol = new THREE.Color();
  const tri = (a, b, c, cl) => { P.push(...a, ...b, ...c); for (let k = 0; k < 3; k++) C.push(cl.r, cl.g, cl.b); };
  const m2u = W / d.metres;
  for (const b of d.buildings) {
    const k = b[0];
    if (k === 't' && b.length === 5) continue;      // tanks below
    const h = Math.min(.1, Math.max(.004, b[1] * m2u * EXAG));
    const pts = [];
    for (let i = 2; i + 1 < b.length; i += 2) pts.push(new THREE.Vector2(b[i] * W, b[i + 1] * W));
    if (pts.length < 3) continue;
    if (THREE.ShapeUtils.isClockWise(pts)) pts.reverse();
    let cx = 0, cz = 0; for (const p of pts) { cx += p.x; cz += p.y; } cx /= pts.length; cz /= pts.length;
    const y0 = Math.max(height(cx, cz), WL) - .002, y1 = y0 + .002 + h;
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
  if (d.berths) for (const b of d.berths) {
    const m = new THREE.Mesh(shipGeo(b[3] * W, b[4]), shipMat); m.position.set(b[0] * W, WL - .004, b[1] * W); m.rotation.y = -b[2]; m.castShadow = true; g.add(m);
  }

  /* moving pieces */
  const movers = [];
  const inside = (x, z, pad = 0) => Math.abs(x) < hw - pad && Math.abs(z) < hd - pad;
  /* ships sailing the lanes, a few at a time, each fading in and out at the edge of the slice */
  for (const lane of d.lanes.ships || []) {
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
  const newPlane = () => { const m = new THREE.Mesh(planes[Math.floor(rnd() * planes.length)], planeMats); m.castShadow = true; m.visible = false; g.add(m); fleet.push(m); return m; };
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

  let pullT = 0;
  return {
    group: g,
    /* advance the moving pieces; `on` says whether this model is the one on the stand */
    step(dt, on) {
      for (const m of movers) m.step(dt);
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
