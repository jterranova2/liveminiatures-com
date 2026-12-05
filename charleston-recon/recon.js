// Ghost hunter: reconciles a carrier's own records with a terminal's EDI messages.
// Everything here is simulated. No real carrier, terminal or container data.
//
// reconcile(day, seed) takes the carrier's view of one port day, writes the
// terminal's EDI for that day (UN/EDIFACT D.95B: COARRI discharge/load reports,
// CODECO gate-in/out reports) with a few seeded discrepancies, parses that EDI
// back, and compares it with the carrier's records. What one side has and the
// other doesn't, or where they disagree, comes back as a "ghost".
//
// Shapes (see README.md):
//   day  = { date?, port?, vessels:[{id,name,terminal,berth:[startISO,endISO],
//            discharge:[slot], load:[slot]}], yard:[{cntr,block,bay,row,tier}],
//            gate:[{cntr,dir:"IN"|"OUT",time,gate}] }
//   slot = { cntr, iso, kg, full, brt:"BBRRTT" or "BBBRRTT" }

export const VERSION = '1.0.0';

// ---------- small helpers ----------

export function rngFrom(seed) {
  let a = (seed >>> 0) || 1;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];

function shuffle(rng, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ISO 6346 check digit. Letter values skip multiples of 11.
const LETTER = (() => {
  const m = {};
  let v = 10;
  for (const ch of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
    if (v % 11 === 0) v++;
    m[ch] = v++;
  }
  return m;
})();

export function checkDigit(first10) {
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    const ch = first10[i];
    const v = /[0-9]/.test(ch) ? Number(ch) : LETTER[ch];
    sum += v * Math.pow(2, i);
  }
  return (sum % 11) % 10;
}

// Fictional owner prefixes, used only for simulated boxes.
// Checked on bic-code.org Dec 5 2026: none of these is a registered owner code (ZGHU is, so it was dropped).
export const SIM_OWNERS = ['QZXU', 'ZRPU', 'ZKLU', 'ZWTU'];

export function containerNumber(rng, owners = SIM_OWNERS) {
  const own = pick(rng, owners);
  let serial = '';
  for (let i = 0; i < 6; i++) serial += Math.floor(rng() * 10);
  return own + serial + checkDigit(own + serial);
}

// Unique container numbers for one simulated day.
export function numberer(rng, owners = SIM_OWNERS) {
  const seen = new Set();
  return () => {
    let c;
    do { c = containerNumber(rng, owners); } while (seen.has(c));
    seen.add(c);
    return c;
  };
}

export function validContainer(c) {
  return typeof c === 'string' && /^[A-Z]{4}\d{7}$/.test(c) && checkDigit(c.slice(0, 10)) === Number(c[10]);
}

// Bay-row-tier: accept "BBRRTT" or "BBBRRTT", keep "BBBRRTT" (BAPLIE ISO format).
export function normBrt(brt) {
  const s = String(brt ?? '').replace(/\D/g, '');
  if (s.length === 6) return '0' + s;
  if (s.length === 7) return s;
  return s.padStart(7, '0').slice(-7);
}

export function splitBrt(brt) {
  const s = normBrt(brt);
  return { bay: Number(s.slice(0, 3)), row: Number(s.slice(3, 5)), tier: Number(s.slice(5, 7)) };
}

const pad = (n, w = 2) => String(n).padStart(w, '0');

function ediTime(iso) {
  const d = new Date(iso);
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}`;
}

function isoFromEdi(t) {
  const m = /^(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)$/.exec(t || '');
  return m ? `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:00Z` : null;
}

const esc = (s) => String(s).replace(/([?'+:])/g, '?$1');

// ---------- writing the terminal's EDI ----------

function envelope(segments, ctrl, sender, recipient, whenIso) {
  const t = ediTime(whenIso);
  const head = [
    "UNA:+.? ",
    `UNB+UNOA:2+${esc(sender)}+${esc(recipient)}+${t.slice(2, 8)}:${t.slice(8, 12)}+${ctrl}`,
  ];
  const body = segments;
  return head.join("'\n") + "'\n" + body.map((s) => s + "'").join('\n') + `\nUNZ+1+${ctrl}'`;
}

function message(ref, type, assoc, segs) {
  const all = [`UNH+${ref}+${type}:D:95B:UN:${assoc}`, ...segs];
  all.push(`UNT+${all.length + 1}+${ref}`);
  return all;
}

function writeCoarri(vessel, moves, kind, port, ctrl) {
  // kind: 'DIS' -> BGM 98 (discharge report), 'LOA' -> BGM 270 (loading report)
  const bgm = kind === 'DIS' ? '98' : '270';
  const segs = [
    `BGM+${bgm}+${esc(vessel.id)}${kind}+9`,
    `TDT+20+${esc(vessel.voyage || vessel.id)}+1++CARRIER:172:20+++SIM:103::${esc(vessel.name)}`,
    `LOC+11+${port}:139:6`,
    `DTM+178:${ediTime(vessel.berth[0])}:203`,
    `DTM+136:${ediTime(vessel.berth[1])}:203`,
    `NAD+CF+CARRIER:160:20`,
  ];
  for (const m of moves) {
    segs.push(
      `EQD+CN+${esc(m.cntr)}+${esc(m.iso)}:102:5++${kind === 'DIS' ? '3' : '2'}+${m.full ? '5' : '4'}`,
      `DTM+203:${ediTime(m.time)}:203`,
      `LOC+147+${normBrt(m.brt)}::5`,
      `MEA+AAE+VGM+KGM:${Math.round(m.kg)}`,
    );
  }
  segs.push(`CNT+16:${moves.length}`);
  return envelope(message('1', 'COARRI', 'ITG14', segs), ctrl, vessel.terminal || 'TERMINAL', 'CARRIER', vessel.berth[1]);
}

function writeCodeco(events, dir, terminal, port, ctrl, whenIso) {
  const bgm = dir === 'IN' ? '34' : '36';
  const segs = [`BGM+${bgm}+${esc(terminal)}${dir}${ctrl}+9`, `NAD+CF+CARRIER:160:20`];
  for (const e of events) {
    segs.push(
      `EQD+CN+${esc(e.cntr)}+${esc(e.iso || '45G1')}:102:5++${dir === 'IN' ? '2' : '3'}+${e.full === false ? '4' : '5'}`,
      `DTM+7:${ediTime(e.time)}:203`,
      `LOC+165+${port}:139:6+${esc(e.gate || terminal)}:TER:ZZZ`,
      `TDT+1++3`,
    );
  }
  segs.push(`CNT+16:${events.length}`);
  return envelope(message('1', 'CODECO', 'ITG14', segs), ctrl, terminal, 'CARRIER', whenIso);
}

// ---------- parsing EDI ----------

export function parseEdifact(text) {
  let comp = ':', elem = '+', dec = '.', rel = '?', seg = "'";
  let src = text.trim();
  if (src.startsWith('UNA')) {
    comp = src[3]; elem = src[4]; dec = src[5]; rel = src[6]; seg = src[8];
    src = src.slice(9);
  }
  const segments = [];
  let cur = '', parts = [], el = [];
  const flushComp = () => { el.push(cur); cur = ''; };
  const flushElem = () => { flushComp(); parts.push(el); el = []; };
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (ch === rel) { cur += src[++i] ?? ''; continue; }
    if (ch === comp) { flushComp(); continue; }
    if (ch === elem) { flushElem(); continue; }
    if (ch === seg) {
      flushElem();
      const tag = (parts[0]?.[0] || '').trim();
      if (tag) segments.push({ tag, el: parts.slice(1) });
      parts = []; el = []; cur = '';
      continue;
    }
    if (ch === '\n' || ch === '\r') continue;
    cur += ch;
  }
  return segments;
}

// Reads COARRI and CODECO segments into move records.
export function readMoves(text) {
  const segs = parseEdifact(text);
  const out = [];
  let type = null, bgm = null, vesselRef = null, last = null, sender = null;
  for (const s of segs) {
    const v = (i, j = 0) => s.el[i]?.[j] ?? '';
    switch (s.tag) {
      case 'UNB': sender = v(1); break;
      case 'UNH': type = v(1, 0); break;
      case 'BGM': bgm = v(0); break;
      case 'TDT': if (v(0) === '20') vesselRef = v(1); break;
      case 'EQD':
        last = {
          msg: type,
          kind: type === 'COARRI' ? (bgm === '98' ? 'DIS' : 'LOA') : (bgm === '34' ? 'IN' : 'OUT'),
          cntr: v(1), iso: v(2, 0), full: v(5) !== '4', voyage: vesselRef, sender,
        };
        out.push(last);
        break;
      case 'DTM':
        if (last && (v(0, 0) === '203' || v(0, 0) === '7')) last.time = isoFromEdi(v(0, 1));
        break;
      case 'LOC':
        if (last && v(0) === '147') last.brt = v(1, 0);
        if (last && v(0) === '165') last.gate = v(2, 0);
        break;
      case 'MEA':
        if (last && v(1) === 'VGM') last.kg = Number(v(2, 1));
        break;
    }
  }
  return out;
}

// ---------- the terminal's side of the day, with seeded ghosts ----------

const GHOST_KINDS = [
  'DIS_MISSING', 'DIS_UNPLANNED', 'LOA_SHUTOUT', 'LOA_UNPLANNED', 'POSITION',
  'WEIGHT', 'ISO', 'FULL_EMPTY', 'DUPLICATE', 'TIMING', 'GATE_OUT_GHOST', 'GATE_IN_NO_BOOKING',
];

function timeIn(rng, berth) {
  const a = Date.parse(berth[0]), b = Date.parse(berth[1]);
  return new Date(a + (b - a) * (0.05 + 0.9 * rng())).toISOString();
}

function terminalActuals(day, rng, count) {
  const vessels = day.vessels.map((v) => ({
    v,
    dis: v.discharge.map((s) => ({ ...s, time: s.time || timeIn(rng, v.berth) })),
    loa: v.load.map((s) => ({ ...s, time: s.time || timeIn(rng, v.berth) })),
  }));
  const gate = day.gate.map((g) => ({ ...g }));
  const injected = [];
  const plan = shuffle(rng, Array.from({ length: count }, (_, i) => GHOST_KINDS[i % GHOST_KINDS.length]));
  const usedCntr = new Set();
  const known = new Set([...day.vessels.flatMap((v) => [...v.discharge, ...v.load].map((s) => s.cntr)), ...day.gate.map((g) => g.cntr), ...day.yard.map((y) => y.cntr)]);
  const freshNumber = () => {
    let c;
    do { c = containerNumber(rng); } while (known.has(c) || usedCntr.has(c));
    return c;
  };
  const take = (list) => {
    const free = list.filter((x) => !usedCntr.has(x.cntr));
    if (!free.length) return null;
    const x = pick(rng, free);
    usedCntr.add(x.cntr);
    return x;
  };
  for (const kind of plan) {
    const V = pick(rng, vessels.filter((x) => x.dis.length && x.loa.length)) || vessels[0];
    if (!V) break;
    let m;
    switch (kind) {
      case 'DIS_MISSING':
        if ((m = take(V.dis))) { V.dis = V.dis.filter((x) => x !== m); injected.push({ kind, cntr: m.cntr }); }
        break;
      case 'DIS_UNPLANNED': {
        const base = pick(rng, V.dis);
        const cntr = freshNumber();
        V.dis.push({ ...base, cntr, brt: normBrt(base.brt).slice(0, 5) + pad(Number(normBrt(base.brt).slice(5)) + 2), time: timeIn(rng, V.v.berth) });
        usedCntr.add(cntr);
        injected.push({ kind, cntr });
        break;
      }
      case 'LOA_SHUTOUT':
        if ((m = take(V.loa))) { V.loa = V.loa.filter((x) => x !== m); injected.push({ kind, cntr: m.cntr }); }
        break;
      case 'LOA_UNPLANNED': {
        const base = pick(rng, V.loa);
        const cntr = freshNumber();
        V.loa.push({ ...base, cntr, time: timeIn(rng, V.v.berth) });
        usedCntr.add(cntr);
        injected.push({ kind, cntr });
        break;
      }
      case 'POSITION':
        if ((m = take(V.loa))) {
          const p = splitBrt(m.brt);
          m.brt = pad(p.bay + (p.bay % 2 ? 2 : 4), 3) + pad(p.row) + pad(p.tier);
          injected.push({ kind, cntr: m.cntr });
        }
        break;
      case 'WEIGHT':
        if ((m = take(V.loa))) { m.kg = Math.round(m.kg * (1.12 + rng() * 0.2)); injected.push({ kind, cntr: m.cntr }); }
        break;
      case 'ISO':
        if ((m = take(V.dis))) { m.iso = m.iso === '45R1' ? '45G1' : m.iso.startsWith('45') ? '42G1' : '22R1'; injected.push({ kind, cntr: m.cntr }); }
        break;
      case 'FULL_EMPTY':
        if ((m = take(V.dis))) { m.full = !m.full; injected.push({ kind, cntr: m.cntr }); }
        break;
      case 'DUPLICATE':
        if ((m = take(V.dis))) { V.dis.push({ ...m, time: new Date(Date.parse(m.time) + 9 * 60000).toISOString() }); injected.push({ kind, cntr: m.cntr }); }
        break;
      case 'TIMING':
        if ((m = take(V.loa))) { m.time = new Date(Date.parse(V.v.berth[1]) + (40 + rng() * 80) * 60000).toISOString(); injected.push({ kind, cntr: m.cntr }); }
        break;
      case 'GATE_OUT_GHOST': {
        // The terminal reports a gate-out for a box it never reported discharging.
        const victim = take(V.dis);
        if (victim) {
          V.dis = V.dis.filter((x) => x !== victim);
          gate.push({ cntr: victim.cntr, iso: victim.iso, full: victim.full, dir: 'OUT', time: new Date(Date.parse(V.v.berth[1]) - 30 * 60000).toISOString(), gate: (gate[0]?.gate) || 'Main gate' });
          injected.push({ kind, cntr: victim.cntr });
        }
        break;
      }
      case 'GATE_IN_NO_BOOKING': {
        const cntr = freshNumber();
        usedCntr.add(cntr);
        gate.push({ cntr, iso: '45G1', full: true, dir: 'IN', time: timeIn(rng, V.v.berth), gate: (gate[0]?.gate) || 'Main gate' });
        injected.push({ kind, cntr });
        break;
      }
    }
  }
  return { vessels, gate, injected };
}

// ---------- ghost text ----------

const SEV = { high: 3, medium: 2, low: 1 };

const TEXT = {
  DIS_MISSING: (g) => ({
    title: 'Discharge never reported',
    carrier: `Plans ${g.cntr} off ${g.vessel} from bay ${g.at}.`,
    terminal: 'No discharge report for this box.',
    why: 'Either it is still aboard and sails on, or it is on the quay and nobody can release it.',
    next: 'Ask the terminal to confirm the box on the quay or on board before the ship sails.',
  }),
  DIS_UNPLANNED: (g) => ({
    title: 'Box came off that the carrier never planned',
    carrier: `No record of ${g.cntr} on ${g.vessel}.`,
    terminal: `Reports ${g.cntr} discharged at ${g.when}.`,
    why: 'An overlanded box: it may belong at another port, and nobody will bill or release it here.',
    next: 'Check the last ports\' load lists for it and raise an overlanded-cargo case.',
  }),
  LOA_SHUTOUT: (g) => ({
    title: 'Planned load left behind',
    carrier: `Plans ${g.cntr} aboard ${g.vessel} in bay ${g.at}.`,
    terminal: 'No loading report for this box.',
    why: 'Shut out: the customer thinks it sailed, and the next port\'s plan is wrong.',
    next: 'Rebook it on the next sailing and tell the customer before the cutoff passes.',
  }),
  LOA_UNPLANNED: (g) => ({
    title: 'Loaded without a booking',
    carrier: `No booking for ${g.cntr} on ${g.vessel}.`,
    terminal: `Reports ${g.cntr} loaded at ${g.when}.`,
    why: 'A box aboard that nobody will bill, and a slot the plan thinks is empty.',
    next: 'Find the shipper through the gate-in record and add or correct the booking.',
  }),
  POSITION: (g) => ({
    title: 'Stowed in a different slot',
    carrier: `Plans ${g.cntr} in bay ${g.at}.`,
    terminal: `Reports it loaded in bay ${g.atTerminal}.`,
    why: 'The next port discharges from the wrong slot, and stability and lashing figures drift.',
    next: 'Send the corrected position in the departure stowage plan (BAPLIE).',
  }),
  WEIGHT: (g) => ({
    title: 'Weight does not match the VGM',
    carrier: `Declared VGM ${g.kgCarrier.toLocaleString('en-US')} kg.`,
    terminal: `Weighed ${g.kgTerminal.toLocaleString('en-US')} kg.`,
    why: 'A misdeclared weight affects the ship\'s stability plan and can mean a fine.',
    next: 'Ask the shipper to confirm the VGM and update the stowage plan.',
  }),
  ISO: (g) => ({
    title: 'Container type differs',
    carrier: `Records ${g.cntr} as ${g.isoCarrier}.`,
    terminal: `Reports it as ${g.isoTerminal}.`,
    why: g.isoCarrier.includes('R') || g.isoTerminal.includes('R') ? 'A reefer recorded as dry (or the reverse) can lose its power plug and the cargo.' : 'A wrong size or type breaks yard planning and the bill.',
    next: 'Check the box at the yard and correct the master record.',
  }),
  FULL_EMPTY: (g) => ({
    title: 'Full or empty disagrees',
    carrier: `Records ${g.cntr} as ${g.fullCarrier ? 'full' : 'empty'}.`,
    terminal: `Reports it ${g.fullTerminal ? 'full' : 'empty'}.`,
    why: 'Empties go to the depot and fulls to the customer: one of them is heading the wrong way.',
    next: 'Hold the release until the status is confirmed.',
  }),
  DUPLICATE: (g) => ({
    title: 'Same move reported twice',
    carrier: `One discharge of ${g.cntr} expected.`,
    terminal: `Two discharge reports, ${g.when} and ${g.when2}.`,
    why: 'Double counting inflates the crane bill and the box counts.',
    next: 'Ask the terminal to cancel the second report.',
  }),
  TIMING: (g) => ({
    title: 'Move reported after the ship left',
    carrier: `${g.vessel} departs ${g.departs}.`,
    terminal: `Reports ${g.cntr} loaded at ${g.when}.`,
    why: 'A time outside the berth window usually means a late or keyed-in report.',
    next: 'Confirm the actual load time with the terminal before the report goes to customs.',
  }),
  GATE_OUT_GHOST: (g) => ({
    title: 'Left the gate without coming off the ship',
    carrier: `Still shows ${g.cntr} aboard ${g.vessel}.`,
    terminal: `Gate-out at ${g.gate}, ${g.when}, with no discharge report.`,
    why: 'A box out on the road that the carrier still thinks is on the ship: demurrage, release and customs all go wrong.',
    next: 'Ask the terminal for the missing discharge report and check the release.',
  }),
  GATE_IN_NO_BOOKING: (g) => ({
    title: 'Gate-in with no booking',
    carrier: `No booking for ${g.cntr}.`,
    terminal: `Gate-in at ${g.gate}, ${g.when}.`,
    why: 'A box in the yard that no ship is planned to take.',
    next: 'Match it to a booking or return it before storage charges start.',
  }),
};

const SEVERITY = {
  DIS_MISSING: 'high', DIS_UNPLANNED: 'high', LOA_SHUTOUT: 'high', LOA_UNPLANNED: 'high',
  GATE_OUT_GHOST: 'high', WEIGHT: 'high', POSITION: 'medium', ISO: 'medium',
  FULL_EMPTY: 'medium', GATE_IN_NO_BOOKING: 'medium', DUPLICATE: 'low', TIMING: 'low',
};

let TZ = 'America/New_York';
const hhmm = (iso) => (iso ? new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: TZ }) : '');

// ---------- reconcile ----------

export function reconcile(day, seed = 7, opts = {}) {
  const rng = rngFrom((seed ^ 0x9E3779B9) >>> 0);
  TZ = opts.timeZone || 'America/New_York';
  const port = day.port || 'USCHS';
  const totalPlanned = day.vessels.reduce((n, v) => n + v.discharge.length + v.load.length, 0);
  const count = opts.ghosts ?? Math.max(6, Math.min(14, Math.round(totalPlanned * 0.012)));
  const act = terminalActuals(day, rng, count);

  // 1. The terminal writes its EDI.
  const edi = { coarri: {}, codeco: {} };
  let ctrl = 1000 + Math.floor(rng() * 8000);
  for (const V of act.vessels) {
    edi.coarri[V.v.id] = {
      discharge: writeCoarri(V.v, V.dis, 'DIS', port, ctrl++),
      load: writeCoarri(V.v, V.loa, 'LOA', port, ctrl++),
    };
  }
  const terminalCode = day.vessels[0]?.terminal || 'TERMINAL';
  const lastTime = act.gate.reduce((t, g) => (g.time > t ? g.time : t), day.vessels[0]?.berth[1] || new Date().toISOString());
  edi.codeco.in = writeCodeco(act.gate.filter((g) => g.dir === 'IN'), 'IN', terminalCode, port, ctrl++, lastTime);
  edi.codeco.out = writeCodeco(act.gate.filter((g) => g.dir === 'OUT'), 'OUT', terminalCode, port, ctrl++, lastTime);

  // 2. The agent reads the EDI back.
  const reported = [];
  for (const id of Object.keys(edi.coarri)) {
    for (const m of readMoves(edi.coarri[id].discharge)) reported.push({ ...m, vesselId: id });
    for (const m of readMoves(edi.coarri[id].load)) reported.push({ ...m, vesselId: id });
  }
  const gateReported = [...readMoves(edi.codeco.in), ...readMoves(edi.codeco.out)];

  // 3. Compare with the carrier's records.
  const yardBy = new Map(day.yard.map((y) => [y.cntr, y]));
  const bookedLoads = new Set(day.vessels.flatMap((v) => v.load.map((s) => s.cntr)));
  const knownCntr = new Set([...day.vessels.flatMap((v) => [...v.discharge, ...v.load].map((s) => s.cntr)), ...day.gate.map((g) => g.cntr), ...day.yard.map((y) => y.cntr)]);
  const ghosts = [];
  const add = (kind, g) => {
    const t = TEXT[kind](g);
    ghosts.push({
      id: `G${String(ghosts.length + 1).padStart(2, '0')}`,
      type: kind, severity: SEVERITY[kind], cntr: g.cntr, vessel: g.vesselId || null,
      where: g.where, time: g.time || null,
      title: t.title, carrierSays: t.carrier, terminalSays: t.terminal, why: t.why, next: t.next,
      label: 'Simulated EDI',
    });
  };
  const vesselWhere = (v, brt) => ({ kind: 'vessel', vessel: v.id, terminal: v.terminal, ...splitBrt(brt) });
  const yardWhere = (cntr, v) => {
    const y = yardBy.get(cntr);
    return y ? { kind: 'yard', terminal: v?.terminal, block: y.block, bay: y.bay, row: y.row, tier: y.tier } : null;
  };

  let matched = 0;
  for (const v of day.vessels) {
    for (const kind of ['DIS', 'LOA']) {
      const planned = kind === 'DIS' ? v.discharge : v.load;
      const rep = reported.filter((r) => r.vesselId === v.id && r.kind === kind);
      const repBy = new Map();
      for (const r of rep) {
        if (!repBy.has(r.cntr)) repBy.set(r.cntr, []);
        repBy.get(r.cntr).push(r);
      }
      const planBy = new Map(planned.map((s) => [s.cntr, s]));
      for (const s of planned) {
        const rs = repBy.get(s.cntr);
        const at = normBrt(s.brt);
        if (!rs) {
          const gateOut = gateReported.find((g) => g.kind === 'OUT' && g.cntr === s.cntr);
          if (kind === 'DIS' && gateOut) {
            add('GATE_OUT_GHOST', { cntr: s.cntr, vesselId: v.id, vessel: v.name, gate: gateOut.gate, when: hhmm(gateOut.time), time: gateOut.time, where: { kind: 'gate', terminal: v.terminal, gate: gateOut.gate } });
          } else if (kind === 'DIS') {
            add('DIS_MISSING', { cntr: s.cntr, vesselId: v.id, vessel: v.name, at, where: vesselWhere(v, at) });
          } else {
            add('LOA_SHUTOUT', { cntr: s.cntr, vesselId: v.id, vessel: v.name, at, where: yardWhere(s.cntr, v) || vesselWhere(v, at) });
          }
          continue;
        }
        matched++;
        const r = rs[0];
        if (rs.length > 1) add('DUPLICATE', { cntr: s.cntr, vesselId: v.id, when: hhmm(rs[0].time), when2: hhmm(rs[1].time), time: rs[1].time, where: vesselWhere(v, at) });
        if (kind === 'LOA' && normBrt(r.brt) !== at) add('POSITION', { cntr: s.cntr, vesselId: v.id, at, atTerminal: normBrt(r.brt), time: r.time, where: vesselWhere(v, r.brt) });
        if (Math.abs(r.kg - s.kg) > Math.max(500, s.kg * 0.05)) add('WEIGHT', { cntr: s.cntr, vesselId: v.id, kgCarrier: Math.round(s.kg), kgTerminal: Math.round(r.kg), time: r.time, where: vesselWhere(v, r.brt) });
        if (r.iso !== s.iso) add('ISO', { cntr: s.cntr, vesselId: v.id, isoCarrier: s.iso, isoTerminal: r.iso, time: r.time, where: yardWhere(s.cntr, v) || vesselWhere(v, at) });
        if (r.full !== (s.full !== false)) add('FULL_EMPTY', { cntr: s.cntr, vesselId: v.id, fullCarrier: s.full !== false, fullTerminal: r.full, time: r.time, where: yardWhere(s.cntr, v) || vesselWhere(v, at) });
        const t = Date.parse(r.time);
        if (t < Date.parse(v.berth[0]) - 30 * 60000 || t > Date.parse(v.berth[1]) + 30 * 60000) add('TIMING', { cntr: s.cntr, vesselId: v.id, vessel: v.name, departs: hhmm(v.berth[1]), when: hhmm(r.time), time: r.time, where: vesselWhere(v, r.brt) });
      }
      for (const [cntr, rs] of repBy) {
        if (planBy.has(cntr)) continue;
        const r = rs[0];
        add(kind === 'DIS' ? 'DIS_UNPLANNED' : 'LOA_UNPLANNED', { cntr, vesselId: v.id, vessel: v.name, when: hhmm(r.time), time: r.time, where: kind === 'DIS' ? (yardWhere(cntr, v) || vesselWhere(v, r.brt)) : vesselWhere(v, r.brt) });
      }
    }
  }
  for (const g of gateReported) {
    if (g.kind === 'IN' && !bookedLoads.has(g.cntr) && !knownCntr.has(g.cntr)) {
      add('GATE_IN_NO_BOOKING', { cntr: g.cntr, gate: g.gate, when: hhmm(g.time), time: g.time, where: { kind: 'gate', terminal: terminalCode, gate: g.gate } });
    }
  }

  ghosts.sort((a, b) => SEV[b.severity] - SEV[a.severity] || String(a.time).localeCompare(String(b.time)));
  ghosts.forEach((g, i) => { g.id = `G${String(i + 1).padStart(2, '0')}`; });

  const bySev = { high: 0, medium: 0, low: 0 };
  const byType = {};
  for (const g of ghosts) { bySev[g.severity]++; byType[g.type] = (byType[g.type] || 0) + 1; }
  const reportedMoves = reported.length;
  return {
    label: 'Simulated EDI',
    edi,
    ghosts,
    injected: act.injected,
    summary: {
      plannedMoves: totalPlanned,
      reportedMoves,
      gateReports: gateReported.length,
      matched,
      matchRate: totalPlanned ? matched / totalPlanned : 1,
      ghosts: { total: ghosts.length, ...bySev },
      byType,
      headline: ghosts.length
        ? `${ghosts.length} ghosts in ${totalPlanned.toLocaleString('en-US')} planned moves, ${bySev.high} need action today`
        : `All ${totalPlanned.toLocaleString('en-US')} planned moves reconcile`,
    },
  };
}

// ---------- a sample day, for testing and the demo page ----------

export function sampleDay(seed = 3) {
  const rng = rngFrom(seed);
  const names = ['Lantern Hill', 'Atlas Bloom', 'Pine Harbor', 'Granite Sound'];
  const terminals = ['Wando Welch', 'Wando Welch', 'Leatherman', 'North Charleston'];
  const isos = ['45G1', '45G1', '45G1', '42G1', '22G1', '45R1'];
  const base = Date.parse('2026-09-02T06:00:00Z');
  const nextNumber = numberer(rng);
  const vessels = names.map((name, i) => {
    const start = base + i * 3.5 * 3600000;
    const end = start + (14 + rng() * 6) * 3600000;
    const mk = (n, loading) => Array.from({ length: n }, () => {
      const iso = pick(rng, isos);
      const bay = 1 + 2 * Math.floor(rng() * 30);
      return {
        cntr: nextNumber(), iso,
        kg: Math.round((iso.startsWith('2') ? 9000 : 14000) + rng() * 14000),
        full: rng() > 0.12,
        brt: pad(bay, 3) + pad(Math.floor(rng() * 18) + 1) + pad(loading ? 82 + 2 * Math.floor(rng() * 5) : 2 + 2 * Math.floor(rng() * 6)),
      };
    });
    return {
      id: `V${i + 1}`, name, voyage: `${String.fromCharCode(65 + i)}${40 + i}E`, terminal: terminals[i],
      berth: [new Date(start).toISOString(), new Date(end).toISOString()],
      discharge: mk(160 + Math.floor(rng() * 120), false),
      load: mk(150 + Math.floor(rng() * 120), true),
    };
  });
  const yard = [];
  const gate = [];
  for (const v of vessels) {
    for (const s of v.load) {
      yard.push({ cntr: s.cntr, block: `${v.terminal[0]}${1 + Math.floor(rng() * 9)}`, bay: 1 + Math.floor(rng() * 40), row: 1 + Math.floor(rng() * 6), tier: 1 + Math.floor(rng() * 4) });
      if (rng() < 0.6) gate.push({ cntr: s.cntr, dir: 'IN', time: new Date(Date.parse(v.berth[0]) - rng() * 36 * 3600000).toISOString(), gate: `${v.terminal} gate` });
    }
    for (const s of v.discharge) {
      if (rng() < 0.25) gate.push({ cntr: s.cntr, dir: 'OUT', time: new Date(Date.parse(v.berth[1]) + rng() * 4 * 3600000).toISOString(), gate: `${v.terminal} gate` });
    }
  }
  return { date: '2026-09-02', port: 'USCHS', vessels, yard, gate };
}
