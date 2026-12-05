# Handoff: liveminiatures.com

Read AGENTS.md first for the standing rules. This file says where things stand.

These notes are not published on the site: `_config.yml` excludes HANDOFF.md, AGENTS.md and README.md from the GitHub Pages build (they were public at /HANDOFF.html etc. until Dec 5).

## Live now (Dec 5, 2026, main b2a00e5 and later)

- Homepage: the turntable since Dec 5 (main f203cc2, Justin's pick; pass 2 main 1941ad2): one model at a time on a still pedestal table under a spotlight; click or tap the model to open its map. Newark, San Francisco, San José and the Port. The earlier room of four tables is kept at `/room/` as a fallback (see below).
- Port Newark and Elizabeth (`/port/`): Port v11 since Dec 5 (source `swarm/port-v11` 5bff9b0; fresh review Newark 9, v11 8 desktop / 7.5 phone, v10 was 7). Ships simulated; tagged "Simulated" everywhere, never "Live".
- Every map shows "Created by Justin Terranova" on desktop and phone.
- San Francisco map (Dec 5, Justin's ask: "a lot more city and a lot less lag"): starts closer (computer north-up, zoom 17.5 vs 11.8; phone 30 vs 27.4), can't zoom out past the start, and the land, roads and edge box are cut to the city plus both bridges. About a third less drawing per frame, download 5.9 to 4.4 MB, memory roughly halved. Before/after shots and the crop tools: `/mnt/project-files/liveminiatures/sf-crop/`.
- San Francisco's homepage picture (`media/sf*.webp`, day, dusk, night): a closer angle with the Golden Gate, downtown and the Bay Bridge in frame (Dec 5). Camera for a reshoot: default view, `?time=HHMM&wx=clear`, right-drag up 160 px, zoom in twice, right-drag left 160 px, zoom in twice more, at 1200x900.
- Before/after shots of the glass change: `/mnt/project-files/liveminiatures/home/glass-*` (on the project's shared drive, not in this repo).

## Map opening move (live Dec 5, main 845f7fa)
- Justin, Dec 5: "when people click on a map, could the map like zoom in a little bit and angle itself ... so that it kind of gives it a nice presentation and gives people the idea that they can move around with their mouse or with their finger." Then: "Do this one now".
- Port and San Francisco: on open the camera starts a bit wider (zoom x.82), near top-down (tilt x.4) and turned 0.5 rad, then eases over about 2.6 s to the home view, turns 0.06 rad past it and settles back (the drag hint). Camera tween only, no new renders.
- Skipped with reduced motion (and on the Port with `?v=`). Any drag, wheel or key on the Port, or any drag on SF, stops it where it is. Known small gaps (risk review): on SF a key or the Home button doesn't stop it (it ends at home ~3 s later); a phone rotated mid-move may leave the Port on the old orientation's view.
- Files: `port/assets/index-bc785a8c.js` (the Port's `Ze` start plus `lmGo`), `sf/assets/sf-e18b1355.js` (`lmIntro`, called on SF's first frame). Patch script (rebuilds both from the originals): `/mnt/project-files/liveminiatures/map-intro/patch.py` on the shared drive. Rollback: point `port/index.html` back to `index-ClIc-_7b.js` and `sf/index.html` to `sf-6f73d188.js` (both kept).
- Newark and San José are iframes of justinterranova.com/ewr/ and /sjc/, so they don't have this yet; their own sessions on that repo need to add it.
- Phone shot: `/mnt/project-files/liveminiatures/looks/map-intro-port-phone.jpg`.

## Homepage headline (Dec 5)
- Justin, Dec 5: "Real Places Built Small Live Data. So that it captures all the elements of it in one headline." The h1 now reads "Real places, built small." with "Live data." on its own line (`.h1c`), same size. Social titles unchanged.
- Risk review (fresh reviewer): passed; "Live data" holds because the airports show live flights, San Francisco live light and weather, and the port live weather and water levels, while its ships stay labelled Simulated on the page.

## Homepage stand: layout 1 and the cool room (live Dec 5, main 52419ff)
- Justin, Dec 5, after the sketch round: "I like the style of the table of the one we already have, and I like the angle of 1 ... I kind of like the background of B." He turned down every new table (reeded edge, marble, lacquer, glass), so the table itself is unchanged.
- Phone (layout 1): the stand is smaller (`PHONE_EL` 36, `PHONE_FILL` .72, capped so about 60 px stay clear on each side for the arrows on narrow phones); the arrows sit 29 px in from the stage edges. No model peeks in any more: on the first phone visit in a session (`lm-tt-nudge`) the arrows glow once. Swipe, arrows, dots and tap-to-open work as before.
- Room (look B's background): `BG` 0x040506 with fog .06, a soft cool beam cone (fresnel, additive, BackSide so the map stays sharp), 140 dust motes in the beam and 16 still haze planes in gray-blue (billboarded each render, faded near the floor so no hard lines). The table keeps its warm lights; the floor's light is turned gray-blue in its shader (`floorM.onBeforeCompile`) so the room reads cool. Nothing animates, so no battery cost.
- Script: `assets/turntable-09af862b.js`. Rollback: point both references in `index.html` back to `assets/turntable-48ac3003.js` (kept); no CSS changed.
- Checked live in Chrome at 1280x800, 430x733 and 390x844; arrows, swipe and the 3D stand loading from the live site. Risk review (fresh reviewer): passed.
- Shots (shared drive, not this repo): `/mnt/project-files/liveminiatures/looks/final-*` (before and after, desktop and phones). The sketch looks and their test source stay in that folder for reference; `turntable-looks-src.js` has test-only switches and must not ship.

## Homepage phone pass 3 (Dec 5)

- Justin, Dec 5: "doesn't look good on phone ... It doesn't seem like it's sized accordingly and also it's not clear that you can swipe to the left or right on the table to move to the next map ... it just needs to fit better onto a phone screen."
- Fit: under 900 px the stand gets the height left on the first screen. The script measures the words above and below it into `--tt-chrome` on `#hall`, and CSS sets the stage to `clamp(230px, 100svh - var(--tt-chrome), 100vw)`. The camera (46 degrees down, `PHONE_EL`) then fits the whole stand to the stage both ways and centres it. Descriptions keep two lines of room, so the stand doesn't jump between models.
- Swipe cues: brass arrows sit on the stand's left and right edges; the model follows your finger and the neighbour slides in from that edge; a swipe, the arrows or the dots slide the old model off one side and the next on from the other. On the first phone visit in a session (`sessionStorage` key `lm-tt-nudge`), the model stepped aside once and the next one peeked in (removed Dec 5, see above; now the arrows glow once). Hint line on phones: "swipe for more · tap to open".
- Safety net: the head script now drops `tt-on` at the page's load event if `window.lmTurn` never appeared (a script that fails to parse doesn't fire `onerror`).
- Script then: `assets/turntable-48ac3003.js`. Rollback from it: point both references in `index.html` back to `assets/turntable-98346527.js` (pass 2, kept) and restore the CSS from `git show 1941ad2:index.html`.
- Checked before the push at 390x844, 430x905, 390x664 (Safari with toolbars) and 375x560, plus 1280x800 desktop unchanged; swipe, tap-to-open and the broken-script fallback all tested. Risk review (fresh reviewer): passed.

## Homepage turntable pass 2 (live Dec 5, main 1941ad2)

- Justin, Dec 5 (voice): "I don't think the table should be spinning per se ... you should be able to click on the table or the link to go into the map deeper ... the table could look better, the lighting could look better ... it could be better optimized on phone."
- Now: the stand holds still at a set angle (`ANGLE` -0.2), with only a slight lean toward the pointer on a computer (none with reduced motion). No drag-to-turn. Pointing at the model lifts it a touch, shows a hand cursor and lights the Open button; a click or tap on the model or stand opens that map (`location.assign`). On phones a sideways swipe still changes models; dots and arrows too.
- Look: a pedestal table (turned walnut column, ebony top with brass edge, velvet inset, brass-ringed foot), softbox environment light, warm key spotlight with soft shadows, a fill, a wash and a rim light, and a soft floor pool. All drawn in the script, no new assets.
- Phone (under 900 px): smaller headline and tighter gaps so the stand, name, words, Open button and dots all fit on the first screen at 390x844; the stand fits 94% of the width; the hint line ("tap the model to open it") shows on phones too.
- Script: `assets/turntable-98346527.js`. Rollback to the spinning version: point both references in `index.html` back to `assets/turntable-310582d5.js` (kept) and restore the CSS with `git show f203cc2:index.html > index.html`.
- Checked live in Chrome at 1440x900, 390x844 and 430x905 (and 900x700 before the push); switching, hover, click-to-open (lands on `/ewr/`), empty-tap does nothing, no-WebGL fallback. Shots: `/mnt/project-files/liveminiatures/phone-fix/turntable2-*.png` (shared drive). Risk review (fresh reviewer): passed.

## Homepage turntable (live Dec 5, main f203cc2)

- Justin, Dec 5: "Let's try the turntable page and save the old page as a fallback option." It also answers his phone ask that each table's text sit right under its own table: on phones the model's name, words and button sit directly under the stand.
- Files: `index.html` (hero, stand, words, rail; `#collection` stays in the page and feeds the stand), `assets/turntable-<hash>.js` (readable source, no build step; rename to a new hash when it changes), `assets/three-0.160.0.module.min.js` with `three-0.160.0.LICENSE.txt` (three.js r160 from npm, unchanged, MIT).
- How it works: a head script adds `tt-on` to `<html>` when WebGL and modules are there; the script reads each `#collection a.tile` (name, `data-short` for the rail, kind, clock zone, `.live` badge text and `sim`, picture `src` after `/sky.js`, words, `.go` text, link), so a new public tile shows on the stand with no code change. Without WebGL, or if the script fails to load, `tt-on` is dropped and the plain collection list shows. It draws only while the stand is on screen.
- Layout: from 900 px wide, words left and the stand centred in the space to their right (it pulls back in narrow windows so the arrows fit), the collection rail along the bottom. Below 900 px it stacks: title, stand, model, dots, list.
- Fallback: `room/index.html` is the room homepage as it was (main 7db714d) with `<base href="/">`, `noindex`, its own canonical and no JSON-LD; its `#` links point at `/room/#...`. Not in the sitemap. It still uses `assets/room-06e21040.js`; don't delete that file.
- Rollback to the room: copy `room/index.html` over `index.html`, then remove the `<base>` and `noindex` lines, set the canonical back to `https://liveminiatures.com/`, restore the JSON-LD block from git (`git show 7db714d:index.html`), and change `/room/#tags` and `/room/#collection` back to `#tags` and `#collection`. Or simply `git show 7db714d:index.html > index.html`.
- Checked live in Chrome at 1440x900, 900x700, 390x844 and 430x905; `/room/` checked too. Shots: `/mnt/project-files/liveminiatures/phone-fix/caption-*.png` and `turntable-live-desktop-1440.png` (shared drive). Risk review (fresh reviewer): passed.
- Not done: `media/og-home.jpg` (share image) still shows the room; remake it from the turntable if wanted.

## Homepage phone layout (live Dec 5, main 67f3a56; now on the `/room/` fallback)

- Justin: "looks terrible on phone. Everything looks spaced weirdly." Cause: the phone view used a perspective camera, so the four tables grew down the page, the gaps widened, and each Open button sat on top of the next table.
- Fix: on phone the camera is near-flat (fov factor .08 vs 1.3, distance 2500 vs 80), and each table is placed so its label and button sit under it with a 72 px gap before the next table (measured per table, so short labels don't leave bigger gaps). Desktop and tablet unchanged (checked live at 1440x900: same layout numbers as before).
- Done by patching the minified bundle directly (no build workspace here): `assets/room-06e21040.js` = `assets/room-d4d2ff7d.js` plus the patch list in the shared drive's `liveminiatures/phone-fix/` notes. The same change is mirrored in `room-src/src/room.js` (backup `room-before-phonefix.js`), so a rebuild from source keeps it.
- Rollback: point the two references in `index.html` back to `assets/room-d4d2ff7d.js`.
- Checked live in Chrome at 390x844 and 430x932. Before/after shots: `/mnt/project-files/liveminiatures/phone-fix/` (shared drive).
- Not done: the no-WebGL phone fallback picture `media/room-phone.webp` still shows the old uneven spacing; reshoot it from the live page at 390 wide.

## Search and sharing (live since Dec 5, main 18c8941)

- What it adds: page titles and descriptions, share images (`media/og-*.jpg`), JSON-LD (WebSite, CollectionPage, BreadcrumbList, Airport/City/Place), favicons, an image sitemap, an "About the models" text section under the homepage collection, local fonts on About, and a `/ewr/` page (same wrapper as `/sjc/`, framing justinterranova.com/ewr/). `/ewr/` and `/sjc/` carry plain text under the model.
- justinterranova.com/sjc/ names liveminiatures.com/sjc/ as its canonical page. justinterranova.com/ewr/ is still its own page.
- Share images: `media/og-*.jpg`, 1200x630, made from the thumbnails in `thumbs/`, `sf-thumb/` and `sbs/`.
- Shipped Dec 5 at Justin's ask: `seo` (9bcc6dd, risk-reviewed) merged onto the homepage room (8047667). Checked live: titles, descriptions, canonicals and share images on home, /ewr/, /sjc/, /port/; `sitemap.xml` lists all six public pages; /ewr/ frame loads. Live shots: `/mnt/project-files/liveminiatures/seo/shots/live-*.png` (shared drive).
- Justin's step (his accounts): verify the domain in Google Search Console (DNS TXT at the registrar) and Bing Webmaster Tools, then submit `sitemap.xml`.
- Small follow-ups: `media/og-home.jpg` still shows the old subline "Real data, live wherever it can be."; remake it with `make_og.py` (shared drive, `liveminiatures/seo/`) if the hero line should match. Suggested to the justinterranova.com sessions: make justinterranova.com/ewr/ name liveminiatures.com/ewr/ as canonical so the two Newark pages don't compete.

## Private drafts shelf (Dec 5)

Justin asked to see every partly built map in one place, for him only. The shelf already existed (homepage greyed tiles and `/drafts/`, admin-only); on Dec 5 the missing builds were added to the private bucket and each card got a stage and progress line from the new `_status.json` (see AGENTS.md, "How a draft is added"). Nine drafts in all. The inventory, where each source lives, and card shots are on the shared drive in `/mnt/project-files/liveminiatures/drafts/`, not here (this repo is public). Justin has not signed in at `/admin/` yet, so he sees nothing until he does once with Google.

## Next, in order

1. San José look check (Dec 5): passed. Live shots next to Newark on branch `swarm/sjc-check`; same engine, card and lighting.
2. Port v11 is live (Dec 5). Remaining gaps to Newark, per the reviewer: no focal point or motion (yards read as one even texture, small ships, a flat, mostly empty bay) and no coloured status tags or routes like Newark's. The homepage picture `media/port.webp` is still the v10 view; reshoot it if the yards change a lot.
3. California grid (`/cali/`): stays off until it passes the side-by-side. Another thread owns it.
4. Intro lines that say what is live: done Dec 5 for San Francisco and the Port (see below). Newark and San José run on justinterranova.com from their own source builds; their intro lines were left alone. If wanted, the Newark and San José sessions can add "with live flights, runways and weather from public feeds" in their source, after a risk check.
5. Homepage tables (live Dec 5, Justin's yes): the pictures were hazy because the spotlight laid a sheen over them and the light beams crossed the tables, lifting the darks (black level 47 vs the picture's own 22; now 17). Each picture is now drawn unlit, with only its spotlight's pool, mild contrast and light sharpening, on a raised 9 cm stone-gray model base with a pale top edge, seen from a lower camera (desktop pitch 0.76, phone 0.8). Subline is now "Pick a table and step inside." (was "Real data, live wherever it can be."). Before/after shots: `/mnt/project-files/liveminiatures/home-depth/`. No-WebGL fallback pictures reshot.

## Local edits a source rebuild must carry over

- SEO head on every public page (Dec 5): title, description, canonical, `og:` and `twitter:` tags pointing at `media/og-<page>.jpg` (1200x630 JPG), the JSON-LD block, and the `/favicon.ico`, `/favicon.svg`, `/apple-touch-icon.png` links. In `sf/index.html` and `port/index.html` these sit in the built page's head; a new build must keep them. Also SF's extra details line ("An interactive 3D map of San Francisco from OpenStreetMap…") and the linked "Created by Justin Terranova" on SF and the Port.

- `sf/index.html`: the OpenStreetMap credit lines, the desktop fog (now in `sf/assets/sf-6f73d188.js`), the Dec 5 crop and start view (see AGENTS.md, "San Francisco crop and start view"), and the intro line under the title ("A personal project: a small model of San Francisco and the bay, lit by the real sun and the current weather."), hidden on preview links with `?time`, `?cloud` or `?wx`.
- The map opening move (Dec 5): `lmGo` in the Port bundle and `lmIntro` in SF's script (see "Map opening move" above). A source rebuild must carry them over.
- `port/index.html` and `port/assets/index-*.css`: the even corner fog, and the intro line "…with simulated ships and the latest weather and water levels." Never the word "live" on the Port (risk review, Dec 5).

## Where the room script lives (now the `/room/` fallback)

Not in this repo. Its source is `room/src/room.js` in the build workspace, bundled to `assets/room-<hash>.js` by `room/build.sh`. A durable copy (live and preview) is in `/mnt/project-files/liveminiatures/room-src/`; copy it back if the workspace is gone. Tags copy each card's badge and button text, so adding a table only needs a new card in `#collection`.

## Creator menu (Dec 5, 2026, LIVE)

Justin asked for a private "creator menu" to see traffic and who visits from where, LinkedIn-Premium style. Live since Dec 5 ~1:10 AM PT on his yes: `lm_creator.sql` run in Supabase (checked: 9 new columns, `lm_creator` callable by signed-in admin only, real-data test OK), `creator-menu` merged (a50a0c9), `newark-counter` merged in justinterranova-com (2af9ff7). First Newark rows are two test visits by Claude (cloud browser and Justin's desktop Chrome).

- What it shows (`/admin/`, tab Visitors; `/creator/` is a shortcut): latest visits ("Someone at <company>" or "Someone in <city>", maps looked at, time, source, device, came back), companies and schools, a world and US dot map, places, network kinds, maps and pages, sources (LinkedIn, Google, Direct…), daily and hourly charts, devices, utm campaigns. Filter: All, Live Miniatures, Newark map; 24h to 90d.
- How: `t.js` asks GeoJS (free, no key) once per tab for city and network owner, keeps city, region, country, network name and number, and the position rounded to 0.1°. The IP is dropped and never sent to the database. Do Not Track or a browser set to a European time zone skips the lookup (the visit still counts); Global Privacy Control skips counting. It also counts the Newark map at justinterranova.com/ewr/ (site `justinterranova.com`), and only that page there.
- Database: `/mnt/project-files/liveminiatures/admin/lm_creator.sql` (shared drive, not in this repo). Adds columns to `lm_events`, a stricter insert policy and the admin-only function `lm_creator`. Additive; `lm_control` and old rows keep working. Tested in PGlite (`/home/user/tools/sqltest.mjs` while that session lasts).
- Order used to go live (done): 1) run `lm_creator.sql` in Supabase (Soulflake project); 2) merge `creator-menu` to main; 3) merge `newark-counter` in justinterranova-com (adds the t.js tag to `ewr/index.html`). Steps 1 and 2 can go in either order: t.js resends a refused row in the old shape, and the menu falls back to the basic report until `lm_creator` exists.
- Never claim to name a person. A company shows only when someone browses from that company's own network.
- Risk review (fresh reviewer, Dec 5) passed after fixes: admin links only for safe paths and the insert policy rejects odd paths; About line says GeoJS sees the visitor's connection; Newark page footer links to that About line; feed says "Someone on the X network"; notes say counts are per browser, places can be 50 km off and network names can be faked. Not built: auto-delete of old rows (pg_cron) — an option if Justin wants a retention limit.
- Sample-data screenshots: `/mnt/project-files/liveminiatures/creator-menu/`.
