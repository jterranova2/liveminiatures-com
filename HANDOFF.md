# Handoff: liveminiatures.com

Read AGENTS.md first for the standing rules. This file says where things stand.

## Live now (Dec 5, 2026, main b2a00e5 and later)

- Homepage: a dark gallery room with four open display tables (no glass, at Justin's ask). Newark, San Francisco, San José and the Port.
- Port Newark and Elizabeth (`/port/`): Port v10, passed the side-by-side with Newark (Newark 8, Port 7). Ships simulated; tagged "Simulated" everywhere, never "Live".
- Every map shows "Created by Justin Terranova" on desktop and phone.
- San Francisco's homepage picture (`media/sf*.webp`, day, dusk, night): a closer angle with the Golden Gate, downtown and the Bay Bridge in frame (Dec 5). Camera for a reshoot: default view, `?time=HHMM&wx=clear`, right-drag up 160 px, zoom in twice, right-drag left 160 px, zoom in twice more, at 1200x900.
- Before/after shots of the glass change: `/mnt/project-files/liveminiatures/home/glass-*` (on the project's shared drive, not in this repo).

## Next, in order

1. Port polish in its source build (Desktop Engine, harbor-v4): carry over the even corner fog from `port/assets/index-*.css`, nudge the camera east so the airfield strip leaves the bottom-left corner, larger and consistent ship tags, more variety in the yards.
2. California grid (`/cali/`): stays off until it passes the side-by-side. Another thread owns it.
3. Short live-data intro line on each map that really is live, with a risk check.

## Where the homepage room script lives

Not in this repo. Its source is `room/src/room.js` in the build workspace, bundled to `assets/room-<hash>.js` by `room/build.sh`. Tags copy each card's badge and button text, so adding a table only needs a new card in `#collection`.
