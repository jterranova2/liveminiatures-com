# Handoff: liveminiatures.com

Read AGENTS.md first for the standing rules. This file says where things stand.

## Live now (Dec 5, 2026, main b2a00e5 and later)

- Homepage: a dark gallery room with four open display tables (no glass, at Justin's ask). Newark, San Francisco, San José and the Port.
- Port Newark and Elizabeth (`/port/`): Port v10, passed the side-by-side with Newark (Newark 8, Port 7). Ships simulated; tagged "Simulated" everywhere, never "Live".
- Every map shows "Created by Justin Terranova" on desktop and phone.
- San Francisco's homepage picture (`media/sf*.webp`, day, dusk, night): a closer angle with the Golden Gate, downtown and the Bay Bridge in frame (Dec 5). Camera for a reshoot: default view, `?time=HHMM&wx=clear`, right-drag up 160 px, zoom in twice, right-drag left 160 px, zoom in twice more, at 1200x900.
- Before/after shots of the glass change: `/mnt/project-files/liveminiatures/home/glass-*` (on the project's shared drive, not in this repo).

## Next, in order

1. San José look check (Dec 5): passed. Live shots next to Newark on branch `swarm/sjc-check`; same engine, card and lighting.
2. Port polish in its source build (Desktop Engine, harbor-v4): carry over the even corner fog from `port/assets/index-*.css`, nudge the camera east so the airfield strip leaves the bottom-left corner, larger and consistent ship tags, more variety in the yards. Desktop Engine is building it as `swarm/port-v11`; ship it only if it beats v10 side by side with Newark, and keep the intro line and corner fog.
3. California grid (`/cali/`): stays off until it passes the side-by-side. Another thread owns it.
4. Intro lines that say what is live: done Dec 5 for San Francisco and the Port (see below). Newark and San José run on justinterranova.com from their own source builds; their intro lines were left alone. If wanted, the Newark and San José sessions can add "with live flights, runways and weather from public feeds" in their source, after a risk check.

## Local edits a source rebuild must carry over

- `sf/index.html`: the OpenStreetMap credit lines, the desktop fog (`sf/assets/sf-Fg4wNt7q.js`), and the intro line under the title ("A personal project: a small model of San Francisco and the bay, lit by the real sun and the current weather."), hidden on preview links with `?time`, `?cloud` or `?wx`.
- `port/index.html` and `port/assets/index-*.css`: the even corner fog, and the intro line "…with simulated ships and the latest weather and water levels." Never the word "live" on the Port (risk review, Dec 5).

## Where the homepage room script lives

Not in this repo. Its source is `room/src/room.js` in the build workspace, bundled to `assets/room-<hash>.js` by `room/build.sh`. Tags copy each card's badge and button text, so adding a table only needs a new card in `#collection`.
