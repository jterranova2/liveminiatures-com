# Handoff: liveminiatures.com

Read AGENTS.md first for the standing rules. This file says where things stand.

## Live now (Dec 5, 2026, main b2a00e5 and later)

- Homepage: a dark gallery room with four open display tables (no glass, at Justin's ask). Newark, San Francisco, San José and the Port.
- Port Newark and Elizabeth (`/port/`): Port v11 since Dec 5 (source `swarm/port-v11` 5bff9b0; fresh review Newark 9, v11 8 desktop / 7.5 phone, v10 was 7). Ships simulated; tagged "Simulated" everywhere, never "Live".
- Every map shows "Created by Justin Terranova" on desktop and phone.
- San Francisco's homepage picture (`media/sf*.webp`, day, dusk, night): a closer angle with the Golden Gate, downtown and the Bay Bridge in frame (Dec 5). Camera for a reshoot: default view, `?time=HHMM&wx=clear`, right-drag up 160 px, zoom in twice, right-drag left 160 px, zoom in twice more, at 1200x900.
- Before/after shots of the glass change: `/mnt/project-files/liveminiatures/home/glass-*` (on the project's shared drive, not in this repo).

## Next, in order

1. San José look check (Dec 5): passed. Live shots next to Newark on branch `swarm/sjc-check`; same engine, card and lighting.
2. Port v11 is live (Dec 5). Remaining gaps to Newark, per the reviewer: no focal point or motion (yards read as one even texture, small ships, a flat, mostly empty bay) and no coloured status tags or routes like Newark's. The homepage picture `media/port.webp` is still the v10 view; reshoot it if the yards change a lot.
3. California grid (`/cali/`): stays off until it passes the side-by-side. Another thread owns it.
4. Intro lines that say what is live: done Dec 5 for San Francisco and the Port (see below). Newark and San José run on justinterranova.com from their own source builds; their intro lines were left alone. If wanted, the Newark and San José sessions can add "with live flights, runways and weather from public feeds" in their source, after a risk check.

## Port of Charleston (`/charleston/`, branch `swarm/charleston`, not live)

- Built output only; source is `harbor-v4` on the Desktop (Desktop Engine session; its own HANDOFF.md there). Ghost hunter module: branch `swarm/charleston-recon`, `charleston-recon/recon.js` (copied unchanged into the build).
- Dec 5 review (fresh reviewer, real shots side by side): Newark 9, Charleston 6. Does not match yet. Stays off the site until it does.
- Dec 5 risk review: fix first, nothing high. Owner prefix ZGHU is a registered BIC code: dropped for QZXU in `recon.js` (31bf394) and patched in the built bundle here. A source rebuild must re-copy `recon.js` from `swarm/charleston-recon`.
- Polish list, most important first:
  1. Equipment view: crane-rate pills stack into a wall over ship labels; an "E" marker sits inside the Wando Welch name.
  2. Ghost and status dots drawn over label text ("Pine Har●or"); keep markers and labels apart.
  3. Text clipped at edges or under the controls (gate tag "...49 min t", ETD tag at the left edge, ship labels under the layer row, "Charleston Harbor" under the tab row).
  4. Phone: title card, tabs, layer row and panel leave ~40% for the map; compass sits under the panel. One compact bar on phone, panel starts as a peek.
  5. KPI panel: values wrap mid-phrase; one Simulated badge per section instead of every row; mark only the Public data rows.
  6. Phone ghost card covers ~60%: pan so the marker sits above the sheet.
  7. Wording: "crane counts from SC Ports' public pages"; "the aircraft carrier Yorktown"; stored weather shows its date and time.
- Review shots: `review/charleston-*.png` (builder's). Cloud shots of the built copy and side-by-sides are on the project drive, not in this repo.

## Local edits a source rebuild must carry over

- `sf/index.html`: the OpenStreetMap credit lines, the desktop fog (`sf/assets/sf-Fg4wNt7q.js`), and the intro line under the title ("A personal project: a small model of San Francisco and the bay, lit by the real sun and the current weather."), hidden on preview links with `?time`, `?cloud` or `?wx`.
- `port/index.html` and `port/assets/index-*.css`: the even corner fog, and the intro line "…with simulated ships and the latest weather and water levels." Never the word "live" on the Port (risk review, Dec 5).

## Where the homepage room script lives

Not in this repo. Its source is `room/src/room.js` in the build workspace, bundled to `assets/room-<hash>.js` by `room/build.sh`. Tags copy each card's badge and button text, so adding a table only needs a new card in `#collection`.
