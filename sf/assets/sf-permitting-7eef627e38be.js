

const endpoint = 'https://data.sf.gov/resource/acdm-wktn.json';
const limit = 1600; // a search-sized view downtown holds about 1,000 lots
const source = 'https://data.sf.gov/Geographic-Locations-and-Boundaries/Map-of-Parcels-Active/5k2u-hdaw';

export function coordinatePair(latText        , lonText        )                 {
  const decimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/;
  if (!decimal.test(latText.trim()) || !decimal.test(lonText.trim())) return 'Enter latitude and longitude as decimal degrees.';
  const lat = Number(latText), lon = Number(lonText);
  if (Math.abs(lat) > 90 || Math.abs(lon) > 180) return 'Latitude must be −90 to 90 and longitude −180 to 180.';
  if (lat < 37.70 || lat > 37.84 || lon < -122.53 || lon > -122.35) return 'Outside the San Francisco map area.';
  return [lat,lon];
}

function readRings(data         )            {
  if (!Array.isArray(data)) throw Error('Parcel response was not a list');
  const unique = new Map                 ();
  for (const row of data) {
    const shape = row?.shape;
    const polygons = shape?.type === 'Polygon' ? [shape.coordinates] : shape?.type === 'MultiPolygon' ? shape.coordinates : [];
    if (!Array.isArray(polygons)) continue;
    for (const polygon of polygons) {
      if (!Array.isArray(polygon)) continue;
      for (const ring of polygon) {
        if (!Array.isArray(ring) || ring.length < 4 || !ring.every(p => Array.isArray(p) && p.length === 2 &&
          Number.isFinite(p[0]) && Number.isFinite(p[1]) && p[0] >= -123 && p[0] <= -122 && p[1] >= 37 && p[1] <= 38)) continue;
        unique.set(JSON.stringify(ring), ring);
      }
    }
  }
  if (data.length && !unique.size) throw Error('No usable parcel geometry');
  return [...unique.values()];
}

function requestURL([w,s,e,n]                ) {
  const corners = [[w,s],[e,s],[e,n],[w,n],[w,s]].map(point => point.join(' ')).join(',');
  const query = "select distinct shape where active=true and intersects(shape,'POLYGON ((" + corners + "))') limit " + limit;
  return endpoint + '?' + new URLSearchParams({$query:query});
}

export function installPermitting(stage             , host             ,
  view                   , project                                  ,
  locate                                 , redraw            ,
) {
  const canvas = document.createElement('canvas');
  canvas.className = 'sf-parcel-boundaries';
  canvas.setAttribute('aria-hidden','true');
  canvas.hidden = true;
  stage.append(canvas);
  const ctx = canvas.getContext('2d');
  const form = document.createElement('form');
  form.className = 'sf-permitting-coordinates';
  form.hidden = true;
  // One compact row: Lat · Lon · Locate. A pasted "37.779, -122.416" pair fills both boxes.
  form.innerHTML = '<label><span>Lat</span><input inputmode="decimal" name="latitude" maxlength="22" placeholder="37.77905" autocomplete="off" aria-label="Latitude" aria-describedby="sf-coordinate-format"></label>' +
    '<label><span>Lon</span><input inputmode="decimal" name="longitude" maxlength="22" placeholder="-122.41633" autocomplete="off" aria-label="Longitude" aria-describedby="sf-coordinate-format"></label>' +
    '<button type="submit" aria-label="Locate coordinates">Locate</button><small id="sf-coordinate-format">WGS84 decimal degrees. Paste “lat, lon” into Lat to fill both.</small><p hidden role="status"></p>';
  host.append(form);
  const latitude = form.querySelector                  ('input[name=latitude]') ;
  const longitude = form.querySelector                  ('input[name=longitude]') ;
  const result = form.querySelector                      ('p') ;
  latitude.addEventListener('paste', e => {
    const pair = /^\s*([+-]?[\d.]+)\s*[,;\s]\s*([+-]?[\d.]+)\s*$/.exec(e.clipboardData?.getData('text') ?? '');
    if (!pair) return;
    e.preventDefault(); latitude.value = pair[1]; longitude.value = pair[2]; form.querySelector('button') .focus();
  });
  form.onsubmit = e => {
    e.preventDefault();
    const point = coordinatePair(latitude.value,longitude.value);
    result.hidden = Array.isArray(point);
    result.textContent = typeof point === 'string' ? point : '';
    if (Array.isArray(point)) { locate(...point); (document.activeElement               )?.blur(); }
  };
  const card = document.createElement('aside');
  card.className = 'sf-parcel-card';
  card.hidden = true;
  card.innerHTML = '<p class="sf-parcel-source">Parcel lines: <a target="_blank" rel="noopener noreferrer">DataSF active parcels</a> · approximate, not a survey.</p>' +
    '<p class="sf-parcel-state" role="status"></p><p class="sf-parcel-nearby" hidden>Street permits on the map are nearby records, not parcel matches.</p>';
  card.querySelector('a') .href = source;
  document.body.append(card);
  const state = card.querySelector             ('.sf-parcel-state') ;
  const nearbyNote = card.querySelector             ('.sf-parcel-nearby') ;
  const permitsBox = () => document.querySelector                  ('.sf-layer-choices input[value="permits"]');
  // Write only on change: draw() runs every rendered frame.
  const say = (message        ) => { if (state.textContent !== message) state.textContent = message; };
  // Measure the toolbar only when it changes size, not on every frame.
  const caption = document.getElementById('caption');
  let cardTop = '', frames = 0;
  const placeCard = () => {
    const top = Math.ceil((caption?.getBoundingClientRect().bottom ?? 95) + 6) + 'px';
    if (top !== cardTop) { cardTop = top; card.style.setProperty('--sf-parcel-top', top); document.body.style.setProperty('--sf-bar-bottom', top); }
  };
  if (caption && 'ResizeObserver' in window) new ResizeObserver(placeCard).observe(caption);
  addEventListener('resize', placeCard);
  const cache = new Map                                                      ();
  let enabled = false, key = '', revision = '', timer = 0, request                             , rings            = [];
  function cancel() { clearTimeout(timer); request?.abort(); key = revision = ''; rings = []; canvas.hidden = true; }
  function use(data                                 ) {
    rings = data.rings; revision = '';
    say(!rings.length ? 'No mapped parcel boundaries returned for this view.' :
      data.count >= limit ? 'Some boundaries are omitted. Zoom in for more.' : '');
    redraw();
  }
  // Phones: in Permitting the shared Street permits card folds to its title, window and count,
  // with a Details button for the key and options (Construction keeps its full card).
  let detailsButton                               ;
  const foldPermitsCard = () => {
    const permits = document.querySelector             ('.viewcard.sf-permits');
    const header = permits?.querySelector('header');
    if (!permits || !header || detailsButton) return;
    detailsButton = document.createElement('button');
    detailsButton.type = 'button'; detailsButton.className = 'sf-permits-details';
    detailsButton.setAttribute('aria-expanded', 'false'); detailsButton.setAttribute('aria-label', 'Street permit key and options'); detailsButton.textContent = 'More';
    detailsButton.onclick = () => {
      const open = permits.classList.toggle('sf-permits-open');
      detailsButton .setAttribute('aria-expanded', String(open));
      detailsButton .textContent = open ? 'Less' : 'More';
    };
    header.append(detailsButton);
  };
  return {
    set(on        ) {
      if (enabled === on) return;
      enabled = on; form.hidden = card.hidden = !on;
      document.body.classList.toggle('sf-permitting-on', on);
      if (on) { placeCard(); foldPermitsCard(); } else cancel();
      redraw();
    },
    draw() {
      if (!enabled || !ctx) return;
      if (++frames % 30 === 0) { placeCard(); if (!detailsButton) foldPermitsCard(); }
      const showNearby = !!permitsBox()?.checked;
      if (nearbyNote.hidden === showNearby) nearbyNote.hidden = !showNearby;
      const now = view();
      if (!now) {
        if (key) cancel();
        const top = document.querySelector('button[data-sf-camera="top"]')?.getAttribute('aria-pressed') === 'true';
        say(top ? 'Zoom in to see parcel boundaries.' : 'Use Top-down and zoom in to see parcel boundaries.');
        return;
      }
      const nextKey = now.bounds.join(',');
      if (nextKey !== key) {
        cancel(); key = nextKey;
        const hit = cache.get(key);
        if (hit && hit.until > Date.now()) use(hit);
        else {
          say('Loading parcel boundaries…');
          timer = window.setTimeout(async () => {
            const active = new AbortController(); request = active;
            try {
              const response = await fetch(requestURL(now.bounds), {credentials:'omit',referrerPolicy:'no-referrer',
                signal:AbortSignal.any([active.signal,AbortSignal.timeout(14000)])});
              if (!response.ok) throw Error('Parcel feed unavailable');
              const raw          = await response.json();
              const data = {rings:readRings(raw),count:Array.isArray(raw)?raw.length:0,until:Date.now()+120000};
              if (active.signal.aborted || key !== nextKey) return;
              cache.set(key,data);
              if (cache.size>10) cache.delete(cache.keys().next().value );
              use(data);
            } catch {
              if (active.signal.aborted || key !== nextKey) return;
              say('Parcel boundaries unavailable. Move the map or reopen Permitting to retry.');
            }
          },320);
        }
      }
      if (now.revision === revision || !rings.length) return;
      revision = now.revision;
      const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1,1.5);
      if (canvas.width !== Math.round(w*dpr) || canvas.height !== Math.round(h*dpr)) {
        canvas.width = Math.round(w*dpr); canvas.height = Math.round(h*dpr);
      }
      ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,w,h); ctx.beginPath();
      for (const ring of rings) {
        ring.forEach(([lon,lat],i) => {
          const [x,y] = project(lon,lat);
          if (i) ctx.lineTo(x,y); else ctx.moveTo(x,y);
        });
        ctx.closePath();
      }
      ctx.lineWidth = 2.7; ctx.strokeStyle = 'rgba(22,30,37,.78)'; ctx.stroke();
      ctx.lineWidth = 1.25; ctx.strokeStyle = '#9eeafa'; ctx.stroke();
      canvas.hidden = false;
    },
  };
}
