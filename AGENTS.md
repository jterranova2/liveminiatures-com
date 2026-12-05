# Notes for agents working on liveminiatures.com

Static GitHub Pages site. No build step. Push to `main` and Pages deploys it.

## Standing rule: nothing sits in previews

- The bar to go public is Newark (`/ewr/`), not "it works". Before a map goes public or comes back, a fresh-context reviewer scores it side by side with Newark on real phone (390 wide) and desktop (1440 wide) screenshots for polish, smoothness, detail and a calm professional look. Below Newark's level, it stays an admin draft. Passing console or load checks is not a pass.
- The California Grid (`/cali/`) was taken off on Dec 4, 2026 for falling short. It does not come back until it passes that side-by-side.
- The Port (`/port/`) came back on Dec 5, 2026 after Port v10 passed the side-by-side (Newark 8, Port 7); v11 replaced it the same night. Its source is Desktop Engine's harbor-v4 build, which now carries the even corner fog. The copy here keeps its own `port/index.html` head (title, canonical, og, no noindex) and the intro line; when shipping a new build, copy only the new assets and swap the two asset names in `port/index.html`. Its ships are simulated and it is always lit for daytime, so its homepage tile says "Simulated", shows no clock and has one daytime picture only (`media/port.webp`). Never call it live.
- Anything that passes goes public: its own folder at the root, a homepage tile with a real screenshot, a Progress card, a sitemap entry.
- Every map shows "Created by Justin Terranova" in its title card, visible on desktop and phone (Justin, Dec 5). Newark, San Francisco, San José and the Port have it; any map added later (the grid) must too.
- Homepage room: the tables are open, with no glass over the models (Justin, Dec 5: the glass "kind of flattens it"). Each model sits on a raised stone-gray base and its picture is drawn unlit (no sheen, no beams over it), so it keeps its own contrast (Justin, Dec 5: the tables looked hazy and flat). The room script's source is not in this repo; it lives in the build workspace as `room/src/room.js` and is bundled into `assets/room-<hash>.js`; a durable copy is in `/mnt/project-files/liveminiatures/room-src/`. Each table's tag copies its card's `.live` badge text (add class `sim` for an amber badge) and `.go` button text, so a non-live model needs no code change. If WebGL is off, `media/room-desktop.webp` and `media/room-phone.webp` are shown instead; reshoot them when tables change.
- The Progress page (/lab/) is unlisted: no link to it from any public page (Justin, Dec 4: the Progress button looked weird). Keep its cards current for the admin shortcut only.
- Thumbnails follow the local time at each place (Justin, Dec 4: a tile marked Live must not show night at midday). Give every live tile and Progress card three real screenshots, day, dusk and night, wired through `data-sun="lat,lon"` and `data-day` / `data-dusk` / `data-night` (plus `-set` for srcsets); `/sky.js` picks one from the sun's height there.
- Anything rough goes into an admin-only draft, never a public folder. Drafts live in the site's private Supabase storage bucket (`lm-drafts`), not in this repository. Only the signed-in admin can list or open them; the public HTML never names them.
- Do not leave a build sitting in a preview branch, a worktree or a chat. Pick one of the two above.
- Pulling a page from the public site: delete its folder, tile, Progress card, sitemap entry and admin shortcut in one commit. If it is still worth keeping, add it as a draft.

## How a draft is added

Sign in at `/admin/`, open Drafts, New draft. Give it a title, a short slug, a category and a one-line blurb, pick the build folder (it must hold `index.html`; use relative paths, Vite `base: './'`), pick a thumbnail, Save. It then shows as a greyed "Not public" tile on the homepage, for the admin only, and opens at `/drafts/<slug>/`.

To make a draft public: copy its build into a root folder here, add the tile, Progress card and sitemap entry, push, then remove the draft in Admin > Drafts.

## Search and sharing (Dec 5)

- Every public page has a unique title and description, a canonical URL, `og:`/`twitter:` tags with a 1200x630 JPG in `media/og-<page>.jpg`, a JSON-LD block, the site favicons, and an entry in `sitemap.xml`. A new public map gets all of these, plus a short plain-text paragraph a search engine can read.
- "Live" only where it is: never in the Port's title, description or share image.

## Don't

- Don't commit a draft's files, names or screenshots to this repository. It is public.
- Don't add sales or services wording to this site.
- Keep `/t.js` (visit counter) on every public page, and `/drafts/tiles.js` on the homepage.
- `/admin/` and `/drafts/` stay `noindex` and out of `sitemap.xml`; `robots.txt` disallows both.

## San Francisco edge fog (Dec 4)
- The fog of war on /sf/ was tuned in the built file `sf/assets/sf-Fg4wNt7q.js` (the edge canvas, function `v` inside `re`): soft corner fog with long fades, warm near-black, edge middles mostly clear, phone off for now.
- The SF source project does not have this tuning yet. Port it there before the next SF build, or the next push will undo it. The tuned function is easiest to copy from that file.
- Phone fog is off on purpose: three reviews found every phone version no better than the plain page. Bring it back only when a fresh side-by-side with Newark says it's clearly better.

## Visit counter and creator menu (Dec 5)

- `t.js` must never send or store an IP address, a name or an email. Only city, region, country, network owner and the position rounded to 0.1° from the GeoJS lookup.
- The creator menu never says it identifies a person. It names a network's owner, and only when that owner isn't an internet provider, phone network or cloud.
- A change to what is counted also updates the privacy line on `/about/`.
