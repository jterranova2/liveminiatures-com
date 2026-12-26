## Dec 25: New York Harbor round 9 (Claude)

- **What:** on desktop and other wide screens the map opens a third closer and aimed at the terminals, so ships and cranes are bigger. Justin chose this view himself (Dec 25: "A, a third closer"). The phone held upright opens as before; the camera angle and how far out you can zoom have not changed. The two desktop loading pictures match the new view.
- **Engine** `port/assets/index-CreVpx_O.js`, built from `Projects\harbor-port-reach7` (branch `swarm/port-round9`, `11e5a66`).
- **Undo:** revert the commit titled "New York Harbor round 9". The previous engine `index-aTCM7uLp.js` is still here.

## Dec 25: New York Harbor round 8 (Claude)

- **What:** town blocks in Bayonne and Staten Island differ more in shade and color; the towns are a little lighter at night; the terminal at the far west edge has containers, cranes and a lit quay; the Staten Island ferries are drawn clear of the piers for nearly all of the day. The opening views have not moved.
- **Engine** `port/assets/index-aTCM7uLp.js`, built from `Projects\harbor-port-reach7` (branch `swarm/port-round8`, `87f0b64`), with a new `port/data/ships.json`.
- **Undo:** revert the commit titled "New York Harbor round 8". The previous engine `index-B1cobuEn.js` is still here.

## Dec 25: New York Harbor round 7 (Claude)

- **What:** the phone opens on the terminals, cranes and docked ships; ground now reaches north and west to the edge of both opening views, so no black shows; the whole airport is there, without planes; Bergen Point is a building site; the map is called New York Harbor in titles, share text, `/room/` and the Newark and San Jose footers.
- **Engine** `port/assets/index-B1cobuEn.js`, built from `Projects\harbor-port-reach7` (branch `swarm/port-round7`, `05f2c9e`). Handoff for the map: `Projects\harbor-port-combined\HANDOFF.md`.
- **Undo:** revert the commits titled "New York Harbor round 7". The previous engine `index-Bzw4S5cC.js` is still here.

## New York Harbor, Dec 24, 2026: detailed ships, crane groups, lit quays, real tanks

- **Engine** `port/assets/index-Bzw4S5cC.js`, built from `Projects\harbor-port-traffic6` (branch `swarm/port-round6`). Handoff for the map itself: `Projects\harbor-port-combined\HANDOFF.md`. Undo: revert this commit; the previous engine `index-DUkInbgd.js` and its homepage files are still here.
- **New:** detailed ships of every kind, 36 cranes in groups at 10 berths, warm quay light on the water at night, round storage tanks, invented buildings removed from industrial land, true bridges, ships slid clear of each other and the shore, readable Lighting buttons.
- **Homepage:** the harbor tile has `data-planes="none"` (no invented planes over the harbor model); scripts are now `turntable-90072680.js` and `mini-4fb92f1e.js`. The other models are unchanged.
- **Pictures:** `media/port-dec24*.webp`, `media/og-port-ded4f411.jpg`, `port/poster-*.webp`.

## California: PAUSED Dec 25, about 1:35 PM PT (Justin)

- **Why:** Justin, passed on by another session: "focus on sacramento and new york and chill it out on the rest for now". Resume only when Justin says so.
- **Live:** round 34 (`pass34-dec25`), complete. Live files match the repository; the live page loads at 1440 and 390 with no errors except the weather service's daily limit on this PC.
- **Saved, not live, on local branches in this PC's repository (not pushed). None has been checked in a browser in its final state:**
  - `cali/round-29-cities` (`99cc057`): a real Bay Area close-up (streets, shore, parks, warm downtowns) in place of oversized cubes, a Tijuana glow, and unfinished work on Bay night light, tower colours and bridges. `55e2f5f` is its last reviewed step, checked in the offline renderer only.
  - `cali/round-29-names` (`269fcd9`): lights for the dark towns north of Bakersfield, brightness seams at Monterey and San Luis Obispo.
  - `cali/round-28-la` (`926df6a`): Los Angeles noon colour, Vernon and Burbank, glass towers.
- **To resume:** merge the three into a new round, bump the `?v=` tags, then run the full check. Scripts are in `review/cali-tools/dec25` on this PC (`r34.sh` is the full check; paths inside point at a scratch folder). Use `wx.mjs` so tests do not spend the weather allowance.
- **Next, from the round 34 score:** Los Angeles noon colour; sharper hills at Lake Tahoe, Monterey, Barstow and El Centro; closer phone landmark views; less sea in phone zooms. Real 63 m heights for all but Tahoe are in `review/cali-ground-cache`. Heights for the rest of the state would be a download of about 110 MB: Justin has been asked and has not answered.

## California round 34 (Dec 25, live as `pass34-dec25`): Los Angeles light and skyline, Tijuana, Lake Tahoe

- **Newark score of round 34: 6/8 desktop, 5/8 phone**, no hard failure. Desktop: opening 2, terrain 1, material and light 1, hierarchy 2. Phone: 2, 1, 1, 1. Regions, desktop and phone: statewide and NorCal 8, 7; Bay (opening only), Sacramento and Central Valley 7, 7; SoCal opening 7, 6; Los Angeles 6, 5; San Diego middle zooms 6, 5 and close-up 7, 7; the border 5, 5. Searches at 4: El Centro, Lake Tahoe, Monterey on phone. Biggest items: olive-gray noon in Los Angeles, soft hills in close views, tiny landmarks on phone.
- **Los Angeles** (`ground-socal.js`, `la-basin.js`, `la-city.js`, `la-pack.js`): one skyline from zoom 21 to close-up; at night bright freeways, dimmer main roads, faint side streets, warm pools at downtown, Hollywood and Wilshire; clearer noon districts; greenery carried past the detail edge (how green each block is there is illustrative). The five data files are packed tighter with nothing dropped: about 1,178 KB desktop and 617 KB phone on zooming in, down from 1,319 and 660. The old files, the input for `tighten.py`, are in `review/cali-ground-cache/la-tighten-source`. **Older notes below name the old `la-*.bin.gz` files.**
- **San Diego and Tijuana** (`sd-city.js`, `sd-border.js`, `tj-blocks.bin.gz`): homes, industry and parks separate at middle zooms; Tijuana has low blocks along its real main roads (the blocks are illustrative), a crisp shore, lower hills and islands.
- **Search and names** (`model.js`, `tahoe.js`): Lake Tahoe nearer the middle, Barstow named and framed on its junction, closer phone landmark views, San Diego Airport written out, a quiet Mexico name, no stripes at El Centro.
- **Checked:** visual check 12/12, 22 opening views (only names differ), Los Angeles, San Diego and Tijuana at both widths noon and night, fifteen searches, Reset, no page errors. Night arrivals level with round 33 (57 ms at worst against 51). Typical frame 6 ms, as in round 33. Two single pauses in round 34 (2.1 s over the Bay at night, whose code did not change, and 1.3 s over Los Angeles at phone width) did not come back in the repeat runs; the PC was busy. First San Diego arrival at phone width: 296 ms. **Not checked:** a real phone, an idle PC, dusk.
- **Tests and the weather service:** Open-Meteo allows a daily number of requests per internet address, and each map load counts as 24. The tests used it up on Dec 25, so the map said "Weather unavailable" on this PC. Test scripts must use stand-in weather.
- **Known weak:** zooming into the Bay Area (oversized cubes, few streets, blue-black at night); towns north of Bakersfield nearly dark at night, with brightness seams at Monterey and San Luis Obispo; pale phone noon in Los Angeles. In work.

## California round 33 (Dec 25, was live as `pass33-dec25`): El Centro search fixed

- **Fixes the hard failure from the round 32 score** (`model.js` only): the El Centro search opens at zoom 13 (14 on phone) on the whole farm valley and the Salton Sea, not on fat gold roads over blurred ground.
- State roads stay about 2 px wide up close, everywhere. Interstate 8 follows its real OpenStreetMap route (the coast nudge had been moving roads below sea level). The cut face along Mexico east of El Centro is a low bank. Fresno, Redding, Chico, San Luis Obispo and Eureka open a little further out on desktop.
- **Checked:** visual check 12/12, 22 opening views the same as round 32, six searches at both widths by day and El Centro and Fresno at night, Reset, no page errors. **Not checked:** a real phone, dusk, speed (no timing run for this small change).
- **Known weak:** faint vertical stripes on the bank at the lower right of the El Centro view; the gold roads are painted into `ground-socal/wide-day.webp` and still widen when zooming in by hand; Barstow shows plain desert and no name.

## California round 32 (Dec 25, was live as `pass32-dec25`): the border, one Los Angeles night, smoother movement

- **Newark score of round 32: 6/8 desktop, 6/8 phone** (opening 2, terrain 2, material and light 1, hierarchy 1 at both widths), with one hard failure on desktop: the new El Centro search view (fat gold roads over blurred ground). Regions, desktop and phone: statewide, NorCal, Bay, Central Valley and SoCal opening 7, 7; Sacramento 8, 7; Los Angeles middle zooms 5, 5 and close-up 6, 5; San Diego middle zooms 6, 5 and close-up 7, 7; the border 4, 4. Biggest items after El Centro: Los Angeles towers that change between zoom 28 and 60, every street alike at night, khaki noon ground, detail edges, Tijuana without buildings. In work for round 33.
- **Border and Tijuana** (`sd-border.js`, `baja-dec25.webp`, `sd-hills-south.webp`): hills carry on across the Mexican border, Tijuana has towns, main roads and lamps, one sharp set of Coronado Islands. Its small streets, blocks and roofs are illustrative.
- **San Diego night** (`sd-city.js`, `sd-near.js`, `socal-blocks.js`): dark roofs, neutral gray towers, single lamps, bridge and runway lights.
- **Los Angeles** (`ground-socal.js`, `la-city.js`, `la-basin.js`, `la-ridges*.webp`): one street network at night from zoom 21 to 90; ridges from real heights (about 63 m); olive ground and pale avenues by day; on phone, roofs and gardens painted along the real small streets (which roofs is made up); lights at LAX and the freight yard; Hollywood Sign pin above the letters.
- **Names and search** (`model.js`): placing names while the map moves costs about a tenth as much. Closer searches for San Diego, the State Capitol, Lake Tahoe and smaller towns; Lake Tahoe and Death Valley are seen from the west, so the cut edge stays hidden. Pits in the height data under Lake Tahoe are raised to lake level at load.
- **Checked:** visual check 12/12, 22 opening views, Los Angeles, San Diego and Tijuana at noon and night, five searches, Reset, no page errors. Turning, alternating with round 31, typical frame: Los Angeles at 1440, 11 to 18 ms before and 6 to 7 ms now; phone width, 8 to 13 ms before and 6 ms now. Both versions had stray stalls (up to 452 ms before, 315 ms now) on the busy PC. Three Los Angeles night arrivals each, longest pause: 299, under 50, 411 ms before; 245, 57, 276 ms now. First San Diego arrival: 149 ms desktop, 247 ms phone width at worst. **Not checked:** a real phone, an idle PC, dusk.
- **Known weak:** zooming to Los Angeles loads about 1,380 KB on desktop and 720 KB on phone (scripts counted uncompressed), over the 600 and 250 KB aim; most of it predates this round. Hillsides by Hollywood still soft up close; the San Fernando Valley floor and the ground south of USC differ in tone from the close-up; Tijuana reads as fine grain near zoom 75; Barstow has no name on the map.

## California round 31 (Dec 25, was live as `pass31-dec25`): two real cities, clearer names

- **Newark score of round 31: 6/8 desktop, 5/8 phone**, no hard failure confirmed. Desktop: opening 2, terrain 1, lighting 1, hierarchy 2. Phone: 2, 1, 1, 1. Regions, desktop and phone: statewide 8, 7; NorCal 8, 7; Bay 7, 7; Sacramento 8, 7; Central Valley 8, 7; SoCal opening 7, 7; Los Angeles middle zooms 6, 5 and close-up 6, 5; San Diego middle zooms 5, 5 and close-up 6, 6; the Mexican border 3, 3. Biggest items: relief that stops at the border, San Diego's night light, Los Angeles' night style changing mid-zoom, smeared mountains near Los Angeles, gray noon grain on phone.
- **Los Angeles** (`ground-socal.js`, `la-basin.js`, `la-city.js`, `la-landmarks.js`): separate day tones for homes, industry, shop streets and parks; darker streets under downtown; at night small warm points of light instead of a brown fill, with quieter suburbs around; Hollywood Sign, City Hall, U.S. Bank Tower and Wilshire Grand pins on their landmarks; parked cars and rail cars (illustrative); a gradual rim.
- **San Diego** (`sd-near.js`, `sd-hills.webp`, `sd-near*.bin.gz`; 279 KB desktop, 204 KB phone, fetched on zooming in): homes, trees, crisp runways, a readable Coronado Bridge. See its own section for what is mapped and what is illustrative.
- **Names** (`model.js`): San Diego Airport, Salton Sea, Mount Shasta on phone; labels keep clear of the weather chip and open panels; search text no longer repeats; phone + and - zoom on the middle of the uncovered map.
- **Checked:** visual check 12/12, 22 opening views (only the new names differ from round 30), Los Angeles and San Diego at both widths noon and night, seven searches, Reset, no page errors. Three alternating Los Angeles arrivals on a shared PC: longest pause 51, 175, 185 ms (round 30) against 256, under 50, 85 ms (round 31). Turning the map at 1440, alternating, typical frame: Los Angeles 12 to 17 ms (round 30) and 10 to 17 ms (round 31), San Diego 6 to 9 and 6 to 13 ms; both versions had stray stalls of 200 to 450 ms on the busy PC. First San Diego arrival: 211 ms at worst on desktop, 113 ms on phone width. **Not checked:** a real phone, an idle PC, dusk.
- **Known weak:** Los Angeles freight yard nearly black at night; Anaheim bright at zoom 17 at night; San Diego bridge has no lamps; phone San Diego suburbs are streets on plain ground. In work.

## California round 30 (Dec 25, live as `pass30-dec25`): San Diego and Tijuana meet cleanly

- **Newark score of round 29: 6/8 desktop, 6/8 phone** (opening 2, terrain 2, material 1, hierarchy 1), with one hard failure, the blurred bright strip at Tijuana. Presets 7; Los Angeles middle zooms 5 and 5, close-up 7 and 6; San Diego 5 and 4.
- **This round fixes that strip:** Tijuana is calm land with thin main roads, dimmer than San Diego at night (`sd-city.js`, `sd-south.webp`, `sd-south.bin.gz`; old lights dimmed in `surround.js`). Some day variety between San Diego quarters, illustrative.
- **Lake Tahoe:** an invented slope hides the brown cut edge north of the lake in closer views (`tahoe.js`). The widest views keep the edge.
- **Checked:** visual check 12/12, 22 opening views, San Diego and Tijuana at both widths noon and night, seven searches, Reset, no page errors. **Not checked:** a real phone, dusk. One helper run measured a 231 ms pause as San Diego arrives; not measured again yet.
- **Next, from the score:** Los Angeles day tones, night brightness across the close-up's edge, a focal point at middle zooms, sharper hills, landmark pins; a real San Diego city level; label fixes. In work.

## California round 29 (Dec 25, live as `pass29-dec25`): one lit Los Angeles, a San Diego close-up, middle-zoom names

- **Los Angeles** (`ground-socal.js`, `la-basin.js`, `la-city.js`): an even night glow over the whole built basin at every zoom step, so freeways no longer stand alone over a dark plain; block texture by day; a skyline that stays solid; greener trees, darker roads and lower Hollywood Hills up close. The grain, window glow and extra homes are illustrative.
- **River channels** had been flattened like reservoirs and cut trenches up to 112 m deep. Mended in `height*.bin.gz` with `tools/cali/socal-ground/level_channels.py`; `bake.py` has a guard, but the full bake has not been re-run.
- **San Diego:** new `sd-city.js`; see the section below. It borrows `lines`, `pack`, `rest`, `due` from `la-city.js` and `flatShadows`, `put`, `cityLook` from `sac-city.js`: change those only together.
- **Names** (`model.js`): Santa Monica, Pasadena, LAX, Hollywood, Burbank, Anaheim, La Jolla, Coronado and the San Diego airport at middle zooms; labels keep clear of the search card. Whole Lake Tahoe in `tahoe.js`; state heights are now `height-dec25.bin` (`height-dec22b.bin` is unused, kept for rollback).
- **Checked:** visual check 12/12; 16 opening views (only the reframed phone Central Valley differs from round 28); Los Angeles and San Diego at both widths, noon and night; seven searches; Reset; no page errors. Longest arrival pause in six Los Angeles runs: 221 ms. In a side-by-side on a loaded PC, before the lighter-arrival work, both versions reached about 600 ms. **Not checked:** a real phone, an idle PC, dusk.
- **Known weak:** Tijuana is a bright blur at night beside San Diego; the state's brown cut edge shows just north of Tahoe. Both are in work on `cali/round-29-cities`.

## California round 28 (Dec 25, live as `pass28-dec25`): Los Angeles after dark, city ground by day, landmark tags

- **Night in Los Angeles** (`ground-socal.js`, `la-basin.js`, `la-city.js`): fixes the hard failure from the round 27 review. Small streets sink back, freeways are thin warm lines, downtown is brightest at every zoom, tower windows are cooler, ridges get faint moonlight. Warehouses, homes and hill trees continue past the mapped close-up; those are illustrative.
- **City ground by day** (`socal-blocks.js`, `bay-blocks.js`): finer blocks and soft seams in the Bay and Southern California, clear centres, variety from mapped use and tree cover. `townTone` keeps the ground one cream colour on the way in (it used to flash orange from zoom 14 to 28). All five block files must ship with the code.
- **Names and views** (`model.js`, `model.css`, `surround.js`): dark landmark tags; neighbouring land and the state's cut edge always drawn, so no black notch at Lake Tahoe; phone searches for Los Angeles, Yosemite and Lake Tahoe have their own views; Reset right after a drag lands exactly.
- **Checked:** visual check 12/12; 16 opening views; Los Angeles at both widths, noon and night; San Diego; six searches; Reset; no page errors. Longest arrival pause in six runs: 201 ms (round 27 reached 445). **Not checked:** a real phone, continuous zooming, dusk.
- **Newark score (fresh reviewer): 6/8 desktop, 6/8 phone, below the 7/8 bar.** By view (desktop, phone): statewide, NorCal, Bay Area, Sacramento 7, 7; Central Valley 7, 6; SoCal 6, 6; San Diego 6, 5; Los Angeles middle zooms 4, 4; close-up 6, 5. One hard failure: the night fix went too far, so from zoom 30 to 60 freeways are bright lines over a nearly black, empty basin. By day the same zooms are blank tan.
- **Next (local):** `cali/round-28-la` (basin glow and texture at middle zooms, steady skyline), `cali/round-29-cities` (San Diego, pale smudges, night seam), `cali/round-29-names` (middle-zoom names, search views).
- **Open:** Mount Shasta is unnamed on the phone state view; + on a phone zooms to the screen centre. Test browsers now start muted.

## California, San Diego close-up (Dec 25, live since round 29)

- New `cali/sd-city.js`, asked for by `ground-socal.js` past zoom 11 near San Diego and shown from zoom 13 to 20. Data: `cali/ground-socal/sd-city.bin.gz` (140 KB) and `sd-city-more.bin.gz` (74 KB, small streets, desktop only).
- Real (OpenStreetMap): shore, bays, streets, freeways, runways, piers, parks, lakes, and the place, size, turn and use of about 9,900 larger buildings. Estimated: most building heights, and road widths. Illustrative: small roofs between streets, lit windows, shade between blocks, and heights drawn 1.8 times life (Coronado Bridge about twice).
- Buildings mapped at 22 m or more are left out of the file: they stand already as the real towers of `tall.bin`. Inside the San Diego box those towers and the wide view's blocks step down (`sdSettle`, `sdShow`, `sdBox` in `socal-blocks.js`), and the wide view's oversized Coronado Bridge is swapped for a slim one on the same line (`swapBridge` in `statewide-cities.js`).
- Rebuild: `python tools/cali/socal-ground/sd_extract.py` then `sd_bake.py <cache> cali/ground-socal` (cache file `socal/sd-close-osm.npz`).
- After dark San Diego follows Los Angeles: one even glow over built land, thin freeways, downtown brightest, no halo. The coast up to 75 km away dims with it (`groundsocal10`).
- South of the border: `sd-south.webp` (51 KB) and `sd-south.bin.gz` (10 KB), baked by `tools/cali/socal-ground/sd_south.py`. Real relief, built-up land, water and main roads, drawn flat and quieter than San Diego, only while the close-up shows.
- Day quarters (clay roofs, pale concrete, older streets) are illustrative. From zoom 28 to 40 downtown keeps extra height (`sdTall`), settling by zoom 72.
- North of Lake Tahoe, in the closer views, a made-up slope hides the cut edge: California's own ground mirrored across the line (`tahoe.js`). The widest views keep the cut edge.
- **City level** (`cali/sd-near.js`, asked for by `sd-city.js`): past zoom 46 near downtown, shown from 58 to 92. Small buildings, trees, taxiways, aprons, parking. `sd-near.bin.gz` (all a phone gets, 4.8 km) and `sd-near-more.bin.gz` (to 8 km, desktop), baked by `sd_near.py` after `sd_air_extract.py`. Places and sizes are real; heights are estimated, roof colours illustrative. National City and parts of Ocean Beach have hardly a mapped home: stand-ins there, along real streets, desktop only.
- **Hills** (`sd-hills.webp`, past zoom 20): a layer that only lightens or darkens what is there. Relief is real (64 m); the small gullies are made up. North Island is masked: the height tiles have a false peak there.
- San Diego after dark: points of light on the ground (`LAMPS` in `sd-city.js`; drawn from how built-up the land is, not mapped lamp by lamp) keep one size on the screen and take their spacing from the zoom. The bridge has its own lamps and the runways their edge lights, both illustrative.
- A phone gets no homes past 4.8 km. There `BLOCKS` paints made-up streets, yards and roofs on the ground, turned the way the real main streets of that 1.5 km square run. No download.
- See-through, two-sided materials need `forceSinglePass: true`. Without it three.js draws them twice and looks their program up anew twice a frame per piece (`getParameters` and `getProgram` in a profile). Set in `sd-city.js` and `sd-near.js`; `la-basin.js`, `socal-blocks.js` and `sac-city.js` still lack it.
- The land across the border is `sd-border.js` (was `south()` in `sd-city.js`), fetched with the San Diego close-up: real relief at California's own height scale from the line to 9 km south, sinking into `surround.js` by 28 km. `sd_border.py` paints it by running `bake.py` on that strip. `ground-socal.js` lends the height scale (`sheet.k`).
- The Coronado Islands were drawn twice, by the SoCal sheet and by the Baja pictures, at two heights. They are out of `baja-dec25.webp` and `baja-night-dec25.webp`; the sheet draws them until the San Diego close-up is in, then `sd-border.js` does.
- Below San Diego: Tijuana's small streets, blocks and roofs are made up and painted on the ground (`TOWN` in `sd-border.js`), each quarter turned like its real main roads. They show from about zoom 50 in. The Baja hills have the same fine relief as San Diego's (`buildHills` with `south`, `sd-hills-south.webp`, baked by `sd_hills_south.py`), fetched on zooming in.
- The land below the line sinks to the wide sea floor over 16 km, no faster: the SoCal sheet's sea runs on 14 km past the line off Tijuana and would lie over lower land as a veil.
- `baja_islands.py` also quiets the bright shallows in `baja-dec25.webp`.
- San Diego's towers were brown at night because every tower shares a warm glow (`applyNight` in `statewide-cities.js`). `sdSettle` in `socal-blocks.js` swaps it for a neutral one inside San Diego's box only.
- The pale patches round Los Angeles were office blocks painted near white. Southern California's `office` tone in `socal-blocks.js` is now a shade off the houses; the Bay keeps its own.
- Highways no longer stop dead at the edge of the northern ground: they fade over about 40 km (`makeGroundClip` in `ground.js`), and CA-99 now passes the end of CA-46 (one waypoint in `model.js`).

## California, city ground by day (Dec 25, live since round 28)

- **Why:** the round 27 review put the Bay and Southern California openings at 6/8: slabs with dark cracks, no visible centres.
- **Blocks:** finer cuts and narrower streets; by day low suburbs have soft edges and a faint shared shadow, only centres have dark sides. Files: `la` 46 KB, `sd` 13 KB, `cv` 3 KB, `av` 2 KB, Bay 62 KB. No new draw calls.
- **Centres** (`CENTRES` in `tools/cali/socal-ground/blocks.py`): places and their order are real (volume of mapped tall buildings); height, width and the gentle rise around them are drawn.
- **Colour:** one set of tones for both regions (`TONES` in `cali/socal-blocks.js`). Industry is greyer from mapped use, suburbs greener from satellite tree cover (now in the file's `tone` byte), centres paler. The slow drift between districts is drawn.
- **Rebuild:** all five block files together, because the `tone` byte changed meaning.
- **Way in, by day:** `townTone` in `cali/socal-blocks.js` turns the salmon town paint cream and takes the gold freeways evenly toward gray (zoom 11 to 28), in the ground sheet and on the blocks alike. Los Angeles measures the same cream from zoom 8.5 to 34. It is off after dark, and left out over the desert, whose red rock is close to the clay.
- **Shadow under sinking blocks:** the pictures showed a 4 to 7% darker step at zoom 21 to 22, traced to the blocks' shadow showing through. It now fades with their height (`thin` in `SOCAL`). **This last change has not been seen in a browser**; look at Los Angeles at 20 to 24 on phone.
- **Known weak:** freeways outside the drawn basin (San Diego, Orange County, Riverside) keep the painted picture's soft, wide shape close in; only their colour is calmer. The same clay paint in Mexico stays warmer than San Diego.

## California round 27 (Dec 25, live as `pass27-dec25`): crisp ground around the Los Angeles close-up

- **What:** fixes the two hard failures the round 25 review found. The basin from the San Fernando Valley to Long Beach is drawn from real shapes (roads, parks, water, runways) in `cali/la-basin.js`, so the close-up no longer ends in blur, and gold freeways turn to thin gray ones by about zoom 32. Downtown keeps its height on screen on the way in. Painted roofs fill phone blocks. Downtown is the brightest spot at night.
- **Files:** `cali/ground-socal/la-basin.bin.gz` (228 KB) and `la-basin-more.bin.gz` (270 KB, desktop only), loaded only on zooming toward Los Angeles; tool `basin_bake.py`. Low homes, shops and trees outside the close-up are illustrative.
- **`socal-blocks.js` is shared with the Bay.** Only Los Angeles passes a `basin`; others get an empty default.
- **Checked:** full visual check 12/12; 13 views elsewhere match round 26; 84 close pictures at both widths, noon and night; Reset; no page errors. **Arrival pauses:** with this PC at 83 to 100% load, the longest were 267 to 346 ms, and 188 to 330 ms without this change; one earlier night run reached 445 ms. **Not checked:** a real phone, an idle PC.
- **Newark score (fresh reviewer): 6/8 desktop, 6/8 phone, below the 7/8 bar.** By view (desktop, phone): statewide, NorCal and Sacramento 7, 7; Central Valley 7, 6; Bay Area 6, 6; SoCal 6, 6; Los Angeles close-up 5, 4. One hard failure: at night, from about zoom 42 to 90, cream street lines cover the basin and outshine downtown.
- **Next (local):** `cali/round-28-la` (night roads, detail edge, arrival pauses, districts, hills), `cali/round-28-cities` (Bay and SoCal daytime cities), `cali/round-28-names` (label chips, phone framing).

## California round 26 (Dec 25, live as `pass26-dec25`): Bay Area blocks, clearer names, phone Central Valley

- **Names:** Los Angeles landmark names are smaller and stand above the place on a fine line; three show from zoom 40 to 90, the rest closer in. Range names sit on their ranges on phone. "San José" has its accent; search ignores accents.
- **Weather badge:** "Weather now, 12:00 PT · Open-Meteo", or "Cloudy now, hidden up close, ...". The time is the reading's own.
- **Region tab and names follow the camera.** After a search or a drag, Reset goes to the opening of the region you are in (this replaces the round 23 note).
- **Phone Central Valley** opens on Sacramento to Bakersfield.
- Not scored against Newark yet.
- **Checked:** full visual check 12/12, 15 clear and 1 cloudy views, 22 Los Angeles close pictures by day, Reset; no page errors. Longest pause arriving in Los Angeles was 368 ms at phone size on this PC. **Not checked:** a real phone, dusk with the Bay blocks part-raised.

### Bay Area by day

- **City blocks:** `cali/bay-blocks.js` stands the Bay's towns up by day with the shared code and cream tones of `socal-blocks.js` (Southern California's shapes, shader and zoom steps are unchanged). File: `cali/ground/bay-land-blocks.bin.gz`, 53 KB, 3,670 pieces drawn, two draw calls. Outlines, uses, San Francisco's heights and all buildings of 20 m and more are mapped; how much stands on every other block is estimated from built-up land, home streets and use.
- **Town centres (drawn, in true order):** 23 centres are lifted at their real places by the volume of their mapped buildings of 20 m and more within 0.9 km (`CENTRES` in `blocks.py`). Seven with none mapped (Napa, Livermore and others) share the lowest step.
- **Hills and edges:** on leafy slopes (satellite tree cover) and beside open hills, blocks are cut along every street and pieces are left out by chance, so the green shows. Runways are single thin strips on their mapped lines. Colours are the Bay's own (`TONES`, `vary` in `bay-blocks.js`); the drift between districts is drawn.
- **With the older detail (`bay-detail.js`):** while the blocks stand, the small houses lie down and towers, landmarks and their shadows rise onto their block (`aSeat`). The blocks sink into the painted streets from zoom 21 to 40, and after dark they lie flat, so the night picture is the old one. The Port of Oakland keeps its own yards.
- **Ground:** `bayTone` in `ground.js` turns the salmon town paint to cream by day in the nearer views only. The Delta's checkerboard is covered by its real 2023 fields (`cali/ground/delta-fields.webp`, 57 KB). Angel Island is lower and smoother.
- **Rebuild:** `norcal-ground/bay_mass.py`, then `socal-ground/blocks.py ... bay`; `norcal-ground/delta_fields.py`. `bay-mass.npz` and `bay-osm.npz` are kept in `review/cali-ground-cache`.
## California round 25 (Dec 25, live as `pass25-dec25`): Los Angeles close-up

- **What:** zooming into central Los Angeles (downtown to Hollywood, Griffith Park, Koreatown, USC; about 13 by 16 km) fades in real buildings from zoom 18 to 25, with freeways, streets, parks, trees, lit windows and nine named landmarks. Names wait for their models. Zoom goes to 360 there, as in Sacramento.
- **Files:** `cali/la-city.js`, `cali/la-landmarks.js`, `cali/ground-socal/la-close.bin.gz`, `la-homes.bin.gz`, `la-homes-more.bin.gz` (desktop only); tools `close_extract.py`, `close_bake.py`. About 692 KB on desktop and 351 KB on phone, only when someone zooms in.
- **Honest limits:** footprints are mapped; about 110,000 of 215,000 buildings are drawn on desktop, far fewer on phone. Heights are exaggerated (1.8 to 2.3 times), the Hollywood Sign 4 times. Trees, colours and lit windows are illustrative.
- **Checked:** full visual check 12/12; 12 wide views match round 24; 84 close pictures by day and night at both widths, no page errors; longest pause on arrival 221 ms on this PC; Reset. **Not checked:** a real phone.
- **Newark score (fresh reviewer): 6/8 desktop, 6/8 phone, below the 7/8 bar.** By view: statewide, NorCal, Sacramento and SoCal 7 at both widths; Central Valley 7 and 6; Bay Area 6; the Los Angeles close-up 4 on desktop and 3 on phone, with two hard failures: its sharp area ends in blur, and gold freeways dominate from zoom 30 to 60. Both are being fixed first.
- **Weak:** the ground around the close-up is about 60 m per pixel, so its edge is obvious; phone housing is sparse; downtown towers are dim at night. In progress on local branches `cali/round-26-larim` and `cali/round-26-bayblocks` (Bay Area city blocks).

## California round 24 (Dec 25, live as `pass24-dec24`)

Answers the round 23 Newark review (6/8 at both widths). Not scored again yet.

- **City blocks:** San Diego, Coachella Valley and Lancaster-Palmdale join Los Angeles (`cali/socal-blocks.js`, `cali/ground-socal/{sd,cv,av}-blocks.bin.gz`). One cream family of tones, softer walls, pale airfields, no orange smear at night. Outlines and uses are mapped; most heights are estimated. Building data is kept in `review/cali-ground-cache/*-mass.npz`; Hemet and Victorville data is ready but not built.
- **Clouds:** `cali/clouds.js` draws separate soft clouds sized by the live readings (positions illustrative). The old statewide sheet, which made a grey film and a second Nevada border, now shows only in Use: Weather. Clouds fade out in the close views; the badge then says "Cloudy now, hidden up close".
- **Water:** by day, pale water follows real shallow floor (`near-dec25.webp`) instead of distance from shore. No halo on lakes and channels.
- **Neighbouring land** is darker and nearly neutral, with finer relief. Statewide night lights follow density.
- **Labels:** exhibit pills have a dot on the place and a leader line. Range names are quieter. Highway 41 reaches Yosemite Valley. Shields for 10, 15, 101 and 405.
- **Phone:** one row on top, one bar at the bottom, always-visible linked OpenStreetMap credit. Sacramento landmark labels wait for their models.
- **Checked:** full visual check 12/12, 21 clear and 4 cloudy views, zoom into Los Angeles, Reset. **Not checked:** a real phone, rain or snow, keyboard use, landscape phones.
- **Next:** `cali/round-25-lazoom` (local), a real building-by-building close-up of central Los Angeles.

## California round 23 (Dec 24): Los Angeles in real city blocks, Southern California reframed, moonlit hills

- **Live.** Build `pass23-dec24`, owner: the California Mini session. Full visual check passed at both widths, no errors in slow day and night zooms into Los Angeles, Reset returns to the opening. **Newark score (fresh reviewer): 6/8 desktop, 6/8 phone** (phone was 5); below the 7/8 bar. Best: Bay at night and Sacramento, 7. Weakest: SoCal by day, 5. Biggest asks, now on local `cali/round-24-*` branches: quieter Los Angeles blocks with real density, the same blocks in San Diego, no grey film or doubled border on cloudy nights, pills off the cities they name, even shoreline halo gone, lighter phone controls. After those: real detail when zoomed into Los Angeles.
- **Los Angeles blocks** (`cali/socal-blocks.js`, `ground-socal/la-blocks.bin.gz`, 41 KB): the basin's land between real main streets and freeways, raised in 2,904 pieces coloured by what they mostly hold. Outlines, uses and the order of heights are real (OpenStreetMap); the drawn heights are far taller than life. They sink into the painted streets on the way in, gone by zoom 24. Rebuild with `buildings.py` and `blocks.py` in `tools/cali/socal-ground/`; `blocks.py` needs `la-mass.npz`, kept in `review/cali-ground-cache`.
- **Draw order matters:** the blocks draw after their shared shadow. That shadow's depth offset is taller than a building in the wide view, so the other order darkens every roof.
- **River patch fixed:** the broad ground no longer draws under the solid middle of the Sacramento sheet (`uKOn` in `ground.js`); on phones its coarser mesh poked through at the American River.
- **SoCal opening** (`REGION_PRESETS.socal`): desktop looks inland from the sea, Los Angeles left, San Diego right; phone runs down the coast with less sea.
- **Reset view** returns to the opening of the region you are in (it used to go to Statewide from anywhere); after a search it goes to Statewide.
- **Labels:** Long Beach and Catalina Island are new. A downtown drawn enlarged now keeps its dot on the real spot, with the name to its right (`--dot-back`). On the phone Catalina is outside the opening picture.
- **Night hills:** `moonlit` in `surround.js` adds a cool light to slopes only, in the shader. On in the wide views and in Southern California; the Bay and Sacramento close-ups are unchanged.
- **Land next door:** `calm` in `surround.js` presses its ridges toward their local colour, a shade deeper. No haze. The fine Baja picture is left alone.
- **Still weak:** San Diego and the desert towns have no blocks; speed on a real phone is untested.

## California round 22 (Dec 24): Sacramento's real freeways and rivers, Bay town blocks, real San Jose towers

- **Live.** Build `pass22-dec24`, owner: the California Mini session. Full visual check passed at both widths, search tested in a browser, no page errors. Not scored against Newark yet.
- **Sacramento:** freeways, ramps and main streets are crisp asphalt at widths from mapped lanes, on raised decks; rivers have their mapped shoreline and banks (`cali/ground/sac-ways.bin.gz`, `tools/cali/norcal-ground/sac_ways.py`). Trees and houses keep off freeways, bridges and water. Lamp spacing is illustrative.
- **Bay:** each block between main streets has its own tone, in SoCal's clay colours. San Jose's skyline is 76 mapped OpenStreetMap buildings, drawn larger than life; some, such as Adobe's, have no mapped height and are missing.
- **SoCal at night:** Palm Springs and the Coachella Valley are clearly lit; downtown Los Angeles and Long Beach keep their streets.
- **Still weak:** distant Sacramento houses read as a carpet.

## California round 21 (Dec 24): Southern California fourth pass, real Baja, correct search

- **Active again** (Justin, Dec 24: "Just wake them all up. Let's go."). Build `pass21-dec22`, owner: the California Mini session.
- **Score against Newark:** 6/8 desktop, 5/8 phone, from a fresh reviewer on an earlier build of this round. Below the 7/8 bar. It went out as an improvement on the live map. The items below marked (after) came later and are not scored.
- **SoCal ground:** crisper noon cities, softer dry lakes, red-brown desert rock, Los Angeles as the brightest night core. San Diego's towers stand on the real downtown.
- **Baja (after):** Tijuana, Tecate and Rosarito have their real footprints and main roads, by day and night, in SoCal's own colours (`tools/cali/bake_baja.py`; `baja-dec24.webp`, `baja-night-dec24.webp`). It is a flat picture lit for noon.
- **Night towers (after):** window lights are fixed to each tower, so they no longer crawl while zooming.
- **Facts (after):** Coronado Bridge follows its real curve; six highway shields moved onto their real roads; searching Oakland, Berkeley or San Mateo no longer lands on another Bay place; 15 more places can be searched. The weather badge says "Current weather · Open-Meteo model", and incomplete weather shows "Weather unavailable" instead of made-up values.
- **Outlines (after):** the building-outline layer is off at first; it drew stray boxes on phones.
- **Credit (after):** linked "© OpenStreetMap contributors" in the footer (desktop) and the details panel (both).
- **Still weak, biggest first:** Los Angeles at noon is one brown texture and needs building mass; Palm Springs' lights are too faint (the outer picture is still baking; the inner one, with streets visible in the downtown glow, is in); mountains too black at night; land outside the state too busy; Sacramento's freeways wide and soft; SoCal's opening is about 40% ocean.

## Map ratings by GPT, Dec 25, 2026 (Justin asked for all maps rated on their own merits, by GPT)

- **How:** gpt-6.3-astra (Codex, default settings with no extended reasoning) scored four pictures of each live map: desktop and phone, opening and zoomed in, taken 9:15 to 9:30 AM PT. Two rounds in opposite picture order, averaged. Scale 1 to 10: 5-6 decent but unfinished, 7 good, 8 very good, 9 excellent. Pictures only: motion, speed, sound and night were not judged. This is not the Newark side-by-side release review.

| Map | Overall | Phone | Biggest thing holding it back |
|---|---|---|---|
| California (round 31) | 9 | 9.25 | clouds look pasted on and hide roads and land |
| San Jose Airport | 8.75 | 9 | broad repeating grass; identical white parked planes |
| Port of Charleston | 8.75 | 8.25 | steep phone angle: cranes cover the docked ships |
| Newark Airport | 8.5 | 7.25 | black fade takes much of the phone's opening view |
| San Francisco | 8 | 7.5 | plain, featureless buildings up close |
| New York Harbor | 7.5 | 6.5 | phone shows mostly water and houses; black space past the map edge |
| Sacramento | 6.5 | 7 | dim, flat light; grey-beige buildings blend together |

- **Sacramento round 11, rated again Dec 25, 1:50 PM PT:** same model, brief and two picture orders, with the old and new builds photographed back to back so the time of day is not a factor. Old build 6.25 overall, 5.5 looks, 7 phone. Round 11: 6.75 overall (6.5, 7), 6.75 looks, 7.5 phone. The other six maps' pictures were identical in every run and still moved by up to half a point, so the overall gain is small; the gain in looks is clearer. Still the lowest of the seven. New biggest thing holding it back: repetitive box-shaped towers and near-identical rows of houses, most of all close up. Dim light and beige buildings are no longer named.
- **Sacramento round 12, rated Dec 25, 2:05 PM PT:** same method, against round 11 back to back. Round 11: 7 overall (7, 7), 6.5 looks, 6.75 detail. Round 12: 7.25 overall (7, 7.5), 7 looks, 7.5 detail, 7.5 phone (no change). Round 11 scored 6.75 in the run before this, so a quarter point is within the noise; the gain in detail is the clearest. Still the lowest of the seven. Holding it back now: small dark labels lost against the buildings on desktop; downtown still reads as boxy, pale and flatly lit.
- **Sacramento round 13, rated Dec 25:** same method, against round 12 back to back. Round 12: 7.25 overall (7, 7.5), 7.5 clarity, 7.5 phone. Round 13: 7.75 overall (7.5, 8), 8.5 clarity, 8.25 phone. That puts it level with or just above New York Harbor (7.5 in all four runs). Labels are no longer named as a problem. Holding it back now: repetitive beige box buildings, broad bare beige ground, and wide dark roads in the desktop overview.
- **Sacramento round 14, rated Dec 25:** same method, against round 13 back to back. Both 7.75 overall (7.5, 8) with the same part scores, so round 14 made no difference GPT can see in still pictures (its phone start-up work does not show in them). Still named: repetitive boxy buildings and muted brown light; both sets were taken in mid-afternoon light. The tile and share pictures from round 13 stay.
- **New York Harbor round 7, rated Dec 25:** same method, old build (`index-Bzw4S5cC.js`) and new back to back. With the page clock set to 12:20 PM New York time: old 7.75 overall (8, 7.5) and 6.75 phone; new 8.25 overall (8, 8.5) and 8 phone. After dark: old 8.5 overall and 7.5 phone; new 9 overall and 8.5 phone. Night scores do not compare with the daytime table above. The black space is no longer named. Holding it back now, by day: the desktop opening gives much of its foreground to a flat, washed-out Bayonne, so ships and cranes look small; by night: Bayonne and Staten Island are very dark.
- **Screenshot tip:** `/ewr/` and `/sjc/` are frames from another address, so Puppeteer draws them at half size in 2x phone shots. Launch with `--disable-site-isolation-trials --disable-features=IsolateOrigins,site-per-process`. The site itself is fine.

## Homepage and shared pages, Dec 24, 2026

- **Sacramento has a real table model.** `python -I tools/mini/bake.py sacramento` bakes it from the Sacramento map's own files (it reads the page's script for the names in use, so rerun it after a new Sacramento build). All seven models are now 3D.
- **Homepage scripts** `assets/turntable-981aed47.js` and `assets/mini-5a4e3b61.js` (sources in `tools/mini/`; build with `python -I tools/mini/build.py`): right and middle clicks do nothing; quick presses of the arrows keep up; a slow or failed model falls back after a time limit; the scene comes back after the browser drops graphics; pointing no longer tests every building; idle turn about 75 fps at most. On phones the hint sits on the table's front, and every model's words get the same height so the stand doesn't move between models.
- **Faster start (evening round):** the first model's files are asked for in the page head, the wood is computed in a worker (falls back to the page after 8 s), and nothing is drawn before the table fades in. On a simulated 20 Mbps line the table appeared after 1.3 to 3.4 s, before it was 2.0 to 10.0 s (4 pairs).
- **Recovery:** Open works when the stand is scrolled out of view; a map load that stops brings the room back after 20 s; a model that failed to load retries 4 times and when the connection returns.
- **Phone list** uses its own small pictures, `media/<name>-rail.webp`. Remake them when a tile's picture changes.
- **Table models, second pass:** each city can set its own height limit (`cap`) in `tools/mini/bake.py`; Sacramento has separate tower heights, wall colours and a white Capitol; San Francisco keeps the same share of small buildings in every 200 m square and has park trees; California's bottom strip is sea. The Sacramento bake stops with a message if the map gains a new land type. Rebaked Dec 25 from round 12. A bake can set its own height stretch (`exag`); Sacramento uses 2.6, the same as its map, and the others keep 3.4.
- **Sacramento's pictures were retaken Dec 25 from round 13:** `media/sacramento-day-b05a666e.webp` (tile, About, Progress), its `-rail.webp` (phone list) and `media/og-sacramento-c10dde5b.jpg` (share card, now by day). Older ones are kept for links already shared.
- **`bake.py` points the page at new files by name:** keep harbor ship recordings (`mini-port-ships-*`) out of that match, or New York Harbor loses its 3D model (happened Dec 24, fixed).
- **`tools/mini/build.py` rewrites `mini-*.js` with LF line endings only;** `git checkout` those two if nothing else in them changed.
- **About and 404 match the homepage** (warm black, brass, Cormorant). About lists all seven maps and credits the data behind each. Wording passed a risk review; its fixes are in.
- **Counter (`t.js`):** a map opened inside our own page is not counted twice, only plain campaign labels are kept, and more European time zones skip the place lookup.
- **For Justin:** (1) `https://www.liveminiatures.com` shows a certificate error: in GitHub, Settings > Pages, remove and re-add the custom domain. (2) The homepage's live Newark planes are refused by the relay: add `https://liveminiatures.com` and `https://www.liveminiatures.com` to the relay's `ALLOW_ORIGIN` and redeploy. (3) `justinterranova.com/ewr/` competes with `/ewr/` in search: point its canonical at `https://liveminiatures.com/ewr/`. (4) Decide on a visible Pause button for the turning table (accessibility rule WCAG 2.2.2).
- **For the map sessions:** SF's text "built for construction and field operations teams" reads as services wording, and `/sf/permitting/` duplicates `/sf/`. Sacramento and Charleston hide "Created by Justin Terranova" on opening. Sacramento's "Live" pill overclaims, and its Tower Bridge label is about 200 m south of the bridge. Port titles should say New York Harbor.

## California round 20 (Dec 22): Bay Area town paint with form, real islands, crisp night towns

- **Live.** Build `pass20-dec22`, owner: the California Mini session. Includes round 19. Full visual check passed; not scored against Newark.
- **Bay towns by day** (`tools/cali/norcal-ground/bake.py`, only inside the Bay box): dense old street grids are clay, loose suburbs pale, leafy hill streets olive, the works along the shore grey, downtowns a deeper stone, plus the ground's own light and shade. All from real street density, tree cover, land use and heights; only the downtown centres are a hand list. Low roofs take the paint under them (`groundPaint` in `ground.js`), which removes most of the old grain.
- **Skylines:** same real buildings, stretched further in the wide view (`TALL_LIFT` 0.95, was 0.45), warm on the sun side and dark on the far side. The stretch still fades out as you zoom in.
- **Angel Island, Yerba Buena, Treasure Island:** real shoreline, cover and heights from `tools/cali/norcal-ground/islands.py` (`cali/ground/islands.*`, 14 KB). Angel Island is drawn at 0.74 of the shore hills' height scale, because at full scale it was a spike. The old mounds appear only if the files fail.
- **Town glow:** `state-towns-dec22b.webp` (61 KB, was 18) at twice the detail: separate small lights with a soft halo.
- **Baja:** one palette for both views (`tools/cali/baja_palette.py`), measured from California's ground just north of the line; matching earth at night in SoCal.
- **Still weak:** Bay suburbs stay close in tone; San Jose's skyline is small.

## California round 19 (Dec 22): Sacramento view: real outlines, real trees, one height rule

- **Live (inside round 20).** Full visual check passed and dragging is as smooth as round 18; not scored against Newark. Known flaw: a few trees stand on the US-50 bridge.
- **City:** `cali/sac-city.js` draws the close-up. Every building over the public footprint files stands on its real outline or footprint box. Low buildings are drawn about 1.8 times life, towers just over 3 times; the Capitol and Tower Bridge are a little larger than life so they stay easy to find. Stand-in houses on streets with no footprints are as before (illustrative).
- **Land use:** `cali/ground/sac-cover.bin.gz` (66 KB) says where there is tree cover, industry, shops and parks (ESA WorldCover, OpenStreetMap; rebuild with `tools/cali/norcal-ground/sac_cover.py`). It places the trees and tints the ground.
- **Wide views** keep their taller Sacramento landmarks; they hide while the close-up shows.
- **Camera:** the opening looks north-east, so the noon sun comes from the right and walls get a lit and a shaded side. The camera may zoom to 360 near Sacramento, 240 elsewhere.
- **Arrival:** shaders are prepared first and the parts appear one per frame, so the longest pause is no worse than before.

## California round 18 (Dec 22): Southern California third pass

- **Live.** Build `pass18-dec22`, owner: the California Mini session.
- **Score against Newark:** whole map 7/8 at both widths, SoCal alone 6/8 desktop and 7/8 phone. No hard failure, no fog or haze around the map.
- **Next in SoCal, biggest first:** flat beige noon cities with grey smudges (south-east of Los Angeles, west of Riverside); San Diego's towers spread inland of the real downtown and have no clear skyline; Palm Springs outshines Los Angeles at night; downtown towers dissolve into speckle at night; hard-edged dry lakes on the phone; mid-Wilshire towers missing from the opening view.
- **Geography fixed:** the Coachella Valley "lakes" were hundreds of golf ponds running together, so ponds under 0.07 sq km are left out. Rogers, Rosamond, El Mirage and the other real dry lakes are back, found from dead-level bare ground plus OpenStreetMap.
- **Los Angeles basin:** broad variation from real land cover (leafy suburbs, industrial yards, parks, denser downtowns).
- **Skylines:** downtown Los Angeles, Century City, Long Beach and San Diego are each enlarged as a whole, real buildings only, and shrink to size on the way in. Other tall buildings appear only from closer.
- **Phone view:** Los Angeles to San Diego, both clear of the controls. Desert towns are brighter at night.
- **Rebuild:** as round 16, plus `extract.py <cache> dry`, which makes `osm-dry.npz` in the cache.
- **Still weak:** the basin is still fairly pale at noon on desktop; enlarged downtowns cover more ground than they really do; Tijuana is blank ground.
- **In progress on their own branches:** Sacramento view (`cali/round-18-sac`); Bay cities at noon, town glow and Baja colour (`cali/round-18-bay`).

## California round 17, wide views (Dec 22): even relief next door, Central Valley filled in

- **Live.** Build `pass17-dec22`, owner: the California Mini session. Published together with round 16.
- **Score against Newark:** 7/8 at both widths (light and material 1 of 2). By region, both widths: Statewide, NorCal, Bay and Central Valley 7; Sacramento and SoCal 6. No hard failure.
- **Known mistakes in this round** (dry lakes, Coachella ponds) are fixed in round 18; Tijuana is still blank ground.
- **Next, biggest first:** Sacramento (oversized towers over a carpet of small houses, no clear noon light), pale flat Los Angeles at noon, one-tone desert, Baja a different colour in the State and SoCal views, Bay cities one beige mass at noon, blurry town glow in Central Valley.
- **Central Valley** keeps round 16's surroundings, now with the finer land next door.
- **Neighbouring land:** baked again from one source at one detail (AWS Terrain Tiles zoom 7, `tools/cali/fetch_surround_tiles.py`), so the seam and the smears are gone. Broad climate colour only: green west of the Cascades, tan in the Great Basin, red-brown in the southern deserts. Still unlabelled.
- **Baja in the SoCal view:** its own finer picture (`cali/baja-dec22.webp`, 61 KB, `tools/cali/bake_baja.py`), loaded only when SoCal is opened.
- **Farallon banks:** no longer painted, they only showed as pale blotches off San Francisco.
- **Still weak:** the Mojave and eastern ranges look soft in Central Valley (limit of the 1.75 km statewide height grid).
- **Cut face:** warm earth, darker at the foot (`earthFace`), and its top follows the drawn ground (`topAt` in `model.js`). The shore and state line are smoothed evenly in `townGlow`; a 2x phone draws these views at whole pixels.
- **Phone:** highways are finer and quieter from far out, back to normal width close in.
- **Night:** lakes and the Bay take the ocean's muted navy, and town glow no longer spills on water.

## California round 16 (Dec 22): Southern California second pass, no more black surrounds

- **Live (inside round 17).** Build `pass16-dec22`, owner: the California Mini session.
- **Second sheet:** a lighter one (`cali/ground-socal/wide-*`) runs from Santa Cruz Island to the Salton Sea and north to Bakersfield, so no join shows in either SoCal opening view.
- **Surroundings:** `cali/surround.js` is now on for SoCal and Central Valley too: Baja, Nevada and the real sea floor replace the black.
- **Cities:** calmer, warmer town paint. Real towers (OpenStreetMap positions) are drawn larger from far off and shrink as you zoom in; heights are exaggerated for the view.
- **Download on a SoCal visit:** 3.03 MB desktop and 0.88 MB phone by day, 0.82 and 0.19 MB more at night.
- **Rebuild:** `tools/cali/socal-ground/` (`fetch.py`, `extract.py`, `bake.py`); needs `osm-wide.npz` and `cover-wide-*.npy` in `review/cali-ground-cache/socal`. The shipped pictures come straight from `bake.py`.
- **Still weak:** skylines are small and the San Diego pin partly covers its towers; Baja is soft; desert towns are dim at night.

## California round 15 (Dec 22): the Pacific and the land next door, bright night towns

- **Live.** Build `pass15-dec22`, owner: the California Mini session. Covers Statewide and NorCal.
- **Surroundings:** `cali/surround.js` draws `cali/surround-dec22.webp` (128 KB, phone copy 54 KB) flat under the raised state: the real sea floor and the real relief of Oregon, Nevada, Arizona and Baja, one quiet earth colour, unlabelled. Baked by `tools/cali/bake_surround.py`. The islands now stand on one real shelf. If it fails to load, the older sea and dark mat stay.
- **`wideLook`** (0 to 1, in `surround.js`) switches everything new. It is on for the Statewide and NorCal views, off for the other four until someone zooms well out of them.
- **Night:** brighter, cooler moonlight on the hills; every real town glows from `cali/state-towns-dec22.webp` (18 KB). `cali/state-night-dec22.webp` replaces `cali/ground/state-night.webp`, which is no longer read. Both come from `tools/cali/state_night.py`, which uses the current land picture, so Avalon is lit. The old `norcal-ground/state-night.py` is superseded.
- **Edge:** on 1x desktop screens these two views draw at twice the pixels.
- **Framing (desktop):** new Statewide and NorCal openings in `REGION_PRESETS`; phone framing unchanged.
- **Careful:** `ground.js` must be imported with the same `?v=` everywhere, or the night value splits in two.
- **Score against Newark:** Statewide 7/8 desktop and 6/8 phone; NorCal 7/8 at both; **whole map 6/8 at both**, because Central Valley still floats on black and SoCal keeps a black Mexico corner. No hard failure, no region worse. Published as an improvement.
- **Speed:** longest pause and processor work per view change match round 14 when run back to back.
- **Also weak:** blurry neighbouring relief past about 114.5 W with a visible detail seam; the cut face along the Nevada line reads as a black strip on phones; pale thick roads on the phone Statewide view.
- **Still weak:** Central Valley keeps its black surround; Nevada's relief is soft in NorCal; the desert is greyish at night.

## California round 14 (Dec 22): calmer Bay suburbs

- **Live.** Build `pass14-dec22`, owner: the California Mini session.
- **Bay town paint:** suburbs are even warm stone with broad soft green instead of grey speckle, and roads read clearly (`cali/ground/day.webp`, `day-phone.webp`; rebuild with `tools/cali/norcal-ground/bake.py`). Night, height and position files are unchanged. The day picture is slightly smaller than before.
- **Checks:** `visual-check.cjs` passed on this build; compared by eye with round 13, not scored again against Newark.
- **Still weak:** town green is subtle, so suburbs look calm but a little plain; soft ground south of Monterey and a slight crease near Pacheco Pass when panning there.

## California round 13 (Dec 22): Los Angeles to San Diego in detail

- **Live.** Build `pass13-dec22`, owner: the California Mini session.
- **Ground:** `cali/ground-socal.js` drapes a painted sheet from Ventura to the Mexican border (`cali/ground-socal/`), with every street, real land cover, San Diego Bay's real shape and street lights at night. It loads only for the SoCal view or a zoom into that area: 1.95 MB desktop (0.57 more at night), 0.57 MB phone (0.14 more). It has its own heights and its own clip of the statewide ground and highways.
- **Buildings:** about 4,000 real tall buildings (OpenStreetMap positions, heights exaggerated for the view) replace the made-up LA and San Diego blocks in `cali/statewide-cities.js`.
- **Framing:** new SoCal opening views at both widths (`cali/model.js` presets).
- **Rebuild:** see round 16.
- **Join:** the statewide relief is drawn taller than the sheet's, so `ground-socal.js` eases it down across the join (`settled`, `drop`), and highways narrow and warm into the painted roads.
- **Score against Newark:** 7/8 at 390, **6/8 at 1440** (one short of the bar: terrain 1 of 2, light 1 of 2). No hard failure, no region worse than round 12. Published as an improvement to an already public map (Justin's rule, Dec 10). Next here: extend the sheet east past Palm Springs, soften the Mexico border cut, even out the sea near San Nicolas and Oxnard, give Los Angeles a visible skyline.
- **Still weak:** softer ground past the sheet's east and north edges (Palm Springs, Mojave); streets blur when zoomed far into LA; towers barely show from the opening view; a black wedge where Mexico starts.
- Pictures: `review/cali-dec22-r13/` in Justin's main checkout (not in git).

## California round 12 (Dec 22): real farmland, towns by day, the Channel Islands

- Build `pass12-dec22`, owner: the California Mini session.
- **Statewide ground:** `tools/cali/bake_state_ground.py` repaints `cali/land-coast-dec22b.webp` (1.24 MB, was 1.07) from the USDA 2023 crop map, ESA WorldCover, OSM rivers and finer relief. Towns, lakes and the Salton Sea's real shore show by day. The coast, state border and Tahoe cut are the round 11 ones.
- **Islands:** the Channel Islands and Catalina are now in `cali/height-dec22b.bin` (replaces `height.bin` for the page; `scene-dec10.js` is old) and in the picture.
- **Bay edges:** a second small sheet around Monterey Bay (`cali/ground/south-*`, about 0.57 MB desktop, 0.25 MB phone) replaces the pale blurry corner in the Bay view.
- **Score:** a fresh reviewer gave 7/8 at both widths against Newark (material and lighting 1 of 2). The night hills, the island label and the Bay corner they flagged were fixed after that and checked by eye, not scored again.
- **Credits:** USDA is in the footer and details lines. Keep it while that data is used.
- **Checked:** `visual-check.cjs` clean on 12 views, 22 views captured with no page errors, Bay unchanged. Not checked on a real phone.
- **Still weak:** outer islands sit in separate round glows; Avalon has no night lights in the statewide view (`state-night.py` still masks with the old picture).
- **In progress on their own branches:** calmer Bay town paint (`cali/ground.js`, `cali/ground/`); a detailed Los Angeles to San Diego ground sheet with better framing.
- Pictures: `review/cali-dec22-r12/` in Justin's main checkout (not in git).

## California round 11 (Dec 22): real state border, Bay skylines with form

- Build `pass11-dec22`, owner: the California Mini session (the California work moved there on Dec 22).
- **State border:** cut per pixel along the real Census line, not the 1.75 km grid. `tools/cali/bake_state_edge.py` makes `cali/land-coast-dec22.webp` (also paints Lake Tahoe's real shore) and `cali/state-line.json`, which the dark cut-board side and the road trimming follow. The land mesh runs two cells past the border (`reach`, `pastLine`, `cellKind` 3 in `model.js`).
- **Labels:** Lake Tahoe, Mount Shasta and Salton Sea stand clear of what they name (`LABEL_ASIDE` in `model.js`).
- **Bay by day (`bay-detail.js`):** low roofs share one tone per neighbourhood, soft shade and short shadows around the downtowns, tall blocks 45% and bridge towers 55% taller in the wide view only, fading out as you zoom in. San Jose has a small illustrative cluster.
- **Score:** a fresh reviewer gave 7/8 at 1440 and 7/8 at 390 against Newark (material and lighting 1 of 2 at both). They found a grey disc over San Jose; it was fixed after that review and checked by eye, not scored again.
- **Not checked:** a real phone; the Bay's arrival pause on a quiet computer.
- **Next, in progress on their own branches:** sharper ground at the Bay view's edges and calmer town paint; Central Valley farmland, towns and the missing Channel Islands and Catalina; a detailed Los Angeles to San Diego ground sheet. Those touch `cali/ground.js`, `cali/ground/`, `cali/model.js` and `cali/statewide-cities.js`: check with this session before editing them.
- Still weak: Bay suburbs read as speckle at noon, pixel steps on the border at 1x desktop, Sacramento busy at noon and its night windows uniform.
- Pictures: `review/cali-dec22-r11/` in Justin's main checkout (not in git).

## Dec 22 PT - California pass 10: Bay Area buildings, night glow and bridges (live, owner: Claude)

Justin: California and the Bay Area within it are the priority; put a subagent on it.

- **Noon:** from the wide Bay view, low buildings share one calm warm stone tone and greenery shows between them. Each building's own color returns as you zoom in (`calmFromAfar` in `cali/bay-detail.js`).
- **Night:** downtown San Francisco, Oakland, San Jose and Berkeley carry warm windows and a soft halo, so they outrank the freeways. The Port of Oakland is lit. Bridge decks are lit.
- **Bridges:** the Golden Gate is two towers and a deck at under half its old height. Bay Bridge, San Mateo and Dumbarton follow the map's road coordinates; the middle of the Richmond bridge is estimated. Tall blocks that stood in the water are gone.
- **Arrival:** graphics programs are prepared in the background before the Bay appears. Longest pause on a first visit, middle of three runs, old and new alternating: desktop 0.76 s to 0.67 s, phone 0.73 s to 0.53 s.
- **Newark side-by-side (fresh reviewer, on these exact files): 7/8 at 1440 and 7/8 at 390. Meets the bar at both widths for the first time.** No hard failure. Overall polish: California 7.5 and 7.5, Newark 8.5 and 8.
- **What to fix next, in order:** (1) noon cities are still flat: a little more roof variation and soft shade downtown; (2) pale blurry ground at the frame edge, phone Bay lower left and desktop Bay lower right; (3) bridge towers and San Francisco's skyline are now a bit too small at noon; (4) stair-stepped state edge, stray blue lines on the Colorado River and beside Tahoe; (5) Lake Tahoe, Mount Shasta and Salton Sea labels cover what they name; (6) Sacramento's night windows are uniform white dots.
- **Checks:** 16 standard views, 8 night views with a cloudy forecast, the tour and `visual-check.cjs` with no page errors. Not tested on a real phone.
- **Opening camera:** `/cali/`, build `pass10-dec22`. Cameras unchanged from pass 8.
- **Pictures:** `liveminiatures-com/review/cali-dec22-desktop/` (`before`, `labels`, `after`, `after-cloud`), not in git.
- **The standalone `/sacramento/` map** has its own session; this one only looks after the Sacramento view inside California.
- **Rollback:** revert this commit. **Blocker:** none.

## Dec 22 PT - California pass 9: plain town names at both widths (live, owner: Claude)

Justin: "Do desktop labels" after pass 8 (below).

- Towns are plain names with the dot on the town's true position in every California view, desktop and phone. Only places you can step into keep a pill.
- Desktop Statewide names 15 places instead of about 22. Chico, Stockton, San Jose, San Luis Obispo, Palm Springs, El Centro, the Coast and Transverse Ranges, Mount Whitney, Pacific Ocean and Channel Islands wait for a closer view (`DESK_WIDE_HIDE` in `cali/model.js`). The "Topography & landmarks" use still names every landmark.
- The Bay view now also names San Jose at both widths and Berkeley on phone. No new names were written; these were already in the map.
- **Checks:** 16 standard views, `visual-check.cjs` and the tour with no page errors; Reset matches at both widths; speed unchanged. Scored together with pass 10, above.
- **Pictures:** `liveminiatures-com/review/cali-dec22-desktop/` (`before`, `labels`), not in git.
- **Rollback:** revert this commit. **Blocker:** none.

## Dec 22 PT - California visual pass 8: phone round (live, owner: Claude)

Justin: "Do phone round" after pass 7 (below).

- **Phone NorCal** now runs from the Oregon border to just past Fresno. It is turned closer to north-up (39.20, -121.84, zoom 2.24, azimuth 0.24).
- **Phone Statewide and NorCal labels:** towns are plain names with the dot on the town's true position (pills used to be centered on the town, which hid that the dot was off to the left). Only San Francisco and Sacramento, the places to step into, keep a pill. Chico, San Luis Obispo, El Centro and Channel Islands wait for a closer view in Statewide.
- **Phone "Step into" button** sits on the credit's row, so it no longer covers San Jose. Phones under 375 wide keep it above.
- **Both widths:** Bay cities have greenery, warmer neighborhoods and quieter side streets; the near-black blocks around Oakland are gone; reservoirs lie flat; night light is neutral and lower, so ridges have shape instead of a teal wash.
- **Newark side-by-side (four fresh reviewers; the last one scored the shipped files):** phone 6, 6, 6, then **7/8, which meets the bar**. Desktop 7, 7, 7, then **6/8, which misses it**: the last reviewer marked down about 22 equal-weight labels in desktop Statewide, which this round did not change. No hard failures.
- **What to fix next, in order:** (1) bring the plain-name labels to desktop Statewide and NorCal, about 12 to 14 names; (2) Bay cities still read as speckle at noon; (3) San Francisco and Oakland are dim at night on phone; (4) jagged state edge; (5) Golden Gate reads as a red tangle; (6) blurry patch at the lower left of phone Bay.
- **Opening camera:** `/cali/`, build `pass8-dec22`. Statewide opening unchanged at both widths. Reset pressed twice matches.
- **Checks:** 16 standard views, 8 night views with a cloudy forecast, the tour and `visual-check.cjs` with no page errors; about 180 frames a second after loading; first Bay visit pauses 0.1 to 0.3 s on phone and about 0.6 s on desktop; download 7.4 MB desktop, 5.7 MB phone. Not tested on a real phone.
- **Pictures:** `liveminiatures-com/review/cali-dec22-phone/` (`before`, `round1`, `round2`, `after`, `after-cloud`), not in git.
- **Rollback:** revert this commit. **Blocker:** none.

## Dec 22 PT - California visual pass 7: solid buildings, phone framing, map errors fixed (live, owner: Claude)

Justin: "Do next round" after pass 6 (below).

- **Sacramento:** every low building in the public footprint file now stands as a small solid gabled house (75,000 on desktop, 42,000 on phone, nearest downtown first). Streets the file has no footprints on get stand-in houses, placed on the real street but illustrative (`cali/ground/sac-lots.bin.gz`). Taller buildings cast shadows that follow the map's sun (`castShadows` in `cali/ground.js`, uses the stencil buffer).
- **Bay towns** (San Jose, East Bay, Peninsula, North Bay): about 43,000 buildings along real streets with lit windows after dark (`cali/ground/bay-blocks.bin.gz`). Placement is real streets; size and height are illustrative. They are added in slices so arriving does not stall.
- **Map errors fixed:** Death Valley no longer shows a lake. The Salton Sea is its real size (about 885 square km; it was flooding everything below sea level). The coast highway no longer runs over the sea.
- **Phone:** Statewide and NorCal reframed, San Francisco label at its own latitude, Sacramento named in both, Oakland label off the bridge. Desktop and phone Bay views are closer.
- **Night:** Los Angeles has shape instead of a flat patch, pale pavement drops back, town light is warmer.
- **Rebuild:** as pass 6, plus `bake.py <cache> cali/ground blocks`. `bake.py ... sac` also writes `sac-lots.bin.gz`.
- **No wording or names were added.** On phone Statewide and NorCal, the San Jose Airport pill gives way to city names.
- **Newark side-by-side (five fresh reviewers; the last one scored the shipped files):** 7/8 at 1440, which meets the bar; the reviewer before also gave 7. **5/8 at 390, which does not pass** (earlier builds this round scored 5 to 6). No hard failure on the shipped files.
- **What holds phone back, in order:** (1) NorCal runs past Fresno into the desert and under the bottom controls; it should end around Monterey to Fresno; (2) too many heavy city pills in Statewide; (3) Bay cities are flat gray at noon.
- **Smaller, both widths:** reservoirs streak up hillsides in the Bay; the Dumbarton and San Mateo bridge models sit beside their painted roads; Lake Tahoe is cut at the state line; "Channel Islands" labels empty water; the Golden Gate reads as a red tangle from far away.
- **Opening camera:** `/cali/`, build `pass7-dec22`. Desktop unchanged: 37.72, -119.45, zoom 1.10. Phone: 37.70, -120.62, zoom 1.34. Reset pressed twice matches at both widths.
- **Checks:** 16 standard views, 4 cloudy nights and `visual-check.cjs` with no page errors; about 180 frames a second after loading; first Bay visit pauses about 0.55 s on desktop; opening download 7.6 MB desktop, 5.7 MB phone (was 8.4 and 6.0). Not tested on a real phone.
- **Pictures:** `liveminiatures-com/review/cali-dec22/` (`before`, `round1` to `round4`, `after`, `after-cloud`), not in git.
- **Rollback:** revert this commit. **Blocker:** none.

## Dec 21 PT - California visual pass 6: real ground for Northern California (live, owner: Claude)

Justin: bring `/cali/` up to Newark's visual quality; visuals before data layers, Northern California and the Bay Area first, one California map with Bay Area and Sacramento as views inside it.

- **New ground sheet** (`cali/ground.js`, pictures in `cali/ground/`): Bay Area, Delta and Sacramento are painted from OpenStreetMap streets and water, ESA WorldCover land cover and AWS Terrain heights, with the same streets lit at night. It replaces the old Bay water sheet, city pads and road tubes where it loads. If its height or main day picture fails to load, the older ground stays. A sharper Sacramento picture loads only when someone goes there.
- **Rebuild it** with `tools/cali/norcal-ground/`: `fetch.py <cache> dem|cover|coverstate|osm [sac|sw]`, `bake.py <cache> cali/ground 1`, then `bake.py <cache> cali/ground sac`, and `state-night.py <cache> cali/ground`. The downloaded data is in `liveminiatures-com/review/cali-ground-cache/` on JTDesktop (not in git; the public map servers are slow, so keep it).
- **Also changed:** night hills stay readable; lit windows; floodlit Capitol, Golden Gate and Tower Bridge at night; Sacramento view moved closer, landmarks nearer true scale; San Francisco label sits over the ocean so the bridge shows; clouds draw above the ground; blue sliver along the Nevada line removed; state and NorCal tops clear the toolbar; closest zoom raised from 150 to 240.
- **New words:** labels "State Capitol", "Sacramento River", "American River" with short search notes. Fresh risk review: wording and claims fine; it moved both river labels onto the water, done.
- **Newark side-by-side (six fresh reviewers, last one on the shipped files):** 6/8 at 1440, 5/8 at 390. The bar is 7/8, so **it does not pass yet**. No hard failures. Before this pass it was 5/8 at both. Shipped because the page was already public and this is better in every view.
- **What still holds it back, in order:** (1) Sacramento's outer neighborhoods at noon are painted roofs, not solid buildings; (2) San Jose and East Bay at night read as a road map, they need lit buildings like San Francisco and Oakland; (3) phone NorCal cuts off the Sierra with empty black above; (4) soft statewide ground shows at the lower left of the phone Bay view; (5) blocks crowd Tower Bridge and the I Street Bridge.
- **Opening camera:** `/cali/`, build `pass6-dec21`. Desktop: whole state, center 37.72, -119.45, zoom 1.10. Phone: center 37.95, -120.30, zoom 1.34. Reset pressed twice matches at both widths; reduced motion opens on the same view; reviewer: fresh-context, Dec 21.
- **Checks:** `visual-check.cjs` 12 of 12 views, no page errors; 96 to 181 frames a second in five view changes; opening download 8.4 MB desktop and 6.0 MB phone (about 4.3 MB without the new ground). Camera tour play and pause match the earlier live page; its pictures were not stepped through.
- **Pictures:** `liveminiatures-com/review/cali-dec21/` (`before`, `after`, `after-cloud`, `newark`, `round1`, `round2`, `round5`), not in git.
- **Homepage board:** the Dec 11 thin-board fix is live and correct, left alone.
- **Next step:** items 1 and 2 above. **Blocker:** none.

## Dec 15 PT - Permit tracker moves to justinterranova.com (owner: Claude, Justin's call by voice)

Justin: keep the permit tools on the SF map, "Don't remove it. Just have it take people to just to the justinterranova.com link." The one home for the street permit tracker is now https://www.justinterranova.com/permit-watch/.

- **SF map:** unchanged except the permit card link. In `sf/assets/sf-utility-permits-6fdb969fef26.js` (built-file edit), `.sf-permits-link` now reads "Open the street permit tracker →" and goes to justinterranova.com/permit-watch/. **Port to the SF source** (`sf-canonical`, `src/sf-utility-permits.ts`) before the next SF rebuild, or the next build brings back the old `/sf/permits/` link.
- **`/sf/permits/`:** replaced by a small noindex redirect page (meta refresh + `location.replace`, canonical to justinterranova.com/permit-watch/). The old dashboard is in git history at `aeb220e:sf/permits/index.html`, with a copy in the permit-watch repo's `source-notes` folder. Old `?co=&focus=&win=` links land on Permit Watch's defaults.
- **Sitemap:** `/sf/permits/` entry removed.
- Committed with git plumbing on top of `origin/main`, so the `liveminiatures-com` checkout (branch `cali/restore-c8ea625`, uncommitted work) was not touched.

## Dec 14 PT - San Francisco paving permit dashboard at /sf/permits/ (owner: Claude, Duet thread)

Live at https://liveminiatures.com/sf/permits/ (commits `4990743`, `6f05bf7` on `main`). Justin's ask: a separate dashboard linked from the SF map's permit card, dialed in to paving, every company selectable, San Francisco by default with room for more cities, choices saved.

- **Page:** `sf/permits/index.html`, one static file built from Permit Watch (`justinterranova-com/permit-watch/`). Fetches DataSF in the browser (Street-Use Permits `b6tj-gt35` joined to Utility Excavation Permits `smdf-6c45` by `permit_number`). Leaflet 1.9.4 + OSM tiles with the dark filter. Carries /t.js, a way home, "Created by Justin Terranova", dataset links and a data-accuracy line. No services wording.
- **Defaults:** city San Francisco, company "All companies" (list = agents with 3+ permits in 90 days), work type "Paving and restoration", approved window 60 days.
- **Paving definition:** excavation `permit_reason` in Reconstruct Pavement / Spot Paving / Pavement Preservation / Repair / Restore Trench, or a purpose matching `PAVE_RE` (pave, asphalt, resurfac, restor, trench, repav, grind, slurry).
- **Saved choices:** localStorage keys `lm-permits:prefs`, `lm-permits:seen`, `lm-permits:saved`; URL params `?co=&focus=&win=` override prefs.
- **Add a city:** add an entry to `CITIES` in the page script (datasets, center, zoom); the City select is built from it.
- **Map card link (built-file edit, port to SF source before the next SF rebuild):** `sf/assets/sf-utility-permits-6fdb969fef26.js` appends an "Open the paving permit dashboard →" link (`.sf-permits-link`) to `.sf-parcel-card`; styles appended to `sf/assets/sf-utility-permits-e5ab8939313e.css`. The older `sf-utility-permits-85b543a58024.js` (used by older openings) was not edited. Check the local branch `backup/sf-canonical-uncommitted-dec11` before rebuilding SF.
- **Risk review:** fresh-context review passed; wording fixes applied. Sitemap entry added.
- **Next step:** Justin to look on his phone. **Blocker:** none.

## Dec 11 PT - Round 4 Scene craft vs Newark & iframe preconnect (local branch `gemini/round4-dec11`, owner: Gemini)

Branched fresh from `origin/main` (`4671e2c`) in worktree `C:\Users\jterr\Projects\lm-gemini-round4-dec11` (`cali/`, homepage, and `C:\Users\jterr\Projects\liveminiatures-com` untouched). All 4 commits verified in Chrome at 1440×900 and 390×844 in both Day and Night modes with 0 console errors (screenshots kept outside repo):

- **`c572510` — (4.1, built bundle edit `port/assets/index-B-SQsy3A.js` + CSS + day posters) Port daytime water depth, cranes, terminals & refreshed posters:** Brought Port's daytime water up from dusty grey-teal (`#227e7f`/`#478f8a`) to Newark's luminous cerulean-turquoise (`#2d8ea5`/`#6ec3c0`) with stronger bathymetric channel depth and daytime sun sparkle (`1.0 - 0.85 * uNight` keeps night rich), sharpened seawall edge (`#efe2c6` / `#46403e`), scaled gantry cranes `1.15x` in crisp Newark coral-red / cerulean / crane-gold (replacing disappearing beige cranes), brightened concrete yards (`#e2d7be`), upgraded container stack colors (`Dd`) to authentic maritime hues, softened daytime `#vignette` (`0.22`), and regenerated `port/poster-day.webp` & `port/poster-phone-day.webp`.
- **`12502b7` — (4.2, CSS `port/assets/port-night-dec10.css`) Port daytime ship labels:** Styled daytime moving ship pills (`Lantern Hill`, `Silver Tern`, `Harbor Meridian`) in Newark's deep maritime navy (`#1b3d52` with crisp ivory border) and berthed ship pills (`Pine Harbor`, `Atlas Bloom`, `Granite Sound`, `Morning Quay`, `Coral Ridge`) in crisp warm ivory paper (`#fffdf7f2`) so active vs berthed ships read clearly over both water and piers (night labels untouched).
- **`644a5d2` — (4.3, built bundle edit `sf/assets/scene-61ef0e706e9c.js` & `sf/assets/sf-opening-5a9733c1fed4.js` + day posters) SF daytime lighting, contrast & refreshed posters:** Replaced SF's flat pale-beige ground and flat grey towers with Newark-grade sunlit warmth (`#e5d8bc` ground, `#7fa552`/`#537c42` parks & woods, `#4a4f57`–`#a89f90` charcoal road grid, terracotta/sandstone/limestone/steel-blue tower & neighborhood palettes, brighter cerulean coastal shallows) and rebalanced daytime sunlight vs cool-sky shadow fill (`sun` `2.8`→`3.25`, `hemi` `1.0`→`0.72` with `#cfe2f8` sky & `#8e7e68` ground, `ambient` `0.20`→`0.10`; night values unchanged). Regenerated `sf/poster-day.webp` & `sf/poster-phone-day.webp`.
- **`9a073af` — (4.6, HTML `ewr/index.html`, `sjc/index.html`) Embedded airport shell preconnect:** Added `preconnect` and `dns-prefetch` to `https://www.justinterranova.com` so embedded `/ewr/` and `/sjc/` iframe loads start TLS immediately.
- **Next step:** Claude review and push (along with `justinterranova-com` `gemini/round4-dec11` commits `7234ba7` & `0d2e29c`). **Blocker:** None.

## Dec 10 PT - Round 3 First-paint speed & remaining Round 2 polish (local branch `gemini/round3-dec10`, owner: Gemini)

Branched fresh from `origin/main` (`ec9dde4`) in worktree `C:\Users\jterr\Projects\lm-gemini-round3-dec10` (`cali/`, homepage, and `C:\Users\jterr\Projects\liveminiatures-com` untouched). All 5 commits verified in Chrome at 1440×900 and 390×844 (cold-cache 4G `500 KB/s` + unthrottled, Day & Night; screenshots kept outside repo):

- **`05b8fa5` — (3.1, HTML/CSS + WebP posters) Port instant Day/Night loading posters & modulepreload (`port/index.html`, `port/assets/port-night-dec10.css`, `port/poster-{day,night,phone-day,phone-night}.webp`):** Added camera-matched Day & Night WebP loading posters preloaded with `fetchpriority="high"` + `decoding="sync"` and `modulepreload` for the bundle. Eliminates the multi-second black screen on cold load (`3945ms` → `1651ms` 4G 1440; `3210ms` → `343ms` 4G 390; `~350ms` unthrottled) and preserves `#poster` at `opacity: 1` while `#scene` fades over it.
- **`c15623c` — (3.2, built bundle edit `port/assets/index-B-SQsy3A.js`) Port parallel startup & 1440 `PORT NEWARK` label:** Parallelized `Promise.all([Ou(), i1('map.json')])` in `u1()` (3D ready on 4G 1440 improved `3945ms` → `3048ms`) and moved `Port Newark` from `[1700, -150]` (hidden behind the top toolbar at 1440) to `[2350, -650]` centered cleanly on the Port Newark peninsula at both 1440 and 390.
- **`eb5e1a9` — (3.3, HTML/CSS + WebP posters) SF instant Day/Night loading posters, asset preloads & select-flash fix (`sf/index.html`, `sf/poster-{day,night,phone-day,phone-night}.webp`):** Added Day/Night WebP posters (respecting `?time=` or Pacific clock), preloaded `terrain-pkdm4H0E.bin`, `blocks-DfE8YjHf.bin`, and `map-CWRfzuSp.json`, added a clean loading pill (hiding `#gesture` until `sf-ready`), and suppressed the unstyled `<select>Data layer</select>` flash before hydration (`6071ms` → `2207ms` 4G 1440; `5382ms` → `1957ms` 4G 390; `~350ms` unthrottled).
- **`8e93130` — (3.5, HTML/CSS) Port 390px visible creator credit (`port/index.html`, `port/assets/port-toolbar-v1.css`):** Displays `Created by Justin Terranova · © OpenStreetMap · NWS, NOAA` on one unclipped line in `#osm` on collapsed 390px viewports while keeping `Simulated ships` prominent in the top pill and Next arrival card.
- **`88e9bbd` — (3.6, CSS) SF 390px open Menu layout (`sf/assets/sf-layer-appearance-ff17044e8aac.css`):** Wraps `.sf-view-tools` cleanly when Menu is open at `≤579px` (row 1: `San Francisco` + `Live` + chevron + `Close`; row 2: `Use case` + `Layers · Default` side-by-side) so neither label truncates (`San Fra...` / `Layers · De...` eliminated; 0 horizontal overflow).
- **Next step:** Claude review and push (along with `justinterranova-com` `gemini/round3-dec10` commit `e916d47`). **Blocker:** None.

## Dec 10 PT - Round 2 Day/Night visual polish (local branch `gemini/round2-dec10`, owner: Gemini)

Fresh Day + Night 1440×900 & 390×844 audit (`review-dec10/VISUAL-BUGS-ROUND2.md` saved outside committed repos). Branched fresh from `origin/main` (`c7f720d`) in worktree `C:\Users\jterr\Projects\lm-gemini-round2-dec10` (`cali/`, homepage, and `C:\Users\jterr\Projects\liveminiatures-com` untouched). All 5 commits below verified in Chrome at 1440 and 390 (Day & Night, screenshots kept outside repo):

- **`3a2fa9f` — (2.2, CSS) SF crisp cartographic labels (`sf/assets/scene-CRRmgZl7.css`):** Replaced the 10px white blur cloud on daytime `.tag.place` labels over dark-teal water (`Financial District`, `Alcatraz`, `Yerba Buena Island`) with crisp `paint-order: stroke fill; -webkit-text-stroke: 2.6px #f4f1e9`, plus matching tight dark stroke at night.
- **`97e4861` — (2.3, HTML/CSS) SF visible creator credit (`sf/index.html`, `sf/assets/sf-map-credit-9297f310b24c.css`):** Added `Created by Justin Terranova · © OpenStreetMap` visibly on opening 1440 & 390 viewports with zero overlap against zoom or camera dock.
- **`89646d7` — (2.4, CSS) Port 390px compact collapsed pill & Day/Night toast parity (`port/assets/port-toolbar-v1.css`, `port/index.html`):** Compacted Port's collapsed 390px bar to a Newark-style left pill (`330px`) and scoped dark `#alert.now` colors to `body.night` so daytime 390px matches warm daytime paper.
- **`2397f19` — (2.5, CSS) Port crisp daytime area labels & softer daytime vignette (`port/assets/port-night-dec10.css`):** Removed the cloudy white radial-gradient blob behind daytime `.label.area` in favor of a tight `#fbf5e8` cartographic stroke and softened daytime `#vignette` opacity (`0.42`) to match Newark's bright daytime edges.
- **`239c51d` — (2.6, built bundle `sf/assets/sf-opening-5a9733c1fed4.js`) SF 390 portrait lift & 1440 Golden Gate left margin:** Lifted 390px portrait anchor (`y: .49`→`.42`) to remove the empty top water void and nudged 1440px desktop framing (`desiredX` `720`→`748`, zoom `172`→`169`) so the entire Golden Gate Bridge including its left cable fits cleanly inside the viewport while keeping downtown focal.
- **Next step:** Claude review and push (along with `justinterranova-com` `gemini/round2-dec10` commit `5bf78d2`). **Blocker:** None.

## Dec 10 PT - Visual polish batch 3: SF framing, hint fade, compact 1440/390 toolbars & Port compact 1440 pill (local branch `gemini/polish-dec10`, owner: Gemini)

Branched fresh from `origin/main` (`dcfceeb`) in worktree `C:\Users\jterr\Projects\lm-gemini-polish-dec10` (`cali/`, homepage, and `C:\Users\jterr\Projects\liveminiatures-com` untouched). Each fix is one small commit verified in Chrome at 1440×900 and 390×844 (screenshots kept outside the repo):

- **`73e237d` — (2) SF 1440 Golden Gate framing (`sf/assets/sf-opening-5a9733c1fed4.js`):** Adjusted desktop opening anchor/zoom gently (`180.7`→`172`, Alcatraz X `629`→`720`) so both towers of the Golden Gate Bridge sit cleanly inside the left edge while keeping downtown Financial District and the Bay Bridge as the focal center. Kept 390px portrait `crop(6.25)` untouched so downtown remains large and focal on phones.
- **`efe4358` — (6) SF `Drag · tilt · zoom` auto-fade (`sf/assets/sf-opening-5a9733c1fed4.js`):** Auto-fades `#gesture` via `.gone` after 4.5s (and immediately on first `pointerdown`, `wheel`, or `keydown`).
- **`571342b` — (3a) SF compact 1440px toolbar (`sf/assets/sf-toolbar-width-e27a80d9b402.css`):** Changed desktop (`≥1000px`) `#caption.sf-map-menu` from full-width (`1420px`) to a content-hugging left pill (`974px` Default, `1075px` Construction), uncovering Treasure Island and the Bay Bridge East Span.
- **`28d8017` — (3b) Port compact 1440px toolbar (`port/assets/port-toolbar-v1.css`):** Changed desktop (`≥901px`) `#side` / `#card.port-toolbar` from full-width (`1420px`) to a left-anchored content-hugging pill (`1039px`) with a clean hairline separator before the live weather/tide readout.
- **`bc0554c` — (4) SF 390px compact collapsed pill, Live badge & lower OSM credit (`sf/assets/sf-scene-details-ce15309e312c.css`, `sf/assets/sf-map-credit-9297f310b24c.css`):** Compacted `#caption.sf-map-menu.lm-phone-closed` to a Newark-style left pill (`240px` wide) displaying `● Live` (`#mode.live`), and anchored `#sf-osm-credit` cleanly 6px above the bottom-left camera dock (`bottom: 68px`) instead of floating at `109px` on the right.
- **Next step:** Claude review and push. **Blocker:** None.

## Dec 10 PT - Visual bug fixes batch 2: Port night UI/labels, SF night lighting, EWR/SJC 390px footer credit (local branch `gemini/port-night-dec10`, owner: Gemini)

Branched fresh from `origin/main` (`8df9b2b`) in worktree `C:\Users\jterr\Projects\lm-gemini-visual-fixes-dec10` (`cali/`, homepage, and `C:\Users\jterr\Projects\liveminiatures-com` untouched). Each fix is one small commit verified in Chrome at 1440×900 and 390×844 (before/after screenshots kept outside the repo):

- **`e2f1a8f` — Port night UI chrome (`port/assets/port-night-dec10.css`, `port/index.html`):** Styled `Next arrival` card, active & berthed ship labels, `.lm-zoom` (`+`/`−`), `#compass`, `#osm`, and `#lightchip` in Newark's dark night palette when `body.night` is active (plus early NY-timezone night-class check so controls don't flash white at load, while switching back cleanly in day mode). Honest `Simulated ships` / `Simulated ship, not a live position` and `Created by Justin Terranova` preserved.
- **`bd655ee` — Port 390px `Next arrival` spacing (`port/index.html`):** Added ` · ` separator and literal space between `<b>Next arrival</b>` and `<span id="nowline">` on narrow viewports so it reads `Next arrival · Lantern Hill, inbound...` instead of `Next arrivalLantern Hill`.
- **`7ea2cdb` — Port night area labels + `Upper Bay` zoom avoidance (`port/assets/port-night-dec10.css`, `port/assets/index-B-SQsy3A.js`):** Overrode `.label.area[class]` under `body.night` to warm cream with crisp dark text-shadow (matching Newark; no muddy white halo), updated `.label.water` night tint, and added `.lm-zoom` to the `a_` obstacle observer so `Upper Bay` shifts cleanly left of the zoom stack at 1440px.
- **`7ad4779` — SF night lighting & warm street glow (`sf/assets/scene-61ef0e706e9c.js`, `sf/assets/sf-opening-5a9733c1fed4.js`):** Fixed empty `Uf` building-dimming list so buildings darken to cool night slate `#1e2436` at night (`e > 0`, zero daytime change), fixed `Xf` merged-tower downtown distance & banded lit-window shader so FiDi towers glow warmly without blowing out Salesforce/Transamerica, deepened night ambient/hemi wash, and enriched amber street emissive + lamp density (`t%2==0`).
- **`3ad12a9` — EWR & SJC 390px footer strip credit (`ewr/index.html`, `sjc/index.html`):** Kept desktop text verbatim (`Real flights from public ADS-B data · Created by Justin Terranova` / `About this model ↓`) and compacted `≤560px` to `Live ADS-B · Created by Justin Terranova` / `About ↓` so `"Created by Justin Terranova"` renders unclipped at 390px.
- **Published Dec 10 (~10:45 PM PT)** by the jterranova.com Claude session under Justin's standing yes for reviewed improvements. The SF and Port bundle edits are hand edits to built files: carry them into each map's source lane before its next rebuild.

## Dec 10 PT (late) - California visual pass 5: live on /cali/

Pushed under Justin's improvement rule (see the pass 4 section below). Small round from the reviewer's list:
- Sacramento by day: deeper ground tones and warmer, more varied roofs so buildings stand off the ground; the phone view opens closer and fills the screen (max zoom raised to 150).
- Phone bar: all six region buttons fit one row (short names `State` and `Valley` on phones through `.cal-long` / `.cal-short`); the phone credit pill is just "Created by Justin Terranova", with sources in the info panel.
- Info panel wording: plain clock and daylight line, plain description (no "progressive highways" or "opt-in").
- Tried turning the desktop statewide view on its side to fill the frame; it made the state hard to recognise, so it stays north-up.

Bay water, tried and dropped: hiding the Bay's own water sheet so the shaded statewide sea shows through removes the Golden Gate seam, but the statewide shoreline cut loses Suisun Bay, the Carquinez Strait and the south bay tip. The fix that keeps the full Bay is a smooth shore on the Bay sheet itself (contour the 250 m distance grid instead of emitting whole cells) plus depth shading.

Not re-scored by a reviewer yet. Still open from the pass 4 list: Bay water shading and stepped shores, night terrain and lit windows, Bay close-up ground, towns and real freeway lines, the Tilted / Top-down / Move / Reset bar, Sacramento's hazy edge and river ribbons, desktop statewide framing. Captures: `review/cali-dec10/pass5/`.

## Dec 10 PT (late) - California visual pass 4: live on /cali/ (improvement push)

Rule from Justin, Dec 10, 10:08 PM PT, relayed by the coordinating session: "If it's an improvement, you don't have to ask me to push it. Just push it. These maps have a lot of work to go." For a map that is already public, an improvement over what is live is pushed without asking. The Newark side-by-side is how the work is scored, not a hold on each push.

What went live in this push (passes 3 and 4 together, on top of the statewide cities and Sacramento close-up base):
- Shoreline cut per pixel with a real San Francisco Bay, one water colour, lakes in blue.
- Sacramento close-up: one painted ground sheet from the public 40 m grid (true river shapes, parks, districts, every street), real buildings standing on it, street trees, a soft street glow after dark. Stand-in blocks switch off while it shows. `cali/statewide-cities.js`, Part B, section B0.
- Bar: phones get two rows; search and the use picker sit in the info panel on phones (`#cal-details-tools`). Sacramento is a region button.
- Highways keep a set width on screen at every zoom (`aSide` attribute and `uHalf` in `buildRoadTierRibbon`) and turn warm after dark.
- Bay Area opens on the bay; lighter bay water. Phone statewide view fills the screen.
- A quiet mat of neighbouring land around the state instead of a cut-out on black.

Checks, Dec 10: `tools/cali/visual-check.cjs` ran clean on 12 views at 1440 and 390 (set `PUPPETEER_CORE` and `CHROME_PATH`). Fresh-context Newark side-by-side on the pass 4 captures: FAIL on score, 5/8 at 1440 and 5/8 at 390 (pass 3 was 5/8 and 4/8; bar is 7/8). Three items from that review were fixed before the push: Sacramento street glow turned down, the surround mat made quieter, and statewide highway lines hidden again in the Bay close-up because the drawn lines ran over water.

Still short of Newark, most damaging first (reviewer's list):
1. Sacramento by day is pale and its edge fades into olive haze; rivers run past the edge as flat ribbons; on phones the top third is empty.
2. Bay water is one flat blue with stepped shores and a seam at the Golden Gate; the Delta channel is a thick straight line.
3. Night: terrain goes flat teal, glow dots sit on empty hills, buildings have no lit windows.
4. Bay close-up ground is soft and town buildings are specks; no freeways show there (the statewide lines are schematic, so they need real freeway geometry before they can show at this zoom).
5. Wording and controls read like a tool: "Preview" clock beside "observed 12:00 PT", the Tilted / Top-down / Move / Reset bar, the sun line and "progressive highways", "opt-in" in the info panel.
6. Phone: region buttons cut off after Central Valley, credit pill truncates.
7. Desktop statewide view fills about half the frame.

Screenshots are kept outside git in `liveminiatures-com/review/cali-dec10/` (`before/`, `after/` for pass 3, `pass4/`, `newark/`, `homepage/`).

## Dec 10 PT (night) - Homepage table: California on the thin board (live, Justin's yes Dec 10)

Justin, Dec 10: on the table Newark sits like a thin board and the others match, but California looked really thick. Cause: California's tile had no baked table model (`data-mini`), so the stand drew its fallback, a flat picture on a 15 cm stone plinth. Commit `8fe9bc4`: the tile now names `assets/mini-cali-cf858451.json` (terrain relief, sea, towns, Tier 1 highways; 234 KB plus a 161 KB picture) and draws on the same thin board as Newark. No script change. The board is wider than the state (open Pacific to the west) because a board narrower than about 1.58 lets the stand's dark foot show at its sides. Rebuild with `tools/cali-home-mini.py` (arguments in its header; it needs the land picture and `elev.npy` from the California visual branch). Checked at 1440 and 390, day and night, no page errors. Before/after: `liveminiatures-com/review/cali-dec10/homepage/` (not in git). Sacramento's tile still has no table model and still sits on the thick plinth.

## Dec 10 PT (night) - California visual pass 3: shoreline, water, opening (staged, not public)

Justin, Dec 10, 9:37 PM PT: California visuals come before any new data layers, Northern California and the Bay Area first; Bay Area and Sacramento are views inside California, not separate miniatures. The bar is Newark (`/ewr/`), not the Port.

Branch `swarm/cali-visual-standard`, commit `f046440`, on live `1fbc19c`. Not pushed, not public.

- Shoreline: the land picture was cut at the 1.75 km height grid and had no San Francisco Bay. `cali/land-coast-dec10.webp` is the same picture with its alpha re-cut at about 260 m from AWS Terrain tiles (zoom 9), a thin sand line at the shore, and the Bay, San Pablo Bay, Tomales, Humboldt, Morro, Long Beach and San Diego bays as water. The terrain material uses `alphaTest`, so the picture's alpha cuts the coast per pixel. Rebuild: `tools/cali/fetch_tiles.py`, then `tools/cali/bake_coast.py -0.5` (run both from one scratch folder; paths at the top of the bake script). The Delta's below-sea-level islands are kept dry by a box in the bake.
- One water: the sea sheet sits at sea level (y -0.1, was -0.82) and is painted under the Bay and a few cells under the shore (`waterCell`, `seaSheet` in `model.js`), never under land that touches the mat beyond the state line. The Bay detail water (`bay-detail.js`) uses the same blues and drops ponds and marsh specks smaller than about 60 km2.
- Highways stop at the state line (`buildRoadTierRibbon`).
- Statewide opening: desktop zoom 1.08 (was .90). Phone: the state stands upright (azimuth .60, zoom 1.04) so it fills the tall screen; north is to the upper left there.
- Checks: `tools/cali/visual-check.cjs` ran clean at 1440 and 390 (12 frames, no page errors). Before/after and Newark captures: `liveminiatures-com/review/cali-dec10/` (not in git).
- Side-by-side with Newark, fresh-context reviewer, Dec 10: FAIL. California 5/8 at 1440 and 4/8 at 390 on the release gate (bar 7/8); overall Newark 9 and 8, California 5 and 4. Hard failure: the Sacramento close-up at both widths. It stays a draft. The reviewer's other points: the four-row phone toolbar, a thin Bay Area view with half the frame open ocean, dull night lighting (and a weather badge reading "observed 12:00 PT" on a 21:00 preview, which may be the test fixture), the state as a cut-out on black with razor-straight east edges, and a stray thin line in the ocean south of San Francisco in the NorCal view (the San Francisco footprint frame).
- Draft upload not done: adding it to the private bucket needs Justin's admin sign-in.
- Not done, most visible first: the Sacramento close-up is buildings scattered on a blurred field with flat river ribbons (no street grid or riverfront shows); the phone toolbar takes the top quarter of the screen; towns in the Bay view are still gray smudges with specks; the statewide state still floats on black with a narrow band of sea.

## Dec 10 PT - Shared map camera controls

The canonical [collection interface and camera standard](AGENTS.md#collection-interface-and-camera-standard) covers the toolbar, layers, input and map-specific openings. Use the baseline checks in `tools/camera-acceptance.py` through Gallery entry points. The airport scenes run in the Portfolio frames. Keep Sacramento's one-finger Move preference out of its desktop mouse bindings when rebuilding the public bundle from source.

California's input fix shipped in `fd96d3b`. The SF update locks ordinary Top-down mode against orbit. Sacramento keeps its phone Move preference but fixes desktop mouse assignments in either state. Harbor, Newark and San Jose already use the same default drag inputs. They have no separate Top-down toggle or labeled Reset view in the shipped scene. Preserve their approved openings.

## Dec 10 PT - Regional map access candidate

The Gallery homepage already lists California as the public regional map. Keep its Statewide and Bay Area views in the shared California scene. This candidate removes the standalone listing from the map switcher, arrows, Progress and sitemap. The old entry URL opens California's existing Bay Area preset. GitHub Pages excludes the old standalone build assets and share images. These generated files, branch history and source projects are preserved. The Creator shelf and existing private builds are unchanged.

## Dec 10 PT - Public map title menu and double-tap zoom

Two quick, nearby taps on the touch map surface use its existing cursor-centered zoom, including on repeat. Pinch and the minus control still zoom out. The shared listener leaves single taps and existing mouse input alone and cancels a pending double tap during drag, pinch, or rotation. California temporarily enables cursor-centered zoom for the touch gesture only. Newark and San Jose load the same Gallery script inside their Portfolio-hosted frames.

The map title menu shipped in `d250376` and lists the seven public maps only. The existing arrows remain available. Cloud Chromium touch emulation registered two tap-centered zoom inputs in portrait and landscape across the seven public surfaces, using local release assets and the Portfolio builds for the airports. California's projected marker spacing also increased after each double tap, and the San Francisco marker still opened its map. Verify both Portfolio-hosted frames through their Gallery routes after deploy. Physical iPhone Safari still needs a device check.

## Dec 8 PT - Homepage phone arrow tap targets (staged)

The phone turntable arrows have 60 px tap targets above the stage. A 72 px gutter on either side cannot open a map from a tap, including when a finger starts there and slips inside. Arrow cycling, side swipes, intentional center taps and the separate Open button remain; desktop behavior is unchanged. Reproduce with node tools/phone-arrows/release.cjs ., test with tools/phone-arrows/check.cjs and a Chrome executable. No changes to the miniature pages.

## Dec 8 PT - California and Bay Area public previews

Bay Area d9f8c2d uses a dated permits snapshot and visibly simulated optional overlays. The separate public California build imports only the state height grid and terrain surface, not the private Utility edition, replay, infrastructure files, or nested drafts. Statewide and Bay Area camera presets, city links and zoom were checked at 390 and 1440. New pages join the standard Gallery header cycle. Private drafts are unchanged.

## Dec 8 PT - Sacramento public gallery candidate

Sacramento joins the Gallery with the shared map header and an SF-style responsive toolbar. Construction offers Caltrans District 3 scheduled highway closure endpoints and dated City excavation restriction markers. Building permits are an official source link, not map pins, because the City table has no coordinates. Tested live responses, camera controls and no horizontal overflow at 390 and 1440 in Chrome. Integrate using tools/sacramento/integrate.cjs and the reviewed Sacramento dist and map screenshots. Existing maps, Creator permissions and private draft storage unchanged.

## Dec 7 PT - Site header bar on admin-only draft pages (branch lm/drafts-site-header)

Justin asked for the same site header bar (`<nav class="lm-bar lm-cycle-header">`, the one on /sf/) on every miniature page, aligned the same way. Audit at 1440 and 390: /sf/, /ewr/, /sjc/ and /port/ all show the bar at top 0, 40 px tall, with the same left, centre and right positions; no overlap with each map's own header card. /ewr/ and /sjc/ use a static bar (class `bar`) instead of the fixed `lm-bar`, so it scrolls away with the About section below the map; at the top of the page it lines up. Not changed.
- Admin-only draft pages (/drafts/<slug>/) had no site header. They are served straight from the private bucket by `drafts/sw.js`. That worker now answers a top-level page load (request destination `document`) of a draft's `index.html` with a small wrapper: the SF header bar on top, and the draft itself in a frame filling the space below 40 px. The frame's own request (destination `iframe`) gets the draft unchanged. Draft files in the bucket and map bot folders were not touched.
- The middle of the bar says "Draft" until the draft loads, then shows the draft's own page title (read in the browser only). Previous goes to /port/ and next to /ewr/, the two ends of the public cycle. No draft names are in the repo.
- The Creator menu and Full screen button work in the wrapper. Signed-out visitors still go to the /drafts/ loader, and missing drafts still show "Not in your drafts".
- Local check with a mock bucket: header at top 0, 40 px, frame from 40 px, at 1440 and 390; an updated worker wraps drafts already in its cache. Not deployed yet.

## Dec 7 PT - Hidden flag for draft lists (live, main 2b96d38)

Justin asked to take one admin-only draft off the lists, rename the California draft, and make sure two other admin-only drafts are listed. Done in the private bucket (titles and a hidden flag); draft names are not written here because this repo is public.
- `drafts/drafts.js` `list()` now leaves out any draft whose `draft.json` or `_status.json` entry has `"hidden": true`. The files stay in private storage and the draft still opens by its direct address. Admin > Drafts, the `/drafts/` list and Creator > In progress all use `list()`, so one change covers all three. To unhide, remove the flag.
- Note: Admin > Drafts > Edit saves a fresh `draft.json` with only title, blurb, category, sort, thumb and updated, so it drops a `hidden` flag kept in `draft.json`. Keep the flag in `_status.json` if a draft will be edited there.
- The public homepage tiles, Progress page /lab/ and sitemap list only the four public maps and were not changed. Nothing new went public.

## Dec 7 PT - Creator > In progress (staged)

Traffic stays first. In progress expands inside the same header on the homepage and four maps and replaces the old private homepage shelf. Draft names and readiness come from the existing private bucket after the admin check, only on opening. No draft data is bundled or changed. Rank by optional private progress, then recorded visual review relative to Newark, then stage estimate. Ties follow the existing draft sort and title; unrated drafts go last. Bars are estimates of visual readiness, not launch approval. Build with node tools/creator-menu/release.cjs . and run node tools/creator-menu/check-progress.cjs . with Puppeteer and Chrome. Publish only with approval.

## Dec 7 PT - Creator dropdown (staged)

Creator on the homepage and all four map headers opens in place. Traffic is the first option and links to the existing sign-in protected Traffic screen. Escape and outside interaction close the disclosure. The footer's direct shortcut is labeled Creator Traffic. No analytics or authentication changes. Regenerate with node tools/creator-menu/release.cjs <clean worktree based on 759fb89>; verify with node tools/creator-menu/check.cjs <Gallery checkout or live URL>.
## Dec 7 PT - Split-screen gallery layout (staged)

From 900 to 1199 CSS px, the home page gives the turntable more horizontal room, tightens the featured copy and presents the collection in two rows. Phone and full-width desktop are unchanged. The Creator shortcut is visible in the top bar, and the separate admin page still gates Traffic. At 960px the collection ends about 127px higher and the gap between the stage arrows is about 123px wider. Reproduce with node tools/gallery-split/release.cjs . and check with node tools/gallery-split/check.cjs <candidate> <baseline>. This Gallery branch also stages the approved-to-build Harbor reference, SF arrival and fullscreen navigation; the matching SJC and EWR arrival candidates are combined in the portfolio worktree. None of this batch is public yet.
## Dec 7 PT - Gallery header and same-page Full screen (local release candidate)

All four map headers use a shared table-stand mark and an accessible house link back to the gallery. The previous/next order and map labels remain intact. The homepage uses the same mark. Creator is a visible link in the homepage and map headers, even when signed out. It goes to the existing protected Traffic sign-in; the header performs no account or traffic lookups and does not load the sign-in SDK. The footer still links there too.

The top-bar Full screen button keeps the current map URL. It enters browser fullscreen on capable browsers; if unsupported or declined, it expands inside the page, leaving the exit button accessible. Airport pages preserve the current iframe and fill the newly available height instead of linking to the Portfolio domain. Native map content is untouched. Device/browser chrome is not hidden in the fallback. Escape exits the fallback when focus is in the gallery page.

Reproduce on the established four-map chrome with `node tools/gallery-header/release.cjs <Gallery root>`. Browser check: `node tools/gallery-header/check.cjs <Gallery root>` (Chromium desktop and phone dimensions, Creator link and sign-in gate, desktop fullscreen, and same-page fallback). Existing auth and data permissions are unchanged. No deployment until Justin explicitly approves.
## Dec 7 PT - Home and miniature arrows

All four public map headers show Home and the previous/next links. Order follows the homepage collection and wraps: Newark, San Francisco, San Jose, New York Harbor. Preserve each route's existing Full screen behavior. The shared markup/styles generator is tools/map-cycle/release.cjs <Gallery root> <portfolio root> and the navigation check is tools/map-cycle/check.cjs with the same two roots.

# Handoff: liveminiatures.com

Read AGENTS.md first for the standing rules. This file says where things stand.

These notes are not published on the site: `_config.yml` excludes HANDOFF.md, AGENTS.md and README.md from the GitHub Pages build (they were public at /HANDOFF.html etc. until Dec 5).

## Shared miniature toolbar standard (Dec 7 PT)

- San Francisco is the reference: put the primary map controls in a compact, translucent horizontal strip just below the site header, not in a tall card. Keep each map's useful selectors one tap away. Put secondary options and details behind an explicit disclosure rather than squeezing them into the strip.
- Use one row at typical desktop and split-screen widths when content fits; wrap in a deliberate order on narrower screens, with no clipping. Keep touch targets comfortable (44 px where practical), preserve visible keyboard focus, and keep disclosures scrollable without panning the map.
- Share layout and terminology, not inventory: the controls should reflect the map's real capabilities. Keep the airport live-data states and the Harbor simulated-data label honest. Layout-only changes should not change camera framing, data sources, or the behavior of live/replay controls.
- Test the public Gallery URL at desktop and phone widths. Newark and San Jose use portfolio-hosted iframe builds, so verify the content inside the frame as well as the outer page. The Harbor bundle lives on the Gallery itself.
## San Francisco operations controls (Dec 6 PT)

- Replaces the unpublished per-layer camera jumps. Claude’s Map-button commit `4e5773d` is the production base. Keep the responsive skyline at entry. Default clears the overlay without moving the camera. Reset view restores the opening angle/framing but keeps the selected layer. Tilted / Top-down changes the angle in place.
- Map layer UI standard: one compact native Data layer select, Default first, then only the map's supported layers. No multi-select and no automatic camera jumps on a selection. The SF public map offers Default, Nearby construction, Traffic, and Outage risk.
- The separate /sf/?demo=addresses link opens top-down with 60 fictional addresses as that demo's Default. Its selector still shows only one layer at a time, and choosing Default restores the samples. No address import is enabled. Old demo URL remains an alias.
- Touch navigation: one finger pans, two fingers pinch zoom. The map stage owns its swipe gestures and blocks page overscroll; scrollable data details are separate and keep normal touch scrolling.
- Build with `python3 tools/sf-camera/build.py`. The release patch is portable and checked against the known release bundle; port these source integration points to the existing sf-city-preview build before a full regenerate. Preserve the earlier release bundles for rollback; the previous public HTML points to `sf-DFsP06rI.js`.

## Start here (Dec 6, late; main with the model edge and smoother dissolve, and later)

A cleared chat should be able to pick up from this section alone. Details for each item are in the dated sections further down.

**Live now**
- Homepage turntable:
  - One model at a time, models changing with a sand dissolve.
  - On desktop, a numbered collection index sits to the right of the table at 1200 px and wider.
  - Each model is lit by the real sun at its place: day, dusk, and night with its lights on (d70c565).
  - Hold-drag spins a model; clicking dives into its map at that heading (`#tt=`), and SF and the Port open from it (0f8bb58).
  - Each model shows the weather at its place now (Open-Meteo): cloud shadows, flat grey light, wind on the water, rain or snow from a low cloud, fog. See "Homepage models: live weather" below.
  - The model's edge always reads on the table (board in room light, thin lip on all four sides), and the dissolve between models is smoother and takes the weather with it. See "Homepage: model edge, smoother dissolve, San Jose" below.
  - Homepage spells it "San Jose" (no accent), everywhere on the page.
  - A glass dome over the stand, and wispy layered clouds with their own shadows; the stand fades in only once the first model is ready. See "Homepage: glass dome and prettier clouds" and "Homepage: wispy clouds, clean first load" below.
- Map pages: all four (Newark, San José, San Francisco, the Port) share one 40 px top bar with the way home and Full screen (910c960).

**Source and local-only work**
- The turntable source (`tools/mini/turntable.src.js`, `mini.src.js`, `build.py`) is tracked on main, as released. The local checkout `C:/Users/jterr/Projects/liveminiatures-com/tools/mini/` matches it (line endings aside). Build with `python -I tools/mini/build.py`; it deletes old hashed scripts, so restore the previous `turntable-*.js` from git before committing (kept for rollback).
- Glass dome: live Dec 6 (Justin: "why didn't you push it?"). `?dome=0` turns it off for a side-by-side.
- The local checkout is on branch `cali/restore-c8ea625`; never push from it. Releases go through a clean worktree at origin/main, adding explicit paths.

**Decided, not built (Justin, Dec 6)**
1. Real conditions everywhere, on the homepage model and inside each map, even if it makes the map harder to see.
   - Done Dec 6: weather on the homepage models (live).
   - Next: day and night inside the Port map, which is still always daytime; then weather inside the maps.
2. The glass dome (live Dec 6): subtle, never blocking the model. Light, contrast and background are tuned per weather. Clicking in passes through the glass.
3. Make live things stand out (proposal sent, no pick yet):
   - Only the runways in use stay brightly lit, from ATIS.
   - Scenery lights dim.
   - Live planes get the only cool white light, with a ground glow and a short trail.
   - Mint green marks live things only.
4. Smaller menu card on every map (two-across buttons, rows of about 30 px, intro inside "About"). Quieter tags: plane tags about 20% smaller with a see-through background, and terminal letters as thin rings.
5. Show the model's edge instead of fog on every map: a clean board edge on the dark room, with the camera stopped at the edge.
6. Newark and San José are built in `Projects/Peaxy-EWR` and `Projects/Tiny-SJC` and deployed through `Projects/justinterranova-com`. Changes to their cards, tags, lights or edge happen there.

**Asked, waiting on proposals**
- Things that could be connected to data, not live yet, should look like they could be "plugged in". Justin wants proposals.
- A better headline than "Real places, built small. Live data." Proposed: "Real places, built small and running live." (pick), "The world in miniature, live.", "Small models of real places, live as they are now.", "Real places, in miniature, as they are right now." No choice yet.

**Parked**
- SF street-work layer (`tools/sfwork/work.src.js`, untested). DataSF feeds are listed in the session notes.
- The relay `tiny-ewr-relay` still needs liveminiatures.com in `ALLOW_ORIGIN`, set by its owner.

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

## California grid (`/cali/`): desktop catch-up, Dec 5

Written from JTDesktop on Dec 5 to catch the local California-grid lane up. Nothing was pushed or deployed.

- **Where the code is:** this repo, `C:\Users\jterr\Projects\liveminiatures-com`. It was cloned fresh on Dec 5; until then no copy existed on the desktop. The statewide map was one self-contained page, `cali/index.html`, about 1,130 lines with everything inline. It last existed at `c8ea625` (Dec 4, 17:34 UTC). Get it back with `git show c8ea625:cali/index.html`. It was added in `3c5de82` (Dec 4, 10:53 UTC) and replaced the earlier Bay Area replay build (`4ea75c5`, `ca06269`).
- **What's live:** no `/cali/`. The site is up: homepage, `/ewr/` and `/about/` return 200. The homepage turntable shows Newark, San Francisco, San José and the Port.
- **Why it's down:** `https://liveminiatures.com/cali/` is a GitHub Pages 404 on purpose. Commit `f744e81` (Dec 4, 17:53 UTC) took it off "until it reaches Newark's level". It removed the folder, the homepage tile, the Progress card, the sitemap entry and the admin shortcut in one commit, as AGENTS.md requires. It is not a crash or an outage.
- **Not checked:**
  - Whether the grid was saved to the private drafts bucket (`lm-drafts`). The inventory is on the shared drive, which the desktop can't reach.
  - Whether the `c8ea625` page still runs.
- **Old local lane:** `C:\Users\jterr\Projects\california-grid-miniature` (branch `polish/detail-cards`, `888ae94`, no remote). It is only the Bay Area board and is behind this version. Keep it for its CAISO proxy (`server/caiso.mjs`) and the Bay Area pieces. It is not the statewide map.

### Next steps
1. Justin decides whether the grid comes back. AGENTS.md says it needs a fresh reviewer's side-by-side with Newark (390 and 1440 wide) first. Until then it stays off, or becomes an admin draft.
2. If it comes back, restore `cali/index.html` from `c8ea625` on a branch. Add "Created by Justin Terranova" to its title card (required for every map since Dec 5). Shoot day, dusk and night pictures. Run the side-by-side. Re-add the tile, Progress card, sitemap entry and admin shortcut in one commit.
3. Gaps a reviewer is likely to flag against Newark: polish, motion and phone framing. The removal commit doesn't list them, so ask the reviewer.
- **Restored for review (Dec 5, desktop):** local branch `cali/restore-c8ea625` (commit `f8a7a1e`) puts `cali/index.html` back from `c8ea625`. Nothing else changed: no tile, sitemap entry, Progress card or shortcut. It is not pushed, so it stays off the site. Served locally at http://localhost:5192/cali/ (`python -m http.server 5192 --directory .`), it loads and replays with no console errors. It has a 3D canvas, the "Created by Justin Terranova" line, three replay days (Sept 6, 2022 heat wave; Feb 5, 2024 atmospheric river; Dec 1, 2026) and several views (Supply, Demand, Flow and more). The only outside request is Google Fonts. The side-by-side with Newark has not been run.

## Engine / data design round 1 (sketches only, Dec 5)
- Justin, Dec 5: push the data and analytics side and frame the site as software, an engine any data feed can plug into. Crude sketches first; he picks or mixes, then each round adds detail. No build yet.
- Sketches (phone 390 wide, wireframes): `review/engine-sketches/` holds `a-data-strip.svg` (live data strip under each map card), `b-engine-section.svg` (homepage "Engine" section: feeds in, live miniature plus indicator layer out), `c-data-plugged-in.svg` (per-map "Data plugged in" spec sheet as a bottom sheet). Open `index.html` there to see all three side by side. Not committed, not linked, not deployed.
- Copy rules held: "Live" only on Newark; the Port is tagged Simulated; grid, sensors and business systems are drawn dashed as open inputs, not running feeds; no services or contact wording; "Created by Justin Terranova" kept.
- Open question for the next round: the homepage already badges San Francisco and San José "Live". Decide whether the engine copy also says Live for them (SJC flights, SF light and weather) or only for Newark, as this round's brief asked.
- Numbers (`##`) and cadences (`__`) are placeholders. Fill them from each real feed before anything is built.
- Round 1b (Dec 5, Justin): three data states, each with one mark used on every number, layer and feed in all three sketches, plus a legend at the foot of each:
  - Live: green `#1a8f5a`, filled badge, ● glyph, solid line. A real feed right now.
  - Recorded: blue `#2f6fd0`, outlined badge, ◷ glyph, dashed line (6 3). Real data replayed from a past window (last 24 h in the sketches).
  - Sample: amber `#b26b00`, outlined badge, ◇ glyph, dotted line (1.5 2.5). Made-up data.
  - Inputs that aren't connected are gray hairlines marked "— not connected", so they are never confused with a state.
  - In the sketches the Port's ships are Sample. The live site still says "Simulated"; pick one word before anything is built. Newark's "last 24 h" recorded numbers and AirTrain as Sample are illustrations: check what data actually exists before building.
  - Generator script (scratch, not in repo): the SVGs were written by a small Python script; edit the SVGs directly from here on.
- Round 2 (Dec 5, Justin): A plus C, B dropped (`b-engine-section.svg` deleted). Files in `review/engine-sketches/`: `a-data-strip.svg` (all four map cards), `c-ewr.svg`, `c-sjc.svg`, `c-sf.svg`, `c-port.svg` (one "Data plugged in" sheet per map), `index.html` to see them side by side. A fourth neutral mark, gray ▢ BASE, covers fixed map geometry that isn't a feed.
- Feed check (read from the built code, Dec 5):
  - Newark: Live. ADS-B flights (flyitalyadsb), NWS KEWR weather (15 min), ATIS (atis.info) and FAA delay status. The AirTrain is modeled, so it is Sample.
  - San José: Live. ADS-B flights from adsb.lol, with a slower backup feed and a "Last known" state when the signal drops (`justinterranova-com/sjc`).
  - San Francisco: Live weather only. Open-Meteo current weather every 15 min (`sf-e18b1355.js`, `ae=9e5`); light follows the clock; no moving data (no flights, transit or traffic). The SF scene still carries a "recorded days" grid-mix loader (`./data/days/`) left over from the grid; `sf/` has no such data, so it does nothing.
  - Port: ships Sample (a model, no AIS). Water level from the NOAA tide gauge and NWS weather are Live.
  - Recorded: no map has any recorded data today. It appears only in the legend and as "◷ flights / ships, last 24 h · not connected" options.
  - Cadences marked `__` were not confirmed (flight poll rates, tide and port weather intervals). Read them from the code before building.
- The homepage tile line for San Francisco ("Live" badge) holds for weather and light, but the sketch spells out "no moving data" so nobody expects traffic.
- Round 3 (Dec 5, Justin: "GO" on Claude's pick): keep the gray ▢ BASE mark; take A and C up one step for Newark only, in the site's own look (dark, Cormorant and Geist Mono, brass button). Files: `review/engine-sketches/r3-card.html` / `.png` (homepage card with data strip), `r3-sheet.html` / `.png` (Data plugged in sheet), shared `r3-style.css`. Earlier rounds' SVGs and PNGs are kept beside them.
- State colors on the dark theme: Live `#9fe3c0` (the site's existing `--live`), Recorded `#8fb6ff` dashed, Sample `#f2a65a` dotted, Base `#7d6f62` hairline.
- Newark's real feeds (from its own source list in `justinterranova-com/ewr/assets/index-Bp7VVbIa.js`, `se(...)` entries): Planes (FlyItalyADSB), AirTrain shuttle buses (Port Authority via Passio, polled every 5 s), Weather (NWS KEWR) and ATIS (atis.info), both hidden when over 100 min old (`rv=6e6`), and FAA delays (NAS Status). AirTrain trains are "estimated, from published frequency, not tracked" (every 3–5 min), so they are Sample. The flight poll rate and the FAA delays rate are not confirmed; the flight call goes through a path not visible in that bundle.
- Newark already has a per-feed source list with a health field (`se(name,{source,url,kind,health,note})`). A real build of C could read it directly instead of hard-coding rows.
- Sample is now worded "not real positions (model or timetable)" so it covers the AirTrain timetable estimate honestly.
- Round 3 rollout (Dec 5, Justin: "Yes, roll out"): `r3-cards.html` / `.png` (all four homepage cards with data strips) and `r3-sheet-sjc`, `r3-sheet-sf`, `r3-sheet-port` (`.html` / `.png`). Newark's sheet stays `r3-sheet.html`.
  - San José: Planes (FlyItalyADSB, with a slower backup feed and a "Last known" state), Weather (NWS KSJC), ATIS, FAA delays, all Live; runways (FAA NASR) and buildings (OSM) are Base. Source list: `r(...)` entries in `justinterranova-com/sjc/assets/index-C86WEQx9.js`.
  - San Francisco: Weather (Open-Meteo, every 15 min) and sun and light (from the clock), both Live; blocks and roads (OSM) are Base. Nothing moves.
  - Port: Ships are Sample (built-in model, no AIS). Live: NOAA water level and tide predictions (gauge 8518750, The Battery), NOAA wind (8530973, Robbins Reef), NWS KEWR weather, all refreshed every 10 min (`setInterval(...,6e5)` in `port/assets/index-bc785a8c.js`).
  - Still not confirmed: the plane poll rate and the FAA delays rate at both airports.

## Homepage turntable: slow spin, smoke and lighting (live Dec 5, late)
- Justin, Dec 5: "maybe the turntable should spin slowly, and maybe the lighting should be better ... the smoke behind it is pretty bad. Like, I like the smoke, but ... the smoke effect and the lighting need to be better."
- New script `assets/turntable-427078fc.js` (from `turntable-09af862b.js`, kept for rollback); `index.html` points at it in both places. Justin: "Ship it". Pushed to main straight from a clean worktree, without the cali restore branch.
- Spin: about one turn every 90 s, eased; pauses under the pointer, during swipes and model changes; off for reduced motion. Idle drawing (spin and smoke) is capped at 30 fps and still stops when the stand is off screen or the tab is hidden.
- What made the old look bad (measured by hiding parts and reading pixels): the gray wash on the right and the gray blob left of the stand were the glossy floor (roughness .32) mirroring the rim lights, not the haze. The floor is now matte (.85).
- Smoke: the 16 still billboard puffs are gone. Now 3 upright layers (2 on phones) behind the stand, turned to face the camera, drawing slow domain-warped noise that rises and curls; brightest just behind the stand, fading at the left (the words), the floor and the canvas top.
- Lighting: a cool rim spot from back-left outlines the stand, the warm front key is stronger, ambient is lower, the floor pool is tighter and warmer, a soft halo sits behind the stand, the spot's edge is softer, and the old beam cone is dimmed (k .5 to .2).
- Checked locally at 1440x900 and 375x812 (no console errors; swipe and model change work). Before/after shots: `review/homepage-smoke/` (not committed). Not yet scored side by side by a fresh reviewer.

## Homepage: 3D table models (live Dec 5, late)

Each model on the turntable is now a small 3D version of its map, not a flat picture. Justin: "it just looks totally flat", and, later the same night, "I don't really want pie slices... a little three D version of it".
- So there is no cut-earth slice: the map sits on a thin board (about 0.03 units) with a slim edge in its own ground color.
- Water lies a little below the land. Buildings stand on their real footprints (heights x3.4), and there are trees.
  - San Francisco has its real hills (x2.4), the city's small blocks, its towers and both bridges.
  - The Port has its container yards, cranes and berthed ships.
- **Moving pieces:** planes take off, land and taxi on the real runways, and planes are parked at the gates. Ships sail the Port's lanes (from harbor-v4 `src/sailing.ts`) and SF's bay.
- **Live planes (Justin asked for them, Dec 5):** the Newark tile now carries `data-live="https://tiny-ewr-relay.vercel.app/api/live"`. One step is left, outside this repo:
  - The relay (`tiny-ewr-relay`, Peaxy-EWR `relay/`) answers only the origins in its `ALLOW_ORIGIN` env var, now justinterranova.com only. Add `https://liveminiatures.com,https://www.liveminiatures.com` to that value and redeploy.
  - That Vercel project is not in the Vercel login on this computer (`jterranova2-4561`, team Soulflake, which only has `tiny-ewr-relay-test`). Justin has to do it from the account that owns the relay.
  - Until then the feed is refused, so the table flies its simulated planes. After a refusal it waits longer before asking again (10 s, 20 s, 40 s ... up to 5 min), so a blocked or down feed costs one console line now and then.
  - Once it answers: the planes in the air are the real ones at their reported positions, carried forward on speed and heading between fetches (every 10 s while Newark is on the stand). The feed's parked list puts real planes at the gates, and the made-up gate planes are hidden, so every plane shown is real. At night that can mean almost nothing moves; that is the truth of the feed.
  - Tested Dec 5 against a saved relay reply plus two test planes (live on, 4 real planes, gate planes hidden) and against the real relay from localhost (refused, simulated planes, back-off).
  - The public feeds checked as a direct alternative (adsb.lol, adsb.fi, airplanes.live) don't allow browser calls from another site, so the relay is the way.
- **Files:**
  - `tools/mini/bake.py` bakes `assets/mini-<key>-<hash>.json` + `.webp` from each map's own data (Peaxy-EWR, Tiny-SJC, `port/data/map.json`, SF's terrain, blocks and map files), and points each tile's `data-mini` at the newest bake.
  - `tools/mini/mini.src.js` (the model builder) and `tools/mini/turntable.src.js` are the sources. `python -I tools/mini/build.py` copies them into `assets/` under their content hashes and updates `index.html`.
  - `?tt=<n>` opens the homepage on model n, for screenshots.
- Weight: about 2.5 MB more on the homepage, loaded one model at a time with the one on the stand first. Phones get half of SF's small blocks.
- Also in this build: the smoke is spread wider and more evenly.
- Shots were kept locally in `review/mini/` (not in the repo).
- Still to do: table lighting and reflections; night versions of the models (they're always daylit now, while the tiles follow the local time).

## Homepage: click cues and leather top (live Dec 6)

Justin asked for it to be more obvious that the model is clickable and that the strip below holds more maps; he found the hover lift glitchy underneath and asked for a glow instead, and called the table's inner top basic.
- Hover: no lift. A warm halo on the table hugs the model's edges (kept inside the table's circle), the map's colors brighten a touch, and the Open button lights. A small "Step inside →" tag follows the pointer.
- First visit (once per browser session, 2.6 s in, 3.6 s on phones; skipped if the pointer is already on it): the same glow and lit button, with a tag over the model, "Click the model to step inside" ("Tap..." on touch), for about 5 s or until the first touch. It breathes gently; reduced motion keeps it still.
- The strip below is labelled "More miniatures"; the count line says "step inside".
- Table top: the flat brown velvet is now oxblood leather, satin with a fine grain, a darker edge and a gold-tooled double line inside the brass rim. Not glossy on purpose: a mirror top would throw glare across the model.
- Source in `tools/mini/turntable.src.js` (`auraFor`, `shine`, `inviteNow`, `leather`); styles `.tt-tip` and `.tt-rail::before` in `index.html`. Shots in `review/cues/` (not in the repo).

## San Francisco: fog removed (live Dec 6)

Justin (voice, Dec 6): the fog around the SF map is "horrific", remove it. The edge canvas on `/sf/` now draws nothing: no gray weather band, no dark corners. Built file `sf/assets/sf-ffff032e.js`; rollback is pointing `sf/index.html` back at `sf-e18b1355.js`. Port it into the SF source before the next SF build (see AGENTS.md, "San Francisco edge fog: OFF").

## Map pages: the way home, and SF's calmer opening (live Dec 6)

- Justin, Dec 6: "when you're in a map, there's no easy way to get back to the home screen... It's kind of detethered." Each map now shows a brass "◆ Live Miniatures | ← All maps" line linking home: first line of the title card on San Francisco and the Port, left end of the top bar on Newark and San José (on phones under 420 px wide the bar drops "All maps").
- Justin, Dec 6: the SF opening zoom felt "kind of weird". The old move started zoomed out past the map's limits, so the edge guard pushed back every frame while the intro pulled forward (a wobble), and with the fog gone it would show where the data ends; it also tilted, turned and overshot at once, drawn at 31 fps. Now: one glide (about 2.1 s, ease-out) from a slightly more top-down, slightly turned view into the home view, same zoom, no overshoot, full frame rate while it runs. Built file `sf/assets/sf-fedf5b4e.js` (`lmIntro`; rollback `sf-ffff032e.js`). Port it to the SF source with the fog change.
- Shots in `review/home-line/` (not in the repo).

## Homepage: mechanical model change and a clearer subheadline (live Dec 6)

- Justin (voice, Dec 6): "One model on the stand at a time" is a weird statement; and the change between models should look mechanical, like the map dropped by a quick elevator and the next one brought in, not a digital effect.
- Subheadline now: "Built from real map data, with live weather, sunlight and flights." (true across the four: flights and weather at Newark and San José, sun and weather in SF, weather at the Port).
- Computer swap (`tools/mini/turntable.src.js`, the `sw` branch in `tick`, and `hatch`): 1.3 s. A hatch sized to the bigger of the two models opens (dark brown shaft, lit far wall, brass rim); the model drops with gravity's acceleration (0.36 s); the shaft stands empty about 0.13 s; the next rides up and slows to a stop (0.57 s), dips 4 mm and back (the clunk); the hatch closes. The old twist, ring of light and overshoot are gone. Phones keep the sideways slide.
- Checked by stepping the animation frame by frame in the browser (frames in `review/elevator/`, not in the repo); the real-time feel still wants a look on a real screen.

## Homepage: sand dissolve, mood light, New York Harbor (live Dec 6)
- Model change on a computer: a second clipping plane (`CLIP[1]` in `tools/mini/turntable.src.js`) sweeps down through the old model and back up through the next. The shared `clipping_planes_fragment` shader chunk is patched so, within `GRAIN` under that cut, each screen grain drops out at its own height (fine noise plus a coarser clump). The plane sits at `OPEN` (far overhead) except during a change. A second click mid-change carries on from where the cut is. Phones still slide.
- Mood light: hemisphere 0.11 and fill 0.16 (were 0.24 and 0.34); the key spot is 150, cone 0.18, penumbra 0.85, from (-1.5, 6.2, 2.3); exposure 1.0. In `mini.src.js` the map ground's self-glow is 0.05 (was 0.16) and the water is a deeper blue; model materials' env reflections are cut to 45% when loaded. The hover glow adds to the ground's glow instead of scaling it.
- The Port tile on the homepage is now named New York Harbor. The `/port/` page's own title still says Port Newark and Elizabeth; rename it when the grown harbor build ships there.
- Files: `assets/turntable-5b3ded8f.js`, `assets/mini-080c1cd2.js` (`turntable-bd265d7f.js` and `mini-be3bfa2f.js` kept for rollback).

## Homepage: desktop text index (live Dec 6)
- Desktop (900 px and wider): the photo strip across the bottom is gone. `#tt-rail` is a numbered text index in the left column under the Open button, headed "The collection"; the current entry is ink with a brass number and a 2 px brass line. Click changes the model; hover only brightens. Thumbnails stay in the markup (lazy) for the phone list.
- The "1 / 4 · click…" line is hidden on desktop (phones keep it).
- The stand now scales both ways to fill the room right of the words: width up to 95% of the space between the arrows, height up to 72% of the screen (`frame()` in `tools/mini/turntable.src.js`).
- Screens 860 px tall or less tighten the headline, info and list so the whole index fits on the first screen.
- File: `assets/turntable-ad5eb56a.js` (`turntable-5b3ded8f.js` kept for rollback).

## Homepage: collection index to the right of the table (live Dec 6)
- Justin, Dec 6: the index belonged to the right of the table, using a wide screen's room, with only the About section below. From 1200 px wide the hall is three columns (words, table, index; `@media (min-width:1200px)` in `index.html`) and the header and hall widen to 1480 px. 900 to 1199 px keeps the index under the words; phones are unchanged.
- `frame()` in `tools/mini/turntable.src.js` centres the table between the words and the index when the index is on the right (falls back to the old room when it isn't).
- Fresh-context risk review: SHIP (the breakpoint went from 1100 to 1200 px on its note that the right arrow touched the index at 1100). Shots: `review/index-right/` (local, not in the repo).
- File: `assets/turntable-788c7062.js` (`turntable-ad5eb56a.js` kept for rollback).

## Homepage swoop: grab to spin, click to dive into the map (live Dec 6)

- Justin, Dec 6: hold the left mouse button on the model to spin it, it stops where he leaves it, and clicking zooms straight into that map from that angle.
- Homepage `assets/turntable-3218b259.js` (source `tools/mini/turntable.src.js` in the build workspace): a drag on the model turns it with a little inertia and parks the auto spin. A plain click on the model or `.tt-go` runs a 0.9 s camera dive with a dark `.tt-veil`, then opens `<map>/#tt=<az>,<pol>`. Reduced motion opens it at once, and `pageshow` resets the veil.
- San Francisco `sf/assets/sf-ffa1258b.js` (from `sf-fedf5b4e.js`; rollback is pointing `sf/index.html` back) and the Port `port/assets/index-e28d43f0.js` (from `index-bc785a8c.js`) read `#tt` in their intro, glide from that heading and tilt (clamped), and drop the hash. Port the SF change to the SF source with the fog and intro changes.
- Newark and San José are frames of justinterranova.com: homepage dive only.
- Frames in `review/swoop/` (not in the repo). Next asked: models at night, and the real map on the table.

## Next: the miniatures show real conditions (Justin, Dec 6; decided, not built)

- Justin: people will judge the day and night cycle and the weather. If it's night there, the model is night; if it's raining, show rain and a cloud over it; choppy water moves; SF fog gets a fog layer. "Just be real."
- Decided: the table models match the real conditions at each place exactly, as far as the data allows. No day-only toggle.
- Justin (voice, Dec 6): both layers show it, the homepage model and the map you open. Reality comes first, even if rain, cloud or fog makes the map harder to see.
- Plan, in order, each shipped on its own after review: (1) day, dusk and night from the real sun, with night lights; (2) rain or snow with a cloud over the model, wet look; (3) drifting cloud shadows and flat light when overcast; (4) water that roughens with the wind; (5) fog when visibility is low (SF first). Data: Open-Meteo current conditions (free, no key, all four places in one request). A small line says what is shown ("Night · light rain · 49°F"); if the lookup fails, only the real day or night is shown.
- Inside each map, make clear what is live: one "Live now" panel listing only what is real at that moment (flights, weather, sun), with anything simulated (the Port's ships) labelled Simulated. To be discussed with Justin before building.

## Map pages: one top bar on every map (live Dec 6)

- Justin (voice, Dec 6): Newark has a top bar back to the homepage and other maps don't; make it consistent across the site.
- San Francisco and the Port now carry Newark's bar (`.lm-bar` in each page's own `<style>`, fixed, 40 px, z-index 60): home link, place name, Full screen (only where the browser allows it). The home line left their title cards. Cards and top notices sit below the bar (`body .caption`, `body #side`, `body #alert`).
- Shots in `review/bar/` (not in the repo).

## Homepage models: day, dusk and night (live Dec 6)

- Justin: "if it's daytime on the miniature and it's actually nighttime, people are going to call that out."
- `tools/mini/mini.src.js`: `buildMini` returns `sky(alt)`. Every colour on a model is kept as built and multiplied by the light at its place: warm and lower at dusk, deep blue at night (linear `NIGHT = (.03, .045, .095)`; anything lighter still reads as day). Lights come on from 4° down: runway edges (red at the ends), blue taxiway lights, a warm light over each building (more over big ones), one in N of a city's blocks (capped near 4,500, 2,500 on phones; lamp size scales with the map's area), sodium bridge decks with red tower lights, yard lights and red crane tops at the Port. One additive `THREE.Points` layer, size .1, clipped with the rest so it dissolves too. Planes keep a little light of their own at night.
- `tools/mini/turntable.src.js`: `sunAt(origin)` (the same sun math as `/sky.js`) at load and every 20 s. `?sun=<degrees>` holds every model at that sun height, and `?tt=<n>` opens on model n, for checking.
- Dissolve smoothed (Justin, Dec 6, "needs to be more smooth"): grain is now 40% fine sand over 60% soft value noise (rounded clumps, no 5 px squares), band .14, sweep 1.8 s.
- Shots in `review/night/` (not in the repo).

## Homepage models: live weather (live Dec 6)

- Justin, Dec 6: real conditions everywhere, even if it makes the map harder to see. "Ship it" on the local preview.
- Each model asks Open-Meteo (free, no key, the same service the SF map uses) for `weather_code, cloud_cover, wind_speed_10m, wind_direction_10m, visibility, rain, showers, snowfall` at the model's centre when it loads, then every 15 min (`weatherFor` in `turntable.src.js`). No answer: the model stays clear. The centre comes from the bake's box (`centre` in `mini.src.js`), because a bake's origin can be far off: SF's is 20 km east, the Port's is Newark Airport.
- On the model (`wx` block in `mini.src.js`): broken cloud sends soft shadows drifting downwind over the ground (a shader hook on the ground material; off at night, and off under full overcast, where the light goes flat and grey instead). Wind roughens the water up to about 12 m/s. Rain or snow falls from a low two-tone cloud over the middle of the model (rain slants with the wind; storms darker and heavier). Visibility under about 6 km lays three drifting fog sheets over the model; hills and towers rise through them. Everything is cut at the table like the rest of the model, so the dissolve works.
- Gotcha: the gallery spot drives the ground well past white, so gentle darkening doesn't show. Cloud shadows run at 0.8 and also shade the ground's own glow; overcast dims the light by up to about 30%.
- Checking: `?wx=clear|cloudy|overcast|wind|rain|storm|snow|fog` holds every model in that weather; combine with `?sun=` and `?tt=`.
- Weakest look: snow (small flakes at table scale). With reduced motion the rain and fog hold still.
- Rollback: point both references in `index.html` back to `assets/turntable-02fa3798.js` (kept).

## Homepage: model edge, smoother dissolve, San Jose (live Dec 6)

- Justin, Dec 6: "In live mode, you should still see the edge of the miniature on the table." At night (and in dark weather) the board took the place's night tint, so its outline vanished into the dark leather top. Now the board's sides and the water's side faces are room-lit (`userData.room`, skipped by the sky and weather tint): the board is an object on the table, only the map surface takes the place's light. Plus a thin lip (`LW` .0055, cream, a little self-lit) along the top of all four edges, over land or water, so the back and side edges read too. By day it is a quiet frame.
- Justin, Dec 6: the dissolve "isn't smooth enough ... the pace is roughly right". Pace unchanged (1.8 s). What changed:
  - The sand came from screen pixels plus a per-pixel speckle, so it shimmered and stepped while the model stayed put. It is now soft 3D value noise at three sizes on the fragment's view-space position (`lmSand` in `clipping_planes_pars_fragment`), fixed to the model (stand and camera hold still while models change). Band `GRAIN` .14 to .18.
  - Sine ease each way instead of the cubic one, which lurched in the middle.
  - The cut starts just above what is visible (`topOf` walks visible objects only; it used to count a clear model's hidden rain cloud and the night lights by day, so it swept empty air first). A rain cloud and its rain are cut with the model, from the top, and form with the next one from the table up. Phones still slide; the weather slides with its model.
  - Checking hook: `lmTurn.hold = 0..1` freezes a desktop change at that point (`null` to let go). Shots: `review/edge-dissolve/edge.png`, `dissolve.png` (local, not in the repo).
- Justin, Dec 6: "San Jose", not "San José", on the homepage: tile name, rail, words, search and share text, JSON-LD. The map page `/sjc/` and other pages were not touched.
- Rollback: point both references in `index.html` back to `assets/turntable-316ea0e9.js` (kept); the spelling is plain text in `index.html`.

## Homepage: glass dome and prettier clouds (live Dec 6)
- The glass dome is on by default (`?dome=0` turns it off). It only adds light: a rim, one window streak, a crown glow by day. Under cloud, rain, snow, fog or storms the crown dims and the room's spot softens, easing across a model change. Diving into a map, the glass fades.
- Clouds (Justin Dec 6: "can't be too opaque and they have to be very pretty"): the dark ring of radial puffs is gone. There are now up to five small cumulus clusters, drawn once into four canvas textures: billowy noise edges, bright tops, a flat base with a slightly blue shade underneath. Opacity is about .55. Fair-weather clouds appear from about 20% cover and get more numerous with cover. Under rain or snow all five gather and turn slate. They drift with the wind and bob slowly. Code: `puff()` and `clusters` in `tools/mini/mini.src.js`.
- Checked locally: `?wx=cloudy|rain|storm|snow|fog`, on the dome, no new console errors.
- Rollback: point `index.html` at `turntable-513cf82d.js` (no dome, old clouds).

## Homepage: wispy clouds, clean first load (live Dec 6)
- Justin: the cumulus sprites looked "too cartoonish", not "realistic and wispy enough". They are replaced by a stack of thin flat layers (9, or 6 on phones) over the board, all reading one domain-warped noise field that churns slowly and rides the wind. Layers above and below the middle need denser cloud to show (rounded tops, flat base); edges tear into wisps and catch the light, thick low parts are greyer, and they fade toward the board's edges. The thickest cloud is about 80% opaque. Each cloud casts its own shadow: the middle layer's shape laid dark on the ground. The old noise shadows on the ground are off while clouds show. Code: `CLOUD_FS` and `cloudU` in `tools/mini/mini.src.js`. Cover above 15% shows clouds; rain or snow forces a fuller, darker deck.
- First load (Justin: "dif map loads before newark for a split second"): the canvas used to fade in at once, showing the flat placeholder picture (the tile's screenshot) until the 3D model replaced it, and the weather landed a beat later. Now the model waits up to 1.5 s for its weather before going on the stand, and the canvas fades in only when the first model is ready (6 s fallback to the picture). `?tt=<n>` loads that model first.
- Rain (Justin Dec 6: "too intense... make it fine and delicate, but fuller than a drizzle"; the weather stays tasteful and subtle): 2200 drops (1100 on phones), streaks .014 long (were .042), falling about 0.6 units/s at slightly different speeds (was 1.5), additive at opacity .17 to .32 (was .5 to .9), less wind slant.
- Cloud shadows fade out with the sun (`uShK = 1 - lampsOn`), so at night there are none.
- Rollback: point `index.html` at `turntable-1fcfb1eb.js` (dome, sprite clouds).

## Maps: zoom buttons and the menu card open on arrival (live Dec 6)
- Justin: zoom in and out buttons on all the maps, and the menu card expanded by default so people know it is there ("just be there by default for now"; no auto-collapse).
- One shared script, `/map-ui.js` (linked as `map-ui.js?v=N`; raise N in all four pages when it changes, since Pages lets browsers cache it 10 min), loaded by `/sf/` and `/port/` here and by justinterranova.com `/ewr/` and `/sjc/` (from `https://liveminiatures.com/map-ui.js`, like `t.js`). No map was rebuilt.
  - Zoom: a +/- pair stacked just above the map's own corner button (Full screen on Newark and San Jose, Reset view on SF, the compass on the Port's phone view where Full screen is hidden), copying that button's colour and shadow. A press sends 10 small wheel steps (deltaY 40) over 10 frames to the element under the map's centre, so it glides and keeps each map's own zoom limits. SF listens on `#stage`, not the canvas, which is why it dispatches at the element under the centre and lets it bubble.
  - Card: clicks the map's own `#bar` if it is folded (Newark and San Jose phones, the Port everywhere). The airport apps fold their card on their own about 6 s in on phones, so a MutationObserver on `#bar`'s `aria-expanded` opens it again each time, until the visitor first touches, types or scrolls; after that it is theirs. SF's card is always shown.
- Still to do: the board edge instead of fog on Newark (and every map), item 5 of "Decided, not built". Newark's source (Peaxy-EWR) has unshipped work on main (night lighting pass, framing B), so the edge needs a branch from the live build.
- Local note: the Port renders black when served from a plain local server (also without this script); check it on the live site.

## Homepage: the whole dome fits on phones (live Dec 6)
- Justin: on iPhone the top of the glass dome was cut off right under "Created by Justin Terranova". The phone framing fits the camera to `rimPts` (table rim and pedestal foot) and never counted the dome, added later, which rises .66 above the table. Now the dome's outline (four rings up to its crown) is in `rimPts`, so the phone view fits dome, table and pedestal.
- Checked headless (Chrome via Peaxy-EWR's puppeteer-core, `?sun=40&tt=0..3`) at 390x664 (iPhone in Safari), 390x844, 375x553 (SE) and 430x739 (Pro Max): all four models whole, with margin. Desktop 1440x900 and 1280x720 look the same as before (the desktop fit is set by width there). Sheets in the local `review/phone-dome/` (not in git).
- The in-app browser pane draws WebGL black at emulated phone sizes and after many contexts; use headless shots instead.

## Homepage share card: the dome (live Dec 6)
- Justin: the share card should capture the homepage as it is now, dome on the table, gallery light, weather inside. New `media/og-home-dome.jpg` (1200x630, about 70 KB) is a real render of the live homepage, not a mockup: headless Chrome at 1440x900, device scale 2, `?sun=40&tt=1&wx=cloudy` (San Francisco in daytime with clouds inside the dome), the page's words, arrows and rail hidden by CSS so only the room, stand and model show, the invite tag kept off with `sessionStorage['lm-tt-invite']='1'`. Cropped around the stand at 0.6 scale, with a soft dark vignette, "◆ Live Miniatures" (Geist 600, 17px, tracked caps) top left and "Created by Justin Terranova" (Geist 16px) bottom left.
- San Francisco was picked because its blue bay and coastline still read at 240 px wide; the dome sits in the middle third, so square crops (iMessage, WhatsApp, Slack) keep the whole dome. Never use the Port for a homepage card that says nothing of simulation.
- `index.html` points `og:image`, `twitter:image` and the JSON-LD `primaryImageOfPage` at it, with new alt text. A new file name, not an overwrite, so link previews that cached `og-home.jpg` pick it up. `og-home.jpg` (the four-model collage) is kept and is still the card for `/about/` and `/room/`.
- To redo it: the scripts are in the session scratchpad only (`og-clean.mjs`, `card-shot.mjs`); the steps above are enough to rebuild them.

## Search: honest copy for the miniature-map searches (live Dec 6)
- Why: an unrelated site, Tiny SFO, went viral, and people search for things like "tiny SFO", "SFO miniature map", "live miniature airport map". Justin asked for SEO so this site shows up for related searches, under a firm rule: Tiny SFO is someone else's site and name; never imply we are it or work with it, never use it as a title or brand, no hidden or stuffed keywords, honest descriptive copy only.
- None of our maps includes SFO airport (the SF model stops north of it, at about 37.75° N), so "SFO" appears nowhere. We aim at what we really have: "miniature map", "live 3D airport map", San Francisco, Newark, San José.
- Changed (titles, descriptions, og/twitter text): home "Live Miniatures: 3D Miniature Maps of Airports, a City and a Port"; `/sf/` "San Francisco 3D Miniature Map, in Today's Sun and Weather"; `/ewr/` and `/sjc/` "… Live 3D Miniature Map (EWR/SJC)"; `/port/` "Port Newark and Elizabeth: 3D Miniature Port Map" (no "live", as the Port rule says).
- JSON-LD: every map page now has a schema.org `Map` (a CreativeWork) at `/<map>/#map`, with creator Justin Terranova (`#creator`), `creditText` "Created by Justin Terranova", the page's `mainEntity`, and the place (Airport, City, Place) as its `about`. The homepage's ItemList points at those four `Map` nodes.
- Readable text: `/sf/` has an "About this map" block at the end of its details panel (opened with the chevron); `/port/` has a folding "About this map" in its card (shown when the card is open). Both are visible to anyone, not hidden text. The homepage "About the models" section has a lead paragraph. `/ewr/` and `/sjc/` already had full text under the model.
- Risk check: a fresh-context reviewer read the whole diff against these rules. Verdict: pass with changes, and all six changes were made: no "Live" plurals in the home title, the port called simulated in the home copy, SF not called live overall, a plain SF disclaimer (City and County of San Francisco only; the first draft's "or any other map or model project" read as a veiled nod to Tiny SFO), and less repetition of "live miniature airport map".
- `sitemap.xml`: lastmod 2026-12-06, and the home image is `og-home-dome.jpg`. `robots.txt` and canonicals were already right.
- Google Search Console is not set up yet (checked Dec 6): no TXT record on the domain (DNS at GoDaddy, `domaincontrol.com`), no verification tag or file on the site. Justin's step: in Search Console add a Domain property `liveminiatures.com`, put the TXT value it gives in GoDaddy DNS, verify, submit `https://liveminiatures.com/sitemap.xml`, and use URL Inspection → Request indexing on `/`, `/sf/` and `/ewr/`. If he would rather use a URL-prefix property, he can send the `google-site-verification` meta tag and it goes in the homepage head. Bing Webmaster Tools can import from Search Console after.
- Still open: justinterranova.com/ewr/ is its own canonical page, so it competes with liveminiatures.com/ewr/ (see Dec 5 notes). On a phone, with SF's details panel opened all the way, the zoom and Reset view buttons sit over the bottom of the panel's text (the panel scrolls).

## Creator menu: Traffic (Dec 8)
- The homepage footer links to `/creator/#traffic`, which opens the existing private `/admin/` dashboard. Sign in with the Google account used for Soulflake and on the site admin list. The previous `#visitors` URL still works.
- Traffic opens with 30 days of browser-estimated visitors on liveminiatures.com only. The existing Standalone Newark and All filters still work. The older basic report clearly says that it cannot apply site filters. No collector, database, or sign-in changes.

## Static miniature share cards (December 8, local candidate)

Each public miniature uses a real map capture in a versioned 1200 × 630 JPEG, with the place name in the lower margin. Keep OG and Twitter image URLs and alt text together, use summary_large_image and update the matching sitemap image. Capture the current map again when its appearance materially changes. Use a new content-based image filename so social-image caches can distinguish revisions.

This candidate uses fresh SF and Newark captures and existing real Gallery captures for the other five. Verified each of the seven trailing-slash routes and explicit index.html entries on loopback, including self-canonical and OG URL, static OG/Twitter image agreement, dimensions, JPEG decode and image response type. Images range from 44,149 to 249,977 bytes. Social crawler caches require verification after an authorized release. No deployment from this branch.

## Dec 14 SF permits dashboard: Agency selector (live, main 0306dd7)

`/sf/permits/` now has an Agency select right after City. All agencies is the default, and each agency can be picked on its own. Live public feeds: SF Public Works street-use and excavation permits (DataSF b6tj-gt35 and smdf-6c45, unchanged, with the paving focus and company picker), SFMTA Temporary Street Closures (8x25-yybr; special traffic permits by default, or all closures), Building Inspection night noise permits (e7pr-36bt; its contact name and phone columns are never requested), and the Caltrans Lane Closure System District 4 JSON (filtered to San Francisco). Agencies with no public feed found are listed greyed out and in an Other permit issuers panel: Port, Presidio Trust, NPS, Rec and Park, Treasure Island, BART, SFPUC and Caltrans encroachment permits. Utility work-order numbers are stripped from SFMTA closure text, and company names show only when they appear three or more times. Saved items keep their old keys for Public Works permits. Created by Justin Terranova stays in the footer. A fresh risk review passed, with its fixes in. Checked locally and live at 1440, 430, 375, 320 and 812 landscape for all five views: no errors, and no sideways scroll (at 320 only the clipped map tiles are wider). The 3D map's own permit layer is unchanged.

## Dec 14 follow-up: Company and Work type back under All agencies (live)

Justin noticed the Agency change had hidden the Company and Work type selectors (All agencies is the default, and they only showed for SF Public Works). They now show under All agencies too and apply to the Public Works permits (Work type stays Paving by default, as before). A picked company also narrows SFMTA closures to rows under the same name; Building Inspection and Caltrans rows carry no company name, so they drop out. A ?co= link survives first load, and a failed company-list request no longer loses it. Checked live at 1440, 375 and 320 for All, SFMTA and All plus a company: no errors.

## Dec 14 follow-up: shared links just work
- /SF/permits (any capital letters) used to 404, because GitHub Pages paths are case-sensitive. 404.html now sends any mixed-case address to its lowercase form, keeping the query and hash.
- /sf/permits/ always opens on All agencies with Company and Work type showing, unless the link itself has ?agency=. A saved agency no longer carries over.
- GitHub Pages serves HTML with max-age=600, so a browser can show the old page for up to 10 minutes after a push. The page's script is inline, so there's no separate JS file to go stale.
- **Rule:** before shipping any permit-page change, check that every control that existed before is still visible by default (fresh browser, no saved prefs, desktop and phone).
- Dec 14, later: Justin's work Edge autocompleted liveminiatures.com/sf/permits to an old /sf/permits/?agency=ct address the page had written itself. Now the page never writes filters into the address bar, and it clears any query on load. ?agency= is ignored (it always opens on All agencies); only ?co=, ?focus= and ?win= are still read. Company and Work type are always on screen. For agencies they don't apply to they're disabled, with the hint "For SF Public Works permits." Checked live with ?agency=ct, /SF/permits, a saved Caltrans choice, and picking Caltrans by hand.
- Dec 14, trimmed for utility paving work (Justin): the Agency list is now All agencies (Public Works + SFMTA + Caltrans), SF Public Works, SFMTA and Caltrans. Building Inspection night noise, the greyed-out no-feed agencies and the Other permit issuers panel are removed, on this page and on justinterranova.com/permit-watch. It always opens on All agencies; old ?agency=ct or ?agency=noise links fall back to All agencies and the address is cleaned. Company and Work type are always on screen, greyed out with a hint for SFMTA and Caltrans.
- Dec 14, Company under SFMTA: Justin found the greyed-out Company box under SFMTA felt frozen. Now the Company list follows the agency. All agencies and Public Works list Public Works companies. SFMTA lists the closure case names that appear three or more times (now PG&E, Integrated Tech Group, Suffolk), with counts, and picking one filters the closures. Only Caltrans keeps Company greyed out, with "Caltrans closures carry no company names." The SFMTA pick is remembered separately (prefs.mtaCo), so it doesn't overwrite the Public Works company. Same on justinterranova.com/permit-watch.
- Dec 14, street night noise back (a coworker asked; Justin): new Agency option "Public Works night noise (street work)", also included in All agencies. Source is the Public Works Street-Use Permits feed (b6tj-gt35) with permit_type NightNoise: each row is a street block with the permit's company. Not the DBI Night Noise Permits feed (e7pr-36bt): it has no department, permit type or street flag, every row is tied to a building lot, and its free text is mostly concrete pours and cranes, so it can't separate street work from building sites. Company lists the night-noise permits' companies seen 3+ times (PG&E 57 of 78 now). Work type is greyed out there with a hint. Under All agencies, night-noise permits already in the Public Works results aren't shown twice. agentphone, contact and planchecker are never requested. Checked first-visit /SF/permits on desktop and phone.
- Dec 14, Planned agency work (Justin: "Add it to both layers", meaning both permit pages): new Agency option "Planned agency work". Source: DataSF btxj-k9uh, Public Works' project coordination data from the DotMaps system (copied daily; underlying data generally monthly). It shows only Port, SFPUC, SFMTA, SF Bay Ferry and Transbay rows. PG&E gas capital-planning rows are in the dataset and are deliberately excluded (employer). Project manager, owner and PIO names and emails, and the description column, are never requested; a junk "test" row is skipped. It is kept out of All agencies (projects, not permits) and doesn't count toward "may start in the next 7 days". Labels: Underway only for Construction phase; otherwise In design, In planning or Upcoming; "No date yet" when there are no dates. Company filters by agency (no 3+ rule; these are agencies, not people). Work type is greyed out with a hint. A new "Places with their own permits" panel links the Presidio Trust construction guidelines, NPS GGNRA permits and the Treasure Island Development Authority. Risk review passed with its fixes in.
