# Handoff: liveminiatures.com

Read AGENTS.md first for the standing rules. This file says where things stand.

## Live now (Dec 5, 2026, main b2a00e5 and later)

- Homepage: a dark gallery room with four open display tables (no glass, at Justin's ask). Newark, San Francisco, San José and the Port.
- Port Newark and Elizabeth (`/port/`): Port v11 since Dec 5 (source `swarm/port-v11` 5bff9b0; fresh review Newark 9, v11 8 desktop / 7.5 phone, v10 was 7). Ships simulated; tagged "Simulated" everywhere, never "Live".
- Every map shows "Created by Justin Terranova" on desktop and phone.
- San Francisco's homepage picture (`media/sf*.webp`, day, dusk, night): a closer angle with the Golden Gate, downtown and the Bay Bridge in frame (Dec 5). Camera for a reshoot: default view, `?time=HHMM&wx=clear`, right-drag up 160 px, zoom in twice, right-drag left 160 px, zoom in twice more, at 1200x900.
- Before/after shots of the glass change: `/mnt/project-files/liveminiatures/home/glass-*` (on the project's shared drive, not in this repo).

## SEO (Dec 5, branch `seo`, waiting for Justin's yes)

- What it adds: keyword titles and descriptions on every page, new share images (`media/og-*.jpg`), JSON-LD (WebSite, CollectionPage, BreadcrumbList, Airport/City/Place), favicons, an image sitemap, an "About the models" text section under the homepage collection, local fonts on About, and a new `/ewr/` page (same wrapper as `/sjc/`, iframing justinterranova.com/ewr/) so Newark ranks on this domain. `/ewr/` and `/sjc/` now carry plain text under the model.
- justinterranova.com/sjc/ points its canonical at liveminiatures.com/sjc/ (that site's SEO thread). justinterranova.com/ewr/ stays its own page.
- Keyword targets, social image script and shots: `/mnt/project-files/liveminiatures/seo/` (shared drive, not this repo).
- To ship: rebase `seo` onto main (homepage edits are in the head, tile alt text, the Newark tile link and one section after `#collection`), push to main, then submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools (Justin's accounts).

## Next, in order

1. San José look check (Dec 5): passed. Live shots next to Newark on branch `swarm/sjc-check`; same engine, card and lighting.
2. Port v11 is live (Dec 5). Remaining gaps to Newark, per the reviewer: no focal point or motion (yards read as one even texture, small ships, a flat, mostly empty bay) and no coloured status tags or routes like Newark's. The homepage picture `media/port.webp` is still the v10 view; reshoot it if the yards change a lot.
3. California grid (`/cali/`): stays off until it passes the side-by-side. Another thread owns it.
4. Intro lines that say what is live: done Dec 5 for San Francisco and the Port (see below). Newark and San José run on justinterranova.com from their own source builds; their intro lines were left alone. If wanted, the Newark and San José sessions can add "with live flights, runways and weather from public feeds" in their source, after a risk check.

## Local edits a source rebuild must carry over

- SEO head on every public page (Dec 5): title, description, canonical, `og:` and `twitter:` tags pointing at `media/og-<page>.jpg` (1200x630 JPG), the JSON-LD block, and the `/favicon.ico`, `/favicon.svg`, `/apple-touch-icon.png` links. In `sf/index.html` and `port/index.html` these sit in the built page's head; a new build must keep them. Also SF's extra details line ("An interactive 3D map of San Francisco from OpenStreetMap…") and the linked "Created by Justin Terranova" on SF and the Port.

- `sf/index.html`: the OpenStreetMap credit lines, the desktop fog (`sf/assets/sf-Fg4wNt7q.js`), and the intro line under the title ("A personal project: a small model of San Francisco and the bay, lit by the real sun and the current weather."), hidden on preview links with `?time`, `?cloud` or `?wx`.
- `port/index.html` and `port/assets/index-*.css`: the even corner fog, and the intro line "…with simulated ships and the latest weather and water levels." Never the word "live" on the Port (risk review, Dec 5).

## Where the homepage room script lives

Not in this repo. Its source is `room/src/room.js` in the build workspace, bundled to `assets/room-<hash>.js` by `room/build.sh`. Tags copy each card's badge and button text, so adding a table only needs a new card in `#collection`.
