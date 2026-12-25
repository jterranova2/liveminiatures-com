/* Live Miniatures homepage: one model at a time on a round display stand, lit like a gallery piece.
   The model turns slowly on the stand (once about every 90 s; it pauses under the pointer, during a swipe or a
   change, and holds still for reduced motion). Click or tap the
   model or its stand to open that map. The models come from the #collection tiles in the page (name, kind,
   clock zone, badge, picture, words, link), so a new public tile shows up here with no change to this file.
   Arrows, dots, the list and the left/right keys change the model: on a computer it dissolves from the top down
   and the next forms from the bottom up. On a phone the stand and words are sized to fit
   one screen with room for the arrows at its sides, the model follows a sideways swipe and slides off as the next
   slides on, and on the first visit the arrows glow once. The room is a cool gray-blue: a soft beam of light from
   the spot, dust in the beam, and slow wisps of smoke that glow where they cross the beam and fade into the dark.
   It draws only while the stand is on screen and the tab is showing. If WebGL or this file fails, the page drops the `tt-on` class and
   shows the plain collection list instead. */
import * as THREE from './three-0.160.0.module.min.js';
import { buildMini } from './mini-4fb92f1e.js';

const root = document.documentElement;
const off = () => root.classList.remove('tt-on');
try { start(); } catch (e) { off(); }

function start() {
  const $ = id => document.getElementById(id);
  const tiles = [...document.querySelectorAll('#collection a.tile[data-key]')];
  if (!tiles.length) { off(); return; }
  const M = tiles.map(t => {
    const img = t.querySelector('img');
    const badge = t.querySelector('.live');
    const p = t.querySelector('.cap p');
    const go = t.querySelector('.go');
    return {
      name: t.dataset.name, short: t.dataset.short || t.dataset.name, kind: t.dataset.kind, tz: t.dataset.tz || null,
      badge: badge ? badge.textContent.trim() : '', sim: badge ? badge.classList.contains('sim') : false,
      img: img.getAttribute('src'), sun: ['sun', 'day', 'dusk', 'night'].map(k => img.dataset[k] ? ` data-${k}="${k === 'sun' ? img.dataset[k] : small(img.dataset[k])}"` : '').join(''), thumb: small(img.getAttribute('src')),
      w: +img.getAttribute('width') || 4, h: +img.getAttribute('height') || 3,
      desc: p ? p.textContent.trim() : '', href: t.href, go: go ? go.textContent.trim() : 'Open',
      mini: t.dataset.mini || null, live: t.dataset.live || null, ships: t.dataset.ships || null, planes: t.dataset.planes !== 'none'
    };
  });

  /* the phone list has its own small pictures: media/<name>-rail.webp, 288 by 180 */
  function small(u) { return u.replace(/(-640)?\.webp$/, '-rail.webp'); }
  const canvas = $('tt-c'), stage = $('tt-stage'), hall = $('hall'), info = $('tt-info');
  const phoneQ = matchMedia('(max-width:899px)');
  const coarse = matchMedia('(pointer:coarse)').matches;
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: false, powerPreference: 'high-performance'});
  } catch (e) { off(); return; }
  let cur = 0;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  $('tt-rail').innerHTML = M.map((m, i) => `<a href="${esc(m.href)}" class="tt-thumb" data-tt-map="${i}" aria-current="${i === 0}"><img src="${esc(m.thumb)}"${m.sun} alt="" width="168" height="105" decoding="async" loading="lazy"><span class="tt-n">${String(i + 1).padStart(2, '0')}</span><span>${esc(m.short)}</span></a>`).join('');
  $('tt-dots').innerHTML = `<button type="button" class="tt-pn" data-tt-step="-1" tabindex="-1" aria-hidden="true">‹</button>` +
    M.map((m, i) => `<button type="button" class="tt-d" data-tt-i="${i}" aria-label="Show ${esc(m.name)}" aria-current="${i === 0}"></button>`).join('') +
    `<button type="button" class="tt-pn" data-tt-step="1" tabindex="-1" aria-hidden="true">›</button>`;

  function clockText(m) {
    if (!m.tz) return '';
    try { return new Intl.DateTimeFormat('en-US', {timeZone: m.tz, hour: 'numeric', minute: '2-digit', timeZoneName: 'short'}).format(new Date()); } catch (e) { return ''; }
  }
  const hint = () => phoneQ.matches ? (coarse ? 'swipe for more · tap to step inside' : 'drag for more · click to step inside')
    : (coarse ? 'tap the model to step inside' : 'click the model to step inside');
  const countText = i => `${i + 1} / ${M.length} · ${hint()}`;
  function fill(i) {
    const m = M[i];
    $('tt-kind').textContent = m.kind;
    $('tt-badge').textContent = m.badge;
    $('tt-badge').hidden = !m.badge;
    $('tt-badge').classList.toggle('sim', m.sim);
    $('tt-clock').textContent = clockText(m);
    $('tt-name').textContent = m.name;
    $('tt-desc').textContent = m.desc;
    $('tt-go').href = m.href;
    $('tt-go').firstChild.textContent = m.go + ' ';
    $('tt-count').textContent = countText(i);
    /* on a phone the current model leaves the list: keep the keyboard's place */
    const at = document.activeElement; if (phoneQ.matches && at && at.dataset && at.dataset.ttMap === String(i)) $('tt-go').focus({preventScroll: true});
    hall.querySelectorAll('[data-tt-i],[data-tt-map]').forEach(b => b.setAttribute('aria-current', String(Number(b.dataset.ttI ?? b.dataset.ttMap) === i)));
  }
  const say = i => { const o = $('tt-say'); if (o) o.textContent = `${M[i].name}, ${i + 1} of ${M.length}`; };
  fill(0);
  setInterval(() => { $('tt-clock').textContent = clockText(M[cur]); }, 30000);

  /* renderer and room */
  renderer.setPixelRatio(Math.min(devicePixelRatio, phoneQ.matches ? 2 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.localClippingEnabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const BG = 0x040506;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.FogExp2(BG, 0.06);
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);

  /* soft reflections: a dark room with one big warm softbox overhead and two dim ones at the sides */
  function reflections() {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = new THREE.Scene();
    env.background = new THREE.Color(0x050302);
    const box = (w, h, c, k, x, y, z) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide}));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m);
    };
    box(5, 5, 0xffe4c2, 5, 0, 7, 1.5);
    box(3, 4, 0xffd2a4, 1.2, -6, 2.5, 4);
    box(2.5, 4, 0xffc18a, 1.4, 6, 3, -4);
    /* long thin strips: in a glossy finish they show up as the clean reflections that read as "polished" */
    box(.35, 7, 0xfff1de, 3, -3.2, 4, 3.2);
    box(.3, 6, 0xe8eeff, 1.8, 4.2, 3.5, 2.2);
    box(8, .3, 0xffe7cc, 1.6, 0, 5.5, -4);
    scene.environment = pmrem.fromScene(env, 0.03).texture;
    pmrem.dispose();
  }
  reflections();
  /* the browser can take the graphics away (a sleeping phone, a driver restart): redraw when they come back, and
     if they don't within a few seconds of looking, show the plain list */
  let lostT = 0;
  const lostWait = () => { clearTimeout(lostT); lostT = setTimeout(() => { if (document.hidden) lostWait(); else off(); }, 5000); };
  canvas.addEventListener('webglcontextlost', lostWait);
  canvas.addEventListener('webglcontextrestored', () => { clearTimeout(lostT); reflections(); dirty = true; wake(); });

  /* the lights: a gallery spot on the model, a low warm fill, a rim from behind. Mood light (Justin, Dec 6: the
     models looked washed out): the fill is low and the spot is a tighter pool raking in from the front left, so the
     model is brightest in the middle, falls off toward the rim, and its buildings throw real shadows. */
  scene.add(new THREE.HemisphereLight(0xffe9d2, 0x0e0704, 0.11));
  const fillL = new THREE.DirectionalLight(0xffd9b4, 0.16); fillL.position.set(-4, 2.4, 6); scene.add(fillL);
  /* a low warm key on the front of the table, so the walnut and the brass edge catch light */
  const wash = new THREE.SpotLight(0xffcf9c, 34, 0, .42, .9, 2); wash.position.set(-1.2, 1.9, 5.2); wash.target.position.set(0, .55, 0); scene.add(wash, wash.target);
  const rim = new THREE.DirectionalLight(0xffbe82, 0.9); rim.position.set(2.5, 4.5, -6); scene.add(rim);
  /* a cool rim from behind on the other side: it outlines the stand against the room */
  const rimC = new THREE.SpotLight(0xa9bfe6, 40, 0, .24, 1, 2); rimC.position.set(-3.4, 3.2, -4.6); rimC.target.position.set(0, .7, 0); scene.add(rimC, rimC.target);
  const spot = new THREE.SpotLight(0xfff0dc, 150, 0, 0.18, 0.85, 2);
  spot.position.set(-1.5, 6.2, 2.3); spot.target.position.set(0, 0.95, 0);
  spot.castShadow = true; spot.shadow.mapSize.set(phoneQ.matches ? 1024 : 2048, phoneQ.matches ? 1024 : 2048);
  spot.shadow.bias = -0.0003; spot.shadow.normalBias = 0.01; spot.shadow.radius = 5;
  scene.add(spot, spot.target);

  /* procedural textures: walnut grain for the column, soft round pools of light */
  /* real-looking wood, drawn once: growth rings bent by slow noise (the figure), fine fibre streaks, and open pores.
     It returns a color map, a roughness map (pores are duller than the lacquered wood) and a normal map (pores and
     late-wood bands sit a hair lower), all tiling around the turned column. */
  function woodData(W, H, o) { /* pure sums, no page or three.js in here: it runs in a worker */
    let sd = o.seed; const rr = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    const G = new Float32Array(4096); for (let i = 0; i < 4096; i++) G[i] = rr();
    const hs = (i, j) => G[((j & 63) * 64 + (i & 63)) & 4095];
    /* value noise that repeats every P cells across, so the map wraps round the column with no seam */
    const vn = (x, y, P) => {
      const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
      const i0 = ((xi % P) + P) % P, i1 = (i0 + 1) % P;
      const a = hs(i0, yi), b = hs(i1, yi), c = hs(i0, yi + 1), d = hs(i1, yi + 1);
      return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
    };
    const fb = (x, y, P) => { let t = 0, w = .5; for (let k = 0; k < 4; k++) { t += w * vn(x, y, P); x *= 2; y *= 2; P *= 2; w *= .5; } return t; };
    const col = new Uint8ClampedArray(W * H * 4), rgh = new Uint8ClampedArray(W * H * 4), hgt = new Float32Array(W * H);
    const [lr, lg, lb] = o.light, [dr, dg, db] = o.dark;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const u = x / W, v = y / H;
      const w = fb(u * 4, v * 1.6, 4), ring = u * o.rings + (w - .5) * o.warp + (vn(u * 24, v * 3, 24) - .5) * .35;
      const t = ring - Math.floor(ring), late = Math.max(0, Math.min(1, (t - .55) / .35)) ** 1.5 * (t < .97 ? 1 : (1 - t) / .03);
      const fib = vn(u * 260, v * 5, 260) - .5, pore = Math.max(0, vn(u * 520, v * 34, 520) - .8) * 5;
      const m = late * .6, sh = (1 + fib * .22) * (1 - pore * .38) * (.94 + (w - .5) * .25);
      const i = (y * W + x) * 4;
      col[i] = (lr + (dr - lr) * m) * sh; col[i + 1] = (lg + (dg - lg) * m) * sh; col[i + 2] = (lb + (db - lb) * m) * sh; col[i + 3] = 255;
      const r = 255 * Math.min(1, .2 + pore * .55 + late * .06); rgh[i] = rgh[i + 1] = rgh[i + 2] = r; rgh[i + 3] = 255;
      hgt[y * W + x] = -late * .5 - pore * .9 + fib * .25;
    }
    const nrm = new Uint8ClampedArray(W * H * 4), hA = (x, y) => hgt[Math.min(H - 1, Math.max(0, y)) * W + ((x % W) + W) % W];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const dx = (hA(x + 1, y) - hA(x - 1, y)) * 1.4, dy = (hA(x, y + 1) - hA(x, y - 1)) * 1.4, l = Math.hypot(dx, dy, 1), i = (y * W + x) * 4;
      nrm[i] = (-dx / l * .5 + .5) * 255; nrm[i + 1] = (dy / l * .5 + .5) * 255; nrm[i + 2] = (1 / l * .5 + .5) * 255; nrm[i + 3] = 255;
    }
    return [col, rgh, nrm];
  }
  /* about a second of sums per table, so a worker does them while the page stays responsive and the model loads. The
     textures are handed out blank and filled when the answer comes; the stand isn't shown before that (woods). */
  const woods = [];
  function wood(W, H, o) {
    const cs = [];
    const tex = srgb => {
      const c = document.createElement('canvas'); c.width = W; c.height = H; cs.push(c);
      const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(o.rx, o.ry); t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t;
    };
    const out = {map: tex(true), roughnessMap: tex(), normalMap: tex()};
    woods.push(new Promise((yes, no) => {
      const url = URL.createObjectURL(new Blob([`onmessage = e => { const r = (${woodData})(...e.data); postMessage(r, r.map(a => a.buffer)); }`], {type: 'text/javascript'}));
      const w = new Worker(url), end = () => { w.terminate(); URL.revokeObjectURL(url); };
      w.onmessage = e => { end(); yes(e.data); }; w.onerror = e => { end(); no(e); };
      w.postMessage([W, H, o]); setTimeout(() => { end(); no(Error('slow')); }, 8000);
    }).catch(() => woodData(W, H, o)).then(d => {
      cs.forEach((c, i) => c.getContext('2d').putImageData(new ImageData(d[i], W, H), 0, 0));
      for (const t of Object.values(out)) t.needsUpdate = true;
      dirty = true; wake();
    }));
    return out;
  }
  function pool(inner, outer) {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    r.addColorStop(0, `rgba(255,255,255,${inner})`); r.addColorStop(.45, `rgba(255,255,255,${inner * .45})`); r.addColorStop(1, `rgba(255,255,255,${outer})`);
    g.fillStyle = r; g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }

  /* the stand: a pedestal table. An ebony foot, a turned walnut column, and a round ebony top with a brass
     edge and a dark velvet inset that the model sits on. */
  /* both woods keep their old colors, now with figure and pores under a deep, hard lacquer: a glassy clear coat
     that mirrors the room's softboxes as clean streaks over a satin wood underneath */
  const WQ = phoneQ.matches ? .75 : 1;
  const ebW = wood(Math.round(1024 * WQ), Math.round(512 * WQ), {seed: 5, light: [36, 18, 10], dark: [17, 8, 4], rings: 6, warp: 4, rx: 2, ry: 1});
  const waW = wood(Math.round(1024 * WQ), Math.round(512 * WQ), {seed: 9, light: [100, 46, 21], dark: [54, 23, 10], rings: 6, warp: 4, rx: 2, ry: 1});
  const ebony = new THREE.MeshPhysicalMaterial({...ebW, color: 0xffffff, roughness: .5, normalScale: new THREE.Vector2(.35, .35),
    clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 1.1});
  const walnut = new THREE.MeshPhysicalMaterial({...waW, color: 0xffffff, roughness: .45, normalScale: new THREE.Vector2(.4, .4),
    clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: .5});
  const brass = new THREE.MeshStandardMaterial({color: 0xc9a46a, roughness: .3, metalness: 1, envMapIntensity: 1.1});
  /* the top the model sits on: dark oxblood leather, like an old writing desk. Satin, not glossy (a mirror finish
     would throw glare across the model, which is why museum model tables are matte), with a fine grain, a darker
     edge, and a thin gold-tooled line just inside the brass rim. Drawn on the disc's own UVs (centre at .5, .5). */
  const leather = (() => {
    const N = Math.round(1024 * WQ), c = document.createElement('canvas'); c.width = c.height = N;
    const x = c.getContext('2d'), h = N / 2;
    const gr = x.createRadialGradient(h, h, 0, h, h, h);
    gr.addColorStop(0, '#2a1410'); gr.addColorStop(.7, '#22100c'); gr.addColorStop(1, '#140907');
    x.fillStyle = gr; x.fillRect(0, 0, N, N);
    /* the grain: many small soft flecks, a little lighter and darker */
    const b = document.createElement('canvas'); b.width = b.height = N; const y = b.getContext('2d');
    y.fillStyle = '#808080'; y.fillRect(0, 0, N, N);
    let sd = 7; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < N * N / 9; i++) {
      const px = r() * N, py = r() * N, v = r(), sz = 1 + r() * 2.2;
      y.fillStyle = v < .5 ? 'rgba(0,0,0,.22)' : 'rgba(255,255,255,.16)'; y.fillRect(px, py, sz, sz);
      if (i % 4 === 0) { x.fillStyle = v < .5 ? 'rgba(0,0,0,.08)' : 'rgba(120,60,40,.06)'; x.fillRect(px, py, sz, sz); }
    }
    /* the tooled border: a fine gold line with a hairline inside it */
    x.strokeStyle = 'rgba(196,152,90,.8)'; x.lineWidth = N * .0032; x.beginPath(); x.arc(h, h, h * .955, 0, Math.PI * 2); x.stroke();
    x.strokeStyle = 'rgba(196,152,90,.45)'; x.lineWidth = N * .0014; x.beginPath(); x.arc(h, h, h * .935, 0, Math.PI * 2); x.stroke();
    y.strokeStyle = '#000'; y.lineWidth = N * .004; y.beginPath(); y.arc(h, h, h * .955, 0, Math.PI * 2); y.stroke();
    const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
    const bump = new THREE.CanvasTexture(b);
    return new THREE.MeshPhysicalMaterial({map, bumpMap: bump, bumpScale: .8, roughness: .58, clearcoat: .3, clearcoatRoughness: .42,
      sheen: .4, sheenRoughness: .5, sheenColor: new THREE.Color(0x5a3426), envMapIntensity: .45});
  })();
  const velvet = leather;
  /* a matte floor: a glossy one mirrored the rim lights as wide gray patches beside the stand */
  const floorM = new THREE.MeshStandardMaterial({color: 0x0e0b09, roughness: .85, envMapIntensity: .25});
  /* the table keeps its warm lights, but the floor reads cool: its light is turned gray-blue before the fog */
  floorM.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>',
    '#include <opaque_fragment>\n  gl_FragColor.rgb = dot(gl_FragColor.rgb, vec3(.2126, .7152, .0722)) * vec3(.82, 1., 1.49);'); };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), floorM);
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 5.6), new THREE.MeshBasicMaterial({map: pool(.6, 0), color: 0x2a2219, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false}));
  glow.scale.setScalar(.8); glow.rotation.x = -Math.PI / 2; glow.position.y = .003; scene.add(glow);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 9), new THREE.MeshBasicMaterial({map: pool(.42, 0), color: 0x1c232e, transparent: true, depthWrite: false, fog: false}));
  back.position.set(0, 2.2, -7); scene.add(back);
  /* a dark contact shadow where the foot meets the floor */
  const ao = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2), new THREE.MeshBasicMaterial({map: pool(1, 0), color: 0x000000, transparent: true, opacity: .6, depthWrite: false}));
  ao.rotation.x = -Math.PI / 2; ao.position.y = .004; scene.add(ao);

  const standParts = [];
  const add = (geo, mat, y, parent = scene) => { const o = new THREE.Mesh(geo, mat); o.position.y = y; o.castShadow = o.receiveShadow = true; parent.add(o); standParts.push(o); return o; };
  const TOP = .9;
  add(new THREE.CylinderGeometry(.86, .92, .07, 96), ebony, .035);
  add(new THREE.TorusGeometry(.865, .012, 12, 128), brass, .07).rotation.x = Math.PI / 2;
  /* the column's profile, bottom to top: a wide foot, a slim waist, a flared collar under the top */
  const prof = [[.0, .07], [.6, .07], [.6, .1], [.5, .14], [.4, .22], [.33, .36], [.3, .5], [.31, .62], [.36, .72], [.46, .79], [.5, .815], [.0, .815]]
    .map(([r, y]) => new THREE.Vector2(r, y));
  add(new THREE.LatheGeometry(prof, 96), walnut, 0);
  add(new THREE.CylinderGeometry(1.24, 1.2, .07, 128), ebony, TOP - .05);
  add(new THREE.TorusGeometry(1.24, .016, 12, 160), brass, TOP - .015).rotation.x = Math.PI / 2;
  const holder = new THREE.Group(); holder.position.y = TOP; scene.add(holder);
  add(new THREE.CylinderGeometry(1.16, 1.16, .012, 128), velvet, -.009, holder);

  /* The glass dome (Justin Dec 6; live Dec 6, ?dome=0 turns it off): a glass dome over the stand. The glass only adds light (a thin rim where it
     turns away, one soft window streak, a glow at the crown by day), so it never greys or hazes the model under it.
     By day the light seems to come from the crown; at night the crown goes dark and the model's own lights carry it.
     The weather is the model's own (rain, snow, fog, cloud shadows); the glass follows it: under cloud the crown
     dims and the room's spot softens, so the light inside goes flat the way it does outside. Diving into a map,
     the glass fades away. */
  const dome = new URLSearchParams(location.search).get('dome') !== '0' ? (() => {
    const R = 1.17, H = .66, y0 = TOP - .004;
    const grp = new THREE.Group(); grp.position.y = y0; scene.add(grp);
    const geo = new THREE.SphereGeometry(1, 96, 48, 0, Math.PI * 2, 0, Math.PI / 2); geo.scale(R, H, R);
    const U = {uOp: {value: 1}, uDay: {value: 1}};
    const glass = new THREE.Mesh(geo, new THREE.ShaderMaterial({uniforms: U, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false,
      vertexShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vP = position; vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - wp.xyz); gl_Position = projectionMatrix * viewMatrix * wp; }',
      fragmentShader: 'uniform float uOp, uDay; varying vec3 vN; varying vec3 vV; varying vec3 vP;\n' +
        'void main(){ vec3 n = normalize(vN) * (gl_FrontFacing ? 1.0 : -1.0); float h = vP.y / ' + H.toFixed(3) + ';\n' +
        ' float f = pow(1.0 - abs(dot(n, normalize(vV))), 3.0) * (gl_FrontFacing ? 1.0 : .45);\n' +
        ' float a = atan(vP.z, vP.x); float s = smoothstep(.09, .0, abs(a - 2.25)) * smoothstep(.12, .5, h) * smoothstep(.95, .7, h);\n' +
        ' float crown = smoothstep(.72, 1.0, h) * uDay;\n' +
        ' vec3 c = vec3(.82, .88, 1.0) * (f * .5 + s * .16) + vec3(1.0, .95, .85) * crown * .16;\n' +
        ' gl_FragColor = vec4(c * uOp, 1.0); }'}));
    glass.renderOrder = 5; glass.raycast = () => {}; grp.add(glass);
    const foot = new THREE.Mesh(new THREE.TorusGeometry(R, .011, 10, 160), brass); foot.rotation.x = Math.PI / 2; foot.position.y = .006; foot.raycast = () => {}; grp.add(foot);
    /* the crown's light: a soft spot pointing down from the top of the glass */
    const crown = new THREE.SpotLight(0xfff1dc, 0, 0, .95, .9, 2); crown.position.set(0, y0 + H - .03, 0); crown.target.position.set(0, y0, 0); scene.add(crown, crown.target);
    const spot0 = spot.intensity, ease01 = v => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); };
    let wet = 1;
    return {
      R, H, y0,
      /* alt: the sun's height at the model on the stand; w: its weather ({cover, rain, snow, fog, storm}, 0 to 1) */
      step(dt, alt, fade, w) {
        const day = ease01((alt + 3) / 9);
        const to = w ? 1 - .4 * ease01((w.cover - .3) / .7) - .2 * Math.max(w.rain, w.snow) - .15 * w.fog - .15 * w.storm : 1;
        wet += (to - wet) * Math.min(1, dt * 2);   /* eases across a model change instead of jumping */
        U.uDay.value = day * wet; U.uOp.value = fade;
        crown.intensity = 2.2 * day * wet * fade; spot.intensity = spot0 * (1 - .35 * day * fade) * (.75 + .25 * wet);
      }
    };
  })() : null;

  /* atmosphere: a soft beam from the spot (drawn only behind the stand so the map stays sharp), dust in the beam,
     and slow smoke (below). */
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const NZ = new Float32Array(256 * 256); for (let i = 0; i < NZ.length; i++) NZ[i] = rnd();
  const sm = t => t * t * (3 - 2 * t);
  function noise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y), fx = sm(x - xi), fy = sm(y - yi);
    const a = NZ[(yi & 255) * 256 + (xi & 255)], b = NZ[(yi & 255) * 256 + ((xi + 1) & 255)];
    const c = NZ[((yi + 1) & 255) * 256 + (xi & 255)], d = NZ[((yi + 1) & 255) * 256 + ((xi + 1) & 255)];
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  }
  const fbm = (x, y) => { let s = 0, a = .5, f = 1; for (let i = 0; i < 5; i++) { s += a * noise(x * f, y * f); a *= .5; f *= 2.03; } return s; };
  const BEAM = new THREE.Color(0xe6eeff);
  {
    const from = spot.position.clone(), dir = spot.target.position.clone().sub(from).normalize();
    const len = from.y / -dir.y, to = from.clone().addScaledVector(dir, len), r = len * Math.tan(.21);
    const beam = new THREE.Mesh(new THREE.ConeGeometry(r, len, 96, 1, true), new THREE.ShaderMaterial({
      uniforms: {c: {value: BEAM}, k: {value: .2}, top: {value: from.y}},
      vertexShader: 'varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vY = w.y; vec4 m = viewMatrix * w; vV = -m.xyz; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * m; }',
      fragmentShader: 'uniform vec3 c; uniform float k, top; varying vec3 vN; varying vec3 vV; varying float vY; void main(){ float f = pow(abs(dot(normalize(vN), normalize(vV))), 2.2); float h = smoothstep(0., 1.4, vY) * (1. - smoothstep(top - 2.4, top - .2, vY)); gl_FragColor = vec4(c * k * f * h, 1.); }',
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.BackSide
    }));
    beam.position.copy(from).add(to).multiplyScalar(.5);
    beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), from.clone().sub(to).normalize());
    beam.renderOrder = 2; scene.add(beam);
    const c = document.createElement('canvas'); c.width = c.height = 32;
    const g = c.getContext('2d'), rg = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(.4, 'rgba(255,255,255,.35)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = rg; g.fillRect(0, 0, 32, 32);
    const n = 140, pos = new Float32Array(n * 3), tgt = spot.target.position;
    for (let i = 0; i < n; i++) {
      const t = .12 + rnd() * .72, rr = Math.sqrt(rnd()) * t * 5.83 * Math.tan(.2), a = rnd() * 6.28;
      pos[i * 3] = from.x + (tgt.x - from.x) * t + Math.cos(a) * rr; pos[i * 3 + 1] = from.y + (tgt.y - from.y) * t; pos[i * 3 + 2] = from.z + (tgt.z - from.z) * t + Math.sin(a) * rr;
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    scene.add(new THREE.Points(geo, new THREE.PointsMaterial({map: new THREE.CanvasTexture(c), color: BEAM, size: .035, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending})));
  }
  /* the smoke: two or three thin layers set behind the stand, square to the camera. Each draws slow, curling noise
     that rises a little over time, brightest just behind the stand where the light catches it and fading out at the
     sides (sooner on the left, where the words are), the floor and the top. Nothing sits in front of the model. */
  const haze = [];
  const SMOKE_FS = `uniform float t, a, z, vh; uniform vec3 cd, cl; varying vec3 vW; varying vec2 vL;
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float s = 0., w = .5; for (int i = 0; i < 5; i++) { s += w * n(p); p = p * 2.03 + 17.1; w *= .5; } return s; }
void main() {
  vec2 p = vL * vec2(.3, .5) + vec2(z * 1.7, -t * .045);
  vec2 q = vec2(fbm(p + t * .018), fbm(p + vec2(5.2, 1.3) - t * .014));
  float d = smoothstep(.36, .88, fbm(p + 1.9 * q));
  float m = smoothstep(-6.2, -2.6, vL.x) * (1. - smoothstep(3.2, 7.4, vL.x)) * smoothstep(0., 1.4, vW.y) * (1. - smoothstep(.1, 2.3, vL.y));
  float lit = 1. - smoothstep(0., 4.6, length((vL - vec2(.6, -.9)) * vec2(.55, 1.)));
  m *= 1. - smoothstep(.7, .97, gl_FragCoord.y / vh); /* fade out before the top edge of the canvas */
  gl_FragColor = vec4(mix(cd, cl, lit * .85), d * m * a * (.55 + .5 * lit));
  #include <colorspace_fragment>
}`;
  const layer = (z, a) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(16, 7), new THREE.ShaderMaterial({
      uniforms: {t: {value: 0}, a: {value: a}, z: {value: z}, vh: {value: 1}, cd: {value: new THREE.Color(0x4a5466)}, cl: {value: new THREE.Color(0xc9d3e6)}},
      vertexShader: 'varying vec3 vW; varying vec2 vL; void main(){ vL = position.xy; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: SMOKE_FS, transparent: true, depthWrite: false, fog: false
    }));
    m.userData.d = -z; m.renderOrder = 1; scene.add(m); haze.push(m);
  };
  layer(-1.9, .5); layer(-3.3, .42); if (!phoneQ.matches) layer(-4.8, .34);
  const SMOKE_AT = new THREE.Vector3(0, 1.6, 0), look = new THREE.Vector3();
  /* keep the layers upright, turned to face the camera, straight behind the stand */
  function placeSmoke() {
    look.copy(SMOKE_AT).sub(camera.position); look.y = 0; look.normalize();
    const yaw = Math.atan2(-look.x, -look.z), vh = renderer.getContext().drawingBufferHeight;
    for (const m of haze) { m.material.uniforms.vh.value = vh; m.rotation.set(0, yaw, 0); m.position.copy(SMOKE_AT).addScaledVector(look, m.userData.d); }
  }
  let smokeT = 0;
  function smoke(dt) { smokeT += dt; for (const m of haze) m.material.uniforms.t.value = smokeT; }
  smoke(0);

  /* each model: a stone-gray base with its picture on top, drawn unlit so it keeps its own contrast */
  const loader = new THREE.TextureLoader();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  /* everything on a model is cut off at the velvet, so a model sinks into the table instead of poking through it */
  /* and a second cut, kept far overhead except while models change: it sweeps down through the old model and back
     up through the next (Justin, Dec 6: it melts away from the top down and forms again from the bottom up). Its edge
     runs out like sand (Justin, Dec 6), not a clean slice or blocky pixels: within a band under the cut each fine grain
     drops out at its own height, the grains a little clumped, so the model thins out and is gone. */
  const TOP_Y = .9 - .004, OPEN = 100, GRAIN = .18;
  const CLIP = [new THREE.Plane(new THREE.Vector3(0, 1, 0), -TOP_Y), new THREE.Plane(new THREE.Vector3(0, -1, 0), OPEN)];
  /* the sand (Justin, Dec 6: smoother): soft 3D noise at three sizes, fixed to the model (its view-space position;
     the stand and camera hold still while models change), so each grain keeps its place as the cut passes. The old
     grain was per screen pixel, so it shimmered and stepped. Clumps about 3 cm on the model, finer sand round them. */
  THREE.ShaderChunk.clipping_planes_pars_fragment = THREE.ShaderChunk.clipping_planes_pars_fragment
    .replace('varying vec3 vClipPosition;', 'varying vec3 vClipPosition;\n'
      + '\tfloat lmH3( vec3 p ) { return fract( sin( dot( p, vec3( 127.1, 311.7, 74.7 ) ) ) * 43758.5453 ); }\n'
      + '\tfloat lmN3( vec3 p ) { vec3 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );\n'
      + '\t\treturn mix( mix( mix( lmH3( i ), lmH3( i + vec3( 1., 0., 0. ) ), f.x ), mix( lmH3( i + vec3( 0., 1., 0. ) ), lmH3( i + vec3( 1., 1., 0. ) ), f.x ), f.y ),\n'
      + '\t\t\tmix( mix( lmH3( i + vec3( 0., 0., 1. ) ), lmH3( i + vec3( 1., 0., 1. ) ), f.x ), mix( lmH3( i + vec3( 0., 1., 1. ) ), lmH3( i + vec3( 1., 1., 1. ) ), f.x ), f.y ), f.z ); }\n'
      + '\tfloat lmSand( vec3 p ) { float g = .58 * lmN3( p * 30. ) + .3 * lmN3( p * 78. + 7.3 ) + .12 * lmN3( p * 190. + 3.1 ); return clamp( ( g - .2 ) / .6, 0., 1. ); }');
  THREE.ShaderChunk.clipping_planes_fragment = THREE.ShaderChunk.clipping_planes_fragment
    .replace('vec4 plane;', 'vec4 plane; float lmGrain = lmSand( vClipPosition );')
    .replace('if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;',
      'if ( dot( vClipPosition, plane.xyz ) > plane.w - ( UNROLLED_LOOP_INDEX == 1 ? ' + GRAIN.toFixed(3) + ' * lmGrain : 0.0 ) ) discard;');
  const stone = new THREE.MeshStandardMaterial({color: 0x77726b, roughness: .75, envMapIntensity: .5, clippingPlanes: CLIP, clipShadows: true});
  const stoneTop = new THREE.MeshStandardMaterial({color: 0xbcb5a9, roughness: .65, envMapIntensity: .5, clippingPlanes: CLIP, clipShadows: true});
  const reveal = new THREE.MeshStandardMaterial({color: 0x1b1916, roughness: .8, envMapIntensity: .3, clippingPlanes: CLIP, clipShadows: true});
  let dirty = true;
  const BASE_Y = -.003;
  /* the glow a model gets when it is pointed at: soft warm light on the velvet hugging its edges, kept inside
     the velvet's circle so none of it spills past the table */
  function auraFor(W, D) {
    const P = .3, cw = 512, k = cw / (W + 2 * P), ch = Math.round((D + 2 * P) * k);
    const c = document.createElement('canvas'); c.width = cw; c.height = ch;
    const x = c.getContext('2d');
    x.beginPath(); x.arc(cw / 2, ch / 2, 1.15 * k, 0, Math.PI * 2); x.clip();
    x.shadowColor = '#fff'; x.shadowBlur = P * k * .5; x.fillStyle = '#fff';
    x.beginPath(); x.roundRect ? x.roundRect(P * k, P * k, W * k, D * k, .025 * k) : x.rect(P * k, P * k, W * k, D * k); x.fill(); x.fill();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(W + 2 * P, D + 2 * P), new THREE.MeshBasicMaterial({map: t, color: 0xffc57a, transparent: true,
      opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false}));
    m.rotation.x = -Math.PI / 2; m.position.y = .0015; m.visible = false; m.raycast = () => {}; return m;
  }
  /* light a model up by v (0 to 1): the aura on the velvet, and its own colors a touch brighter */
  function shine(b, v) {
    const a = b.userData.aura; if (a) { a.visible = v > .005; a.material.opacity = v * .7; }
    for (const [mat, key, base] of b.userData.lit || []) {
      if (key === 'color') mat.color.setScalar(base * (1 + v * .1)); else mat[key] = base + v * .14;
    }
  }
  const blocks = M.map(m => {
    const g = new THREE.Group();
    const aspect = m.h / m.w, W = aspect < .62 ? 1.86 : 1.74, D = W * aspect;
    /* an object, not a print: a dark foot set in from the edges (so the plinth sits just off the velvet with a
       shadow line under it), a deeper stone plinth, a dark reveal, then the picture slab. The picture stays unlit
       so it keeps its own contrast. */
    const foot = new THREE.Mesh(new THREE.BoxGeometry(W - .16, .024, D - .16), reveal);
    foot.position.y = .012; foot.castShadow = foot.receiveShadow = true; g.add(foot);
    const base = new THREE.Mesh(new THREE.BoxGeometry(W + .07, .1, D + .07), [stone, stone, stoneTop, stone, stone, stone]);
    base.position.y = .074; base.castShadow = base.receiveShadow = true; g.add(base);
    const gap = new THREE.Mesh(new THREE.BoxGeometry(W - .02, .012, D - .02), reveal);
    gap.position.y = .13; gap.castShadow = gap.receiveShadow = true; g.add(gap);
    const topMat = new THREE.MeshBasicMaterial({color: 0xffffff, toneMapped: false, clippingPlanes: CLIP});
    const top = new THREE.Mesh(new THREE.BoxGeometry(W, .016, D), [stone, stone, stoneTop, stone, stone, stone]); /* plain stone until its picture is here */
    top.position.y = .144; top.castShadow = top.receiveShadow = true; g.add(top);
    g.position.y = BASE_Y; g.visible = false; holder.add(g);
    g.userData.flat = [base, gap, top];
    g.userData.aura = auraFor(W + .07, D + .07); g.add(g.userData.aura);
    g.userData.lit = [[topMat, 'color', 1]]; g.userData.pic = topMat; g.userData.top = top;
    return g;
  });
  blocks[0].visible = true;
  function flatPic(i) {
    const b = blocks[i], mat = b.userData.pic; if (b.userData.asked || (minis[i] && minis[i] !== 'loading')) return;
    b.userData.asked = true;
    loader.load(M[i].img, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso; mat.map = t; mat.needsUpdate = true; b.userData.top.material[2] = mat; dirty = true; wake(); }, undefined, () => { b.userData.asked = false; });
  }
  /* the 3D models: where a tile names a baked model (data-mini), the flat picture is swapped for a small 3D
     version of the map on a thin board, with its ground, water, buildings and moving pieces. The one on the stand loads first. */
  const minis = M.map(() => null), tries = M.map(() => 0);
  addEventListener('online', () => { flatPic(cur); loadMini(cur); });
  /* each model is lit by the sun at its own place, now: day, dusk or night (Justin, Dec 6: "just be real").
     ?sun=<degrees> holds every model at that sun height, for checking. */
  const SUN_FIX = (() => { const v = new URLSearchParams(location.search).get('sun'); return v != null && isFinite(+v) ? +v : null; })();
  const sunAt = (o, ms = Date.now()) => {
    if (SUN_FIX != null) return SUN_FIX;
    const R = Math.PI / 180, d = ms / 864e5 - 10957.5, g = (357.529 + .98560028 * d) * R, q = 280.459 + .98564736 * d;
    const L = (q + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * R, e = (23.439 - 3.6e-7 * d) * R;
    const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), dec = Math.asin(Math.sin(e) * Math.sin(L));
    const h = (280.46061837 + 360.98564736629 * d + o.lon) * R - ra;
    return Math.asin(Math.sin(o.lat * R) * Math.sin(dec) + Math.cos(o.lat * R) * Math.cos(dec) * Math.cos(h)) / R;
  };
  setInterval(() => { let ch = false; for (const mm of minis) if (mm && mm.sky && mm.origin && mm.sky(sunAt(mm.origin))) ch = true; if (ch) { dirty = true; wake(); } }, 20000);
  /* and by the weather there, now: Open-Meteo's current conditions (free, no key, the same service the SF map uses),
     asked once per model when it loads and every 15 minutes after. If it doesn't answer, the model stays clear.
     ?wx=clear|cloudy|overcast|wind|rain|storm|snow|fog holds every model in that weather, for checking. */
  const WX_FIX = {clear: {}, cloudy: {cover: 55, wind: 4, dir: 250}, overcast: {code: 3, cover: 100, wind: 5, dir: 200}, wind: {cover: 30, wind: 14, dir: 290},
    rain: {code: 63, cover: 100, wind: 6, dir: 200, rain: 3}, storm: {code: 95, cover: 100, wind: 12, dir: 240, rain: 8},
    snow: {code: 73, cover: 100, wind: 3, dir: 320, snowfall: .8, vis: 4000}, fog: {code: 45, cover: 100, wind: 1, dir: 180, vis: 300}}[new URLSearchParams(location.search).get('wx')];
  async function askWeather(o) {
    let w = WX_FIX;
    if (!w) {
      try {
        const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=' + o.lat.toFixed(2) + '&longitude=' + o.lon.toFixed(2)
          + '&current=weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,visibility,rain,showers,snowfall&wind_speed_unit=ms', {credentials: 'omit'});
        const c = r.ok && (await r.json()).current; if (!c) return;
        w = {code: c.weather_code, cover: c.cloud_cover, wind: c.wind_speed_10m, dir: c.wind_direction_10m, vis: c.visibility, rain: c.rain, showers: c.showers, snowfall: c.snowfall};
      } catch (e) { return; }
    }
    return w;
  }
  async function weatherFor(mm, asked) {
    if (!mm || !mm.weather || !mm.origin) return;
    const w = await (asked || askWeather(mm.centre || mm.origin));
    if (w && mm.weather(w)) { dirty = true; wake(); }
  }
  setInterval(() => { for (const mm of minis) if (mm && mm !== 'loading') weatherFor(mm); }, 15 * 60e3);
  /* a model with recorded ships (the port) gets them when it is called to the stand, not before. With reduced motion
     nothing else keeps them to the clock, so they take a step a minute. */
  const shipsNow = () => { const mm = minis[cur]; if (mm && mm.ships) mm.ships().then(() => { dirty = true; wake(); }); };
  if (still) setInterval(shipsNow, 60e3);
  /* a download that hangs counts as failed after 40 s, so it can be tried again */
  const soon = p => { let t; return Promise.race([p, new Promise((_, no) => { t = setTimeout(() => no(Error('slow')), 40e3); })]).finally(() => clearTimeout(t)); };
  async function loadMini(i) {
    const m = M[i]; if (!m.mini || minis[i]) return;
    minis[i] = 'loading';
    try {
      const url = new URL(m.mini, document.baseURI), d = await soon(fetch(url).then(r => { if (!r.ok) throw Error('model ' + r.status); return r.json(); }));
      /* the weather over the model's middle (as mini.src.js works it out), asked for while the picture downloads */
      const [x0, y0, x1, y1] = d.box, sky = d.origin && askWeather({lat: d.origin.lat + (y0 + y1) / 2 / 110574, lon: d.origin.lon + (x0 + x1) / 2 / (111320 * Math.cos(d.origin.lat * Math.PI / 180))});
      const tex = await soon(loader.loadAsync(new URL(d.tex, url).href)); tex.anisotropy = maxAniso;
      const W = Math.min(d.aspect < .62 ? 1.86 : 1.74, 2.22 / Math.hypot(1, d.aspect)); /* the corners stay on the velvet */
      const mm = buildMini(d, tex, {W, top: .056, base: .026, clip: CLIP, live: m.live, ships: m.ships && new URL(m.ships, document.baseURI).href, planes: m.planes, lite: phoneQ.matches});
      mm.group.traverse(o => { o.raycast = () => {}; }); /* pointing is tested on the plain slab underneath: testing 26,000 buildings per move stuttered */
      if (mm.sky && d.origin) mm.sky(sunAt(d.origin));
      const dress = () => { const b = blocks[i]; b.remove(b.userData.aura); b.userData.aura = auraFor(W, W * d.aspect); b.add(b.userData.aura);
        const lits = []; mm.group.traverse(o => { const ms = [].concat(o.material || []); for (const q of ms) if (q.emissiveMap && !lits.some(l => l[0] === q)) lits.push([q, 'emissiveIntensity', q.emissiveIntensity]); });
        b.userData.lit = lits; };
      mm.group.traverse(o => { for (const q of [].concat(o.material || [])) if (q.clippingPlanes === CLIP) { q.clipShadows = true; if (q.envMapIntensity != null) q.envMapIntensity *= .45; } });
      /* wait briefly for the weather, so the model arrives with its clouds and light instead of changing a beat later */
      await Promise.race([weatherFor(mm, sky), new Promise(r => setTimeout(r, 1500))]);
      dress(); blocks[i].userData.flat.forEach(o => { o.visible = false; });
      blocks[i].add(mm.group); minis[i] = mm; if (i === cur) shipsNow(); dirty = true; wake();
    } catch (e) { minis[i] = null; if (i === cur && tries[i]++ < 4) setTimeout(() => { if (i === cur) loadMini(i); }, 15e3); }
  }
  /* the model the page opens on loads first (?tt=<n> opens on another one), then the rest one by one */
  const T0 = (n => n > 0 && n < M.length ? n : 0)(+new URLSearchParams(location.search).get('tt') || 0);
  const first = loadMini(T0);
  first.then(() => { const rest = M.map((_, i) => i).filter(i => i !== T0); setTimeout(function nx() { const i = rest.shift(); if (i != null) setTimeout(() => Promise.race([loadMini(i), new Promise(r => setTimeout(r, 12e3))]).then(nx), 200); }, 1300); }); /* after the stand has faded in, so the fade stays smooth */
  /* the plain pictures stand in for models that are not here yet; they wait until the first model has arrived */
  setTimeout(() => flatPic(T0), 3000);
  first.then(() => M.forEach((m, i) => flatPic(i)));
  /* a soft ring of light that opens on the velvet as one model goes down and the next comes up */
  const ringC = document.createElement('canvas'); ringC.width = 256; ringC.height = 8;
  { const g = ringC.getContext('2d'), gr = g.createLinearGradient(0, 0, 256, 0);
    gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 8); }
  const ringT = new THREE.CanvasTexture(ringC);
  const ring = new THREE.Mesh(new THREE.RingGeometry(.55, 1.1, 128, 1), new THREE.MeshBasicMaterial({map: ringT, color: 0xffd9a8, transparent: true, opacity: 0,
    depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false}));
  /* the ring's texture runs across its width (inner to outer edge) */
  { const uv = ring.geometry.attributes.uv, pos = ring.geometry.attributes.position;
    for (let i = 0; i < uv.count; i++) { const r = Math.hypot(pos.getX(i), pos.getY(i)); uv.setXY(i, (r - .55) / .55, .5); } }
  ring.rotation.x = -Math.PI / 2; ring.position.y = .004; ring.visible = false; holder.add(ring);

  /* the set angle: turned a little so the base shows depth, and the map still reads */
  const ANGLE = -0.2;
  holder.rotation.y = ANGLE;
  const PHONE_EL = 36, PHONE_FILL = .72, OUT = 2.9;
  /* slide a model sideways across the screen, whatever angle the stand is turned to */
  function setX(o, d) {
    const a = holder.rotation.y;
    o.position.x = d * Math.cos(a); o.position.z = d * Math.sin(a); o.userData.x = d;
  }

  /* on a phone the stand gets whatever height is left on the first screen after the words above and below it */
  const hero = hall.querySelector('.tt-hero');
  /* every model's words get the room of the longest, so the stand keeps its place when the model changes */
  let descW = 0;
  function descRoom() {
    const d = $('tt-desc'), w = phoneQ.matches ? d.clientWidth : 0;
    if (w === descW) return;
    descW = w; d.style.minHeight = ''; if (!w) return;
    const c = d.cloneNode(); c.removeAttribute('id'); c.style.cssText = 'position:absolute;visibility:hidden;min-height:0;width:' + w + 'px'; d.after(c);
    let h = 0; for (const m of M) { c.textContent = m.desc; h = Math.max(h, c.offsetHeight); }
    c.remove(); d.style.minHeight = h + 'px';
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { descW = -1; sizeStage(); });
  let placed = false; /* the arrows have a place to follow */
  function sizeStage() {
    descRoom();
    if (!phoneQ.matches) { hall.style.removeProperty('--tt-chrome'); return; }
    const h = hall.getBoundingClientRect(), he = hero.getBoundingClientRect(), inf = info.getBoundingClientRect();
    const chrome = Math.round(he.bottom - h.top + inf.height + 12);
    if (Math.abs(chrome - (parseFloat(hall.style.getPropertyValue('--tt-chrome')) || 0)) > 1) hall.style.setProperty('--tt-chrome', chrome + 'px');
  }
  const sizer = new ResizeObserver(() => { sizeStage(); if (phone && placed) placeArrows(); }); sizer.observe(hero); sizer.observe(info);
  sizeStage();

  /* framing: a phone looks down at the stand and fits it to the stage both ways; a computer centres it right of the words */
  const rimPts = [];
  for (let k = 0; k < 32; k++) {
    const a = k / 32 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    rimPts.push([1.26 * c, TOP + .01, 1.26 * s], [1.26 * c, TOP - .09, 1.26 * s], [.92 * c, 0, .92 * s]);
    /* the glass dome too, so its crown is never cut off under the words on a phone (Dec 6, iPhone) */
    if (dome) for (const f of [.35, .7, .9, 1]) { const q = Math.sqrt(1 - f * f) * dome.R; rimPts.push([q * c, dome.y0 + dome.H * f, q * s]); }
  }
  if (dome) rimPts.push([0, dome.y0 + dome.H, 0]);
  function bbox() {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const p of rimPts) { const [x, y] = toScreen(p[0], p[1], p[2]); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    return {x0, x1, y0, y1};
  }
  let W = 1, H = 1, phone = phoneQ.matches, ppu = 100;
  function frame() {
    phone = phoneQ.matches;
    sizeStage();
    $('tt-count').textContent = countText(cur);
    const r = stage.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.clearViewOffset();
    if (phone) {
      const el = PHONE_EL * Math.PI / 180;
      camera.fov = 30; camera.position.set(0, .55 + 6 * Math.sin(el), 6 * Math.cos(el)); camera.lookAt(0, .55, 0);
      camera.updateProjectionMatrix();
      /* as big as the stage allows while keeping about 60px each side for the arrows: fit width and height, then centre */
      let b = bbox();
      const k = Math.max((b.x1 - b.x0) / (W * Math.min(PHONE_FILL, (W - 124) / W)), (b.y1 - b.y0) / (H * .9));
      camera.fov = 2 * Math.atan(Math.tan(camera.fov * Math.PI / 360) * k) * 180 / Math.PI;
      camera.updateProjectionMatrix();
      b = bbox();
      camera.setViewOffset(W, H, (b.x0 + b.x1) / 2 - W / 2, (b.y0 + b.y1) / 2 - H / 2, W, H);
      camera.updateProjectionMatrix();
      ppu = (b.x1 - b.x0) / 2.52;
    } else {
      camera.fov = 27; camera.position.set(0, 5.5, 6.7); camera.lookAt(0, .7, 0);
      const infoRight = info.getBoundingClientRect().right - r.left;
      const padR = parseFloat(getComputedStyle(hall).paddingRight) || 0;
      /* on a wide screen the index stands right of the table: the table centres between the words and the index */
      const rail = $('tt-rail').getBoundingClientRect(), railL = rail.left - r.left;
      const right = rail.width && railL > infoRight + 200 ? railL - 16 : W - padR;
      const room = right - infoRight;
      camera.setViewOffset(W, H, -Math.max(0, infoRight + room / 2 - W / 2), -H * .03, W, H);
      camera.updateProjectionMatrix();
      /* the stand fills the room right of the words (no strip under it any more): as wide as the room allows with
         space for the arrows, and no taller than about three quarters of the screen */
      const e = extent(), fit = room - 2 * (W < 1200 ? 76 : 96), bb = bbox();
      if (fit > 120) { const k = Math.min(fit * .95 / (e.r - e.l), H * .72 / (bb.y1 - bb.y0));
        camera.fov = Math.min(50, 2 * Math.atan(Math.tan(camera.fov * Math.PI / 360) / k) * 180 / Math.PI); }
    }
    camera.updateProjectionMatrix();
    placeArrows();
    dirty = true; wake();
  }
  const v = new THREE.Vector3();
  function toScreen(x, y, z) { v.set(x, y, z).project(camera); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; }
  /* the stand's left and right edges on screen, and the height of its top */
  function extent() {
    const [a] = toScreen(-.92, .04, 0), [b] = toScreen(.92, .04, 0), [c, y] = toScreen(-1.26, TOP - .04, 0), [d] = toScreen(1.26, TOP - .04, 0);
    return {l: Math.min(a, c), r: Math.max(b, d), y};
  }
  function placeArrows() {
    placed = true;
    const e = extent();
    if (phone) {
      /* on a phone the arrows sit in the room left and right of the stand */
      const r = stage.getBoundingClientRect(), h = hall.getBoundingClientRect(), y = e.y + r.top - h.top;
      $('tt-prev').style.left = (r.left - h.left + 32) + 'px'; $('tt-prev').style.top = y + 'px';
      $('tt-next').style.left = (r.right - h.left - 32) + 'px'; $('tt-next').style.top = y + 'px';
      return;
    }
    $('tt-prev').style.left = (e.l - 44) + 'px'; $('tt-prev').style.top = e.y + 'px';
    $('tt-next').style.left = (e.r + 44) + 'px'; $('tt-next').style.top = e.y + 'px';
  }
  /* sizing the canvas clears it, so draw at once or an empty frame shows */
  new ResizeObserver(() => { frame(); placeSmoke(); renderer.render(scene, camera); }).observe(stage);
  phoneQ.addEventListener('change', frame);

  /* switching models: on a computer the old one dissolves and the new one forms; on a phone they slide */
  let sw = null, drag = 0, dragTo = 0;
  /* where the cut starts: just over the highest thing showing on a model, its weather included (a rain cloud), but
     not what is hidden (a clear model's cloud, the night lights by day), so the sweep spends no time in empty air */
  const topBox = new THREE.Box3(), oneBox = new THREE.Box3();
  const topOf = j => {
    topBox.makeEmpty(); blocks[j].updateMatrixWorld(true);
    (function walk(o) { for (const c of o.children) { if (!c.visible) continue;
      if (c.isSprite) { oneBox.setFromCenterAndSize(c.getWorldPosition(new THREE.Vector3()), new THREE.Vector3(0, Math.abs(c.scale.y) * .5, 0)); topBox.union(oneBox); }
      else if ((c.isMesh || c.isPoints) && c.geometry && c.frustumCulled !== false) {
        const bb = c.isInstancedMesh ? (c.boundingBox || (c.computeBoundingBox(), c.boundingBox)) : (c.geometry.boundingBox || (c.geometry.computeBoundingBox(), c.geometry.boundingBox));
        topBox.union(oneBox.copy(bb).applyMatrix4(c.matrixWorld)); }
      walk(c); } })(blocks[j]);
    return Math.min(TOP_Y + .45, topBox.isEmpty() ? TOP_Y + .2 : topBox.max.y) + GRAIN + .005;
  };
  function go(i, dir) {
    const n = M.length;
    i = (i + n) % n;
    if (dive || i === cur) return; /* it is on the stand, or already on its way */
    flatPic(i); loadMini(i); /* called early, or its first try failed: fetch it now */
    if (!dir) dir = (i - cur + n) % n <= n / 2 ? 1 : -1;
    /* asked again mid-change: carry on from where the cut is, with no jump */
    if (sw && !sw.slide && !phone && !still && sw.tops) {
      if (sw.t < .5) { sw.to = i; sw.tops[1] = topOf(i); }
      else { const c = CLIP[1].constant, a = topOf(sw.to);
        sw.from = sw.to; sw.to = i; sw.tops = [a, topOf(i)]; sw.t = .47 * Math.min(1, Math.max(0, (a - c) / (a - TOP_Y))); }
      cur = i; fill(i); say(i); shipsNow(); wake(); return;
    }
    CLIP[1].constant = OPEN;
    sw = {from: cur, to: i, t: still ? .999 : 0, dir, slide: phone, x0: blocks[cur].userData.x || 0};
    cur = i; fill(i); say(i); drag = dragTo = 0; shipsNow(); wake();
  }
  $('tt-prev').onclick = () => go(cur - 1, -1);
  $('tt-next').onclick = () => go(cur + 1, 1);
  hall.addEventListener('click', e => {
    const b = e.target.closest('[data-tt-i],[data-tt-step]');
    if (!b) return;
    if (b.dataset.ttStep) go(cur + +b.dataset.ttStep); else go(+b.dataset.ttI);
  });
  addEventListener('keydown', e => {
    if (!inView || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.target.closest && e.target.closest('input,textarea,select,[contenteditable],.lm-creator-menu')) return;
    if (e.key === 'ArrowLeft') go(cur - 1);
    if (e.key === 'ArrowRight') go(cur + 1);
  });

  /* pointing at the model: it lifts a touch and the pointer becomes a hand; a click or tap opens its map */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function hit(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    return ray.intersectObjects([blocks[cur], ...standParts], true).length > 0;
  }
  let hover = false, lift = 0, lean = 0, leanTo = 0, down = null, lit = 0;
  /* a small tag says what a click does: it follows the pointer over the model, and once per visit, before anyone
     points at it, it shows over the model by itself while the model lifts a touch and a ring of light glows under it */
  const tip = document.createElement('div'); tip.className = 'tt-tip'; tip.setAttribute('aria-hidden', 'true');
  tip.innerHTML = '<span></span><b>→</b>'; stage.appendChild(tip);
  let tipMode = '', invite = false, invited = false;
  try { invited = sessionStorage.getItem('lm-tt-invite') === '1'; } catch (e) {}
  const tipOff = () => { tip.classList.remove('show', 'invite'); if (tipMode === 'invite' && !hover) $('tt-go').classList.remove('hot'); tipMode = ''; invite = false; wake(); };
  function inviteNow() {
    if (invited || hover || sw || down || !inView || document.hidden) return;
    invited = true; try { sessionStorage.setItem('lm-tt-invite', '1'); } catch (e) {}
    const v = new THREE.Vector3(); blocks[cur].getWorldPosition(v); v.y += .06; v.project(camera);
    const r = canvas.getBoundingClientRect(), st = stage.getBoundingClientRect();
    const x = (v.x + 1) / 2 * r.width + r.left - st.left, y = (1 - v.y) / 2 * r.height + r.top - st.top;
    tip.firstChild.textContent = (coarse ? 'Tap' : 'Click') + (phone ? ' to step inside' : ' the model to step inside');
    /* on a phone it sits on the table's front, clear of the model and the arrows */
    const ty = phone ? Math.min(r.height - 22, toScreen(0, TOP - .09, 1.26)[1] + 24) + r.top - st.top : y;
    tip.style.transform = `translate(${x}px,${ty}px) translate(-50%,-50%)`;
    tip.classList.add('show', 'invite'); tipMode = 'invite'; invite = true; $('tt-go').classList.add('hot'); wake();
    setTimeout(() => { if (tipMode === 'invite') tipOff(); }, 5200);
  }
  setTimeout(inviteNow, phone ? 3600 : 2600);
  /* the slow turn: once about every 90 s, eased to a stop and back */
  const SPIN = still ? 0 : Math.PI * 2 / 90;
  let spin = 0, spinV = SPIN, idleAcc = 0;
  /* on a computer, hold the model and drag to turn the table; let go and it stays at that angle, with no more slow
     turn this visit (Justin, Dec 6), so a click then swoops in from the angle he chose */
  let held = null, parked = false;
  stage.addEventListener('pointermove', e => {
    if (down && e.pointerType === 'mouse' && !(e.buttons & 1)) { down = held = null; dragTo = 0; stage.style.cursor = hover ? 'pointer' : ''; } /* let go outside the window */
    if (held) {
      const dx = e.clientX - held.x; held.x = e.clientX;
      if (Math.abs(e.clientX - down.x) > 6) held.moved = true;
      const k = 2.6 / Math.max(240, ppu * 2.5);
      spin += dx * k; held.v = held.v * .6 + (dx * k / Math.max(1 / 240, (performance.now() - held.t) / 1000)) * .4; held.t = performance.now();
      stage.style.cursor = 'grabbing'; wake(); return;
    }
    if (down && phone && !sw) {
      /* the model follows a sideways swipe */
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (down.moved || (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy))) {
        down.moved = true; dragTo = Math.max(-1.5, Math.min(1.5, dx / ppu)); wake();
      }
    }
    if (e.pointerType === 'mouse') {
      const h = !sw && hit(e);
      if (h !== hover) {
        hover = h; stage.style.cursor = h ? 'pointer' : ''; $('tt-go').classList.toggle('hot', h); wake();
        if (h) { invited = true; invite = false; tip.classList.remove('invite'); tip.firstChild.textContent = 'Step inside'; tip.classList.add('show'); tipMode = 'hover'; }
        else if (tipMode === 'hover') tipOff();
      }
      if (h) { const st = stage.getBoundingClientRect(); tip.style.transform = `translate(${e.clientX - st.left + 16}px,${e.clientY - st.top + 18}px)`; }
      const r = stage.getBoundingClientRect();
      leanTo = still ? 0 : ((e.clientX - r.left) / r.width - .5) * .12;
      wake();
    }
  });
  stage.addEventListener('pointerleave', () => { if (tipMode === 'hover') tipOff(); if (hover) { hover = false; stage.style.cursor = ''; $('tt-go').classList.remove('hot'); } leanTo = 0; wake(); });
  stage.addEventListener('pointerdown', e => {
    if (dive || e.button) return; /* only the main button (or a finger) opens or turns the model */
    if (tipMode === 'invite') tipOff(); down = {x: e.clientX, y: e.clientY, t: performance.now()};
    if (!phone && e.button === 0 && !sw && hit(e)) { held = {x: e.clientX, t: performance.now(), v: 0, moved: false}; try { stage.setPointerCapture(e.pointerId); } catch (x) {} }
  });
  stage.addEventListener('pointercancel', () => { down = null; held = null; dragTo = 0; wake(); });
  stage.addEventListener('pointerup', e => {
    if (!down) return;
    const startX = down.x;
    const dx = e.clientX - startX, dy = e.clientY - down.y, dt = performance.now() - down.t;
    down = null;
    if (held) { const h = held; held = null; stage.style.cursor = hover ? 'pointer' : '';
      if (h.moved) { parked = true; spinV = Math.max(-3, Math.min(3, h.v)); if (performance.now() - h.t > 90) spinV = 0; wake(); return; } }
    if (phone && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) { go(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); return; }
    dragTo = 0; wake();
    /* A near miss beside an arrow is never a model open. Swipes still work in the gutter. */
    if (phone) {
      const r = stage.getBoundingClientRect(), safe = x => x >= r.left + 72 && x <= r.right - 72;
      if (!safe(startX) || !safe(e.clientX)) return;
    }
    if (Math.hypot(dx, dy) < 10 && dt < 700 && !sw && hit(e)) enter();
  });
  /* let go anywhere else on the page: the press is over (the stage's own handler has already run) */
  addEventListener('pointerup', () => { if (down) { down = null; held = null; dragTo = 0; wake(); } });
  /* the Open button swoops too (a plain click; ctrl, cmd, shift or a middle click open the map as usual) */
  $('tt-go').addEventListener('click', e => { if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || sw) return; e.preventDefault(); enter(); });

  /* the swoop (Justin, Dec 6): a click dives the camera down into the model from the angle the table shows, the room
     fades to dark, and the map opens. The Port and San Francisco read that angle from #tt=az,pol and start there, then
     glide on into their own home view; Newark and San José (pages of another site) open as usual. */
  let dive = null;
  const veil = document.createElement('div'); veil.className = 'tt-veil'; veil.setAttribute('aria-hidden', 'true'); document.body.appendChild(veil);
  function enter() {
    const href = M[cur].href;
    if (dive) return;
    const tgt = new THREE.Vector3(); blocks[cur].getWorldPosition(tgt); tgt.y += .08;
    const off = camera.position.clone().sub(tgt), pol = Math.acos(off.y / off.length());
    const th = -holder.rotation.y, az = Math.atan2(Math.sin(th), Math.cos(th));
    const url = href + '#tt=' + az.toFixed(3) + ',' + pol.toFixed(3);
    if (still || !inView) { location.assign(url); return; } /* no swoop when the stand is scrolled away */
    tipOff(); hover = false; $('tt-go').classList.add('hot');
    dive = {t: 0, url, p0: camera.position.clone(), tgt, look0: new THREE.Vector3(0, .7, 0), view: camera.view && camera.view.enabled ? {...camera.view} : null, gone: false};
    wake();
  }
  function undive() { dive = null; veil.style.opacity = '0'; veil.style.visibility = 'hidden'; $('tt-go').classList.remove('hot'); frame(); dirty = true; wake(); }
  addEventListener('pageshow', e => { if (e.persisted || dive) undive(); });

  /* draw only while the stand is on screen, the tab is showing and something is moving */
  let shown = false, inView = true, raf = 0, scrollTimer = 0, pageScrolling = false;
  const canTick = () => !document.hidden && (!!dive || (inView && (!pageScrolling || sw || down?.moved)));
  // Keep the last sharp frame while the browser is scrolling vertically. Never interrupt a swipe or dive.
  addEventListener('scroll', () => {
    if (!phone || !coarse) return;
    pageScrolling = true;
    if (!canTick() && raf) { cancelAnimationFrame(raf); raf = 0; }
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => { pageScrolling = false; wake(); }, 120);
  }, {passive: true});
  new IntersectionObserver(es => { inView = es[0].isIntersecting; if (inView) wake(); }, {rootMargin: '80px'}).observe(stage);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
  function wake() { if (!raf && canTick()) { clock.getDelta(); raf = requestAnimationFrame(tick); } }

  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const clock = new THREE.Clock();
  function tick() {
    raf = 0;
    if (!canTick()) return;
    const dt = Math.min(clock.getDelta(), .05);
    if (dome) { const mm = minis[cur], ok = mm && mm !== 'loading', fade = dive ? 1 - Math.min(1, Math.max(0, (dive.t - .2) / .5)) : 1; dome.step(dt, ok && mm.origin ? sunAt(mm.origin) : 30, fade, ok ? mm.wx : null); }
    let moving = !!held, turningNow = false;
    const k = Math.min(1, dt * 6);
    if (sw && tipMode) tipOff();
    /* pointed at (or inviting a click), the model doesn't move: it glows, like a lit button */
    const liftTo = 0;
    const litTo = (hover || invite) && !sw ? 1 : 0;
    if (Math.abs(litTo - lit) > 1e-3) { lit += (litTo - lit) * Math.min(1, dt * 4); moving = true; } else lit = litTo;
    if (sw) { lit = 0; blocks.forEach(o => shine(o, 0)); } else shine(blocks[cur], lit);
    if (Math.abs(liftTo - lift) > 1e-4) { lift += (liftTo - lift) * k; moving = true; } else lift = liftTo;
    if (Math.abs(leanTo - lean) > 1e-4) { lean += (leanTo - lean) * Math.min(1, dt * 3); moving = true; } else lean = leanTo;
    const turning = SPIN && !parked && !hover && !sw && !down && !dive && Math.abs(drag) < 1e-3;
    if (held) spinV = 0;
    else { spinV += ((turning ? SPIN : 0) - spinV) * Math.min(1, dt * (parked ? 3.2 : 2)); spin += spinV * dt; if ((!phone || !coarse) && Math.abs(spinV) > 1e-3) { if (parked) moving = true; else turningNow = true; } }
    holder.rotation.y = ANGLE + spin + lean;
    if (!still) smoke(dt);
    if (!still) blocks.forEach((b, j) => { const mm = minis[j]; if (mm && mm !== 'loading' && b.visible) mm.step(dt, j === cur); });
    if (sw && sw.slide) {
      /* phone: the old model slides off one side as the next slides on from the other */
      sw.t += dt / .55;
      const t = Math.min(1, sw.t), q = ease(t), a = blocks[sw.from], b = blocks[sw.to];
      blocks.forEach((o, j) => { if (j !== sw.from && j !== sw.to) { o.visible = false; setX(o, 0); } });
      a.visible = b.visible = true; a.position.y = b.position.y = BASE_Y; a.scale.setScalar(1); b.scale.setScalar(1);
      setX(a, sw.x0 + (-sw.dir * OUT - sw.x0) * q); setX(b, (sw.dir * OUT + sw.x0) * (1 - q));
      if (t >= 1) { blocks.forEach((o, j) => { o.visible = j === sw.to; setX(o, 0); }); sw = null; }
      moving = true;
    } else if (sw) {
      /* computer: the model dissolves from the top down into nothing, the table stands empty a beat, and the next one
         forms from the bottom up (Justin, Dec 6, in place of the lift). The cut runs from just over a model's top down
         to the velvet, eased at both ends, so each map takes the same time however tall it is. */
      /* lmTurn.hold = 0..1 freezes a change at that point, for checking it frame by frame */
      const hold = window.lmTurn && window.lmTurn.hold; if (typeof hold === 'number') sw.t = hold; else sw.t += dt / 1.8;
      const t = Math.min(1, sw.t), seg = (a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
      blocks.forEach(o => { setX(o, 0); o.rotation.y = 0; o.position.y = BASE_Y; });
      if (!sw.tops) sw.tops = [topOf(sw.from), topOf(sw.to)];
      /* a gentle sine ease each way (the cubic one lurched in the middle) */
      const soft = v => .5 - .5 * Math.cos(Math.PI * v), out = t < .5, q = out ? soft(seg(0, .47)) : soft(seg(.53, 1));
      blocks.forEach((o, j) => { o.visible = j === (out ? sw.from : sw.to); });
      CLIP[1].constant = out ? sw.tops[0] + (TOP_Y - sw.tops[0]) * q : TOP_Y + (sw.tops[1] - TOP_Y) * q;
      if (t >= 1) { blocks.forEach((b, j) => { b.visible = j === sw.to; b.position.y = BASE_Y; b.rotation.y = 0; b.scale.setScalar(1); }); CLIP[1].constant = OPEN; ring.visible = false; sw = null; }
      moving = true;
    } else {
      const b = blocks[cur];
      b.position.y = BASE_Y + lift;
      if (Math.abs(dragTo - drag) > 1e-3) { drag += (dragTo - drag) * Math.min(1, dt * (down ? 28 : 9)); moving = true; } else drag = dragTo;
      /* while swiping, the neighbouring model follows in from the edge it will come from */
      const side = drag < -.02 ? 1 : drag > .02 ? -1 : 0;
      blocks.forEach((o, j) => {
        const on = side !== 0 && j === (cur + side + M.length) % M.length && j !== cur;
        if (on) { o.visible = true; o.position.y = BASE_Y; setX(o, side * OUT + drag); }
        else if (j !== cur && o.visible) { o.visible = false; setX(o, 0); }
      });
      setX(b, drag);
    }
    if (dive) {
      /* down into the model: the camera closes in on it along its own line of sight, the table centres, the room fades */
      dive.t += dt / .9;
      const t = Math.min(1, dive.t), q = t * t * (3 - 2 * t), qq = q * q;
      camera.position.lerpVectors(dive.p0, dive.tgt.clone().addScaledVector(dive.p0.clone().sub(dive.tgt), .16), qq);
      camera.lookAt(dive.look0.clone().lerp(dive.tgt, q));
      if (dive.view) { const v = dive.view; camera.setViewOffset(v.fullWidth, v.fullHeight, v.offsetX * (1 - q), v.offsetY * (1 - q), v.width, v.height); }
      camera.updateProjectionMatrix();
      const f = Math.min(1, Math.max(0, (t - .5) / .45)); veil.style.visibility = 'visible'; veil.style.opacity = String(f * f);
      if (t >= 1 && !dive.gone) { dive.gone = true; location.assign(dive.url); const d = dive; setTimeout(() => { if (dive === d) undive(); }, 2e4); } /* still here: the load was stopped, so light the room again */
      moving = true;
    }
    if (moving) dirty = true;
    /* the slow turn and the smoke alone are drawn at most 30 times a second, to spare batteries */
    idleAcc += dt;
    /* on a computer the turn itself is drawn up to about 75 times a second, whatever the screen's own rate */
    if (dirty || (shown && !still && idleAcc >= (turningNow ? 1 / 80 : 1 / 30))) { idleAcc = 0; placeSmoke(); renderer.render(scene, camera); dirty = false; }
    if ((moving || !still) && canTick()) raf = requestAnimationFrame(tick);
  }
  /* the stand fades in once, when the first model is on it with its weather, so a visitor never sees the flat
     placeholder picture swap for the model (Justin Dec 6: another map seemed to load before Newark). If the model
     is slow, the picture shows after 6 s and the model takes its place when it comes. */
  frame();
  Promise.all([Promise.race([first, new Promise(r => setTimeout(r, 6000))]), ...woods]).then(() => {
    shown = true; dirty = true; wake();
    requestAnimationFrame(() => requestAnimationFrame(() => canvas.classList.add('on')));
  }).catch(off);
  wake();
  if (phone && !still && M.length > 1) {
    let seen = false;
    try { seen = sessionStorage.getItem('lm-tt-nudge') === '1'; sessionStorage.setItem('lm-tt-nudge', '1'); } catch (e) {}
    if (!seen) setTimeout(() => {
      if (sw || down || cur !== 0 || !inView) return;
      document.querySelector('.tt-arrows').classList.add('nudge');
    }, 1400);
  }
  /* ?tt=<n> opens on another model (for screenshots) */
  { const n = +new URLSearchParams(location.search).get('tt'); if (n > 0 && n < M.length) { go(n, 1); sw.t = .999; loadMini(n); } }
  window.lmTurn = {go, get cur() { return cur; }, minis, blocks, hold: null};
}
