

const bounds = { west: -122.423326, south: 37.774554, east: -122.409326, north: 37.783554 };
const source = new URL('./sf-civic-aerial-2025-5f27dadd59c8.webp', import.meta.url);
const iw = 2400, ih = 1960;

export function installAerial(
  stage             ,
  project                                       ,
  redraw            ,
  enterTopDown                                  ,
  restoreTopDown            ,
) {
  const button = document.querySelector                   ('#sf-aerial-toggle') ;
  const note = document.querySelector             ('#sf-aerial-credit') ;
  const status = document.querySelector             ('#sf-aerial-status') ;
  const topButton = document.querySelector                   ('[data-sf-camera="top"]') ;
  const nw = project(bounds.north, bounds.west);
  const ne = project(bounds.north, bounds.east);
  const sw = project(bounds.south, bounds.west);
  const center = ne.clone().add(sw).multiplyScalar(.5);
  const p = nw.clone();
  let photo                              ;
  let active = false, ready = false, eligible = false;

  function sync() {
    button.setAttribute('aria-pressed', String(active));
    const showing = active && ready && eligible;
    note.hidden = !showing;
    document.body.classList.toggle('sf-aerial-active', showing);
    if (photo) photo.hidden = !showing;
    const message = !active ? '' : !ready ? 'Loading aerial photo…' : !eligible ? 'Aerial pilot covers Civic Center only. Zoom in near City Hall to see the photo.' : '';
    if (message !== status.textContent) status.textContent = message;
  }

  function exit() {
    if (!active) return;
    active = false;
    topButton.setAttribute('aria-pressed', 'true');
    sync();
    redraw();
  }

  button.addEventListener('click', () => {
    enterTopDown(eligible ? null : center);
    active = true;
    if (!photo) {
      const image = new Image(iw, ih);
      image.className = 'sf-aerial-photo';
      image.alt = '';
      image.setAttribute('aria-hidden', 'true');
      image.hidden = true;
      photo = image;
      image.onload = () => { ready = true; sync(); redraw(); };
      image.onerror = () => { image.remove(); photo = undefined; exit(); restoreTopDown(); status.textContent = 'Aerial photo unavailable. Check the layer to retry.'; };
      stage.insertBefore(image, stage.querySelector('.viewfx, .labels'));
      image.src = source.href;
    }
    sync();
    redraw();
  });

  return { exit, draw(cam                    , target         , top         ) {
    const viewWidthKm = (cam.right - cam.left) / cam.zoom;
    const inBounds = target.x >= nw.x && target.x <= ne.x && target.z >= nw.z && target.z <= sw.z;
    eligible = viewWidthKm <= 1.25 && inBounds;
    if (active && !top) { exit(); topButton.setAttribute('aria-pressed', 'false'); }
    sync();
    if (!active || !ready || !photo || !eligible) return;
    const screen = (v         ) => {
      p.copy(v).project(cam);
      return [(p.x + 1) * innerWidth / 2, (1 - p.y) * innerHeight / 2];
    };
    const [x,y] = screen(nw), [right,ry] = screen(ne), [sx,bottom] = screen(sw);
    photo.style.transform = `matrix(${(right-x)/iw},${(ry-y)/iw},${(sx-x)/ih},${(bottom-y)/ih},${x},${y})`;
  } };
}
