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
- Dec 5 polish pass (Claude, from the 7-item list): all seven done in this build. Crane rates show as one pill per terminal and single-crane pills only when zoomed in; block letters stay off labels and out of the Equipment view. Ghost markers slide clear of label text; gate, traffic and crane tags step off map labels; tags slide sideways to fit instead of being cut at an edge; map labels hide under the tab row, layer row and panel. Phone: one compact bar (header, short tabs, Layers), the panel starts as a peek, compass and full-screen sit above it, and a tapped ghost pans so its marker sits between the bar and the sheet. KPI values break only between parts; one Simulated badge per section; only Public data rows carry a badge. Wording: "crane counts from SC Ports' public pages", "the aircraft carrier Yorktown", stored weather shows its date and time. Also: ETA-coloured truck dots in Intermodal; the Next arrival card moves under the header at 641–1180 px instead of hiding.
- Justin's own story, two touches, no carrier named: a "Why this exists" note under the Ghost hunter EDI summary (open on desktop, one line with a tap to expand on phone), and one line under the credit on the "What data do you have?" card.
- Dec 5 re-review after the polish pass (fresh reviewer, real shots side by side): Newark 9; Charleston desktop 6.5, phone 5. Still does not match. What is left is structural, not small fixes:
  1. Framing: the default and Marine views centre on open water and Drum Island; terminals sit in the corners and ships are specks. Frame each view on its subject (Newark centres on the runways).
  2. Too many panels: title card, Next arrival, KPI panel, tabs and layer chips box the map in; the KPI panel shows a half-cut line at its bottom.
  3. Equipment layer reads as paint splatter (coloured discs over the yard, no legend).
  4. Ghost markers pile up at one berth; ships get two labels ("Atlas Bloom · bay plan" over "Atlas Bloom").
  5. Phone: map gets ~60% of the screen (Newark ~85%); tab bar is see-through (labels show through it); the open ghost card hides its marker; terminal chips cut mid-word ("Columbus Stre"); the bay plan draws as flat pastel blocks; "Simulated" shows 3-5 times per screen.
- Dec 5 risk recheck: fix first, two wording changes, nothing else.
  - Ghost hunter note: replace "Ghost hunter is that idea rebuilt: it reads both sides, finds every ghost and puts it on the map." with "Ghost hunter is a fresh take on that problem, built from scratch on simulated data: it reads both sides, flags the ghosts and puts them on the map." (avoids reading as a rebuild of a former employer's tool; "every" overclaims).
  - Picker: drop "Built by someone who worked these problems from the inside." (reads as a tagline and hints at insider data); use "Simulated data only. Not affiliated with SC Ports or any carrier." and make the picker's real-data sentence include crane counts (SC Ports' public pages).
- Dec 5 second pass (Claude, source commit c2aa265 in harbor-v4): the five gaps and both wording fixes, in this build.
  1. Framing: each view fits its terminal box plus berthed ships (Intermodal: the gate road), padded and capped at 4x home zoom; with layers on and no view, the camera fits all terminals instead of open water.
  2. One panel: tabs, Layers button and folding sections live in a single top-right card; chips and the Next arrival card are gone once layers are on.
  3. Equipment: white-ringed RTG and tractor markers plus a map key (bottom left; phone, under the header).
  4. Ghosts: one marker per ship, yard block, gate or terminal with a count; one label per ship ("Name · bay plan" button sits seaward of the hull).
  5. Phone: header plus about 85% map; solid tab bar; panel is a sheet with a handle; an open ghost card caps the sheet at half height and pans so its marker stays visible; slicer chips wrap whole; bay plan is a side profile (hull, hatch line, deck and hold tiers, bridge, bay numbers, bow); "Simulated" once in the panel plus the header line.
  Wording: the Ghost hunter note and the picker lines are as the risk recheck asked; the picker's real-data sentence names the crane counts (15 Wando Welch, 5 Leatherman, SC Ports' public pages). recon.js unchanged (matches `swarm/charleston-recon`).
  Not re-reviewed yet. Wando Welch sits near the north edge of the board, so the phone view shows some dark edge top right.
- Dec 5 re-review of the second pass (fresh reviewer, cloud and builder shots side by side with Newark): Newark 9 desktop, 9 phone; Charleston 6 desktop, 5 phone. Does not match. Fixes, most important first:
  1. Phone (Marine, Recon, Equipment, ghost card, bay plan): a black void fills the top 15-30% with the board edge showing. Lower the pitch or zoom about one level so land runs from header to tab bar (as Intermodal phone does). With a sheet open, centre the subject in the map strip above it; the bay plan shot shows no ship and the selected ghost sits under the compass.
  2. Desktop (all four views): the terminal sits lower left and housing/highway to the north take about 40% of the frame. Pad the camera for the 370px panel and centre on berths and yard; Intermodal: centre the gate and its queue.
  3. Ships at berth (Marine, both sizes): hulls are a few pixels wide under the cranes, so "bay plan" labels point at bare wharf. Bigger or outlined hulls, labels attached to them.
  4. Phone label collisions: Marine "Pine Harbor · bay plan" covers the crane pill ("15 working" cut); Equipment crane pill on "Pine Harbor"; All layers gate label over ghost "2" and "Slow traffic" on the crane pill. Add collision priority, move the crane pill off the wharf. Phone equipment dots (~4px) too small.
  5. Desktop panels: ghost card and bay plan run full height over the fullscreen/compass buttons and credits (cap height, scroll inside); tab strip clips "Layers" and "Marine"; header cuts at "stored Dec 4,...".
  Also: cloud Equipment/Intermodal desktop shots showed an empty beige yard (builder's shots have stacks; check load order); pale wash muddies the Marine desktop yard; desktop opens on a modal with "Next arrival" competing; picking a ghost on desktop doesn't fly to or highlight it.
- Dec 5 risk recheck of the second pass: fix first, two items, nothing public until done.
  - "Why this exists" note: "I built the team a reconciliation tool, and they were still using it years after I left" describes a former employer's internal tools and how they work today, and next to "a fresh take" reads as a rebuild; "always disagreed" overclaims. Suggested text: "Years ago I worked in equipment, alongside marine operations and vessel reconciliation, at an ocean carrier. A carrier's plan and a terminal's EDI rarely match perfectly, and finding the gaps by hand takes hours of spreadsheets. Ghost hunter is my own independent take on that problem, built from scratch on simulated data with no employer's code or data: it reads both sides, flags the ghosts and puts them on the map." (Justin's call: it drops his line about the tool.)
  - Add to About this model, after "The light is held at mid-morning.": "Simulated data only. Not affiliated with or endorsed by SC Ports, any terminal operator or any carrier."
  - Optional: "Kestrel Bay" is a real registered vessel (IMO 9071478); rename (e.g. "Kestrel Shoal", check it too).
  - Clean: no carrier, employer or client names; EDI uses generic CARRIER/TERMINAL ids; only QZXU/ZRPU/ZKLU/ZWTU containers; nothing calls ships "live"; crane counts match SC Ports' crane specs page; network calls only api.weather.gov, NOAA tides, same-origin data, /t.js.
- Dec 5 third pass (Claude, source commit c8dfdad in harbor-v4): the re-review's five fixes, the yard items and the risk recheck's wording, in this build.
  1. Phone: views look more steeply down (28°) and `keepInside` closes in until no screen corner shows the board's edge; Marine and Recon frame the berths (ships and cranes), Equipment the yard. With a sheet open, the ghost or the bay plan's ship flies to the middle of the map strip above it (clear of the compass).
  2. Desktop: every view fits the berths, cranes and yard blocks left of the panel, with no board edge; Intermodal fits the gate and the last ~1 km of its queue road. Picking a ghost flies to it on desktop too.
  3. Ships at berth: a white halo under each hull (rim about 4 px at any zoom); "bay plan" labels stand on the hull's upper end.
  4. Labels: ghost markers outrank gate, crane-summary and traffic tags, which step clear of them and of each other or hide (never cut); the crane pill sits further inland, off the wharf; equipment dots keep a minimum size on screen; yard-fill tags are off on phones.
  5. Desktop panel stops above the compass, full-screen button and credits and scrolls inside; all five tabs show whole; the header shows a stored reading as "stored Dec 4" (full time in the weather card). The picker hides the Next arrival card while open.
  Also: no yard wash in Marine. Yards show their stacks in every builder shot (headless Chrome, 9 s after load); the empty beige yard in the cloud shots was likely a shot taken before the closer detail level finished building.
  Wording: the "Why this exists" note is Justin's Dec 5 text (sign-off kept); About this model adds "Simulated data only. Not affiliated with or endorsed by SC Ports, any terminal operator or any carrier."; "Kestrel Bay" is now "Tamsel Reach" (invented; not checked against a ship registry). recon.js unchanged.
  Not re-reviewed yet.
- Review shots: `review/charleston-*.png` (builder's, Dec 5 third pass: views, ghosts, picker, all layers and bay plan, rendered in headless Chrome at 1440×900 and 390×844). Cloud shots of the built copy and side-by-sides are on the project drive, not in this repo.
- Dec 5 re-review of the third pass (fresh reviewer; builder's GPU shots as the true render, cloud shots second): Newark 8.5 desktop, 9 phone; Charleston 6 desktop, 7.5 phone. Does not match: phone is close, desktop is the gap. (Cloud desktop shots at 9 s showed an empty yard; at 25 s the render matches the builder's, so that was software-render timing, not a bug.) Fixes, most important first:
  1. Desktop Marine, Recon, Equipment: one camera puts the berth line at about x=80-250 inside the dark vignette, so ships barely show and about 40% of the frame is upland grass and houses. Centre on the berth and ships, zoom in about one level, right padding about 400px for the panel. Show the per-crane rate badges (27/h ...) as phone does.
  2. Intermodal, both sizes: truck queue drawn as orange blob ellipses running through the stacks. Draw trucks or a queue line along the real gate road out to Long Point Rd and I-526, show the rail ramp; phone zoom out about one level; no grass or trees between yard stacks.
  3. Equipment phone: berth cut at left edge, tractor dots pile on the screen edge, legend covers top left (and hides 27/h, 32/h badges in all-layers); crane pill and terminal label sit on markers. Centre the terminal; fold the legend into a chip or the sheet.
  4. Recon and ghosts: desktop ghost markers are small red dots (bigger, halo, severity colour); phone Recon shows 3 of 14 ghosts with the gate cluster off screen (frame them all); desktop ghost pick should fly to it with panel offset.
  5. Ghost card phone: "Carrier vs terminal EDI" header clipped under the grab handle; start the sheet at about 40%.
  Better than expected: phone Marine/Recon berth view as crisp as Newark's planes; bay plan is a showcase piece; picker clean.
- Dec 5 risk recheck of the third pass: fix first, two items.
  - Vessel "Blue Heron" is a real registered name (e.g. IMO 8511897): rename to a new invented name checked on a vessel database. Other 19 names spot-checked, no exact match found (not exhaustive).
  - "Why this exists" note (optional tightening for a carrier reader): "Years ago I worked in equipment, alongside marine operations and vessel reconciliation, at an ocean carrier. A carrier's plan and a terminal's EDI don't always line up, and finding the gaps by hand was slow, so I built a reconciliation tool for my team. Ghost hunter is a new, independent project on the same general problem, built from scratch on simulated data with no employer's code, data or designs: it reads both sides, flags the ghosts and puts them on the map."
  - Optional: use the About disclaimer wording in the picker too. Clean otherwise: no employer or carrier names, disclaimers visible, no "live" ships, crane counts confirmed, hosts only NWS, NOAA, own data, /t.js.

## Local edits a source rebuild must carry over

- `sf/index.html`: the OpenStreetMap credit lines, the desktop fog (`sf/assets/sf-Fg4wNt7q.js`), and the intro line under the title ("A personal project: a small model of San Francisco and the bay, lit by the real sun and the current weather."), hidden on preview links with `?time`, `?cloud` or `?wx`.
- `port/index.html` and `port/assets/index-*.css`: the even corner fog, and the intro line "…with simulated ships and the latest weather and water levels." Never the word "live" on the Port (risk review, Dec 5).

## Where the homepage room script lives

Not in this repo. Its source is `room/src/room.js` in the build workspace, bundled to `assets/room-<hash>.js` by `room/build.sh`. Tags copy each card's badge and button text, so adding a table only needs a new card in `#collection`.
