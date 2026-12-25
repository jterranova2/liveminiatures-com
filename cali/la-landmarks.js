// The Los Angeles landmarks that need a shape of their own, for the close-up in la-city.js. All stand on their true places.
// Real (OpenStreetMap): the outlines of the arena, Disney Hall and the observatory, and for the three stadiums the edge of the field and
// of the stands. City Hall, U.S. Bank Tower and Wilshire Grand are not here: OpenStreetMap maps them in parts, so la-city.js builds them.
// Simplified: roof shapes, the steel sails of Disney Hall, stand tiers and their profile. Heights follow the close-up's one rule (low
// things about 1.8 times life, towers about 2.3). Drawn larger so they can be found: the observatory 1.7 times, the Hollywood Sign 4.
import { floodlit } from './sac-city.js?v=pass31-dec25';

export function landmarks({ T, group, ground, latLonToWorld, tallOf, casts, beacons, data }) {
  const lifts = [], { bowls, rings } = data, spot = (x, z) => [data.x0 + x / 1000, data.z0 + z / 1000];
  const stand = (x, z, y = ground(x, z)) => { const g = new T.Group(); g.position.set(x, y, z); group.add(g); lifts.push(g); return g; };
  const level = (ring) => ring.reduce((m, [x, z]) => Math.max(m, ground(x, z)), -Infinity);
  const mat = (color, glow, foot, side = T.FrontSide, rough = 0.8) => { const m = floodlit(color, glow, rough, foot); m.side = side; return m; };
  const add = (g, geo, m, x = 0, y = 0, z = 0) => { const q = new T.Mesh(geo, m); q.position.set(x, y, z); g.add(q); return q; };
  const pairs = (a) => { const r = []; for (let i = 0; i < a.length; i += 2) r.push(spot(a[i], a[i + 1])); return r; };
  const middle = (r) => { let a = Infinity, b = -Infinity, c = Infinity, d = -Infinity; for (const [x, z] of r) { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, z); d = Math.max(d, z); } return { x: (a + b) / 2, z: (c + d) / 2, x0: a, x1: b, z0: c, z1: d }; };
  // an outline pulled up from y0 to y1, roof included
  const block = (g, ring, y0, y1, m, k = 1) => {
    const s = new T.Shape(ring.map(([x, z]) => new T.Vector2((x - g.position.x) * k, -(z - g.position.z) * k))), e = new T.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false }).rotateX(-Math.PI / 2);
    return add(g, e, m, 0, y0, 0);
  };

  // ---- stadium bowls: rows of seats stepping up from the field to the rim
  const bowl = (q, { depth, high, tiers, turf, shell, dirt }) => {
    const [cx, cz] = spot(q.x, q.z), n = 72, ring = []; for (let i = 0; i < n; i++) ring.push([cx + Math.cos(i * Math.PI / 36) * q.field[i] / 1000, cz + Math.sin(i * Math.PI / 36) * q.field[i] / 1000]);
    const y = level(ring) + 0.002, g = stand(cx, cz, y), pos = [], col = [], idx = [], c = new T.Color(), S = tiers.length;
    const put = (r, h, i, tone) => { const a = i * Math.PI / 36; pos.push(Math.cos(a) * r, h, Math.sin(a) * r); c.set(tone); col.push(c.r, c.g, c.b); };
    const strip = (f0, f1) => { const at = pos.length / 3; for (let i = 0; i <= n; i++) { const p = f0(i % n), r = f1(i % n); put(p[0], p[1], i, p[2]); put(r[0], r[1], i, r[2]); } for (let i = 0; i < n; i++) { const k = at + i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } };
    const inner = (i) => q.field[i] / 1000, outer = (i) => Math.min(q.rim[i] || 1e9, q.field[i] + depth(i)) / 1000, top = (i) => tallOf(high(i));
    tiers.forEach((tone, s) => {            // each deck: a sloping bank of seats, then a short wall up to the next
      const r = (i, t) => inner(i) + (outer(i) - inner(i)) * t, h = (i, t) => 0.004 + (top(i) - 0.004) * t;
      strip((i) => [r(i, s / S), h(i, s / S * 0.96), tone], (i) => [r(i, (s + 0.86) / S), h(i, (s + 0.62) / S), tone]);
      strip((i) => [r(i, (s + 0.86) / S), h(i, (s + 0.62) / S), '#d9d5ca'], (i) => [r(i, (s + 1) / S), h(i, (s + 1) / S * 0.96), '#d9d5ca']);
    });
    strip((i) => [outer(i), top(i) * 0.96, shell], (i) => [outer(i) * 1.01, -0.02, shell]);
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new T.Float32BufferAttribute(col, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    const m = mat('#ffffff', 0.5, y, T.DoubleSide, 0.9); m.vertexColors = true; add(g, geo, m);
    const lawn = new T.Shape(ring.map(([x, z]) => new T.Vector2(x - cx, -(z - cz)))); add(g, new T.ShapeGeometry(lawn).rotateX(-Math.PI / 2), mat(turf, 0.75, y), 0, 0.003, 0);
    if (dirt) {                             // the diamond, home plate toward the south-west corner of the stands
      const clay = mat('#b0764f', 0.6, y), [hx, hz, an] = dirt, sector = new T.CircleGeometry(0.045, 20, an - Math.PI / 4 - 0.06, Math.PI / 2 + 0.12).rotateX(-Math.PI / 2); add(g, sector, clay, hx, 0.0042, hz);
      const grass = add(g, new T.PlaneGeometry(0.023, 0.023).rotateX(-Math.PI / 2), mat(turf, 0.75, y), hx + Math.cos(an) * 0.0195, 0.0052, hz - Math.sin(an) * 0.0195); grass.rotation.y = an + Math.PI / 4;
    }
    const R = q.rim.reduce((a, b, i) => a + Math.min(b || 1e9, q.field[i] + depth(i)), 0) / n / 1000; casts.push({ wx: cx, wz: cz, w: R * 1.7, d: R * 1.7, h: tallOf(16), rot: 0, g: y });
    return g;
  };
  // Dodger Stadium opens to the north-east, over the outfield; the low pavilions stand there. Seats in the stadium's own four colours.
  const away = (i, to) => { const d = Math.abs(((i * 5 - to) % 360 + 540) % 360 - 180); return Math.max(0, Math.min(1, (d - 48) / 26)); };      // 0 around one bearing, 1 elsewhere
  bowl(bowls.dodger, { depth: (i) => 26 + 46 * away(i, -50), high: (i) => 9 + 30 * away(i, -50), tiers: ['#e3c25a', '#d79a5e', '#74aaa4', '#7fa9cc'], turf: '#5f9a48', shell: '#ded8ca', dirt: [-0.046, 0.049, Math.PI * 0.29] });
  bowl(bowls.coliseum, { depth: () => 62, high: () => 24, tiers: ['#b9a58f', '#c4b39c', '#cbbca6'], turf: '#639c4c', shell: '#d8cbb4' });
  bowl(bowls.bmo, { depth: () => 34, high: () => 27, tiers: ['#3b3f44', '#55595e'], turf: '#639c4c', shell: '#c9ccce' });

  // ---- the arena: a glass drum under a shallow round roof
  {
    const r = pairs(rings.arena), m = middle(r), y = level(r), g = stand(m.x, m.z, y), h = tallOf(30);
    block(g, r, -0.02, h * 0.72, mat('#c3d2dc', 1.25, y)); block(g, r, h * 0.72, h * 0.84, mat('#f1ece0', 1.35, y), 1.03);      // after dark the glass and the crown are lit, the roof is not
    add(g, new T.SphereGeometry(1, 32, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale((m.x1 - m.x0) * 0.46, h * 0.30, (m.z1 - m.z0) * 0.46), mat('#dfe1e0', 0.06, y), 0, h * 0.82, 0);
    casts.push({ wx: m.x, wz: m.z, w: (m.x1 - m.x0) * 0.8, d: (m.z1 - m.z0) * 0.8, h, rot: 0, g: y });
  }
  // ---- Walt Disney Concert Hall: the pale stone base on its real outline, and steel sails leaning out around the hall
  {
    const r = pairs(rings.disney), m = middle(r), y = level(r), g = stand(m.x, m.z, y), steel = mat('#dfe3e6', 0.7, y, T.DoubleSide, 0.42); steel.metalness = 0.25;
    block(g, r, -0.02, tallOf(11), mat('#d9d0bf', 0.45, y));
    const turn = new T.Group(); turn.rotation.y = 0.90; g.add(turn);      // the street grid of downtown
    const hall = add(turn, new T.BoxGeometry(0.052, tallOf(30), 0.034), steel, 0, tallOf(30) / 2, 0); hall.rotation.y = 0.05;
    // x, z, radius, height in metres, start and length of the arc, lean outward
    for (const [x, z, rad, hm, a, len, lean] of [[-30, -4, 17, 30, 3.5, 2.2, 1.28], [-16, 17, 16, 34, 5.2, 1.9, 1.32], [4, 20, 18, 37, 5.4, 1.7, 1.25], [24, 14, 15, 33, 5.9, 2.0, 1.34], [33, -2, 14, 29, 0.5, 2.1, 1.3], [20, -18, 17, 35, 2.2, 1.7, 1.24], [-4, -21, 16, 31, 2.4, 1.8, 1.3], [-22, -18, 13, 26, 2.7, 1.9, 1.35], [38, 18, 10, 22, 5.6, 2.2, 1.3], [-36, 16, 9, 20, 4.4, 2.2, 1.3]])
      add(turn, new T.CylinderGeometry(rad * lean / 1000, rad / 1000, tallOf(hm), 9, 1, true, a, len), steel, x / 1000, tallOf(hm) / 2, z / 1000);
    casts.push({ wx: m.x, wz: m.z, w: 0.08, d: 0.06, h: tallOf(30), rot: 0.9, g: y });
  }
  // ---- Griffith Observatory: white wings, the great dome to the south and a small one at each end
  {
    const r = pairs(rings.observatory), m = middle(r), y = level(r), g = stand(m.x, m.z, y), k = 1.7, white = mat('#f1ece0', 1.15, y), copper = mat('#7d9384', 0.75, y), h = tallOf(9) * k;
    block(g, r, -0.12, h, white, k);
    const dome = (x, z, rad, up) => { add(g, new T.CylinderGeometry(rad * k, rad * k * 1.04, up * k, 24), white, x * k, h + up * k / 2, z * k); add(g, new T.SphereGeometry(rad * k * 0.97, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), copper, x * k, h + up * k, z * k); };
    const zs = m.z1 - m.z, zn = m.z0 - m.z, e = (m.x1 - m.x0) / 2; dome(0, zs - 0.0155, 0.0132, 0.006); dome(-e + 0.0085, zn + 0.0085, 0.0062, 0.005); dome(e - 0.0085, zn + 0.0085, 0.0062, 0.005);
    casts.push({ wx: m.x, wz: m.z, w: e * 2 * k, d: 0.03 * k, h: h * 1.4, rot: 0, g: y });
  }
  // ---- Capitol Records: a round stack of thirteen floors under their sunshades, and the mast
  {
    const [x, z] = latLonToWorld(34.10316, -118.32626), y = ground(x, z), g = stand(x, z, y), h = tallOf(46), wall = mat('#8f9a9e', 0.5, y), shade = mat('#f2eee4', 0.95, y);
    add(g, new T.CylinderGeometry(0.0132, 0.0132, h, 24), wall, 0, h / 2, 0); add(g, new T.BoxGeometry(0.05, 0.02, 0.034), shade, 0, 0.004, 0.012);
    for (let i = 0; i <= 13; i++) add(g, new T.CylinderGeometry(0.0158, 0.0158, h / 42, 24), shade, 0, h * (i + 0.6) / 13.8, 0);
    add(g, new T.CylinderGeometry(0.0005, 0.0024, 0.055, 6), shade, 0.004, h + 0.027, 0); beacons.push([x + 0.004, y + h + 0.057, z]);
    casts.push({ wx: x, wz: z, w: 0.026, d: 0.026, h, rot: 0, g: y });
  }
  // ---- the Hollywood Sign: nine letters following the slope of Mount Lee, four times their true size
  {
    const [cx, cz] = latLonToWorld(34.13412, -118.32167), k = 4, H = 0.0137 * k, wide = 0.0094 * k, step = 0.0121 * k, w = 0.0022 * k, turn = -0.10, white = mat('#fbfaf5', 1.0, ground(cx, cz), T.DoubleSide);
    const L = { H: [[0, 0, 0, 1], [1, 0, 1, 1], [0, 0.5, 1, 0.5]], O: [[0, 0, 0, 1], [1, 0, 1, 1], [0, 0, 1, 0], [0, 1, 1, 1]], L: [[0, 0, 0, 1], [0, 0, 1, 0]], Y: [[0.5, 0, 0.5, 0.5], [0.5, 0.5, 0, 1], [0.5, 0.5, 1, 1]], W: [[0, 1, 0.25, 0], [0.25, 0, 0.5, 0.75], [0.5, 0.75, 0.75, 0], [0.75, 0, 1, 1]], D: [[0, 0, 0, 1], [0, 0, 0.75, 0], [0, 1, 0.75, 1], [0.75, 0, 1, 0.25], [0.75, 1, 1, 0.75], [1, 0.25, 1, 0.75]] };
    // the feet follow one straight line, half as steep as the slope, so the letters stay a row
    const end = (s) => ground(cx + s * 4 * step * Math.cos(turn), cz - s * 4 * step * Math.sin(turn)), y0 = end(-1), y1 = end(1), ya = y0 * 0.75 + y1 * 0.25, yb = y1 * 0.75 + y0 * 0.25, lie = (t) => ya + (yb - ya) * t; let up = 0; for (let i = 0; i <= 8; i++) up = Math.max(up, ground(cx + (i - 4) * step * Math.cos(turn), cz - (i - 4) * step * Math.sin(turn)) - lie(i / 8));
    lifts.sign = lie(0.5) + up + 0.002 + H * 0.5;      // where its name points
    [...'HOLLYWOOD'].forEach((ch, i) => {
      const off = (i - 4) * step, x = cx + off * Math.cos(turn), z = cz - off * Math.sin(turn), g = stand(x, z, lie(i / 8) + up + 0.002); g.rotation.y = turn;
      for (const [x0, y0, x1, y1] of L[ch]) {
        const ax = (x0 - 0.5) * (wide - w), ay = w / 2 + y0 * (H - w), bx = (x1 - 0.5) * (wide - w), by = w / 2 + y1 * (H - w), q = add(g, new T.BoxGeometry(Math.hypot(bx - ax, by - ay) + w, w, 0.0015 * k), white, (ax + bx) / 2, (ay + by) / 2, 0); q.rotation.z = Math.atan2(by - ay, bx - ax);
      }
    });
  }
  return lifts;
}
