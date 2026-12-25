// The Bay Area's towns as solid city blocks by day, with the code and the cream tones of Southern California's (socal-blocks.js).
// Baked by tools/cali/norcal-ground/bay_mass.py and tools/cali/socal-ground/blocks.py into ground/bay-land-blocks.bin.gz.
// Real (OpenStreetMap): the outlines between the main streets and freeways, parks, airfields and runways, what a block mostly holds, San
// Francisco's building heights, and the buildings of 20 m and more everywhere. Estimated: how much stands on every other block, from the
// satellite's built-up land, the home streets and the use. Town centres are lifted at their real places, in the order of their mapped tall
// buildings; on leafy hills (satellite tree cover) and at the edge of open hills pieces are left out, which ones by chance. Drawn for the view: the heights themselves, far taller than life.
// The Bay's houses, towers and lamps (bay-detail.js) work with them: by day in the wide view the small houses lie down, and the towers stand
// on their block. After dark, and on the way in, the blocks settle into the painted streets and the houses and lamps take over.
import { loadPieces, buildBlocks, blockTop } from './socal-blocks.js?v=pass30-dec25';
import { windowNight, bayTone } from './ground.js?v=pass30-dec25';

const ease = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
// Seen from twice as close as Los Angeles and with its towers standing free, so the blocks themselves stay lower.
const stand = (km) => 0.09 + 0.50 * ease(0.33, 0.68, km) + 0.73 * ease(0.55, 1.5, km);
const PORT = [-258.96, -256.54, -68.48, -65.38];      // the Port of Oakland has its own yards and cranes: x west to east, z north to south
export const bayRise = { value: 0 };                  // 0 lying flat, 1 standing
let bins = null;

export async function loadBayBlocks() {
  const got = await loadPieces('./ground/bay-land-blocks.bin.gz?v=pass30-dec25', stand).catch(() => null);
  const list = got?.filter((p) => { const x = (p.x0 + p.x1) / 2, z = (p.z0 + p.z1) / 2; return !(x > PORT[0] && x < PORT[1] && z > PORT[2] && z < PORT[3]); });
  bins = new Map();
  for (const p of list || []) for (let i = Math.floor(p.x0); i <= p.x1; i++) for (let j = Math.floor(p.z0); j <= p.z1; j++) { const k = i * 4096 + j; if (bins.has(k)) bins.get(k).push(p); else bins.set(k, [p]); }
  return list?.length ? list : null;
}
const topAt = (x, z) => { const near = bins?.get(Math.floor(x) * 4096 + Math.floor(z)); return near ? blockTop(x, z, near) : 0; };
const RING = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]];
// What a building needs to know: the lowest ground or roof under it, so it is never left hanging over a street, and whether blocks stand around it.
export function seat(x, z, half = 0.07) {
  if (!bins?.size) return [0, 0];
  let low = Infinity, near = 0;
  for (const [a, b] of RING) { low = Math.min(low, topAt(x + a * half, z + b * half)); if (!near && topAt(x + a * 0.17, z + b * 0.17) > 0.11) near = 1; }
  return [low, near];
}

export function buildBayBlocks(list, sheet) {
  const b = buildBlocks(list, sheet.surface, { day: sheet.day, night: sheet.night, box: sheet.box, wide: sheet.day, wideNight: sheet.night, wideBox: sheet.box }, {
    name: 'bay-blocks', key: 'bayblocks', corner: [-318, -152], edge: 0.8, lean: 0.8, grain: 0.10, shade: 0.17, leaf: 0.60, pale: (top, kind) => (kind === 2 ? 0.92 : kind === 3 ? 0.90 : 0.95 + 0.40 * ease(0.12, 0.55, top)), paint: { head: bayTone.head, body: '\n  px = bayCream(px, vXz);', uniforms: bayTone.uniforms },
    rise: (zoom) => ease(5, 9, zoom) * (1 - ease(21, 40, zoom)) * (1 - ease(0.2, 0.8, windowNight.value)), melt: (zoom) => Math.max(0.20, ease(20, 32, zoom)),
  });
  return { meshes: [b.shade, b.mesh], show: b.show, update(zoom) { b.update(zoom, sheet.color(), sheet.glow()); bayRise.value = b.mesh.visible ? b.rise() : 0; } };
}
