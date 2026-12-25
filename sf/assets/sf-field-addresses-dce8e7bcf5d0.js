// Public sample addresses and approximate coordinates: DataSF EAS (3mea-di5p), PDDL.
// This demo never sends typed or pasted text to a server or stores it after reload.
import { installAddressClosures } from './sf-address-closures-056503873445.js';
import { installStopReview,                   } from './sf-stop-review-91cbf8fd2dd0.js';


const places                   = [
  ['500 Cortland Ave', '94110', 37.738914, -122.416155],
  ['100 Larkin St', '94102', 37.779054, -122.416326],
  ['850 Bryant St', '94103', 37.775283, -122.403786],
  ['1801 Green St', '94123', 37.796849, -122.429036],
  ['1833 Page St', '94117', 37.770269, -122.451038],
  ['1 Dr Carlton B Goodlett Pl', '94102', 37.77933, -122.41873],
  ['750 Howard St', '94103', 37.78494, -122.40207],
  ['200 Larkin St', '94102', 37.78015, -122.41664],
  ['3223 Ortega St', '94116', 37.75099, -122.49826],
  ['1298 Ocean Ave', '94112', 37.72405, -122.45628],
  ['1616 20th St', '94107', 37.76006, -122.39760],
  ['1200 Taraval St', '94116', 37.74309, -122.47939],
  ['451 Jersey St', '94114', 37.75029, -122.43511],
  ['3150 Sacramento St', '94115', 37.78882, -122.44485],
  ['201 Leland Ave', '94134', 37.71252, -122.40777],
  ['155 Winston Dr', '94132', 37.72671, -122.47445],
  ['55 Music Concourse Dr', '94118', 37.77005, -122.46630],
  ['333 Post St', '94108', 37.78829, -122.40757],
];
// The city index and what people type go through the same steps, so "500 03RD ST" and "500 3rd Street" meet.
const plain = (text        ) => text.toLowerCase().replace(/['\u2018\u2019`]/g, '').replace(/[.,]/g, ' ').replace(/\s+/g, ' ').trim()
  .replace(/ (?:usa|us|united states(?: of america)?)$/, '');
const zipOf = (text        ) => / (\d{5})(?:-\d{4})?$/.exec(plain(text))?.[1] ?? '';
const ordinals                        = {first:'1st',second:'2nd',third:'3rd',fourth:'4th',fifth:'5th',sixth:'6th',seventh:'7th',eighth:'8th',ninth:'9th',tenth:'10th',eleventh:'11th',twelfth:'12th',
  thirteenth:'13th',fourteenth:'14th',fifteenth:'15th',sixteenth:'16th',seventeenth:'17th',eighteenth:'18th',nineteenth:'19th',twentieth:'20th',thirtieth:'30th',fortieth:'40th'};
const tens                        = {twenty:'2',thirty:'3',forty:'4'};
// "Third" is 3rd only as the whole street name: at the end, or before St or Ave.
const ordinalWord = /\b(?:(twenty|thirty|forty)[- ]?)?([a-z]+(?:st|nd|rd|th))(?=(?: (?:st|ave)(?: [nsew])?)?$)/;
const ordinal = (typed        , ten                    , word        ) => { const n = ordinals[word]; return !n ? typed : !ten ? n : n.length === 3 ? tens[ten]+n : typed; };
// California is also a street: "345 California 94104" keeps it, "100 Larkin St California 94102" does not.
const state = (typed        , at        , whole        ) => (typed === ' ca' ? /^\S+ / : /^\S+ \S\S|^\S+ \S \S/).test(whole.slice(0, at)) ? '' : typed;
const canonical = (text        ) => /(?:^|,)\s*south san francisco\b|\bdaly city\b/i.test(text) ? '' : plain(text)
  .replace(/\b(san francisco|sf)(?: (?:ca|california))?(?: \d{5}(?:-\d{4})?)?$/, '').trim()
  .replace(/ \d{5}(?:-\d{4})?$/, '')
  .replace(/ (?:ca|california)$/, state).trim()
  .replace(/\b(street|place|doctor|avenue|road|boulevard|drive|court|lane|terrace|circle|way|highway|plaza|square|alley|parkway)\b/g, s => ({street:'st',place:'pl',doctor:'dr',avenue:'ave',road:'rd',boulevard:'blvd',drive:'dr',court:'ct',lane:'ln',terrace:'ter',circle:'cir',way:'way',highway:'hwy',plaza:'plz',square:'sq',alley:'aly',parkway:'pkwy'})[s] )
  .replace(/\b0(\d(?:st|nd|rd|th))\b/g, '$1').replace(/\bbay shore\b/, 'bayshore').replace(/^(\d+\w*) the /, '$1 ')
  .replace(/\b(north|south|east|west|saint)\b/g, s => ({north:'n',south:'s',east:'e',west:'w',saint:'st'})[s] )
  .replace(ordinalWord, ordinal);
const withoutUnit = (text        ) => text.replace(/[\s,]+(?:#|(?:apt|apartment|unit|ste|suite)\b\.?)\s*#?\s*[\w-]+/i, '');
const address = (p       ) => p[1] ? p[0] + ', San Francisco, CA ' + p[1] : p[0];
const samples = places.map(address).join('\n');
const rightZip = (p       , s        ) => { const zip = zipOf(s); return !zip || !p[1] || p[1] === zip; };
export const findSample = (s        ) => places.find(p => canonical(p[0]) === canonical(s) && rightZip(p, s));
// Live release rewrites this to its hashed copy: new URL('./sf-public-address-index-<hash>.txt.gz', import.meta.url).
const indexUrl = new URL('./sf-public-address-index-2e37e8655b70.txt.gz',import.meta.url).href;
// A few addresses exist twice in the city (the Presidio repeats some). Keep each one, so a typed ZIP can settle it.
let index                                  , lookupPending                           ;
async function prepareIndex() {
  if(index)return;
  if(lookupPending)return lookupPending;
  lookupPending=(async()=>{
    const response=await fetch(indexUrl,{signal:AbortSignal.timeout(20000)});
    if(!response.ok||!response.body)throw Error('Address index unavailable');
    const body=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).text();
    const db=new Map                ();
    // A street has many house numbers: clean each street name once, not for every address.
    const streets=new Map                                  ();
    const street=(raw       )=>{
      let s=streets.get(raw);
      if(!s)streets.set(raw,s={key:canonical('1 '+raw).slice(1),
        label:raw.replace(/\b0?(\d+)(ST|ND|RD|TH)\b/g,(_,n,x)=>n+x.toLowerCase()).replace(/\b[A-Z][A-Z]+\b/g, x=>x[0]+x.slice(1).toLowerCase())});
      return s;
    };
    for(const line of body.split('\n')){
      const [name,zip,la,lo]=line.split('|'), lat=Number(la)/1e5,lon=Number(lo)/1e5;
      if(!name||!Number.isFinite(lat)||!Number.isFinite(lon))continue;
      const gap=name.indexOf(' ');if(gap<1)continue;
      const number=name.slice(0,gap), {key:rest,label}=street(name.slice(gap+1)), key=number.toLowerCase()+rest, existing=db.get(key);
      if(existing?.some(p=>Math.hypot(p[2]-lat,p[3]-lon)<=.00018))continue;
      const place      =[number+' '+label,zip,lat,lon];
      if(existing)existing.push(place);else db.set(key,[place]);
    }
    if(db.size<100000)throw Error('Address index incomplete');
    // A built-in sample and its directory row are one place, so "100 Larkin St" and "100 Larkin" share a pin.
    for(const p of places){const same=db.get(canonical(p[0])), i=same?.findIndex(q=>q[1]===p[1])??-1;if(i>=0)same [i]=p;}
    index=db;
  })().finally(()=>{lookupPending=undefined;});
  return lookupPending;
}
const types=['st','ave','blvd','dr','way','pl','ter','ct','ln','rd','cir','plz','hwy','sq','aly','pkwy'];
const listed=(s       )                 =>{
  const key=canonical(s);
  for(const k of [key,canonical(withoutUnit(s))]){
    const exact=index?.get(k);if(exact)return exact;
    // "345 California" has no street type, and "100 Broadway St" has one the city does not use.
    const words=k.split(' ');
    if(words.length<2||!index)continue;
    if(types.includes(words[words.length-1])){const bare=words.length>2&&index.get(words.slice(0,-1).join(' '));if(bare)return bare;}
    else{const typed=types.flatMap(t=>index .get(k+' '+t)??[]);if(typed.length)return typed;}
  }
  return places.filter(p=>canonical(p[0])===key);
};
const findPlace=(s       )=>{
  const found=findSample(s);if(found)return found;
  const right=listed(s).filter(p=>rightZip(p,s));
  return right.length===1?right[0]:undefined;
};
// Why a search missed, in words that say what to change. Empty when nothing more is known than "no match".
const elsewhere=/\b(?:(?:south|so\.?|s\.?)\s+(?:san francisco|sf)|ssf|daly city|(?<=,\s*)(?:oakland|berkeley|emeryville))\b[\s,.]*(?:ca|california)?[\s,.]*(?:\d{5}(?:-\d{4})?)?[\s,.]*(?:usa?)?\s*$/i;
const missReason=(s       )=>{
  const every=listed(s), zip=zipOf(s), all=every.filter(p=>rightZip(p,s));
  if(every.length&&!all.length){
    const zips=[...new Set(every.map(p=>p[0]))].map(name=>name+' in '+[...new Set(every.filter(p=>p[0]===name).map(p=>p[1]))].join(' and '));
    return 'The city lists '+zips.join(' or ')+', not '+zip+'. Check the ZIP or leave it out.';
  }
  if(!all.length)return elsewhere.test(s)?'This map covers San Francisco addresses only.':'';
  const names=[...new Set(all.map(p=>p[0]))];
  if(names.length>1)return 'More than one match: '+names.slice(0,3).join(' or ')+'. Add the street type.';
  if(all.length>1)return all[0][0]+' exists in more than one place. Add the ZIP: '+all.map(p=>p[1]).join(' or ')+'.';
  return '';
};
export function matchList(raw        ) {
  const matches = new Set       (), missed                                                = [];
  let duplicates = 0;
  raw.split(/\r?\n/).forEach((line, i) => {
    if (!line.trim()) return;
    const p = findPlace(line);
    if (!p) missed.push({ line: i + 1, text: line.trim(), why: missReason(line) });
    else if (matches.has(p)) duplicates++;
    else matches.add(p);
  });
  return { matches: [...matches], missed, duplicates };
}

const ADDRESS_LIMIT = 50;
const ADDRESS_TEXT_LIMIT = 4000;
const CSV_BYTE_LIMIT = 64 * 1024;
const ADDRESS_HEADERS = new Set(['address', 'street address', 'site address', 'work address', 'full address', 'location address']);

export function addressesFromCsv(source        )         {
  const rows             = [];
  let row           = [], value = '', quoted = false, closed = false;
  const pushCell = () => { row.push(value); value = ''; closed = false; };
  const pushRow = () => { pushCell(); if (row.some(cell => cell.trim())) rows.push(row); row = []; };
  const input = source.replace(/^\uFEFF/, '');
  for (let i = 0; i < input.length; i++) {
    const c = input[i];
    if (quoted) {
      if (c === '"' && input[i + 1] === '"') { value += '"'; i++; }
      else if (c === '"') { quoted = false; closed = true; }
      else value += c;
    } else if (c === ',') pushCell();
    else if (c === '\r' || c === '\n') {
      if (c === '\r' && input[i + 1] === '\n') i++;
      pushRow();
    } else if (closed || (c === '"' && value)) {
      throw Error('Invalid CSV quoting. Wrap fields containing commas in double quotes.');
    } else if (c === '"') quoted = true;
    else value += c;
  }
  if (quoted) throw Error('Invalid CSV: a quoted field was not closed.');
  pushRow();

  const header = rows.shift();
  if (!header) throw Error('The CSV is empty.');
  const columns = header.map((name, i) => ADDRESS_HEADERS.has(name.trim().toLowerCase().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ')) ? i : -1).filter(i => i >= 0);
  if (columns.length !== 1) throw Error('Use one address column in the first row, named Address or Street Address.');
  if (rows.some(cells => cells.length !== header.length)) throw Error('Every CSV row must have the same number of columns. Quote addresses containing commas.');
  const addresses = rows.map(cells => cells[columns[0]].replace(/\s+/g, ' ').trim()).filter(Boolean);
  if (!addresses.length) throw Error('The address column has no addresses.');
  if (addresses.length > ADDRESS_LIMIT) throw Error('Plot up to 50 addresses at a time.');
  const text = addresses.join('\n');
  if (text.length > ADDRESS_TEXT_LIMIT) throw Error('Keep the address list to 4,000 characters or fewer.');
  return text;
}

export function installAddressSearch(
  host             ,
  project                                                        ,
  focus                                    ,
  redraw            ,
  nearby                                      ,
  loadNearby             = () => {},
  reviewPermits               ,
) {
  const box = document.createElement('div');
  box.className = 'sf-address';
  box.innerHTML = `<form class="sf-address-search">
    <input type="search" inputmode="search" autocomplete="off" spellcheck="false" maxlength="160" aria-label="Search an address" placeholder="Search an address">
    <button type="submit" aria-label="Find address"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10.5" cy="10.5" r="6"></circle><path d="m15 15 5 5"></path></svg></button>
    <button type="button" class="sf-address-add" aria-haspopup="dialog">Add address list</button>
    <button type="button" class="sf-add-data" aria-expanded="false" aria-controls="sf-add-data-options">+ Add data</button>
  </form>
  <div class="sf-add-data-options" id="sf-add-data-options" role="group" aria-label="Add data" hidden>
    <button type="button" class="sf-add-paste">Paste addresses</button>
    <button type="button" class="sf-add-csv">Import CSV</button>
    <button type="button" disabled>Connect enterprise data <small>Planned</small></button>
  </div><div class="sf-address-note" role="status" hidden></div>
  <dialog class="sf-address-dialog" aria-labelledby="sf-address-title">
    <header><h2 id="sf-address-title">Add address list</h2><button type="button" class="sf-address-close" aria-label="Close">×</button></header>
    <p>Paste one San Francisco street address per line (up to 50). Matches come from the city address directory. Entries are not sent or saved. For public use, use non-confidential addresses.</p>
    <button type="button" class="sf-address-sample">Copy 18 sample addresses</button>
    <div class="sf-address-csv" hidden>
      <label for="sf-address-csv-file">Choose a CSV with an Address column</label>
      <input id="sf-address-csv-file" type="file" accept=".csv,text/csv">
    </div>
    <label for="sf-address-lines">Addresses to plot</label>
    <textarea id="sf-address-lines" rows="5" maxlength="4000" placeholder="100 Larkin St, San Francisco, CA"></textarea>
    <footer><button type="button" class="sf-address-clear">Clear map pins</button><button type="button" class="sf-address-plot">Plot addresses</button></footer>
    <p class="sf-address-result" role="status" hidden></p>
    <ol class="sf-address-missed"></ol>
  </dialog>`;
  host.append(box);
  const el =                        (s        ) => box.querySelector   (s) ;
  const form = el                 ('form'), input = el                  ('input');
  const dialog = el                   ('dialog'), area = el                     ('textarea');
  const result = el('.sf-address-result'), list = el('.sf-address-missed'), note = el('.sf-address-note');
  const closures = installAddressClosures(box);
  const add = el                   ('.sf-address-add');
  const overlay = document.createElement('div');
  overlay.className = 'sf-address-pins';
  overlay.setAttribute('aria-label', 'Address pins');
  document.body.append(overlay);
  let plotted          = [], searched                   , active                   ;
  let reviewContext='';
  let markers                                                = [];
  const status = (message        ) => { note.textContent = message; note.hidden = !message; };
  const updateDetail = () => {
    if (!active) return;
    if(reviewContext){status(address(active)+' · '+reviewContext);return;}
    const detail = nearby(active[2], active[3]);
    status(address(active) + (detail ? ' · '+detail : ''));
  };
  const review=reviewPermits?installStopReview(box,(point,summary)=>{
    active=point;reviewContext=summary;
    for(const m of markers)m.button.setAttribute('aria-pressed',String(m.point===active));
    focus([point]);closures.clear();updateDetail();
  },reviewPermits):undefined;
  if(review)form.after(box.querySelector('.sf-address-review') );
  const feedback = (message        ) => { result.textContent = message; result.hidden = !message; };
  const draw = () => {
    for (const { point: p, button } of markers) {
      const pos = project(p[2], p[3]);
      button.hidden = !(pos.x > 18 && pos.y > 18 && pos.x < innerWidth - 18 && pos.y < innerHeight - 18);
      button.style.transform = 'translate(' + Math.round(pos.x) + 'px,' + Math.round(pos.y) + 'px) translate(-50%,-50%)';
    }
  };
  const tip=document.createElement('div'); tip.className='sf-address-tip'; tip.hidden=true; overlay.append(tip);
  let hovered                ;
  const tipText=()=>{if(hovered){const p=hovered;tip.textContent=p[0]+' · '+nearby(p[2],p[3]);}};
  const refresh = () => {
    hovered=undefined; tip.hidden=true; overlay.replaceChildren(tip);
    review?.setStops([...new Set([...plotted,...(searched?[searched]:[])])]);
    markers = [...new Set([...plotted, ...(searched ? [searched] : [])])].map(point => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = plotted.includes(point) ? 'sf-address-pin listed' : 'sf-address-pin found';
      button.setAttribute('aria-label', address(point));
      button.setAttribute('aria-pressed', String(point === active));
      button.dataset.address = point[0];
      const showTip=()=>{hovered=point;tipText();const rect=button.getBoundingClientRect();tip.style.left=Math.max(8,Math.min(innerWidth-286,rect.x+18))+'px';tip.style.top=Math.max(8,Math.min(innerHeight-125,rect.bottom+5))+'px';tip.hidden=false;loadNearby();};
      const hideTip=()=>{hovered=undefined;tip.hidden=true;};
      button.onpointerenter=e=>{if(e.pointerType==='mouse')showTip();};
      button.onpointerleave=hideTip; button.onfocus=()=>{if(button.matches(':focus-visible'))showTip();};button.onblur=hideTip;
      button.onclick = () => {
        hideTip(); loadNearby(); reviewContext='';
        active = point;
        for (const m of markers) m.button.setAttribute('aria-pressed', String(m.point === active));
        updateDetail();
        closures.show(point[2], point[3]);
        focus([point]);
      };
      overlay.append(button);
      return { point, button };
    });
    draw();
    redraw();
  };
  let action=0;
  form.onsubmit = async e => {
    e.preventDefault();
    const id=++action, query=input.value;
    if(!query.trim()){clearSearch();return;}
    if(!findSample(query)&&!index){status('Loading the San Francisco address directory…');try{await prepareIndex();}catch{if(id===action)status('Address directory unavailable. Try again or use a sample.');return;}}
    if(id!==action)return;
    const p = findPlace(query);
    if (!p) {
      // Drop the last result, so an old pin never sits under a search that did not match.
      reviewContext=''; searched = active = undefined; closures.clear(); refresh();
      status(missReason(query)||'No match in the city address list. Check it, or type it like 100 Larkin St.'); return;
    }
    locate(p); input.blur();
  };
  // An empty search takes the searched pin away. Pins from a list stay until the list is cleared.
  function clearSearch(){
    if(active&&active===searched&&!plotted.includes(active))active=undefined;
    searched=undefined;
    if(!active){reviewContext='';closures.clear();status('');}
    refresh();
  }
  input.addEventListener('search',()=>{if(!input.value){++action;clearSearch();}}); // the × in the search box
  function locate(p       ){
    loadNearby();
    reviewContext=''; searched = active = p;
    focus([p]); refresh(); updateDetail(); closures.show(p[2],p[3]);
  }
  const addData = el                   ('.sf-add-data');
  const options = el('#sf-add-data-options');
  const paste = el                   ('.sf-add-paste');
  const csv = el('.sf-address-csv');
  const fileInput = el                  ('#sf-address-csv-file');
  const title = el('#sf-address-title');
  let readId = 0;
  function closeOptions() {
    options.hidden = true;
    addData.setAttribute('aria-expanded', 'false');
  }
  addData.onclick = () => {
    if (!options.hidden) { closeOptions(); return; }
    options.hidden = false;
    addData.setAttribute('aria-expanded', 'true');
    paste.focus();
  };
  box.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !options.hidden) {
      closeOptions();
      addData.focus();
      e.preventDefault();
      e.stopPropagation(); // On phones the whole menu also closes on Escape; close one thing at a time.
    }
  });
  document.addEventListener('pointerdown', e => {
    if (!options.contains(e.target        ) && e.target !== addData) closeOptions();
  });
  function openAddresses(useCsv         , from             ) {
    // Focus the entry button before opening so the dialog restores focus to a visible control.
    from.focus();
    closeOptions();
    csv.hidden = !useCsv;
    fileInput.value = '';
    title.textContent = useCsv ? 'Import CSV' : 'Add address list';
    feedback('');
    dialog.showModal();
    if (useCsv) fileInput.focus();
  }
  area.oninput = () => { readId++; list.replaceChildren(); feedback(''); };
  add.onclick = () => openAddresses(false, add);
  paste.onclick = () => openAddresses(false, addData);
  el                   ('.sf-add-csv').onclick = () => openAddresses(true, addData);
  dialog.addEventListener('close', () => { readId++; fileInput.value = ''; });
  fileInput.onchange = async () => {
    const id = ++readId;
    const file = fileInput.files?.[0];
    fileInput.value = '';
    if (!file) return;
    if (file.size > CSV_BYTE_LIMIT) { feedback('Choose a CSV file of 64 KB or less.'); return; }
    try {
      const bytes = await file.arrayBuffer();
      if (id !== readId || !dialog.open) return;
      let text        ;
      try { text = new TextDecoder('utf-8', { fatal: true }).decode(bytes); }
      catch { throw Error('Save the file as UTF-8 CSV and try again.'); }
      const addresses = addressesFromCsv(text);
      action++;
      area.value = addresses;
      list.replaceChildren();
      feedback('Addresses loaded. Tap Plot addresses to match them.');
    } catch (error) {
      if (id === readId && dialog.open) feedback(error instanceof Error ? error.message : 'Could not read the CSV.');
    }
  };
  el                   ('.sf-address-close').onclick = () => dialog.close();
  el                   ('.sf-address-sample').onclick = async () => {
    if (!area.value.trim() || area.value === samples) { area.value = samples; list.replaceChildren(); }
    try { await navigator.clipboard.writeText(samples); feedback('Sample addresses copied.'); }
    catch { feedback(area.value === samples ? 'Samples filled in. Tap Plot addresses.' : 'Copy unavailable. Clear the text box and try again to fill it with samples.'); }
  };
  el                   ('.sf-address-clear').onclick = () => {
    ++action; readId++; reviewContext=''; plotted = []; searched = active = undefined; refresh(); status(''); closures.clear();
    list.replaceChildren(); feedback('Address pins cleared.');
  };
  el                   ('.sf-address-plot').onclick = async () => {
    if (!area.value.trim()) { feedback('Paste one address per line or use the sample addresses.'); return; }
    const id=++action, raw=area.value, lines=raw.split(/\r?\n/).filter(s=>s.trim());
    readId++;
    if(lines.length>ADDRESS_LIMIT){feedback('Plot up to 50 addresses at a time.');return;}
    if(raw.length>ADDRESS_TEXT_LIMIT){feedback('Keep the address list to 4,000 characters or fewer.');return;}
    if(lines.some(s=>!findSample(s))&&!index){feedback('Loading the San Francisco address directory…');try{await prepareIndex();}catch{if(id===action)feedback('Address directory unavailable. Try again or use the samples.');return;}}
    if(id!==action || raw!==area.value || !dialog.open)return;
    const { matches, missed, duplicates } = matchList(raw);
    list.replaceChildren(...missed.map(row => {
      const item = document.createElement('li');
      item.textContent = 'Line ' + row.line + ': ' + row.text + (row.why ? '. ' + row.why : '');
      return item;
    }));
    // A list with no matches also takes the last list's pins away, so they never pass for the new one.
    reviewContext=''; plotted = matches; active = undefined; searched = undefined; closures.clear();
    if (matches.length) focus(matches);
    refresh();
    if (matches.length) loadNearby();
    const message = matches.length + ' plotted' + (missed.length ? ' · ' + missed.length + ' not found' : '')
      + (duplicates ? ' · ' + duplicates + ' duplicate' + (duplicates === 1 ? '' : 's') + ' skipped' : '');
    feedback(message);
    status(message);
    if (matches.length && !missed.length) dialog.close();
  };
  return {
    hasLocation(){return Boolean(searched||active);},
    refocus(){const p=searched||active;if(p)focus([p]);},
    locateCoordinates(lat       ,lon       ){++action;input.value='';locate(['Coordinates '+lat.toFixed(6)+', '+lon.toFixed(6),'',lat,lon]);},
    updateDetail() { updateDetail(); tipText(); }, draw };
}
