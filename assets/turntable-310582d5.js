/* Live Miniatures homepage: one round display stand under a spotlight, one model on it at a time.
   The models come from the #collection tiles in the page (name, kind, clock zone, badge, picture, words, link),
   so a new public tile shows up on the stand with no change here. Drag the stand to turn it (computer),
   swipe for the next model (phone), or use the arrows, dots, list and the left/right keys.
   If WebGL or this file fails, the page drops the `tt-on` class and shows the plain collection list instead. */
import * as THREE from './three-0.160.0.module.min.js';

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
      img: img.getAttribute('src'), thumb: img.currentSrc || img.getAttribute('src'),
      w: +img.getAttribute('width') || 4, h: +img.getAttribute('height') || 3,
      desc: p ? p.textContent.trim() : '', href: t.href, go: go ? go.textContent.trim() : 'Open'
    };
  });

  const canvas = $('tt-c'), stage = $('tt-stage'), hall = $('hall'), info = $('tt-info');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: false, powerPreference: 'high-performance'});
  } catch (e) { off(); return; }

  const phoneQ = matchMedia('(max-width:899px)');
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let cur = 0;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  $('tt-rail').innerHTML = M.map((m, i) => `<button type="button" class="tt-thumb" data-tt-i="${i}" aria-current="${i === 0}"><img src="${esc(m.thumb)}" alt="" width="168" height="105" decoding="async"><span>${esc(m.short)}</span></button>`).join('');
  $('tt-dots').innerHTML = `<button type="button" class="tt-pn" data-tt-step="-1" aria-label="Previous model">‹</button>` +
    M.map((m, i) => `<button type="button" class="tt-d" data-tt-i="${i}" aria-label="${esc(m.name)}" aria-current="${i === 0}"></button>`).join('') +
    `<button type="button" class="tt-pn" data-tt-step="1" aria-label="Next model">›</button>`;

  function clockText(m) {
    if (!m.tz) return '';
    try { return new Intl.DateTimeFormat('en-US', {timeZone: m.tz, hour: 'numeric', minute: '2-digit', timeZoneName: 'short'}).format(new Date()); } catch (e) { return ''; }
  }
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
    $('tt-count').textContent = `${i + 1} / ${M.length} · drag the stand to turn it`;
    hall.querySelectorAll('[data-tt-i]').forEach(b => b.setAttribute('aria-current', String(+b.dataset.ttI === i)));
  }
  fill(0);
  setInterval(() => { $('tt-clock').textContent = clockText(M[cur]); }, 30000);

  /* scene */
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x070403);
  scene.fog = new THREE.FogExp2(0x070403, 0.085);
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);

  scene.add(new THREE.HemisphereLight(0xffe6cc, 0x140a06, 0.5));
  const fillL = new THREE.DirectionalLight(0xffd8b0, 0.55); fillL.position.set(-3, 2.2, 6); scene.add(fillL);
  const rim = new THREE.DirectionalLight(0xffc48a, 0.45); rim.position.set(1.5, 5, -6); scene.add(rim);
  const spot = new THREE.SpotLight(0xffe2b8, 105, 0, 0.42, 0.6, 2);
  spot.position.set(0, 6.2, 0.5); spot.target.position.set(0, 0.9, 0);
  spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -0.0004; spot.shadow.radius = 4;
  scene.add(spot, spot.target);

  const wood = new THREE.MeshStandardMaterial({color: 0x5c321e, roughness: .42, metalness: .05});
  const woodDark = new THREE.MeshStandardMaterial({color: 0x1d0f09, roughness: .6});
  const brass = new THREE.MeshStandardMaterial({color: 0xa98d5f, roughness: .38, metalness: .8});
  const felt = new THREE.MeshStandardMaterial({color: 0x17110e, roughness: .95});
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({color: 0x140b08, roughness: .85}));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const add = (geo, mat, y) => { const o = new THREE.Mesh(geo, mat); o.position.y = y; o.castShadow = o.receiveShadow = true; scene.add(o); return o; };
  add(new THREE.CylinderGeometry(1.36, 1.42, .1, 96), woodDark, .05);
  add(new THREE.CylinderGeometry(1.18, 1.22, .78, 96), wood, .49);
  add(new THREE.CylinderGeometry(1.25, 1.25, .04, 96), brass, .9);
  const spin = new THREE.Group(); spin.position.y = .94; scene.add(spin);
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, .045, 96), felt); plate.receiveShadow = true; spin.add(plate);
  const notch = new THREE.Mesh(new THREE.BoxGeometry(.05, .01, .12), brass); notch.position.set(0, .026, 1.08); spin.add(notch);

  /* the spotlight's beam, faint in the dark */
  const beamMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: {c: {value: new THREE.Color(0xffd49a)}},
    vertexShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv=uv; vec4 p=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-p.xyz); gl_Position=projectionMatrix*p; }`,
    fragmentShader: `uniform vec3 c; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ float e=pow(abs(dot(vN,vV)),1.6); float a=.11*e*(.25+.75*vUv.y)*smoothstep(0.,.12,vUv.y); gl_FragColor=vec4(c*a,1.); }`
  });
  const beam = new THREE.Mesh(new THREE.ConeGeometry(1.5, 5.3, 64, 1, true), beamMat);
  beam.position.set(0, .9 + 2.65, .25); beam.rotation.x = -.05; scene.add(beam);

  /* each model: a stone block with its picture on top, drawn unlit so it keeps its own contrast */
  const loader = new THREE.TextureLoader();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const stone = new THREE.MeshStandardMaterial({color: 0x76716a, roughness: .8});
  const stoneTop = new THREE.MeshStandardMaterial({color: 0xb9b2a6, roughness: .7});
  let dirty = true;
  const blocks = M.map(m => {
    const g = new THREE.Group();
    const aspect = m.h / m.w, W = aspect < .62 ? 1.86 : 1.74, D = W * aspect;
    const base = new THREE.Mesh(new THREE.BoxGeometry(W + .06, .08, D + .06), [stone, stone, stoneTop, stone, stone, stone]);
    base.position.y = .04; base.castShadow = base.receiveShadow = true; g.add(base);
    const tex = loader.load(m.img, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso; t.needsUpdate = true; dirty = true; wake(); });
    const topMat = new THREE.MeshBasicMaterial({map: tex, color: 0xffffff, toneMapped: false});
    const top = new THREE.Mesh(new THREE.BoxGeometry(W, .014, D), [stone, stone, topMat, stone, stone, stone]);
    top.position.y = .087; top.castShadow = top.receiveShadow = true; g.add(top);
    g.position.y = .0225; g.visible = false; spin.add(g);
    return g;
  });
  blocks[0].visible = true;

  /* framing: phone looks down at the stand; computer shifts it right of the words */
  let W = 1, H = 1, phone = phoneQ.matches;
  function frame() {
    phone = phoneQ.matches;
    const r = stage.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    if (phone) {
      camera.fov = 30; camera.position.set(0, 4.0, 4.85); camera.lookAt(0, .66, 0);
      camera.clearViewOffset();
    } else {
      camera.fov = 27; camera.position.set(0, 5.25, 7.0); camera.lookAt(0, .64, 0);
      /* centre the stand in the space right of the words; in a narrow window, pull back so it and its arrows fit */
      const infoRight = info.getBoundingClientRect().right - r.left;
      const padR = parseFloat(getComputedStyle(hall).paddingRight) || 0;
      const room = W - padR - infoRight;
      camera.setViewOffset(W, H, -Math.max(0, infoRight + room / 2 - W / 2), -H * .03, W, H);
      camera.updateProjectionMatrix();
      const e = extent(), fit = room - 2 * 96;
      if (fit > 120 && e.r - e.l > fit) camera.fov = Math.min(50, 2 * Math.atan(Math.tan(camera.fov * Math.PI / 360) * (e.r - e.l) / fit) * 180 / Math.PI);
    }
    camera.updateProjectionMatrix();
    if (!phone) placeArrows();
    dirty = true; wake();
  }
  const v = new THREE.Vector3();
  function toScreen(x, y, z) { v.set(x, y, z).project(camera); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; }
  /* the stand's left and right edges on screen, and the height of its top */
  function extent() {
    const [a] = toScreen(-1.42, .05, 0), [b] = toScreen(1.42, .05, 0), [c, y] = toScreen(-1.25, .92, 0), [d] = toScreen(1.25, .92, 0);
    return {l: Math.min(a, c), r: Math.max(b, d), y};
  }
  function placeArrows() {
    const e = extent();
    $('tt-prev').style.left = (e.l - 44) + 'px'; $('tt-prev').style.top = e.y + 'px';
    $('tt-next').style.left = (e.r + 44) + 'px'; $('tt-next').style.top = e.y + 'px';
  }
  new ResizeObserver(frame).observe(stage);
  phoneQ.addEventListener('change', frame);

  /* switching models */
  let sw = null;
  function go(i) {
    i = (i + M.length) % M.length;
    if (i === cur && !sw) return;
    sw = {from: cur, to: i, t: 0};
    cur = i; fill(i); wake();
  }
  $('tt-prev').onclick = () => go(cur - 1);
  $('tt-next').onclick = () => go(cur + 1);
  hall.addEventListener('click', e => {
    const b = e.target.closest('[data-tt-i],[data-tt-step]');
    if (!b) return;
    if (b.dataset.ttStep) go(cur + +b.dataset.ttStep); else go(+b.dataset.ttI);
  });
  addEventListener('keydown', e => {
    if (!inView || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.target.closest && e.target.closest('input,textarea,select,[contenteditable]')) return;
    if (e.key === 'ArrowLeft') go(cur - 1);
    if (e.key === 'ArrowRight') go(cur + 1);
  });

  /* drag to turn (computer), swipe for the next model (phone) */
  let drag = null, vel = 0;
  stage.addEventListener('pointerdown', e => {
    drag = {x: e.clientX, y: e.clientY, lx: e.clientX};
    if (!phone) stage.setPointerCapture(e.pointerId);
    wake();
  });
  stage.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.lx; drag.lx = e.clientX;
    const k = phone ? .004 : .009;
    spin.rotation.y += dx * k; vel = dx * k * 60; dirty = true;
  });
  const end = e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (phone && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) { vel = 0; go(cur + (dx < 0 ? 1 : -1)); }
    drag = null;
  };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', () => { drag = null; });

  /* draw only while the stand is on screen and the tab is showing */
  let inView = true, raf = 0;
  new IntersectionObserver(es => { inView = es[0].isIntersecting; if (inView) wake(); }, {rootMargin: '80px'}).observe(stage);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
  function wake() { if (!raf && inView && !document.hidden) { clock.getDelta(); raf = requestAnimationFrame(tick); } }

  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const clock = new THREE.Clock();
  const turn = still ? 0 : .16;
  spin.rotation.y = -.5;
  function tick() {
    raf = 0;
    const dt = Math.min(clock.getDelta(), .05);
    if (!drag) { vel += (turn - vel) * Math.min(1, dt * 1.6); if (Math.abs(vel) > 1e-4) { spin.rotation.y += vel * dt; dirty = true; } }
    if (sw) {
      sw.t += dt / .9;
      const t = Math.min(1, sw.t);
      if (t < .42) {
        const k = ease(t / .42), b = blocks[sw.from];
        b.position.y = .0225 - .16 * k; b.scale.setScalar(1 - .1 * k);
        if (!still) spin.rotation.y += dt * 3.2 * k;
      } else {
        blocks.forEach((b, j) => { b.visible = j === sw.to; });
        const k = ease((t - .42) / .58), b = blocks[sw.to];
        b.position.y = .0225 - .16 * (1 - k); b.scale.setScalar(.9 + .1 * k);
        if (!still) spin.rotation.y += dt * 3.2 * (1 - k);
      }
      if (t >= 1) { blocks.forEach((b, j) => { b.visible = j === sw.to; b.position.y = .0225; b.scale.setScalar(1); }); sw = null; }
      dirty = true;
    }
    if (dirty) { renderer.render(scene, camera); dirty = false; }
    if (inView && !document.hidden && (turn || sw || drag || Math.abs(vel) > 1e-4)) raf = requestAnimationFrame(tick);
  }
  frame();
  canvas.classList.add('on');
  wake();
  window.lmTurn = {go, get cur() { return cur; }};
}
