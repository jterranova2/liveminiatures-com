# Ghost hunter (charleston-recon)

Reconciles a carrier's own records for one port day with the terminal's EDI for
that day, and returns every "ghost": a move one side has and the other doesn't,
or where the two disagree. **Everything is simulated.** No real carrier,
terminal, vessel or container data, and the owner prefixes (`QZXU`, `ZRPU`,
`ZKLU`, `ZWTU`) are made up and were checked as unregistered on
bic-code.org on Dec 5 2026 (`ZGHU` was dropped: it is a registered code). Label anything drawn from this "Simulated EDI".

- `recon.js`: the module (ES module, no dependencies, runs in browser and Node).
- `index.html`: a standalone console that runs `sampleDay()` through
  `reconcile()` (`?seed=N` changes the day).

## Use

```js
import { reconcile } from './recon.js';
const out = reconcile(day, 7);           // same day + seed = same ghosts
// out.summary.headline  -> "14 ghosts in 1,742 planned moves, 8 need action today"
// out.ghosts            -> sorted high, medium, low, then by time
// out.edi.coarri[vesselId].discharge   -> raw EDIFACT text the terminal "sent"
```

Options: `reconcile(day, seed, { ghosts: 10, timeZone: 'America/New_York' })`.
Default ghost count is `max(6, min(14, round(plannedMoves * 0.012)))`.

## Input: the carrier's view of the day

```js
day = {
  date: '2026-09-02', port: 'USCHS',
  vessels: [{
    id: 'V1', name: 'Lantern Hill', voyage: 'A40E', terminal: 'Wando Welch',
    berth: [startISO, endISO],
    discharge: [slot], load: [slot],
  }],
  yard: [{ cntr, block: 'W3', bay: 12, row: 4, tier: 2 }],   // carrier thinks it's here
  gate: [{ cntr, dir: 'IN' | 'OUT', time: ISO, gate: 'Wando Welch gate' }],
}
slot = { cntr: 'QZXU1234568', iso: '45G1', kg: 21400, full: true, brt: '0120486' }
```

- `cntr` must be a valid ISO 6346 number (`validContainer()`, `checkDigit()`).
  Numbers must be unique across the day; `numberer(rng)` gives unique ones.
- `brt` is the stow cell, bay-row-tier: 6 digits (`BBRRTT`) or 7 (`BBBRRTT`).
- Load containers should also appear in `yard` (staged for loading).

## Output

```js
{
  label: 'Simulated EDI',
  edi: { coarri: { V1: { discharge: 'UNB+...', load: '...' } },
         codeco: { in: '...', out: '...' } },
  ghosts: [ghost],
  injected: [...],            // what was planted, for tests
  summary: { plannedMoves, reportedMoves, gateReports, matched, matchRate,
             ghosts: { total, high, medium, low }, byType, headline },
}
ghost = {
  id: 'G01', type: 'DIS_MISSING', severity: 'high', cntr, vessel: 'V1',
  where: { kind: 'vessel', vessel: 'V2', terminal, bay, row, tier }  // or
         { kind: 'yard', terminal, block: 'W7', bay, row, tier }     // or
         { kind: 'gate', terminal, gate: 'Wando Welch gate' },
  time: ISO, title, carrierSays, terminalSays, why, next, label: 'Simulated EDI',
}
```

`where` is what to pin on the map: a vessel's stow cell, a yard slot, or a gate.

## Ghost types

| type | severity | meaning |
|---|---|---|
| DIS_MISSING | high | carrier planned a discharge, terminal never reported it |
| DIS_UNPLANNED | high | terminal discharged a box the carrier didn't plan |
| LOA_SHUTOUT | high | planned load not reported loaded (left behind) |
| LOA_UNPLANNED | high | terminal loaded a box the carrier didn't plan |
| GATE_OUT_GHOST | high | terminal gated a box out that carrier shows on board or in yard |
| WEIGHT | high | reported gross weight off by more than the VGM tolerance |
| POSITION | medium | loaded to a different stow cell than planned |
| ISO | medium | size/type code differs |
| FULL_EMPTY | medium | full/empty status differs |
| GATE_IN_NO_BOOKING | medium | box gated in with no booking on the carrier side |
| DUPLICATE | low | same move reported twice |
| TIMING | low | move reported far outside the vessel's berth window |

## EDI written

UN/EDIFACT D.95B. COARRI `BGM+98` (discharge report) and `BGM+270` (loading
report), one per vessel per direction; CODECO `BGM+34` (gate-in) and
`BGM+36` (gate-out). Each container is an `EQD+CN` group with `DTM+203`,
`LOC+147` (stow cell) and `MEA+AAE+VGM`. `parseEdifact()` and `readMoves()`
read it back, so the comparison really runs on parsed EDI.

## Tests

`node recon-test.mjs` (kept outside the repo) checks check digits, uniqueness,
that every planted ghost is found, no false positives, a location on every
ghost and the COARRI round trip, over seeds 1 to 60.
