# Live Miniatures site

The public site at https://liveminiatures.com, served by GitHub Pages from this repository's `main` branch. Static files, no build step. Agents: read `AGENTS.md` first.

- `/admin/` is the signed-in admin area (visits, private pages, drafts). It is `noindex`.
- `/drafts/` serves admin-only drafts from private storage through a service worker. Nothing about a draft is in this repository.

## Files

- `index.html`, `media/` — home page: a grid of clickable cards, a front row with one model per industry (aviation, energy, logistics, real renders in `media/`), then quieter rows for more models
- `lab/index.html` — unlisted progress page (noindex), every miniature best first with status and last update
- `about/index.html` — what the collection is, how the maps are labelled, and data credits
- `style.css` — shared styles, matched to justinterranova.com (Night shift: graphite, mint, Geist)
- `CNAME` — `liveminiatures.com`

The canonical host is the apex, liveminiatures.com, with www redirecting to it (Justin's choice, Dec 3, 2026). Canonical and og:url tags point at https://liveminiatures.com.

Internal links and stylesheets are relative (`about/`, `../`, `style.css`, `../style.css`) so the same files work if the folder is previewed from a subpath. The intended public location is the domain root.

## How to preview

Serve the folder with any static server, then open `/` and `/about/`.

```bash
python3 -m http.server 8080 --directory /workspace/liveminiatures-site
```

GitHub Pages, if used later, should publish from this root. The lobby expects a trailing slash on folder URLs (`/about/`).

## Future rooms

When a room is ready to live on this site, put its static build in a folder at the root:

- `/ewr/` — EWR Miniature (today the live map is still at https://www.justinterranova.com/ewr/)
- `/sjc/` — SJC Miniature (today https://www.justinterranova.com/sjc/)
- `/cali/` — California Grid Miniature: a single-file 3D model of the state grid that replays real days of public California ISO and EIA data

EWR and SJC folders are not in this draft; the lobby links to the maps where they already are. Cali Grid is included at `/cali/`. Room builds already use a relative Vite base (`./`), so they work from those paths. Each folder needs its trailing slash. Moving the builds here is a later step and needs Justin's OK.

Do not add a tile, or mention another miniature, until that room is actually public.

## Copy rules

Credit “Created by Justin Terranova.” Say only what already exists. No “coming soon,” roadmaps, or untrue claims. No employer, Peaxy, client, or company names in the collection’s own voice. Public pages use US spelling.
