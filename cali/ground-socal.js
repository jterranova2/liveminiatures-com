// Southern California ground sheet: Los Angeles basin to San Diego, painted the same way as the Northern California
// one in ground.js (streets, land cover, water, relief, street lights). One mesh carries two pictures: a wide one from the
// Channel Islands to the Salton Sea and Bakersfield, and a sharper one laid into it over the cities. Nothing is fetched until someone opens SoCal
// or zooms into that area. Baked by tools/cali/socal-ground/ from OpenStreetMap, ESA WorldCover and AWS Terrain Tiles.
// If a file fails to load, the statewide ground simply stays.
import * as T from './vendor/three.module.js';
import { loadBlocks, buildBlocks, sdBox, sdShow, townTone } from './socal-blocks.js?v=pass34-dec25';
import { moonRelief, moonlit, SHORE, shoreUniforms } from './surround.js?v=pass34-dec25';

const DIR = './ground-socal/';
const V = '?v=pass34-dec25';
const X = (lon) => (lon + 119.4) * 111.32 * Math.cos(37.2 * Math.PI / 180), Z = (lat) => (37.2 - lat) * 110.57;
const BOX = { x0: X(-120.15), x1: X(-115.25), z0: Z(35.65), z1: Z(32.33) }, CORE = { x0: X(-119.35), x1: X(-116.55), z0: Z(34.70), z1: Z(32.33) };
// the Mexican border: a point on it and its northward direction, set a hair inside the line so the cut is always on painted ground
const LINE = (() => { const ax = X(-117.1236), az = Z(32.5343), bx = X(-114.7196), bz = Z(32.7187), l = Math.hypot(bx - ax, bz - az); return new T.Vector4(ax, az - 0.3, (bz - az) / l, -(bx - ax) / l); })();
const FEATHER = 0.05, RELIEF = 0.62;
const ease = (t) => { const q = Math.max(0, Math.min(1, t)); return q * q * (3 - 2 * q); };
const inside = (x, z) => {
  const u = (x - BOX.x0) / (BOX.x1 - BOX.x0), v = (z - BOX.z0) / (BOX.z1 - BOX.z0);
  return ease(Math.min(u, 1 - u) / FEATHER) * ease(Math.min(v, 1 - v) / FEATHER);
};
// The statewide relief is drawn taller than this sheet's. Across the join it is eased down to the sheet's own scale
// (settled), and the old ground under the sheet a little lower still (drop), so there is no step where it is cut away.
const settled = (c, f) => c * (1 + (RELIEF - 1) * f);
const drop = (c, f) => f * Math.min(3, 0.15 + 0.6 * Math.max(0, c));
// The Los Angeles close-up (la-city.js, loaded only when someone zooms in there): how far it has taken over, 0 to 1, and where it lies.
// tallShow: the same for its towers, which take over later, once the wide view's enlarged ones are down to their size
// Up close the drawn-up heights made walls of the Hollywood Hills: inside the close-up, land above 130 m keeps 42% of its extra height (illustrative)
const KNEE = '0.90', EASED = '0.58';
// farther out only the mountains come down, above HIGH (375 m), easing in over the first 16 km inside OUTER
const HIGH = '2.60', OUTEASE = '0.42', OUTER = [X(-119.10), Z(34.70), X(-117.35), Z(33.60)], outer = (x, z) => { const t = Math.max(0, Math.min(1, Math.min(x - OUTER[0], OUTER[2] - x, z - OUTER[1], OUTER[3] - z) / 16)); return t * t * (3 - 2 * t); };
const lower = (y, x, z) => Math.min(nearer(y, x, z), y - Math.max(0, y - +HIGH) * +OUTEASE * outer(x, z));
const nearer = (y, x, z) => {
  if (y <= +KNEE) return y; const { x: x0, y: z0, z: x1, w: z1 } = closeBox.value, hx = (x1 - x0) / 2, hz = (z1 - z0) / 2, a = Math.abs(x - x0 - hx) - hx + 4, b = Math.abs(z - z0 - hz) - hz + 4;
  const t = Math.max(0, Math.min(1, (4 - Math.hypot(Math.max(a, 0), Math.max(b, 0)) - Math.min(Math.max(a, b), 0) - 0.3) / 1.9)); return y - (y - +KNEE) * +EASED * t * t * (3 - 2 * t);
};
// One skyline from the wide view to the close-up: how high a tower of m metres is drawn at a zoom from 21 in, whichever set of towers draws it, how much
// stouter than life, and the towers themselves with their colours (statewide-cities.js fills the list, la-city.js reads it and says which real building each is).
const upTo = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
export const tallOf = (m) => m / 1000 * (1.8 - 0.35 * upTo(14, 60, m) + 1.65 * upTo(125, 330, m));      // gentler than Sacramento's: these towers are two and a half times as tall
export const skyline = {
  towers: [], extra: (m) => upTo(50, 100, m) * Math.max(0, m * 0.00742 / (2.4 * tallOf(m)) - 1),      // from farther out heights run even, so the middling towers do not sink between the great ones
  far: (zoom) => 1 - upTo(50, 140, zoom), rise: (zoom) => (1 + 0.75 * (1 - upTo(52, 130, zoom))) * (1 + 0.37 * (1 - upTo(31, 56, zoom))),
  high: (m, zoom) => tallOf(m) * skyline.rise(zoom) * (1 + skyline.extra(m) * skyline.far(zoom)), wide: (zoom, isPhone) => (isPhone ? 1.5 * (1 - upTo(70, 230, zoom)) : 1.15 * (1 - upTo(58, 150, zoom))) + 1.2 * (1 - upTo(31, 60, zoom)),
};
export const closeShow = { value: 0 }, tallShow = { value: 0 }, closeBox = { value: new T.Vector4(X(-118.355), Z(34.150), X(-118.205), Z(34.003)) };
// The basin around the close-up (la-basin.js): how far it has taken over, where it lies, its painted parks and water, and how built-up the land is.
// Until its files are here show stays 0 and every picture is the sheet's own.
const blank = () => { const t = new T.DataTexture(new Uint8Array(4), 1, 1); t.needsUpdate = true; return t; };
export const basin = { show: { value: 0 }, set: { value: 0 }, mend: { value: 0 }, wide: { value: 1 }, box: { value: new T.Vector4(X(-118.68), Z(34.32), 1 / (X(-117.90) - X(-118.68)), 1 / (Z(33.70) - Z(34.32))) }, paint: { value: blank() }, cover: { value: blank() } };
// the picture of the mountains' real ridges: the box it covers (tools/cali/socal-ground/ridges.py), and how far it has come in
const ridge = { map: { value: blank() }, on: { value: 0 }, since: 0, box: { value: new T.Vector4(X(-119.10), Z(34.70), 1 / (X(-117.35) - X(-119.10)), 1 / (Z(33.60) - Z(34.70))) } };
const BASIN = {
  uniforms: { uBas: basin.show, uBasMend: basin.mend, uBasWide: basin.wide, uBasBox: basin.box, uBasPaint: basin.paint, uBasCover: basin.cover, uBasMid: closeBox, uRid: ridge.map, uRidBox: ridge.box, uRidOn: ridge.on },
  glsl: `uniform float uBas, uBasMend, uBasWide; uniform vec4 uBasBox, uBasMid; uniform sampler2D uBasPaint, uBasCover, uRid; uniform vec4 uRidBox; uniform float uRidOn;
float bh(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float bn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(bh(i), bh(i + vec2(1.0, 0.0)), f.x), mix(bh(i + vec2(0.0, 1.0)), bh(i + 1.0), f.x), f.y); }
float brushOf(vec2 p) { vec2 q = p + 400.0; float w = fwidth(p.x) + fwidth(p.y), n = 0.45 * bn(q * 4.3) + 0.33 * bn(q.yx * 13.0 + 7.0) + 0.22 * mix(bn(q * 41.0), 0.5, smoothstep(0.010, 0.030, w)); return smoothstep(0.34, 0.66, n); }
// the mountains' real ridges and gullies, finer than the page's own heights can hold (la-ridges.webp, from AWS Terrain Tiles). x: ridge or gully, yz: which way it leans
vec3 ridges(vec2 xz, float ny) {
  vec2 g = (xz - uRidBox.xy) * uRidBox.zw, e = smoothstep(0.0, 0.06, min(g, 1.0 - g)); float k = uRidOn * e.x * e.y; if (k <= 0.0) return vec3(0.0);
  float s = max(0.087, 0.8 * max(fwidth(xz.x), fwidth(xz.y))); vec2 d = s * uRidBox.zw;
  float c = texture2D(uRid, g).r, l = texture2D(uRid, g - vec2(d.x, 0.0)).r, r = texture2D(uRid, g + vec2(d.x, 0.0)).r, t = texture2D(uRid, g - vec2(0.0, d.y)).r, b = texture2D(uRid, g + vec2(0.0, d.y)).r;
  return k * vec3(clamp((c - 0.5) * 3.8 + (4.0 * c - l - r - t - b) * 2.4, -1.0, 1.0), vec2(l - r, t - b) * 0.28 / (2.0 * s) * 2.7 * ny); }
float basSlope = 0.0, basK = 0.0, basNy = 1.0; vec3 basTilt; float basHill;      // how much the ridges lean the light on this pixel, for the normal; and how much of it is open hill
// after dark: a glow over downtown, which stays the brightest place at any distance, and faint moonlight on the ridges
const vec2 CORE = vec2(CORE_X, CORE_Z);
float coreGlow(vec2 xz) { vec2 q = xz - CORE; return exp(-dot(q, q) / 2.6); }
// the places the eye should find from farther out, in this order: downtown, Hollywood, Santa Monica, Long Beach (the size of each pool is drawn, not measured)
float centres(vec2 xz) { vec2 a = (xz - vec2(HOLLY)) * vec2(0.62, 1.0), b = xz - vec2(MONICA), c = xz - vec2(BEACH); return 0.62 * exp(-dot(a, a) / 1.6) + 0.48 * exp(-dot(b, b) / 1.5) + 0.40 * exp(-dot(c, c) / 1.5); }
// single lights a few pixels apart at any distance: two sizes of grid blend into each other on the way in. The average stays 1
float lampDots(vec2 p, float s) { vec2 c = floor(p / s), q = p / s - c - 0.5; float h = bh(c + s * 31.0); q -= 0.36 * (vec2(h, fract(h * 71.0)) - 0.5); return 9.4 * h * h * exp(-9.0 * dot(q, q)); }
float lampField(vec2 p, float w) { float l = log2(max(w, 0.006) * 1.9), s = exp2(floor(l)); return mix(lampDots(p, s), lampDots(p, 2.0 * s), smoothstep(0.0, 1.0, fract(l))); }
vec3 ridgeMoon(vec3 n) { float f = 0.5 + 0.5 * dot(n, vec3(-0.741, 0.463, -0.486)); return vec3(0.0135, 0.0200, 0.0280) * max(basHill, basSlope * basK) * mix(1.0, 0.70, uBasWide) * (0.15 + 1.2 * f * f); }
vec3 dryHill(vec3 c, vec2 xz, float k, float hill) {      // late-summer chaparral and dry grass over the green of the satellite picture
  float w = max(fwidth(xz.x), fwidth(xz.y)); basHill = k * hill; if (k * hill < 0.01) return c;
  vec3 r = ridges(xz, basNy); float brush = brushOf(xz), l = dot(c, vec3(0.30, 0.59, 0.11)); basTilt = vec3(r.y, 0.0, r.z) * k * hill;
  vec3 dry = l * mix(mix(vec3(0.62, 0.80, 0.38), vec3(0.76, 0.80, 0.42), uBasWide), mix(vec3(1.08, 1.05, 0.62), vec3(1.26, 1.09, 0.70), uBasWide), clamp(brush + 0.5 * r.x, 0.0, 1.0));
  return mix(c, mix(c, dry, mix(0.42, 0.74, brush)) * (1.0 + 0.62 * r.x), k * hill); }
float basinAt(vec2 xz) { vec2 g = (xz - uBasBox.xy) * uBasBox.zw, e = smoothstep(0.0, 0.045, min(g, 1.0 - g)); return uBas * e.x * e.y; }
float basinBuilt(vec2 g, vec3 low) { float r = texture2D(uBasCover, g).r; return max(smoothstep(0.05, 0.26, r), smoothstep(0.98, 1.10, low.r / max(low.g, 0.01))) * (1.0 - 0.9 * basSlope * (1.0 - smoothstep(0.12, 0.35, r))); }      // a dry yellow slope is still a hill
// old: the sheet's own picture, whose soft wide streets are smoothed away; the hills keep their relief and colour
vec3 basinDay(vec2 xz, sampler2D old, vec2 uv, vec3 own, float dry) {
  basTilt = vec3(0.0); basHill = 0.0; float k = basinAt(xz) * dry; basK = k; if (k <= 0.0) return own;
  vec2 g = (xz - uBasBox.xy) * uBasBox.zw; vec3 low = textureLod(old, uv, LOD).rgb, tone = mix(vec3(0.345, 0.340, 0.180), vec3(0.520, 0.392, 0.258), uBasWide);      // cool paving up close, the wide picture's warm town from farther out
  // flat land is town even where no roof is mapped (yards, airfields, wide roads); only green slopes count as open country
  vec3 land = texture2D(uBasCover, g).rgb; float built = basinBuilt(g, low);
  vec3 plain = tone; float patch_ = bn(xz * 1.7 + 90.0) - 0.5, plot = bn(xz * 5.3 + 40.0) - 0.5;      // illustrative: districts and blocks are never quite one colour
  tone *= mix(1.10, 0.84, smoothstep(0.12, 0.46, land.r)) * (1.0 + 0.26 * plot); tone *= 1.0 + patch_ * vec3(0.24, 0.08, -0.16);
  // illustrative: roofs, yards and gardens as a fine grain, so built land never reads as blank tan at any distance
  { float w = max(fwidth(xz.x), fwidth(xz.y)), town_ = smoothstep(0.06, 0.26, land.r); vec2 p = xz + 400.0; float a1 = bh(floor(p / vec2(0.046, 0.038))), a2 = bh(floor(p / vec2(0.135, 0.105)) + 3.0), a3 = bh(floor((p + vec2(0.036, 0.030)) / vec2(0.135, 0.105)) + 3.0);
    vec3 m1 = a1 > 0.70 ? vec3(1.30, 1.28, 1.22) : a1 > 0.36 ? vec3(0.96, 0.92, 0.86) : vec3(0.62, 0.70, 0.56);
    tone *= mix(vec3(1.0), m1, 0.42 * town_ * (1.0 - smoothstep(0.016, 0.046, w))); float block = town_ * (1.0 - smoothstep(0.045, 0.13, w)); tone *= 1.0 + ((a2 - 0.5) * 0.40 - 0.30 * smoothstep(0.10, 0.45, a3 - a2)) * block; tone *= mix(1.0, 0.96, town_);      // a taller block shades its lower neighbour
    tone = mix(tone, vec3(0.190, 0.275, 0.098) * (0.8 + 0.5 * a2), town_ * (1.0 - land.g) * 0.80 * smoothstep(0.46, 0.66, bn(xz * 3.1 + 70.0) * 0.7 + bn(xz * 9.0) * 0.3)); }      // gardens and street trees gather in patches
#if PHONE
  // a phone is not sent the small streets farther out: there a faint, made-up weave of blocks stands in for them
  { vec2 h = (uBasMid.zw - uBasMid.xy) * 0.5, q = max(abs(xz - uBasMid.xy - h) - h, 0.0), b = xz / vec2(0.105, 0.190), f = abs(fract(b) - 0.5) * vec2(0.105, 0.190), w = fwidth(xz) + 1e-5, lane = clamp((f - vec2(0.0525, 0.095) + 0.006) / w + 0.5, 0.0, 1.0);
    float out_ = smoothstep(1.8, 3.0, length(q)) * smoothstep(0.08, 0.30, land.r) * (1.0 - smoothstep(0.024, 0.060, max(w.x, w.y)));
    tone *= 1.0 + out_ * mix(0.30 * (bh(floor(b)) - 0.70), 0.10, max(lane.x, lane.y)); }
#endif
  vec3 weave = tone / max(plain, vec3(0.01));      // leafy streets keep the same grain of roofs and blocks
  // real districts: leafy streets where the satellite sees trees, cool grey where works and warehouses stand
  tone = mix(tone, mix(vec3(0.228, 0.272, 0.146), vec3(0.330, 0.322, 0.170), uBasWide) * mix(vec3(1.0), weave, 0.85), smoothstep(0.08, 0.60, land.b) * 0.86);
  float works = smoothstep(0.35, 0.80, land.g) * smoothstep(0.03, 0.16, land.r); tone = mix(tone, mix(mix(vec3(0.350, 0.352, 0.350), vec3(0.320, 0.362, 0.400), uBasWide), mix(vec3(0.470, 0.468, 0.455), vec3(0.500, 0.530, 0.550), uBasWide), step(0.58, bh(floor((xz + 400.0) / vec2(0.21, 0.15)) + 5.0)) * (1.0 - smoothstep(0.07, 0.19, max(fwidth(xz.x), fwidth(xz.y)))) * 0.8 + 0.1) * (1.0 + 0.35 * plot), works * 0.92);      // cool sheds with paler roofs among them
  // the close-up's leafy blocks carry on past its rim and only ease off over many kilometres (how green each block is there is illustrative)
  { vec2 h = (uBasMid.zw - uBasMid.xy) * 0.5, q = max(abs(xz - uBasMid.xy - h) - h, 0.0); float leafy = (1.0 - uBasWide) * exp(-length(q) / RIMKM) * smoothstep(0.02, 0.16, land.r) * (1.0 - works * mix(0.50, 0.05, smoothstep(3.0, 7.0, CORE.x - xz.x) * smoothstep(-7.0, -5.0, xz.y - CORE.y)));      // shops, not industry, fill the blocks from Hollywood to Beverly Hills
    tone = mix(tone, vec3(0.255, 0.290, 0.150) * mix(vec3(1.0), clamp(weave, 0.6, 1.5), 0.85), 0.72 * leafy); }
  { vec2 q = xz - CORE; float c = 1.4 * exp(-dot(q, q) / 9.0); tone = mix(tone, vec3(0.115, 0.122, 0.135), clamp(c, 0.0, 1.0) * mix(0.0, 0.80, uBasWide)); tone = mix(tone, vec3(0.185, 0.186, 0.192), min(1.0, centres(xz) * 1.45) * 0.85 * uBasWide); }      // the big centres stand on darker, shaded streets, so their pale towers show
  vec3 town = mix(mix(low, tone, smoothstep(-0.03, 0.06, low.b - low.r * 0.72)), tone, 0.88);
  // the folds of the hills stay as crisp as in the wide view, and a touch deeper
  vec3 hill = min(own, low * 1.40 + 0.015); hill *= clamp(pow(dot(hill, vec3(0.30, 0.59, 0.11)) / max(dot(low, vec3(0.30, 0.59, 0.11)), 0.01), 0.45), 0.72, 1.15) * mix(0.90, 1.0, uBasWide);
  vec3 c = mix(dryHill(hill, xz, mix(1.0, 0.80, uBasWide), 1.0 - built), town, built); basTilt *= k; basHill *= k;
  vec4 t = texture2D(uBasPaint, g); float a = mix(t.a, clamp((t.a - 0.5) / max(fwidth(t.a), 0.02) + 0.5, 0.0, 1.0), 0.8);
  vec3 p = pow(t.rgb / max(t.a, 0.02), vec3(2.2)); if (p.g > p.r * 1.08 && p.b < p.g) p *= vec3(0.74, 1.06, 0.58);      // parks a clear green
  a *= mix(p.g > p.r * 1.08 ? 0.94 : 0.55, 1.0, step(p.r * 1.3, p.b));
  return mix(own, mix(c, p, a), k);
}
// after dark the whole built basin keeps a soft, even glow of windows and porch lights (drawn from how built-up it is, not mapped lamp by lamp)
// the two bright corridors, Wilshire Boulevard to Beverly Hills and Hollywood Boulevard with Sunset (their course is real, their glow is drawn)
float along(vec2 p, vec2 a, vec2 b) { vec2 q = p - a, d = b - a; q -= d * clamp(dot(q, d) / dot(d, d), 0.0, 1.0); return dot(q, q); }
float corridors(vec2 xz) { return exp(-min(along(xz, vec2(W_1), vec2(W_2)), min(along(xz, vec2(W_2), vec2(W_3)), along(xz, vec2(W_3), vec2(W_4)))) / 0.10) + exp(-min(along(xz, vec2(H_1), vec2(H_2)), along(xz, vec2(H_3), vec2(H_4))) / 0.09); }
// light follows density: full in the middle, half of it in the far suburbs
float density(vec2 xz) { vec2 q = xz - CORE; return 0.42 + 0.58 * exp(-dot(q, q) / 210.0); }
vec3 lightCarpet(vec2 xz) {
  float w = max(fwidth(xz.x), fwidth(xz.y)); vec2 land = texture2D(uBasCover, (xz - uBasBox.xy) * uBasBox.zw).rg; float r = max(land.r, land.g * 0.22); vec2 p = xz + 400.0;
  float dots = lampField(p, w), town = smoothstep(0.02, 0.24, r), mid = centres(xz);      // points of light on dark ground, not a brown wash; the centres gather more of them
  return mix(vec3(1.0, 0.72, 0.42), vec3(1.0, 0.74, 0.43), uBasWide) * town * (mix(0.022, 0.032, uBasWide) * density(xz) * (0.75 + 0.45 * r) * (0.42 + 0.58 * dots) + (mid * mix(0.15, 0.30, uBasWide) + corridors(xz) * mix(0.17, 0.150, uBasWide)) * (0.45 + 0.55 * dots)); }
vec3 basinNight(vec2 xz, sampler2D old, vec2 uv) {
  float k = basinAt(xz); vec3 own = texture2D(old, uv).rgb;
  if (uBasMend > 0.0) {      // the painted lamps have a deep orange pool from Westwood to Hollywood: up close it is drawn back to the lamplight of the rest
    vec2 g = (xz - uBasBox.xy) * uBasBox.zw, e = smoothstep(0.0, 0.045, min(g, 1.0 - g)); own = mix(own, dot(own, vec3(0.30, 0.59, 0.11)) * vec3(1.28, 0.86, 0.40), 0.92 * uBasMend * e.x * e.y);
    own *= mix(1.0, mix(smoothstep(0.10, 0.60, dot(own, vec3(0.30, 0.59, 0.11))) * 0.9, 1.0, 0.7 * coreGlow(xz)), 0.75 * uBasMend * e.x * e.y); }      // small streets sink back, freeways and downtown stay
  if (uBasMend > 0.0 && uBas < 1.0) { vec2 q = xz - CORE, g = (xz - uBasBox.xy) * uBasBox.zw; if (min(min(g.x, g.y), min(1.0 - g.x, 1.0 - g.y)) > 0.0) own *= mix(1.0, 0.50 + 0.50 * exp(-dot(q, q) / 320.0), uBasMend * (1.0 - uBas)); }      // before the detail is here the far suburbs already sink back, Anaheim among them
  if (max(uBas, uBasMend) > 0.0) {      // the suburbs just past the drawn basin keep its light level, easing off within 60 km (San Diego is farther)
    vec2 h = 0.5 / abs(uBasBox.zw), q = max(abs(xz - uBasBox.xy - 0.5 / uBasBox.zw) - h, 0.0), g = (xz - uBasBox.xy) * uBasBox.zw, e = smoothstep(0.0, 0.045, min(g, 1.0 - g)); float by = max(uBas, uBasMend) * (1.0 - e.x * e.y) * (1.0 - smoothstep(35.0, 75.0, length(q))); by = min(1.0, by * 5.0);
    own = mix(own, dot(own, vec3(0.30, 0.59, 0.11)) * vec3(1.18, 0.90, 0.52) * 0.34, by); }
  return k <= 0.0 ? own : mix(own, own * 0.40 * uBasWide * density(xz) + lightCarpet(xz) + vec3(0.240, 0.170, 0.095) * coreGlow(xz) * coreGlow(xz) * (0.55 + 0.45 * lampField(xz + 400.0, max(fwidth(xz.x), fwidth(xz.y)))), k); }`,
};
const breath = () => new Promise((r) => setTimeout(r, 0));

// baseElev: the page's heights without this sheet. dusk: the shared night value. onReady runs once the sheet is showing.
export function createSocalGround({ scene, baseElev, elevScale, land, frame, isPhone, maxAnisotropy, dusk, warm, latLonToWorld, onDirty, onReady, onClose }) {
  const on = { value: 0 }, near = { value: 0 }, sea = { value: 0 }, box = { value: new T.Vector4(BOX.x0, BOX.z0, 1 / (BOX.x1 - BOX.x0), 1 / (BOX.z1 - BOX.z0)) };
  const uFar = { value: 0 };
  BASIN.glsl = BASIN.glsl.replaceAll('LOD', isPhone ? '3.2' : '4.2').replace('RIMKM', isPhone ? '11.0' : '8.0').replaceAll('OCT', isPhone ? '2' : '3').replace('CORE_X', X(-118.2555).toFixed(3)).replace('CORE_Z', Z(34.0500).toFixed(3)).replace(/([WH])_(\d)/g, (_, k, n) => { const [la, lo] = (k === 'W' ? [[34.0502, -118.2600], [34.0618, -118.3090], [34.0625, -118.3614], [34.0670, -118.4000]] : [[34.1016, -118.3000], [34.1016, -118.3450], [34.0980, -118.3000], [34.0978, -118.3650]])[n - 1]; return `${X(lo).toFixed(3)}, ${Z(la).toFixed(3)}`; }).replace('HOLLY', `${X(-118.333).toFixed(3)}, ${Z(34.0990).toFixed(3)}`).replace('MONICA', `${X(-118.4930).toFixed(3)}, ${Z(34.0170).toFixed(3)}`).replace('BEACH', `${X(-118.1920).toFixed(3)}, ${Z(33.7700).toFixed(3)}`).replaceAll('#if PHONE', isPhone ? '#if 1' : '#if 0');
  let near2 = null, nearSince = 0;
  let sd = null, sdAsked = false, sdSince = 0;      // San Diego's close-up (sd-city.js)
  let city = null, cityAsked = false, citySince = 0, build2 = null, at = null, sheet = null, blocks = null, seen = 0, asked = false, night = 0, nightAsked = false;
  const size = isPhone ? '-phone' : '';

  // Cuts the sheet's solid middle out of the old ground, and (onlyNear) out of the drawn highways once zoomed in.
  // Chains after any clip already on the material, so both sheets can have their own hole.
  // onlyNear 'sea': the old sea steps aside only while this sheet's own sea is fully opaque.
  function patch(mat, edge = 0.97, onlyNear = false, sink = 1) {
    const prev = mat.onBeforeCompile, prevKey = mat.customProgramCacheKey?.bind(mat);
    mat.onBeforeCompile = (s, r) => {
      prev?.call(mat, s, r);
      s.uniforms.uLaOn = onlyNear === 'sea' ? sea : onlyNear ? near : on; s.uniforms.uLaBox = box; s.uniforms.uLaUp = on;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vLaXz; uniform float uLaUp; uniform vec4 uLaBox;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
if (uLaUp > 0.5) { vec2 g = ((modelMatrix * vec4(transformed, 1.0)).xz - uLaBox.xy) * uLaBox.zw; vec2 e = smoothstep(0.0, ${FEATHER.toFixed(3)}, min(g, 1.0 - g)); float f = e.x * e.y, c = transformed.y;
  transformed.y = c * (1.0 - ${(1 - RELIEF).toFixed(3)} * f) ${sink ? '- f * min(3.0, 0.15 + 0.6 * max(0.0, c))' : '+ 0.35 * f'}; }`)
        .replace('#include <project_vertex>', '#include <project_vertex>\nvLaXz = (modelMatrix * vec4(transformed, 1.0)).xz;');
      // a highway narrows and takes the painted roads' colour over the last stretch before the sheet, so it runs on into them
      if (!sink) {
        s.vertexShader = s.vertexShader.replace('aSide * uHalf', 'aSide * uHalf * laTaper')
          .replace('#include <begin_vertex>', `vec2 laD = max(max(uLaBox.xy - position.xz, position.xz - uLaBox.xy - 1.0 / uLaBox.zw), 0.0);
float laTaper = uLaUp > 0.5 ? mix(0.42, 1.0, smoothstep(0.0, 45.0, length(laD))) : 1.0; vLaIn = 1.0 - (laTaper - 0.42) / 0.58;
#include <begin_vertex>`).replace('varying vec2 vLaXz;', 'varying vec2 vLaXz; varying float vLaIn;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vLaIn;')
          .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.02, 0.84, 0.56), vLaIn);');
      }
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vLaXz; uniform float uLaOn; uniform vec4 uLaBox;')
        .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
{ vec2 g = (vLaXz - uLaBox.xy) * uLaBox.zw; vec2 e = smoothstep(0.0, ${FEATHER.toFixed(3)}, min(g, 1.0 - g)); if (uLaOn > 0.5 && e.x * e.y > ${edge.toFixed(2)}) discard; }`);
    };
    const own = `${prevKey ? prevKey() : ''}|sclip${edge}s${sink}`;
    mat.customProgramCacheKey = () => own;
  }

  const load = async (name) => {
    // decoded off the main thread where the browser can, so arriving never waits on it
    let t;
    try {
      const r = await fetch(`${DIR}${name}.webp${V}`);
      if (!r.ok) throw new Error(String(r.status));
      t = new T.Texture(await createImageBitmap(await r.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }));
    } catch { t = await new T.TextureLoader().loadAsync(`${DIR}${name}.webp${V}`); }
    t.flipY = false; t.colorSpace = T.SRGBColorSpace; t.anisotropy = maxAnisotropy; t.needsUpdate = true; return t;
  };

  async function heights(m) {
    const r = await fetch(`${DIR}height${size}.bin.gz${V}`);
    if (!r.ok) throw new Error(String(r.status));
    const d = new Int16Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
    const hw = isPhone ? m.phw : m.hw, hh = isPhone ? m.phh : m.hh;
    if (d.length !== hw * hh) throw new Error('height size');
    const h = new Float32Array(hw * hh), k0 = m.q * elevScale * RELIEF;
    for (let j = 0; j < hh; j++) { let s = 0; for (let i = 0; i < hw; i++) { s += d[j * hw + i]; h[j * hw + i] = s * k0; } }
    return { h, hw, hh };
  }

  // every building of 22 m or more: real place, footprint box and height
  async function towers() {
    const r = await fetch(`${DIR}tall.bin.gz${V}`);
    if (!r.ok) return null;
    const b = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), n = b.byteLength / 8;
    const px = new Uint16Array(b, 0, n), pz = new Uint16Array(b, n * 2, n), q = new Uint8Array(b, n * 4);
    const of = (f) => Float32Array.from({ length: n }, (_, i) => f(i));
    return { x: of((i) => BOX.x0 + px[i] / 65535 * (BOX.x1 - BOX.x0)), z: of((i) => BOX.z0 + pz[i] / 65535 * (BOX.z1 - BOX.z0)),
      w: of((i) => q[i] / 500), d: of((i) => q[n + i] / 500), rot: of((i) => q[n * 2 + i] / 255 * Math.PI), h: of((i) => q[n * 3 + i] * 0.0015) };
  }

  async function build() {
    const tall = towers().catch(() => null), cut = loadBlocks().catch(() => null);
    const m = await fetch(`${DIR}meta.json${V}`).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); });
    const [{ h, hw, hh }, map, core] = await Promise.all([heights(m), load(`wide-day${size}`), load(`day${size}`)]);
    const read = (x, z) => {
      const fx = Math.max(0, Math.min(hw - 1.001, (x - BOX.x0) / (BOX.x1 - BOX.x0) * (hw - 1)));
      const fz = Math.max(0, Math.min(hh - 1.001, (z - BOX.z0) / (BOX.z1 - BOX.z0) * (hh - 1)));
      const i = fx | 0, j = fz | 0, tx = fx - i, tz = fz - j, k = j * hw + i;
      return (h[k] * (1 - tx) + h[k + 1] * tx) * (1 - tz) + (h[k + hw] * (1 - tx) + h[k + hw + 1] * tx) * tz;
    };
    await breath();
    // relief lit from the full height grid, whatever the mesh density
    const nrm = new Uint8Array(hw * hh * 4), dx = (BOX.x1 - BOX.x0) / (hw - 1), dz = (BOX.z1 - BOX.z0) / (hh - 1);
    for (let j = 0; j < hh; j++) {
      for (let i = 0; i < hw; i++) {
        const k = j * hw + i, l = h[i ? k - 1 : k], r = h[i < hw - 1 ? k + 1 : k], t = h[j ? k - hw : k], b = h[j < hh - 1 ? k + hw : k];
        const gx = (l - r) / (2 * dx) * 0.86, gz = (t - b) / (2 * dz) * 0.86, n = 127.5 / Math.hypot(gx, 1, gz);
        nrm[k * 4] = 127.5 + gx * n; nrm[k * 4 + 1] = 127.5 + n; nrm[k * 4 + 2] = 127.5 + gz * n; nrm[k * 4 + 3] = 255;
      }
      if (j % 256 === 255) await breath();
    }
    const ntex = new T.DataTexture(nrm, hw, hh);
    ntex.magFilter = T.LinearFilter; ntex.minFilter = T.LinearMipmapLinearFilter; ntex.generateMipmaps = true; ntex.needsUpdate = true;

    const nx = isPhone ? 420 : 840, nz = Math.round(nx * (BOX.z1 - BOX.z0) / (BOX.x1 - BOX.x0)), nV = (nx + 1) * (nz + 1);
    const pos = new Float32Array(nV * 3), uv = new Float32Array(nV * 2), nor = new Float32Array(nV * 3), idx = new Uint32Array(nx * nz * 6);
    for (let j = 0, k = 0, q = 0; j <= nz; j++) {
      for (let i = 0; i <= nx; i++, k++) {
        const u = i / nx, v = j / nz, x = BOX.x0 + u * (BOX.x1 - BOX.x0), z = BOX.z0 + v * (BOX.z1 - BOX.z0), f = inside(x, z);
        let y = read(x, z);
        if (f < 1) { const c = baseElev(x, z); const c1 = settled(c, f); y = Math.max(c1 - drop(c, f) + 0.22, y * f + c1 * (1 - f)); }
        pos[k * 3] = x; pos[k * 3 + 1] = y; pos[k * 3 + 2] = z; uv[k * 2] = u; uv[k * 2 + 1] = v; nor[k * 3 + 1] = 1;
        if (i < nx && j < nz) { const a = k, c = k + nx + 1; idx[q++] = a; idx[q++] = c; idx[q++] = a + 1; idx[q++] = a + 1; idx[q++] = c; idx[q++] = c + 1; }
      }
      if (j % 160 === 159) await breath();
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.BufferAttribute(nor, 3));
    geo.setAttribute('uv', new T.BufferAttribute(uv, 2)); geo.setIndex(new T.BufferAttribute(idx, 1));
    const mat = new T.MeshStandardMaterial({ map, roughness: 0.93, metalness: 0, transparent: true, normalMap: ntex, normalMapType: T.ObjectSpaceNormalMap,
      emissive: new T.Color('#ffffff'), emissiveIntensity: 0 });
    const uLand = { value: land }, uFrame = { value: new T.Vector4(frame.x, frame.z, 1 / frame.texW, 1 / frame.texH) }, uLod = { value: isPhone ? 5.5 : 6.5 };
    const none = new T.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); none.needsUpdate = true;
    const uCore = { value: core }, uWideN = { value: none }, uCoreN = { value: none }, uLine = { value: LINE };
    const uCBox = { value: new T.Vector4(CORE.x0, CORE.z0, 1 / (CORE.x1 - CORE.x0), 1 / (CORE.z1 - CORE.z0)) };
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { uHole: closeShow, uHBox: closeBox, uDusk: dusk, uFar, uLand, uFrame, uLod, uCore, uCBox, uWideN, uCoreN, uLine, uSd: sdShow, uSdBox: sdBox }, shoreUniforms, BASIN.uniforms);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vWxz; uniform float uHole; uniform vec4 uHBox;').replace('#include <begin_vertex>', `#include <begin_vertex>
{ vec2 h = (uHBox.zw - uHBox.xy) * 0.5, q = abs(transformed.xz - uHBox.xy - h) - h + 4.0; float rim = 4.0 - length(max(q, 0.0)) - min(max(q.x, q.y), 0.0);
  vec2 o = min(transformed.xz - vec2(${OUTER[0].toFixed(3)}, ${OUTER[1].toFixed(3)}), vec2(${OUTER[2].toFixed(3)}, ${OUTER[3].toFixed(3)}) - transformed.xz);
  transformed.y -= max(max(0.0, transformed.y - ${KNEE}) * ${EASED} * smoothstep(0.3, 2.2, rim), max(0.0, transformed.y - ${HIGH}) * ${OUTEASE} * smoothstep(0.0, 16.0, min(o.x, o.y))) * uHole; }      // settles to the close-up's lower hills as that takes over`).replace('#include <project_vertex>', '#include <project_vertex>\nvWxz = transformed.xz;');
      // alpha is a key: land 1, open sea two thirds, across the border 0. How far out the sea is shows in its own blue.
      // In the wide views the sheet takes the statewide picture's broad colour, so it never reads as a pasted square.
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vWxz; uniform float uFar, uLod, uDusk, uHole; uniform vec4 uHBox; uniform sampler2D uLand, uCore, uWideN, uCoreN; uniform vec4 uFrame, uCBox, uLine, uSdBox; uniform float uSd; float laW, laTown; vec2 laUv;\n' + SHORE + BASIN.glsl)
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= mix(texture2D(uWideN, vMapUv).rgb, basinNight(vWxz, uCoreN, laUv), laW);\n{ vec2 h = 0.5 / uSdBox.zw, q = max(abs(vWxz - uSdBox.xy - h) - h, 0.0); float l = dot(totalEmissiveRadiance, vec3(0.30, 0.59, 0.11)); totalEmissiveRadiance = mix(totalEmissiveRadiance, l * vec3(1.28, 0.86, 0.40) * 0.42, uSd * (1.0 - smoothstep(35.0, 75.0, length(q)))); }      // the coast past the San Diego close-up keeps its light level\ntotalEmissiveRadiance += ridgeMoon(inverseTransformDirection(normal, viewMatrix)) * uDusk;')
        // streets run level: in town the coarse relief, with its ditches and bumps, is mostly smoothed away
        .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(mix(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), laTown * mix(0.6, 0.97, smoothstep(0.972, 0.991, texture2D(normalMap, vNormalMapUv).y * 2.0 - 1.0))) + (viewMatrix * vec4(basTilt * 1.9, 0.0)).xyz);')
        .replace('#include <map_fragment>', `
if (uHole >= 1.0) { vec2 h = (uHBox.zw - uHBox.xy) * 0.5, q = abs(vWxz - uHBox.xy - h) - h + 4.0; if (4.0 - length(max(q, 0.0)) - min(max(q.x, q.y), 0.0) > 0.22) discard; }      // under the solid middle of the Los Angeles close-up
laTown = 0.0; basNy = texture2D(normalMap, vNormalMapUv).y * 2.0 - 1.0; basSlope = 1.0 - smoothstep(0.850, 0.945, texture2D(normalMap, vNormalMapUv).y * 2.0 - 1.0);
{ laUv = (vWxz - uCBox.xy) * uCBox.zw; vec2 ce = smoothstep(0.0, 0.07, vec2(min(laUv.x, 1.0 - laUv.x), laUv.y)); laW = ce.x * ce.y;
  vec4 px = mix(texture2D(map, vMapUv), texture2D(uCore, laUv), laW);
  px.rgb = mix(px.rgb, vec3(0.66, 0.49, 0.235), 0.62 * smoothstep(0.60, 0.88, px.r) * smoothstep(0.32, 0.56, px.r - px.b) * (1.0 - laW) * (1.0 - uFar));      // the painted freeways past the cities: quiet straw, not bright gold
  vec2 e = smoothstep(0.0, ${FEATHER.toFixed(3)}, min(vMapUv, 1.0 - vMapUv));
  float wet = 1.0 - smoothstep(0.70, 0.95, px.a), here = smoothstep(0.25, 0.45, px.a);
  float sea = wet * (1.0 - smoothstep(0.036, 0.110, px.r));
  px.rgb = shoreWater(px.rgb, vWxz, 1.0 - uDusk);
  px.rgb = townCream(px.rgb, vWxz);
  px.rgb = basinDay(vWxz, uCore, laUv, px.rgb, 1.0 - wet); if (uBas > 0.0) laTown = basinAt(vWxz) * basinBuilt((vWxz - uBasBox.xy) * uBasBox.zw, textureLod(uCore, laUv, ${isPhone ? '3.2' : '4.2'}).rgb);
  { vec3 r = ridges(vWxz, basNy) * (1.0 - basinAt(vWxz)) * (1.0 - wet); px.rgb *= 1.0 + 0.55 * r.x; basTilt += vec3(r.y, 0.0, r.z); px.rgb *= 1.0 - 0.45 * uDusk * uBasMend * smoothstep(0.004, 0.06, 1.0 - basNy) * (1.0 - wet) * (1.0 - laTown); }      // the mountains past the basin
  vec3 low = textureLod(map, vMapUv, uLod).rgb, wide = textureLod(uLand, (vWxz - uFrame.xy) * uFrame.zw, 5.5).rgb;
  vec3 k = clamp(wide / max(low, vec3(0.02)), vec3(0.6), vec3(1.8));
  float dry = smoothstep(-0.02, 0.05, max(px.r, px.g) - px.b);
  dry *= 1.0 - wet;
  float blend = max(uFar * 0.8, 0.85 * (1.0 - smoothstep(0.3, 1.0, e.x * e.y)));       // and toward its own rim at any distance
  px.rgb = mix(px.rgb, textureLod(map, vMapUv, uLod - 2.6).rgb, uFar * 0.7 * dry);
  px.rgb *= mix(vec3(1.0), k, blend * dry);
  float pale = smoothstep(0.32, 0.62, px.b) * smoothstep(-0.02, 0.03, px.r - px.b) * (1.0 - 0.5 * smoothstep(0.55, 0.66, px.b));      // the white dry lakes keep some moonlight
  px.rgb *= mix(vec3(1.0), vec3(0.46, 0.38, 0.30), pale * uDusk * (1.0 - uFar));
  px.rgb *= mix(vec3(1.0), mix(vec3(0.30, 0.27, 0.27), vec3(0.62, 0.50, 0.40), coreGlow(vWxz)), uDusk * laTown * (1.0 - pale));
  float rim = e.x * e.y; rim = mix(rim, smoothstep(0.0, 0.05, vMapUv.x) * smoothstep(0.0, 0.085, 1.0 - vMapUv.y), wet);
  // one clean cut along the border, with the last few kilometres of land going very slightly darker toward it
  float bd = dot(vWxz - uLine.xy, uLine.zw), land = max(1.0 - wet, step(${X(-117.115).toFixed(2)}, vWxz.x));
  px.rgb *= mix(1.0, mix(0.90, 1.0, smoothstep(0.0, 5.0, bd)), land * smoothstep(${X(-117.6).toFixed(1)}, ${X(-117.2).toFixed(1)}, vWxz.x));
  here *= mix(1.0, clamp(bd / max(fwidth(bd) * 1.5, 1e-4), 0.0, 1.0), land * step(${X(-117.2).toFixed(1)}, vWxz.x));
  here *= 1.0 - uSd * (1.0 - smoothstep(195.0, 200.0, vWxz.x)) * smoothstep(519.0, 525.0, vWxz.y);      // the Coronado Islands: sd-border.js draws them once the San Diego close-up is here
  rim *= mix(1.0, smoothstep(-14.0, -0.5, bd), wet * smoothstep(${X(-117.35).toFixed(1)}, ${X(-117.16).toFixed(1)}, vWxz.x));      // off Tijuana the sea hands over to the wide sea floor
  diffuseColor.rgb *= px.rgb; diffuseColor.a *= rim * here * (1.0 - sea * uFar); }`);
    };
    const paint = mat.onBeforeCompile;      // the towns' cream by day (socal-blocks.js)
    mat.onBeforeCompile = (s, r) => { paint.call(mat, s, r); Object.assign(s.uniforms, townTone.uniforms); s.fragmentShader = s.fragmentShader.replace('varying vec2 vWxz;', 'varying vec2 vWxz;' + townTone.head); };
    mat.customProgramCacheKey = () => 'groundsocal24';
    moonlit(mat, dusk, moonRelief);
    const mesh = new T.Mesh(geo, mat);
    mesh.name = 'socal-ground'; mesh.renderOrder = 2; mesh.frustumCulled = false; mesh.visible = false;
    await warm?.(mesh, [map, ntex, core]);
    const tw = await tall, pieces = await cut; await breath();
    scene.add(mesh); mesh.visible = true;
    // the close-up stands on this mesh's own surface (its triangles, not the finer grid they were read from)
    const sx = (BOX.x1 - BOX.x0) / nx, sz = (BOX.z1 - BOX.z0) / nz, Y = (i, j) => pos[(j * (nx + 1) + i) * 3 + 1];
    build2 = { old: { basin: BASIN, day: core, night: null, nightNow: uCoreN, box: uCBox.value }, lower, under: (x, z) => {
      const u = (x - BOX.x0) / sx, v = (z - BOX.z0) / sz, i = Math.floor(u), j = Math.floor(v), s = u - i, t = v - j, b = Y(i + 1, j), c = Y(i, j + 1);
      return lower(s + t <= 1 ? Y(i, j) + (b - Y(i, j)) * s + (c - Y(i, j)) * t : Y(i + 1, j + 1) + (c - Y(i + 1, j + 1)) * (1 - s) + (b - Y(i + 1, j + 1)) * (1 - t), x, z);
    } };
    build2.sd = { under: build2.under, k: elevScale * RELIEF, day: core, night: uCoreN, box: uCBox.value, wide: map, bump: ntex, line: LINE, grid: { x0: BOX.x0, z0: BOX.z0, sx, sz, nx, nz } };
    sheet = { mesh, mat, uWideN, uCoreN, lit: false }; at = read; on.value = 1;
    setNight(night);
    onReady?.(tw); onDirty?.();
    // the cities' blocks stand on the finished sheet; without their file the painted city simply stays flat
    if (!pieces) return;
    await breath();
    const b = buildBlocks(pieces, (x, z) => Math.max(0.03, read(x, z)), { day: uCore, night: uCoreN, box: uCBox, wide: { value: map }, wideNight: uWideN, wideBox: box, basin });
    await warm?.(b.mesh, []); await warm?.(b.shade, []);
    scene.add(b.mesh, b.shade); b.show(); blocks = b; light(); onDirty?.();
  }

  const dayTint = new T.Color('#ffffff'), nightTint = new T.Color(1.22, 1.12, 1.20), wideNight = new T.Color(1.86, 1.76, 1.80), tmp = new T.Color();
  function light() {
    if (!sheet) return;
    townTone.set(seen, night);
    sheet.mat.color.copy(dayTint).lerp(tmp.copy(nightTint).lerp(wideNight, uFar.value), night);
    sheet.mat.emissiveIntensity = sheet.lit ? night * (0.95 + 1.3 * uFar.value) : 0;
    blocks?.update(seen, sheet.mat.color, sheet.mat.emissiveIntensity);
    city?.update(seen, sheet.mat.color, night * 0.95);
  }
  function setNight(n) {
    night = n; light();
    if (n > 0.02 && sheet && !nightAsked) {
      nightAsked = true;
      Promise.all([load(`wide-night${size}`), load(`night${size}`)]).then(([a, b]) => { sheet.uWideN.value = a; sheet.uCoreN.value = b; sheet.lit = true; light(); onDirty?.(); }).catch(() => {});
    }
  }
  function ask() {
    if (asked || typeof DecompressionStream === 'undefined') return;
    asked = true; build().catch(() => {});
  }
  async function askCity() {
    cityAsked = true;
    void load(`la-ridges${size}`).then(async (t) => { t.colorSpace = T.NoColorSpace; await warm?.(new T.Group(), [t]); ridge.map.value = t; ridge.since = performance.now(); onDirty?.(); }).catch(() => {});
    try {
      const { buildLaCity } = await import('./la-city.js?v=pass34-dec25');
      build2.old.night = sheet.uCoreN.value;      // the old lamp picture, if it is already here
      const c = await buildLaCity({ ...build2, k0: elevScale * RELIEF, show: closeShow, tall: tallShow, dusk, latLonToWorld, isPhone, maxAnisotropy, warm, onDirty });
      scene.add(c.group); city = c; citySince = performance.now(); c.start(); onClose?.({ box: c.box, ground: c.pinFoot }); onDirty?.();
      void askBasin();
    } catch (e) { console.warn('[la-city] the close-up did not load; the painted city stays', e); }
  }
  async function askSd() {
    sdAsked = true;
    try {
      const { buildSdCity } = await import('./sd-city.js?v=pass34-dec25');
      const c = await buildSdCity({ sheet: build2.sd, dusk, moon: moonRelief, latLonToWorld, isPhone, maxAnisotropy, warm, onDirty });
      scene.add(c.group); sd = c; c.start(() => { sdSince = performance.now(); window.__sdIn = c.counts; onDirty?.(); });
    } catch (e) { console.warn('[sd-city] the close-up did not load; the painted city stays', e); }
  }
  async function askBasin() {      // the surroundings come after the close-up, so the two never arrive in the same moment
    try {
      const { buildLaBasin } = await import('./la-basin.js?v=pass34-dec25');
      const b = await buildLaBasin({ under: build2.under, city, basin, dusk, isPhone, maxAnisotropy, warm, onDirty });
      scene.add(b.group); near2 = b; b.start(() => { nearSince = performance.now() + 600; }); onDirty?.();
    } catch (e) { console.warn('[la-basin] the surroundings did not load; the painted ones stay', e); }
  }
  function update(zoom, x, z, preset) {
    seen = zoom;
    if (!asked && (preset === 'socal' || (zoom > 3.6 && inside(x, z) > 0.02))) ask();
    if (!sheet) return;
    // fetched a little before it is needed: past zoom 15, with Los Angeles in or near the picture
    const { x: hx0, y: hz0, z: hx1, w: hz1 } = closeBox.value;
    if (!cityAsked && zoom > 15 && Math.hypot(Math.max(hx0 - x, 0, x - hx1), Math.max(hz0 - z, 0, z - hz1)) < 700 / zoom) void askCity();
    if (city) {
      const t = Math.min(1, (performance.now() - citySince) / 700), was = closeShow.value;
      closeShow.value = ease((zoom - 18) / 7) * ease(t); tallShow.value = ease((zoom - 30.5) / 4) * ease(t);
      if (t < 1 || was !== closeShow.value) onDirty?.();
    }
    basin.mend.value = ease((zoom - 13) / 7);
    if (ridge.since) { const t = ease((performance.now() - ridge.since) / 900); ridge.on.value = t * basin.mend.value; if (t < 1) onDirty?.(); }
    if (near2) {      // a phone's picture is about twice as coarse at the same zoom, less its finer screen
      const kmPerPx = Math.max(1260, 1080 * innerHeight / innerWidth) / innerHeight / zoom, t = ease((performance.now() - nearSince) / 900), was = basin.show.value;
      const z2 = 1.4 / kmPerPx * (isPhone ? 1.5 : 1); basin.show.value = ease((zoom - 19) / 9) * t; basin.set.value = basin.show.value * ease((z2 - 50) / 70);
      basin.wide.value = 1 - ease((z2 - 45) / 75); near2.update(z2, kmPerPx * (isPhone ? 0.7 : 1), zoom); if (t < 1 || was !== basin.show.value) onDirty?.();
    }
    {      // San Diego: fetched past zoom 11 with the city in or near the picture, takes over from 14 to 20
      const { x: bx, y: bz, z: bw, w: bh } = sdBox.value;
      if (!sdAsked && zoom > 11 && Math.hypot(Math.max(bx - x, 0, x - bx - 1 / bw), Math.max(bz - z, 0, z - bz - 1 / bh)) < 500 / zoom) void askSd();
      if (sd) {
        const kmPerPx = Math.max(1260, 1080 * innerHeight / innerWidth) / innerHeight / zoom, t = sdSince ? ease((performance.now() - sdSince) / 900) : 0, was = sdShow.value;
        sdShow.value = ease((zoom - 13) / 7) * t; sd.update(zoom, 1.4 / kmPerPx * (isPhone ? 1.5 : 1), kmPerPx * (isPhone ? 0.7 : 1), x, z); if (t < 1 || was !== sdShow.value) onDirty?.();
      }
    }
    uFar.value = 1 - ease((zoom - 1.5) / 2.3);
    near.value = zoom > 2.8 ? 1 : 0; sea.value = uFar.value < 0.01 ? 1 : 0;
    light();
  }
  return {
    patch, setNight, update, inside, ready: () => Boolean(sheet), farness: () => uFar.value,
    covers: (x, z) => Boolean(sheet) && inside(x, z) > 0.5,
    elev: (x, z) => {
      const f = at ? inside(x, z) : 0;
      if (f <= 0) return baseElev(x, z);
      return f >= 1 ? at(x, z) : at(x, z) * f + settled(baseElev(x, z), f) * (1 - f);
    },
  };
}
