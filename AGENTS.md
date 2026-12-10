# Notes for agents working on liveminiatures.com

Static GitHub Pages site. No build step. Push to `main` and Pages deploys it.

## Collection interface and camera standard

- Use the shared Gallery header and a compact horizontal map toolbar. Keep primary controls visible. Put secondary controls in a collapsed disclosure on phones, including short landscape. Keep attribution, important alerts and touch targets usable.
- Use the same labels for shared controls. Use one native selector for mutually exclusive modes, with Default first. Offer relevant optional data layers and their legends on demand. Deliberately choose each opening layer and distinguish live, sampled and simulated information.
- On the map surface, left-drag pans, right-drag tilts and rotates in Tilted, and the wheel zooms. Top-down stays flat. Keep the browser context menu everywhere outside the drag surface. A plain click still selects a feature.
- On phones, one finger pans by default. Pinch and the plus/minus controls zoom. Double-tap zooms toward the tap. Tilted, Top-down and other phone camera controls should be easy to reach where supported. A single tap still selects a feature. Preserve keyboard access and reduced-motion behavior.
- Choose a tilted establishing shot per map, with a visible subject and enough context in the settled desktop and phone frames. Keep coordinates and zoom limits specific to each map. Reset view restores that opening.

Run `python tools/camera-acceptance.py [route ...]` for desktop and add `--touch` for phone. Pass `--base` for a local Gallery server. The browser checks run through Gallery routes and inspect the live airport frames. On each release, also select a visible feature with one click and one tap, exercise the supported touch and keyboard controls, and confirm Reset returns to the settled opening. Use the collection opening checklist below for framing.

## Data layer controls

If a map has data views, use one compact native single-select dropdown. List Default first, then the named layers. Do not move the camera when the data layer changes. Keep the control to one row on phones.

## Standing rule: nothing sits in previews

- The bar to go public is Newark (`/ewr/`), not "it works". Before a map goes public or comes back, a fresh-context reviewer scores it side by side with Newark on real phone (390 wide) and desktop (1440 wide) screenshots for polish, smoothness, detail and a calm professional look. Below Newark's level, it stays an admin draft. Passing console or load checks is not a pass.
- The California Grid (`/cali/`) was taken off on Dec 4, 2026 for falling short. It does not come back until it passes that side-by-side.
- The Port (`/port/`) came back on Dec 5, 2026 after Port v10 passed the side-by-side (Newark 8, Port 7); v11 replaced it the same night. Its source is Desktop Engine's harbor-v4 build, which now carries the even corner fog. The copy here keeps its own `port/index.html` head (title, canonical, og, no noindex) and the intro line; when shipping a new build, copy only the new assets and swap the two asset names in `port/index.html`. Its ships are simulated and its map page is still always lit for daytime (its model on the homepage stand follows the real sun since Dec 6; the map page is to follow), so its homepage tile says "Simulated", shows no clock and has one daytime picture only (`media/port.webp`). Never call it live.
- Canonical source per map (Dec 5, late, Justin). Build on these, never on an archived copy:
  - NYC Port: harbor-v4, public at `/port/`.
  - California: the "California Grid" Delta admin draft (not the retired statewide page). Where its build and source live is in the private handoff notes, not here.
  - Older duplicates are archived in the private drafts store, kept but never listed.
- Anything that passes goes public: its own folder at the root, a homepage tile with a real screenshot, a Progress card, a sitemap entry.
- Every map page carries the way home (Justin, Dec 6: in a map it felt untethered): a brass line, `<a class="lm-home">` with the diamond mark, "Live Miniatures" and "← All maps", linking to `/`. Every map has the same 40 px top bar (Justin, Dec 6: "consistent across all of the pages"): the home link on the left, the place name, and Full screen on the right. Newark and San José draw it above their frame; San Francisco and the Port draw it as `.lm-bar`, fixed over the top of the map, with their title cards pushed below it. Its styles sit in each page's own `<style>`. A new map gets it too.
- Every map shows "Created by Justin Terranova" in its title card, visible on desktop and phone (Justin, Dec 5). Newark, San Francisco, San José and the Port have it; any map added later (the grid) must too.
- Homepage turntable (Dec 5, Justin's pick): one model at a time on a pedestal table that turns slowly (once about every 90 s; Justin asked for the slow spin late Dec 5, reversing his earlier "no spinning"; it pauses under the pointer and during swipes, and holds still for reduced motion; click or tap the model opens its map; pointed at, the model doesn't lift, it glows with a warm halo on the table while the Open button lights up, and once per visit a small tag over it says to click or tap to step inside (Justin, Dec 6: the hover lift looked glitchy underneath), `assets/turntable-<hash>.js` reads the models from the `#collection` tiles, so a new public map only needs its tile (add `data-short` for the rail label). Each model's picture is drawn unlit on a raised stone-gray plinth (shading the picture itself was tried Dec 5 and made it muddier). Changing models on a computer (Justin, Dec 6, replacing the earlier lift): the model runs out like sand from the top down, the table stands empty a beat, and the next forms from the bottom up; fine clumped grains, not blocky pixels. The models are lit like mood light (Justin, Dec 6: they looked washed out): a tight spotlight pool from the front left, low fill, and no self-glow on the map ground, so each model is brightest in the middle and its buildings cast shadows. Phones slide models sideways. On a computer, holding the left button on the model and dragging turns it, and it stays where it is left (Justin, Dec 6). Clicking the model or its Open button dives the camera into it while the room fades to dark, then opens the map with `#tt=<turn>,<tilt>`. San Francisco and the Port start their opening glide from that heading. Newark and San José are frames of another site and open at their own start view. A new map built here should read `#tt` the same way. Each model on the stand is lit by the real sun at its place (Justin, Dec 6: "if it's actually nighttime, people are going to call that out"): day, a warm dusk, and night in deep blue with its runway, taxiway, building, bridge and yard lights on. Weather comes next, to the same standard: show what is really there. The subheadline reads "Built from real map data, with live weather, sunlight and flights." (Dec 6; "One model on the stand at a time" read oddly to Justin). Homepage names say plainly what each place is (Justin, Dec 5): Newark Airport, City of San Francisco, San Jose Airport (no accent on the homepage, Justin Dec 6), New York Harbor (Justin, Dec 6: it was renamed from Port of NY & NJ); official names (Newark Liberty International, Mineta San José International, Port Newark and Elizabeth) go in the descriptions. Justin keeps the current table (he turned down new table designs Dec 5), its top now dark oxblood leather with a satin sheen and a gold-tooled line inside the brass rim (Dec 6; satin, not glossy, so no glare crosses the model); the room around it is cool gray-blue with slow smoke behind the stand (layers upright behind it, fading before the words and the canvas top) and a dim beam; the floor is matte on purpose (a glossy floor mirrored the rim lights as gray patches); and on phones the stand stays small enough for the side arrows, with no model peeking in. On a computer the collection shows as a short numbered text index ("The collection", the current one in brass), not a photo strip (Justin, Dec 6: the strip was distracting). From 1200 px wide it stands to the right of the table, words on the left, and nothing but the About section sits below the table (Justin, Dec 6); narrower computer screens keep it under the words; phones keep the thumbnail list. Keep `#collection` in the page: it feeds the stand and is the no-WebGL fallback. The earlier room homepage lives at `/room/` (noindex) as a fallback.
- Room fallback (`/room/`): the tables are open, with no glass over the models (Justin, Dec 5: the glass "kind of flattens it"). Each model sits on a raised stone-gray base and its picture is drawn unlit (no sheen, no beams over it), so it keeps its own contrast (Justin, Dec 5: the tables looked hazy and flat). The room script's source is not in this repo; it lives in the build workspace as `room/src/room.js` and is bundled into `assets/room-<hash>.js`; a durable copy is in `/mnt/project-files/liveminiatures/room-src/`. Each table's tag copies its card's `.live` badge text (add class `sim` for an amber badge) and `.go` button text, so a non-live model needs no code change. If WebGL is off, `media/room-desktop.webp` and `media/room-phone.webp` are shown instead; reshoot them when tables change.
- The Progress page (/lab/) is unlisted: no link to it from any public page (Justin, Dec 4: the Progress button looked weird). Keep its cards current for the admin shortcut only.
- Thumbnails follow the local time at each place (Justin, Dec 4: a tile marked Live must not show night at midday). Give every live tile and Progress card three real screenshots, day, dusk and night, wired through `data-sun="lat,lon"` and `data-day` / `data-dusk` / `data-night` (plus `-set` for srcsets); `/sky.js` picks one from the sun's height there.
- Anything rough goes into an admin-only draft, never a public folder. Drafts live in the site's private Supabase storage bucket (`lm-drafts`), not in this repository. Only the signed-in admin can list or open them; the public HTML never names them.
- Do not leave a build sitting in a preview branch, a worktree or a chat. Pick one of the two above.
- Pulling a page from the public site: delete its folder, tile, Progress card, sitemap entry and admin shortcut in one commit. If it is still worth keeping, add it as a draft.

## Working rules: spend fewer tokens (Justin, Dec 6, "Yes, make those changes")

- Risk review before going public only for changes to words, numbers, names or images of real work. Pure layout, motion and styling (the swoop, moving the index, a dissolve) skip it.
- The fresh design review (side by side with Newark) only for a new map or a big redesign, as the standing rule above says; not for every visual build.
- A blank headless screenshot gets one retry. After that use the real browser pane.
- Long chats cost the most: when a chat gets long, write HANDOFF.md fully (its "Start here" section) so a cleared chat can pick up from it, then clear.

## How a draft is added

Sign in at `/admin/`, open Drafts, New draft. Give it a title, a short slug, a category and a one-line blurb, pick the build folder (it must hold `index.html`; use relative paths, Vite `base: './'`), pick a thumbnail, Save. It appears under Creator > In progress, for the admin only, and opens at `/drafts/<slug>/`.

Progress lines: `_status.json` at the bucket root holds `{drafts: {<slug>: {stage, status, where}}}`. The private `/drafts/` page shows each draft's stage and status from it. Creator > In progress uses an optional numeric `progress` (0-100) in each private status entry; otherwise it estimates visual readiness from a recorded review relative to Newark or from the stage. Its name starts with `_`, so it is never listed as a draft. Keep it current when a draft moves.

To make a draft public: copy its build into a root folder here, add the tile, Progress card and sitemap entry, push, then remove the draft in Admin > Drafts.

## Search and sharing (Dec 5)

- Every public page has a unique title and description, a canonical URL, `og:`/`twitter:` tags with a 1200x630 JPG in `media/og-<page>.jpg`, a JSON-LD block, the site favicons, and an entry in `sitemap.xml`. A new public map gets all of these, plus a short plain-text paragraph a search engine can read.
- "Live" only where it is: never in the Port's title, description or share image.

## Don't

- Don't commit a draft's files, names or screenshots to this repository. It is public.
- Don't add sales or services wording to this site.
- Keep `/t.js` (visit counter) on every public page. Do not re-add the private drafts shelf to the public homepage layout.
- `/admin/` and `/drafts/` stay `noindex` and out of `sitemap.xml`; `robots.txt` disallows both.

## San Francisco edge fog: OFF (Dec 6, Justin)
- Justin called the fog around the SF map "horrific" (Dec 6): the gray weather band across the map and the warm dark corners are both gone, on desktop and phone. Do not bring either back.
- Done in the built file: `sf/assets/sf-ffff032e.js` (from `sf-e18b1355.js`, kept for rollback). In the edge canvas (`function re`), `draw` only clears the canvas, `blackAt` returns 0 and `moving` is false.
- The SF source does not have this change. Port it there (drop the edge canvas, or have it draw nothing) before the next SF build, or the next push brings the fog back.
- Still on: the shader fade that darkens land past the map's edge (scene config `fog`/`haze`). It hides where the cropped data ends and is not the fog Justin meant.
- The Dec 4 note below is history: it describes the fog that is now off.

## San Francisco edge fog (Dec 4, superseded Dec 6: now off)
- The fog of war on /sf/ was tuned in the built file `sf/assets/sf-Fg4wNt7q.js` (carried into `sf-6f73d188.js` on Dec 5) (the edge canvas, function `v` inside `re`): soft corner fog with long fades, warm near-black, edge middles mostly clear, phone off for now.
- The SF source project does not have this tuning yet. Port it there before the next SF build, or the next push will undo it. The tuned function is easiest to copy from that file.
- Phone fog is off on purpose: three reviews found every phone version no better than the plain page. Bring it back only when a fresh side-by-side with Newark says it's clearly better.


## San Francisco crop and start view (Dec 5)
- Done in the built files, not the SF source: `sf/assets/scene-4bd44035.js` (from `scene-fjDkTzwT.js`), `sf/assets/sf-6f73d188.js` (from `sf-Fg4wNt7q.js`), new data `terrain-a9793abe.bin` and `map-50dc618c.json` (blocks file unchanged). Port these into the SF source before its next build, or the next push undoes them.
- Config changes in the scene's `sf` object: `edge` is now `[[37.65,-122.56],[37.86,-122.3]]` (was `[[37.65,-122.615],[37.97,-122.195]]`); `wide` view is north-up `az:0, el:50, pad:.03` framing the Golden Gate's south end, the Bay Bridge's first tower and the city down to 37.752; `tall` (phone) view keeps `az:68, el:50` but frames the Golden Gate, downtown and the Bay Bridge with no Marin points.
- Data: terrain grid, roads and tall buildings are cut to the edge plus 2.7 km (beyond that the edge fog is solid, so nothing visible is lost). Land cells 309k to 121k.
- Small city buildings (the 164k instanced boxes that cast no shadow) are drawn without their hidden bottom face.
- Entry: zoom-out floor is the start view (`Ce*.99`, was `Ce*.92`); pan box for the view centre is `[37.715,-122.5]` to `[37.825,-122.34]`.
- The west and north edges are set so the phone's deep view isn't pushed by the edge clamp; tighter edges push the Golden Gate under the title card. Rebuild with `/mnt/project-files/liveminiatures/sf-crop/tools/` (`crop.py` then `patch.py cfg.json`, both read the original Dec 4 files).
- Rollback: point `sf/index.html` back at `sf-Fg4wNt7q.js` and `scene-fjDkTzwT.js` (both kept).
## Visit counter and creator menu (Dec 5)

- `t.js` must never send or store an IP address, a name or an email. Only city, region, country, network owner and the position rounded to 0.1° from the GeoJS lookup.
- The creator menu never says it identifies a person. It names a network's owner, and only when that owner isn't an internet provider, phone network or cloud.
- A change to what is counted also updates the privacy line on `/about/`.
