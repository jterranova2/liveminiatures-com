import * as T from './vendor/three.module.js';
import { OrbitControls } from './vendor/OrbitControls.js';
import { createBayDetailController } from './bay-detail.js?v=pass32-dec25';
import { createClouds } from './clouds.js?v=pass32-dec25';
import { createSurround, wideLook, moonRelief, moonlit, townGlow, loadTowns, earthFace, quietLakes } from './surround.js?v=pass32-dec25';
import { windowNight, loadGroundHeights, makeGroundClip, createGroundSheet, aimShadows } from './ground.js?v=pass32-dec25';
import { createTahoe } from './tahoe.js?v=pass32-dec25';
import { createSocalGround } from './ground-socal.js?v=pass32-dec25';
import { installAlertCameras } from './alert-cameras.js?v=tour-dec11';
import { createStatewideCitiesController } from './statewide-cities.js?v=pass32-dec25';

const stage = document.querySelector('#cal-stage');
const statusEl = document.querySelector('#cal-status');
const headerEl = document.querySelector('#cal-tools');
const infoToggle = document.querySelector('#cal-info-toggle');
const detailsEl = document.querySelector('#details');
const sunLineEl = document.querySelector('#cal-sun-line');
const modePillEl = document.querySelector('#cal-mode-pill');
const useCaseSelect = document.querySelector('#sf-use-case');
const layersDetails = document.querySelector('#cal-layers');
const layersCountEl = document.querySelector('#cal-layers-count');
const roadsLevelEl = document.querySelector('#cal-roads-level');
const layerInputs = [...document.querySelectorAll('[data-layer]')];
const presetButtons = [...document.querySelectorAll('[data-cal]')];
const camModeButtons = [...document.querySelectorAll('[data-cam-mode]')];
const moveToggle = document.querySelector('#cal-move-toggle');
const movePanel = document.querySelector('#cal-move-panel');
const moveButtons = [...document.querySelectorAll('[data-move]')];
const resetBtn = document.querySelector('#cal-reset-view');
const zoomButtons = [...document.querySelectorAll('[data-cal-zoom]')];
const stepInEl = document.querySelector('#cal-step-in');
const searchForm = document.querySelector('#cal-search-form');
const searchInput = document.querySelector('#cal-search');
const searchList = document.querySelector('#cal-search-list');
const searchFeedback = document.querySelector('#cal-search-feedback');
const weatherBadge = document.querySelector('#cal-weather-badge');
// Phones: the six views are the only row at the top. Search moves into the information panel with the use-case picker,
// and Layers and the panel's button join the camera buttons in the one bar at the bottom.
{
  const searchForm = document.querySelector('#cal-search-form');
  const barRow = document.querySelector('#cal-tools .sf-bar-row');
  const detailsTools = document.querySelector('#cal-details-tools');
  const phoneBar = window.matchMedia('(max-width: 759px)');
  const dock = document.querySelector('#cal-dock');
  const brand = document.querySelector('#cal-tools .sf-brand');
  const placeSearch = () => {
    if (!searchForm || !barRow || !detailsTools) return;
    infoToggle.title = phoneBar.matches ? 'Search and map information' : 'Map information';
    infoToggle.setAttribute('aria-label', infoToggle.title);
    if (phoneBar.matches) {
      detailsTools.appendChild(searchForm);
      dock.prepend(infoToggle, layersDetails);
    } else {
      barRow.appendChild(searchForm);
      brand.append(infoToggle);
      brand.after(layersDetails);
    }
  };
  placeSearch();
  phoneBar.addEventListener('change', placeSearch);
}

// Opening straight onto Sacramento: its files start downloading with the terrain instead of after it
if (/^(sac|sacramento)$/i.test(new URLSearchParams(location.search).get('preset') || '')) {
  for (const f of ['sac-public-data/map.json', 'sac-public-data/blocks.bin', 'ground/sac-lots.bin.gz?v=pass32-dec25', 'ground/sac-ways.bin.gz?v=pass32-dec25', 'ground/sac-cover.bin.gz?v=pass32-dec25']) {
    const l = document.createElement('link');
    l.rel = 'preload'; l.as = 'fetch'; l.crossOrigin = 'anonymous'; l.href = new URL(f, import.meta.url).href;
    document.head.append(l);
  }
}

const DEG = Math.PI / 180;
const SUN_LAT = 36.8;
const SUN_LON = -119.5;

// Matches height.bin (541x618 Int16) and land.webp statewide projection exactly
const FRAME = {
  step: 1.75,
  w: 541,
  h: 618,
  x: -460,
  z: -548,
  texW: 3584 * 0.2636,
  texH: 4096 * 0.2636,
  elevScale: 0.0112,
};

// names compare and make ids without their accents, so San José is found however it is typed
const fold = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const slug = (s) => fold(s).replace(/[^a-z0-9]+/g, '-');

const latLonToWorld = (lat, lon) => [
  (lon + 119.4) * 111.32 * Math.cos(37.2 * DEG),
  (37.2 - lat) * 110.57,
];

// Extensible nested-exhibit catalog (verified public coordinates & bounds only)
const DETAIL_CATALOG = [
  {
    id: 'sf',
    name: 'San Francisco',
    shortName: 'San Francisco',
    kind: 'exhibit',
    tier: 'city',
    center: [37.7749, -122.4194],
    bounds: [[37.70, -122.52], [37.83, -122.35]],
    url: '/sf/',
    enterZoom: 3.1,
    enterRadiusKm: 36,
    cameraZoom: 4.9,
    accent: 'mint',
    accentHex: '#8ff5cf',
    dashed: false,
    note: 'City miniature on the Peninsula',
    aliases: ['sf', 'san francisco', 'presidio', 'city'],
  },
  {
    id: 'sacramento',
    name: 'Sacramento',
    shortName: 'Sacramento',
    kind: 'exhibit',
    tier: 'city',
    center: [38.5816, -121.4944],
    bounds: [[38.48, -121.60], [38.68, -121.38]],
    url: null,
    inMapPreset: 'sacramento',
    enterZoom: 2.8,
    enterRadiusKm: 48,
    cameraZoom: 54.0,
    accent: 'gold',
    accentHex: '#f2ce94',
    dashed: false,
    note: 'Capitol, Tower Bridge and the meeting of two rivers',
    aliases: ['sac', 'sacramento', 'golden 1'],
  },
  {
    id: 'sjc',
    name: 'San José Airport',
    shortName: 'San José Airport',
    kind: 'exhibit',
    tier: 'airport',
    center: [37.3639, -121.9289],
    bounds: [[37.33, -121.97], [37.40, -121.89]],
    url: '/sjc/',
    enterZoom: 3.8,
    enterRadiusKm: 24,
    cameraZoom: 5.2,
    accent: 'gold',
    accentHex: '#f2ce94',
    dashed: false,
    note: 'Airport miniature · Norman Y. Mineta International',
    aliases: ['sjc', 'san jose airport', 'mineta', 'airport'],
  },
  {
    id: 'bay-area',
    name: 'Bay Area',
    shortName: 'Bay Area',
    kind: 'exhibit',
    tier: 'region',
    center: [37.785, -122.315],
    bounds: [[37.31, -122.58], [38.22, -121.80]],
    url: null,
    enterZoom: 2.15,
    enterRadiusKm: 84,
    cameraZoom: 7.2,
    accent: 'mint',
    accentHex: '#8ed4c0',
    dashed: true,
    note: 'From the Golden Gate to San José',
    aliases: ['bay', 'bay area', 'sf bay area', 'silicon valley'],
  },
];

// Public statewide California cities & iconic natural landmarks (WGS84)
// a phone and a wide window each get their own best view of a place
const viewFor = (phone, desk) => (window.innerWidth < 760 ? phone : desk);
const REGIONAL_PLACES = [
  { name: 'Los Angeles', lat: 34.0510, lon: -118.2545, layer: 'cities', kind: 'city', priority: 1.1, zoom: 150, view: { zoom: window.innerWidth < 760 ? 210 : 150, at: [34.058, -118.2446], polar: 0.92, azimuth: -0.75 }, note: 'Southern California', aliases: ['la', 'los angeles'] },
  { name: 'San Diego', lat: 32.7157, lon: -117.1611, leftWide: window.innerWidth < 760, layer: 'cities', kind: 'city', priority: 1.2, zoom: 115, view: viewFor({ zoom: 190, at: [32.7306, -117.1449], polar: 0.86, azimuth: -0.75 }, { zoom: 115, at: [32.704, -117.176], polar: 0.85, azimuth: -0.75 }), note: 'Southern California', aliases: ['sd', 'san diego'] },
  { name: 'Fresno', lat: 36.7378, lon: -119.7871, layer: 'cities', kind: 'city', priority: 1.5, zoom: viewFor(12, 9), note: 'Central San Joaquin Valley', aliases: ['fresno'] },
  { name: 'Redding', lat: 40.5865, lon: -122.3917, layer: 'cities', kind: 'city', priority: 1.6, zoom: viewFor(12, 8.5), note: 'Upper Sacramento River · Shasta Cascade', aliases: ['redding'] },
  { name: 'Eureka', lat: 40.8021, lon: -124.1637, layer: 'cities', kind: 'city', priority: 1.7, zoom: 11, view: viewFor({ zoom: 12, at: [40.883, -123.988], polar: 0.6, azimuth: 0.24 }, { zoom: 9, at: [40.7349, -123.7489], polar: 0.6, azimuth: -0.3 }), note: 'Humboldt Bay · North Coast', aliases: ['eureka', 'humboldt', 'arcata'] },
  { name: 'Bakersfield', lat: 35.3733, lon: -119.0187, layer: 'cities', kind: 'city', priority: 1.9, zoom: 12, note: 'Southern San Joaquin Valley', aliases: ['bakersfield', 'kern'] },
  { name: 'Santa Barbara', lat: 34.4208, lon: -119.6982, layer: 'cities', kind: 'city', priority: 1.95, zoom: 11, note: 'South Central Coast', aliases: ['santa barbara', 'sb'] },
  { name: 'Monterey', lat: 36.6002, lon: -121.8947, layer: 'cities', kind: 'city', priority: 2.0, zoom: 11, view: viewFor({ zoom: 12, at: [36.9986, -121.5233], polar: 0.55, azimuth: -0.6 }, null), note: 'Central Coast', aliases: ['monterey', 'monterey bay', 'carmel'] },
  { name: 'Palm Springs', lat: 33.8303, lon: -116.5453, layer: 'cities', kind: 'city', priority: 2.0, zoom: 14, note: 'Coachella Valley · Colorado Desert', aliases: ['palm springs', 'coachella', 'indio'] },
  { name: 'San José', lat: 37.3382, lon: -121.8863, layer: 'cities', kind: 'city', priority: 2.3, zoom: 11.5, note: 'Santa Clara Valley · South Bay', aliases: ['san jose', 'sj', 'south bay'] },
  { name: 'Oakland', lat: 37.8044, lon: -122.2712, layer: 'cities', kind: 'city', priority: 2.1, zoom: 13.5, minZoom: 4.5, note: 'East Bay shoreline', aliases: ['oakland', 'east bay'] },
  { name: 'Berkeley', lat: 37.8715, lon: -122.2730, layer: 'cities', kind: 'city', priority: 2.2, zoom: 14.5, minZoom: 5.5, note: 'East Bay · University of California campus', aliases: ['berkeley', 'uc berkeley', 'campanile'] },
  { name: 'San Mateo', lat: 37.5630, lon: -122.3255, layer: 'cities', kind: 'city', priority: 2.4, zoom: 12.5, minZoom: 5.5, note: 'Mid-Peninsula shoreline', aliases: ['san mateo', 'peninsula'] },
  { name: 'Santa Rosa', lat: 38.4404, lon: -122.7141, layer: 'cities', kind: 'city', priority: 2.5, zoom: 12, view: viewFor({ zoom: 12, at: [38.8658, -122.4243], polar: 0.55, azimuth: -0.5 }, null), note: 'Sonoma County · North Bay', aliases: ['santa rosa', 'sonoma', 'north bay'] },
  { name: 'San Luis Obispo', lat: 35.2828, lon: -120.6596, layer: 'cities', kind: 'city', priority: 2.6, zoom: viewFor(11, 8.5), note: 'Central Coast', aliases: ['san luis obispo', 'slo'] },
  { name: 'Riverside', lat: 33.9806, lon: -117.3755, layer: 'cities', kind: 'city', priority: 2.7, zoom: 18, note: 'Inland Empire', aliases: ['riverside', 'inland empire'] },
  { name: 'Long Beach', lat: 33.768, lon: -118.192, layer: 'cities', kind: 'city', priority: 2.8, zoom: 14, minZoom: 5, note: 'Los Angeles County · San Pedro Bay', aliases: [] },
  { name: 'Stockton', lat: 37.9577, lon: -121.2908, layer: 'cities', kind: 'city', priority: 2.7, zoom: 12, note: 'San Joaquin Delta gateway', aliases: ['stockton'] },
  { name: 'Chico', lat: 39.7285, lon: -121.8375, layer: 'cities', kind: 'city', priority: 2.6, zoom: viewFor(12, 8.5), note: 'Northern Sacramento Valley', aliases: ['chico'] },
  { name: 'El Centro', lat: 32.7920, lon: -115.5631, layer: 'cities', kind: 'city', priority: 2.6, zoom: 13, view: viewFor({ zoom: 14, at: [33.1761, -115.6087], polar: 0.6, azimuth: 0.095 }, { zoom: 13, at: [33.0035, -115.5882], polar: 0.6, azimuth: 0.095 }), note: 'Imperial Valley', aliases: ['el centro', 'imperial valley'] },

  { name: 'Sierra Nevada', lat: 37.45, lon: -118.85, at: [38.05, -120.42], atPhone: [38.25, -120.073], textPhone: 'Sierra\nNevada', atValley: [37.12, -119.22], layer: 'landmarks', kind: 'landmark', subtype: 'range', priority: 1.7, zoom: 4, view: viewFor({ zoom: 4, at: [37.606, -119.827], polar: 0.6, azimuth: 0.5 }, { zoom: 4, at: [37.807, -119.728], polar: 0.6, azimuth: -0.8 }), note: '400-mile granite range along eastern California', aliases: ['sierra', 'sierra nevada', 'sierras'] },
  { name: 'Lake Tahoe', lat: 39.0968, lon: -120.0324, at: [39.09, -120.13], side: -1, gap: 7, under: [38.82, -119.96], layer: 'landmarks', kind: 'landmark', subtype: 'water', priority: 1.7, zoom: 12, view: viewFor({ zoom: 12, at: [39.273, -120.280], polar: 0.5, azimuth: 0.2 }, { zoom: 12, at: [39.2305, -120.2971], polar: 0.5, azimuth: 0.15 }), note: 'Northern Sierra crest', aliases: ['tahoe', 'lake tahoe'] },
  { name: 'Mount Shasta', lat: 41.4092, lon: -122.1949, side: 1, mark: true, layer: 'landmarks', kind: 'landmark', subtype: 'peak', priority: 1.8, zoom: 10, view: viewFor({ zoom: 11, at: [41.452, -122.189], polar: 0.6, azimuth: -0.1 }, { zoom: 10, at: [41.522, -122.181], polar: 0.6, azimuth: -0.1 }), note: '14,179 ft volcano · Cascade Range', aliases: ['mt shasta', 'mount shasta', 'shasta'] },
  { name: 'Mount Whitney', lat: 36.5786, lon: -118.2920, side: 1, mark: true, layer: 'landmarks', kind: 'landmark', subtype: 'peak', priority: 1.8, zoom: 8.5, view: viewFor({ zoom: 8, at: [36.687, -118.543], polar: 0.6, azimuth: 0.8 }, { zoom: 8.5, at: [36.766, -118.212], polar: 0.6, azimuth: -0.8 }), note: '14,505 ft · Highest summit in the contiguous U.S.', aliases: ['mt whitney', 'mount whitney', 'whitney'] },
  { name: 'Death Valley', lat: 36.2419, lon: -116.8258, text: 'Death\nValley', at: [36.46, -117.02], atPhone: [36.38, -117.42], layer: 'landmarks', kind: 'landmark', subtype: 'valley', priority: 1.8, zoom: 8, view: viewFor({ zoom: 8, at: [36.297, -117.174], polar: 0.6, azimuth: 0.5 }, { zoom: 8, at: [36.073, -117.508], polar: 0.6, azimuth: 0.4 }), note: 'Badwater Basin (-282 ft) · Eastern Mojave', aliases: ['death valley', 'badwater'] },
  { name: 'State Capitol', lat: 38.5766, lon: -121.4936, lift: 0.29, needsSac: true, layer: 'landmarks', kind: 'landmark', subtype: 'peak', priority: 2.2, zoom: 360, view: viewFor({ zoom: 360, at: [38.5804, -121.4886], polar: 0.93, azimuth: -0.82 }, { zoom: 360, at: [38.5791, -121.4908], polar: 0.93, azimuth: -0.82 }), minZoom: 20, note: 'Sacramento', aliases: ['capitol', 'state capitol'] },
  { name: 'Tower Bridge', lat: 38.5806, lon: -121.5085, lift: 0.31, needsSac: true, layer: 'landmarks', kind: 'landmark', subtype: 'peak', priority: 2.25, zoom: 360, view: viewFor({ zoom: 360, at: [38.5844, -121.5035], polar: 0.93, azimuth: -0.82 }, { zoom: 360, at: [38.5831, -121.5057], polar: 0.93, azimuth: -0.82 }), minZoom: 20, note: 'Downtown Sacramento', aliases: ['tower bridge'] },
  { name: 'City Hall', lat: 34.0537, lon: -118.243, lift: 0.33, needsLa: true, layer: 'landmarks', kind: 'landmark', subtype: 'peak', priority: 2.2, zoom: viewFor(300, 150), minZoom: 100, note: 'Los Angeles · 1928', aliases: ['la city hall', 'los angeles city hall'] },
  { name: 'U.S. Bank Tower', lat: 34.05106, lon: -118.25444, lift: 0.72, needsLa: true, layer: 'landmarks', kind: 'landmark', subtype: 'peak', priority: 2.18, zoom: viewFor(300, 150), minZoom: 90, note: 'Downtown Los Angeles', aliases: ['us bank tower', 'library tower'] },
  { name: 'Wilshire Grand', lat: 34.05015, lon: -118.25955, lift: 0.78, needsLa: true, layer: 'landmarks', kind: 'landmark', subtype: 'peak', priority: 2.3, zoom: viewFor(300, 150), minZoom: 130, note: 'Tallest tower in California', aliases: ['wilshire grand center'] },
  { name: 'Crypto.com Arena', lat: 34.043, lon: -118.2673, lift: 0.09, needsLa: true, layer: 'landmarks', kind: 'landmark', subtype: 'peak', priority: 2.25, zoom: viewFor(300, 150), minZoom: 90, note: 'Downtown Los Angeles', aliases: ['staples center', 'crypto arena'] },
  { name: 'Disney Hall', lat: 34.05543, lon: -118.24996, lift: 0.09, needsLa: true, layer: 'landmarks', kind: 'landmark', subtype: 'peak', priority: 2.35, zoom: viewFor(300, 150), minZoom: 150, note: 'Downtown Los Angeles', aliases: ['walt disney concert hall'] },
  { name: 'Dodger Stadium', lat: 34.0738, lon: -118.24, lift: 0.18, needsLa: true, layer: 'landmarks', kind: 'landmark', subtype: 'peak', priority: 2.2, zoom: 150, view: viewFor({ zoom: 340, at: [34.0842, -118.228], polar: 0.92, azimuth: -0.75 }, null), minZoom: 40, note: 'Elysian Park · Los Angeles', aliases: ['dodgers'] },
  { name: 'Hollywood Sign', lat: 34.13412, lon: -118.32167, lift: 0.45, needsLa: true, layer: 'landmarks', kind: 'landmark', subtype: 'peak', priority: 2.15, zoom: 150, view: viewFor({ zoom: 240, at: [34.1601, -118.3249], polar: 0.93, azimuth: 0.1 }, null), minZoom: 40, note: 'Mount Lee · Los Angeles', aliases: ['hollywood sign'] },
  { name: 'Griffith Observatory', lat: 34.11825, lon: -118.30036, lift: 0.08, needsLa: true, layer: 'landmarks', kind: 'landmark', subtype: 'peak', priority: 2.2, zoom: viewFor(300, 150), minZoom: 40, note: 'Los Angeles', aliases: ['observatory'] },
  { name: 'LA Memorial Coliseum', lat: 34.0139, lon: -118.2879, lift: 0.18, needsLa: true, layer: 'landmarks', kind: 'landmark', subtype: 'peak', priority: 2.3, zoom: viewFor(300, 150), minZoom: 90, note: 'Exposition Park · Los Angeles', aliases: ['coliseum'] },
  { name: 'Sacramento River', lat: 38.5480, lon: -121.5122, lift: 0.3, layer: 'landmarks', kind: 'landmark', subtype: 'water', priority: 2.3, zoom: 34, minZoom: 20, note: 'Downtown Sacramento', aliases: ['sacramento river'] },
  { name: 'American River', lat: 38.5906, lon: -121.4560, lift: 0.3, layer: 'landmarks', kind: 'landmark', subtype: 'water', priority: 2.3, zoom: 34, minZoom: 20, note: 'Joins the Sacramento just north of downtown', aliases: ['american river'] },
  { name: 'Yosemite', lat: 37.7456, lon: -119.5936, side: -1, mark: 'dot', layer: 'landmarks', kind: 'landmark', subtype: 'peak', priority: 1.9, zoom: 8.5, view: viewFor({ zoom: 8, at: [37.831, -119.759], polar: 0.6, azimuth: 0.8 }, { zoom: 8.5, at: [37.815, -119.558], polar: 0.6, azimuth: -0.8 }), note: 'Glacial valley · Central Sierra Nevada', aliases: ['yosemite', 'yosemite valley', 'half dome', 'tioga'] },
  { name: 'Big Sur', lat: 36.2704, lon: -121.8081, layer: 'landmarks', kind: 'landmark', subtype: 'range', priority: 2.1, zoom: 9, view: viewFor({ zoom: 10, at: [36.408, -121.680], polar: 0.62, azimuth: 0.6 }, { zoom: 9, at: [36.237, -121.454], polar: 0.62, azimuth: -0.3 }), note: 'Santa Lucia Range meeting the Pacific along CA-1', aliases: ['big sur', 'santa lucia'] },
  { name: 'Mojave Desert', lat: 35.01, lon: -115.95, layer: 'landmarks', kind: 'landmark', subtype: 'valley', priority: 2.0, zoom: 6, view: viewFor({ zoom: 6, at: [35.251, -116.292], polar: 0.6, azimuth: 0.5 }, { zoom: 6, at: [35.076, -116.315], polar: 0.6, azimuth: -0.4 }), note: 'Southeastern California', aliases: ['mojave', 'mojave desert'] },
  { name: 'Pacific Ocean', lat: 35.80, lon: -123.35, layer: 'landmarks', kind: 'landmark', subtype: 'water', priority: 2.2, zoom: 1.8, note: 'Off the Central Coast', aliases: ['pacific', 'pacific ocean', 'ocean'] },
  { name: 'Channel Islands', lat: 34.01, lon: -119.77, layer: 'landmarks', kind: 'landmark', subtype: 'water', priority: 2.3, zoom: 7, view: viewFor({ zoom: 7.5, at: [34.196, -119.842], polar: 0.6, azimuth: 0.3 }, { zoom: 7, at: [34.188, -119.654], polar: 0.6, azimuth: -0.3 }), note: 'Southern California Bight archipelago', aliases: ['channel islands', 'santa cruz island'] },
  { name: 'Catalina Island', lat: 33.387, lon: -118.416, ashore: [33.32, -118.42], layer: 'landmarks', kind: 'landmark', subtype: 'water', priority: 2.35, zoom: 22, view: viewFor({ zoom: 24, at: [33.422, -118.376], polar: 0.7, azimuth: -0.75 }, { zoom: 22, at: [33.419, -118.389], polar: 0.7, azimuth: -0.75 }), minZoom: 3, note: 'Channel Islands · off Los Angeles', aliases: ['catalina', 'santa catalina', 'avalon'] },
  { name: 'Central Valley', lat: 37.05, lon: -120.42, layer: 'landmarks', kind: 'landmark', subtype: 'valley', priority: 2.4, zoom: 3, view: viewFor({ zoom: 3.1, at: [37.233, -120.480], polar: 0.55, azimuth: 0.7 }, { zoom: 3, at: [36.795, -120.138], polar: 0.55, azimuth: -0.7 }), note: 'Sacramento & San Joaquin agricultural trough', aliases: ['central valley', 'san joaquin valley', 'sacramento valley'] },
  { name: 'Barstow', lat: 34.899, lon: -117.023, layer: 'cities', kind: 'city', priority: 2.65, zoom: 22, view: viewFor({ zoom: 16, at: [34.9534, -117.0102], polar: 0.6, azimuth: 0.1 }, { zoom: 22, at: [34.9082, -116.9953], polar: 0.6, azimuth: 0.1 }), minZoom: 3, note: 'Mojave Desert · I-15 and I-40', aliases: [] },
  { name: 'Mexico', lat: 32.36, lon: -115.95, side: 1, unlisted: true, layer: 'landmarks', kind: 'landmark', subtype: 'valley', priority: 2.8, zoom: 8, minZoom: 2.2, maxZoom: 20, note: 'Baja California', aliases: [] },      // only a quiet name south of the line
  { name: 'Salton Sea', lat: 33.32, lon: -115.84, at: [33.387, -115.88], wide: { at: [33.30, -115.68], side: 1, gap: window.innerWidth < 760 ? 14 : 8, below: 5 }, layer: 'landmarks', kind: 'landmark', subtype: 'water', priority: 2.5, zoom: 11, view: viewFor({ zoom: 9, at: [33.332, -115.810], polar: 0.6, azimuth: -1.1 }, { zoom: 11, at: [33.362, -115.854], polar: 0.6, azimuth: 0 }), note: 'Rift lake below sea level', aliases: ['salton sea', 'salton'] },
  { name: 'Lassen Peak', lat: 40.4882, lon: -121.5050, side: 1, mark: true, layer: 'landmarks', kind: 'landmark', subtype: 'peak', priority: 2.6, zoom: 8, view: viewFor({ zoom: 8, at: [40.683, -121.601], polar: 0.6, azimuth: 0.3 }, { zoom: 8, at: [40.668, -121.477], polar: 0.6, azimuth: -0.3 }), note: '10,457 ft volcanic dome · Southern Cascades', aliases: ['lassen', 'lassen peak', 'mt lassen'] },
  { name: 'Coast Ranges', lat: 39.35, lon: -123.15, layer: 'landmarks', kind: 'landmark', subtype: 'range', priority: 2.6, zoom: 4.2, view: viewFor({ zoom: 4.5, at: [39.524, -122.882], polar: 0.55, azimuth: 0.24 }, { zoom: 4.2, at: [39.232, -122.565], polar: 0.55, azimuth: -0.32 }), note: 'Northern California', aliases: ['coast ranges'] },
  { name: 'Transverse Ranges', lat: 34.36, lon: -117.75, at: [34.30, -117.85], layer: 'landmarks', kind: 'landmark', subtype: 'range', priority: 2.7, zoom: 3.1, maxZoom: 5, note: 'East–west San Gabriel & San Bernardino mountains', aliases: ['transverse ranges', 'san bernardino mountains'] },
  { name: 'San Gabriel Mountains', lat: 34.33, lon: -118.0, at: [34.33, -118.12], text: 'San Gabriel\nMountains', layer: 'landmarks', kind: 'landmark', subtype: 'range', priority: 2.7, zoom: 9, minZoom: 5, note: 'North of Los Angeles', aliases: ['san gabriel', 'san gabriels'] },
  // the places between the big names, once there is room: in order of importance, smaller, and each only where it stands clear
  { name: 'Santa Monica', lat: 34.0145, lon: -118.4935, minor: true, layer: 'cities', kind: 'city', priority: 2.9, zoom: 34, minZoom: 17, maxZoom: 140, note: 'Los Angeles County coast', aliases: [] },
  { name: 'Pasadena', lat: 34.1465, lon: -118.144, minor: true, layer: 'cities', kind: 'city', priority: 2.91, zoom: 34, minZoom: 17, maxZoom: 140, note: 'San Gabriel Valley', aliases: [] },
  { name: 'Anaheim', lat: 33.836, lon: -117.914, minor: true, layer: 'cities', kind: 'city', priority: 2.92, zoom: 30, minZoom: 17, maxZoom: 140, note: 'Orange County', aliases: ['orange county', 'disneyland'] },
  { name: 'Los Angeles Airport', text: 'LAX', lat: 33.9425, lon: -118.408, minor: true, layer: 'cities', kind: 'city', priority: 2.93, zoom: 40, minZoom: 22, maxZoom: 140, note: 'LAX', aliases: ['lax'] },
  { name: 'Hollywood', lat: 34.1015, lon: -118.326, minor: true, layer: 'cities', kind: 'city', priority: 2.94, zoom: 120, minZoom: 26, maxZoom: 140, note: 'Los Angeles', aliases: [] },
  { name: 'Burbank', lat: 34.181, lon: -118.308, minor: true, layer: 'cities', kind: 'city', priority: 2.95, zoom: 40, minZoom: 26, maxZoom: 140, note: 'San Fernando Valley', aliases: [] },
  { name: 'La Jolla', lat: 32.847, lon: -117.274, minor: true, layer: 'cities', kind: 'city', priority: 2.96, zoom: 45, minZoom: 17, maxZoom: 140, note: 'North of downtown San Diego', aliases: [] },
  { name: 'San Diego Airport', short: 'SAN', left: true, lat: 32.7336, lon: -117.1897, minor: true, layer: 'cities', kind: 'city', priority: 2.97, zoom: 60, view: viewFor({ zoom: 130, at: [32.7472, -117.1657], polar: 0.86, azimuth: -0.75 }, null), minZoom: 34, maxZoom: 140, note: 'SAN', aliases: ['san diego international airport'] },
  { name: 'Coronado', lat: 32.686, lon: -117.183, minor: true, layer: 'cities', kind: 'city', priority: 2.98, zoom: 80, minZoom: 24, maxZoom: 140, note: 'San Diego Bay', aliases: ['coronado island', 'hotel del coronado'] },
  { name: 'Tijuana', lat: 32.522, lon: -117.02, minor: true, layer: 'cities', kind: 'city', priority: 2.99, zoom: 40, minZoom: 24, maxZoom: 140, note: 'Baja California, Mexico', aliases: [] },
];

// Findable, not labelled: places people search for
const SEARCH_ONLY = [
  { name: 'Southern California', lat: 33.77, lon: -117.37, zoom: 7, presetKey: 'socal', note: 'Los Angeles, San Diego and the desert', aliases: ['socal'] },
  { name: 'Malibu', lat: 34.030, lon: -118.779, zoom: 12, note: 'Santa Monica Mountains coast', aliases: [] },
  { name: 'San Bernardino', lat: 34.108, lon: -117.290, zoom: 10, note: 'Inland Empire', aliases: [] },
  { name: 'Joshua Tree', lat: 33.881, lon: -115.901, zoom: 8, view: viewFor({ zoom: 8, at: [33.993, -115.944], polar: 0.6, azimuth: 0.3 }, { zoom: 8, at: [33.956, -115.913], polar: 0.6, azimuth: -0.3 }), note: 'National park · Mojave and Colorado deserts', aliases: ['joshua tree national park'] },
  { name: 'Santa Cruz', lat: 36.974, lon: -122.031, zoom: 11, note: 'North end of Monterey Bay', aliases: [] },
  { name: 'Napa', lat: 38.297, lon: -122.286, zoom: 11, note: 'Wine country north of San Francisco Bay', aliases: ['napa valley', 'wine country'] },
  { name: 'Mendocino', lat: 39.308, lon: -123.799, zoom: 11, view: viewFor({ zoom: 12, at: [39.394, -123.598], polar: 0.6, azimuth: 0.24 }, { zoom: 11, at: [39.246, -123.433], polar: 0.6, azimuth: -0.3 }), note: 'North Coast', aliases: [] },
  { name: 'Golden Gate Bridge', lat: 37.820, lon: -122.478, zoom: 24, note: 'San Francisco and Marin', aliases: ['golden gate'] },
  { name: 'Alcatraz', lat: 37.827, lon: -122.423, zoom: 26, note: 'San Francisco Bay', aliases: ['alcatraz island'] },
  { name: 'San Francisco Airport', lat: 37.619, lon: -122.375, zoom: 18, note: 'SFO', aliases: ['sfo'] },
];

// Searchable highway corridors (zero outbound requests)
const HIGHWAY_SEARCH_ENTRIES = [
  { id: 'hwy-i5', name: 'I-5', lat: 36.85, lon: -120.72, zoom: 1.65, note: 'Oregon border to San Diego', aliases: ['i-5', 'i5', 'interstate 5', '5'] },
  { id: 'hwy-us101', name: 'US-101', lat: 36.40, lon: -121.40, zoom: 1.85, note: 'Eureka through San Francisco to Los Angeles', aliases: ['us-101', 'us101', '101', 'highway 101'] },
  { id: 'hwy-i80', name: 'I-80', lat: 38.62, lon: -121.35, zoom: 2.65, note: 'San Francisco through Sacramento & Donner Pass to Nevada', aliases: ['i-80', 'i80', 'interstate 80', '80'] },
  { id: 'hwy-ca99', name: 'CA-99', lat: 36.95, lon: -119.95, zoom: 2.25, note: 'Central Valley spine (Red Bluff to Bakersfield)', aliases: ['ca-99', 'ca99', 'sr-99', '99', 'highway 99'] },
  { id: 'hwy-i10', name: 'I-10', lat: 33.85, lon: -116.50, zoom: 2.55, note: 'Santa Monica & Los Angeles through Palm Springs to Arizona', aliases: ['i-10', 'i10', 'interstate 10', '10'] },
  { id: 'hwy-i15', name: 'I-15', lat: 34.62, lon: -117.28, zoom: 2.45, note: 'San Diego through Cajon Pass & Barstow to Nevada', aliases: ['i-15', 'i15', 'interstate 15', '15'] },
  { id: 'hwy-ca1', name: 'CA-1', lat: 36.25, lon: -121.80, zoom: 2.65, note: 'Pacific Coast Highway · Mendocino, Big Sur & Malibu coast', aliases: ['ca-1', 'ca1', 'sr-1', 'pch', 'pacific coast highway', 'highway 1', '1'] },
  { id: 'hwy-i40', name: 'I-40', lat: 34.78, lon: -115.65, zoom: 2.65, note: 'Barstow across the Mojave Desert to Needles', aliases: ['i-40', 'i40', 'interstate 40', '40'] },
  { id: 'hwy-us395', name: 'US-395', lat: 37.35, lon: -118.42, zoom: 2.45, note: 'Eastern Sierra scenic corridor', aliases: ['us-395', 'us395', '395', 'highway 395'] },
  { id: 'hwy-i8', name: 'I-8', lat: 32.78, lon: -116.05, zoom: 2.85, note: 'San Diego across Imperial Valley to Arizona', aliases: ['i-8', 'i8', 'interstate 8', '8'] },
];

// Progressive Zoom-Dependent California Highway & Regional Road Corridors (verified public WGS84)
const ROAD_TIER_1 = [
  // I-5: Full state Oregon border -> Redding -> Sacramento -> Stockton -> Kettleman -> Grapevine -> LA -> San Diego
  [
    [42.00, -122.62], [41.73, -122.63], [41.31, -122.31], [40.59, -122.36], [40.18, -122.23],
    [39.52, -122.19], [38.94, -122.02], [38.68, -121.77], [38.58, -121.50], [38.13, -121.37],
    [37.96, -121.31], [37.74, -121.42], [37.06, -121.02], [36.22, -120.22], [35.72, -119.72],
    [35.03, -118.95], [34.83, -118.88], [34.43, -118.58], [34.05, -118.23], [33.83, -117.92],
    [33.50, -117.66], [33.19, -117.37], [32.72, -117.16], [32.54, -117.03],
  ],
  // US-101: Eureka -> Ukiah -> Santa Rosa -> SF -> San Jose -> Salinas -> SLO -> Santa Barbara -> LA
  [
    [41.99, -124.20], [41.20, -124.08], [40.80, -124.16], [40.10, -123.79], [39.42, -123.35],
    [39.15, -123.20], [38.61, -122.87], [38.44, -122.71], [38.23, -122.63], [37.97, -122.52],
    [37.82, -122.48], [37.77, -122.42], [37.56, -122.31], [37.35, -121.90], [37.01, -121.57],
    [36.68, -121.65], [36.21, -121.13], [35.63, -120.69], [35.28, -120.66], [34.95, -120.43],
    [34.47, -120.22], [34.42, -119.70], [34.27, -119.27], [34.17, -118.85], [34.06, -118.24],
  ],
  // I-80: SF -> Oakland -> Vallejo -> Davis -> Sacramento -> Auburn -> Truckee -> NV
  [
    [37.78, -122.41], [37.82, -122.30], [37.88, -122.31], [38.10, -122.24], [38.25, -122.04],
    [38.36, -121.98], [38.54, -121.74], [38.59, -121.49], [38.75, -121.28], [38.90, -121.07],
    [39.22, -120.73], [39.32, -120.33], [39.33, -120.18], [39.45, -120.00],
  ],
  // CA-99: Red Bluff -> Chico -> Yuba City -> Sacramento -> Stockton -> Modesto -> Fresno -> Bakersfield -> Wheeler Ridge
  [
    [40.17, -122.22], [39.73, -121.84], [39.36, -121.69], [39.14, -121.62], [38.75, -121.55],
    [38.57, -121.47], [38.41, -121.38], [38.13, -121.26], [37.96, -121.26], [37.64, -121.00],
    [37.32, -120.538], [37.30, -120.48], [36.96, -120.06], [36.74, -119.79], [36.21, -119.34], [35.77, -119.25], [35.60, -119.20],
    [35.37, -119.02], [35.01, -118.96],
  ],
  // I-10: Santa Monica / LA -> San Bernardino -> Banning -> Palm Springs / Indio -> Blythe / AZ
  [
    [34.01, -118.49], [34.04, -118.25], [34.07, -117.85], [34.07, -117.30], [33.93, -116.88],
    [33.89, -116.54], [33.72, -116.21], [33.683, -115.542], [33.71, -115.40], [33.61, -114.60],
  ],
  // I-15: San Diego -> Escondido -> Temecula -> Corona -> Cajon Pass -> Victorville -> Barstow -> Baker -> NV
  [
    [32.72, -117.12], [32.96, -117.11], [33.12, -117.09], [33.49, -117.15], [33.87, -117.56],
    [34.12, -117.50], [34.31, -117.45], [34.53, -117.31], [34.90, -117.02], [35.074, -116.408], [35.26, -116.07],
    [35.61, -115.39],
  ],
  // I-40: Barstow -> Ludlow -> Fenner -> Needles / AZ
  [
    [34.89, -117.01], [34.72, -116.16], [34.724, -115.652], [34.75, -115.63], [34.82, -115.17], [34.84, -114.61],
  ],
  // US-395: Alturas -> Susanville -> NV border -> Bridgeport -> Mono Lake -> Mammoth -> Bishop -> Lone Pine -> Ridgecrest -> Cajon/I-15
  [
    [41.99, -120.30], [41.49, -120.54], [40.42, -120.32], [39.77, -120.00], [38.68, -119.51],
    [38.25, -119.23], [37.96, -119.12], [37.65, -118.88], [37.376, -118.421], [37.36, -118.40], [36.80, -118.20],
    [36.60, -118.06], [36.02, -117.95], [35.64, -117.81], [34.99, -117.54], [34.42, -117.41],
  ],
  // I-8: San Diego -> Alpine -> Ocotillo -> El Centro -> Yuma / AZ
  [
    // its real line (OpenStreetMap, simplified), so it meets the same road painted into the Southern California ground
    [32.76, -117.21], [32.80, -117.00], [32.837, -116.88], [32.849, -116.80], [32.833, -116.64], [32.819, -116.56], [32.758, -116.48],
    [32.722, -116.40], [32.693, -116.32], [32.661, -116.24], [32.637, -116.16], [32.676, -116.08], [32.729, -116.04], [32.746, -115.92],
    [32.772, -115.77], [32.774, -115.56], [32.773, -115.34], [32.7695, -115.285], [32.7544, -115.229], [32.7288, -115.146],
    [32.7088, -115.083], [32.7081, -114.984], [32.7119, -114.929], [32.7341, -114.897], [32.7481, -114.872], [32.7596, -114.843], [32.7468, -114.747],
    [32.7437, -114.719], [32.7372, -114.654], [32.7293, -114.621],
  ],
];

const ROAD_TIER_2 = [
  // CA-1: Full Pacific Coast Highway (Mendocino -> SF -> Santa Cruz -> Big Sur -> Morro Bay -> Malibu -> Orange County)
  [
    [39.86, -123.72], [39.44, -123.80], [38.91, -123.69], [38.51, -123.24], [38.33, -123.04],
    [38.07, -122.81], [37.90, -122.64], [37.76, -122.50], [37.46, -122.44], [37.11, -122.30],
    [36.97, -122.03], [36.80, -121.79], [36.60, -121.89], [36.27, -121.81], [35.87, -121.45],
    [35.64, -121.18], [35.37, -120.85], [35.12, -120.62], [34.64, -120.46], [34.47, -120.22],
    [34.20, -119.19], [34.03, -118.78], [34.01, -118.49], [33.77, -118.18], [33.54, -117.78],
    [33.46, -117.70],
  ],
  // US-50: Sacramento -> Placerville -> South Lake Tahoe
  [[38.56, -121.48], [38.64, -121.21], [38.73, -120.80], [38.77, -120.38], [38.82, -120.03], [38.93, -119.98]],
  // CA-58: Bakersfield -> Tehachapi -> Mojave -> Kramer Junction -> Barstow
  [[35.36, -119.02], [35.13, -118.45], [35.05, -118.17], [34.99, -117.54], [34.90, -117.02]],
  // CA-14: Santa Clarita / LA -> Palmdale -> Lancaster -> Mojave -> US-395
  [[34.34, -118.50], [34.58, -118.12], [34.70, -118.14], [35.05, -118.17], [35.37, -117.99], [35.65, -117.83]],
  // CA-17: San Jose -> Los Gatos -> Santa Cruz
  [[37.33, -121.93], [37.22, -121.98], [37.13, -121.99], [37.05, -122.01], [36.98, -122.02]],
  // CA-152: Gilroy -> Pacheco Pass -> Los Banos -> Chowchilla / CA-99
  [[37.01, -121.57], [37.06, -121.22], [37.06, -120.85], [37.11, -120.26]],
  // CA-46: Cambria -> Paso Robles -> Cholame -> Lost Hills -> Famoso / CA-99
  [[35.56, -121.08], [35.63, -120.69], [35.72, -120.29], [35.62, -119.69], [35.60, -119.20]],
  // CA-299: Eureka / Arcata -> Weaverville -> Redding -> Burney -> Alturas
  [[40.88, -124.08], [40.94, -123.63], [40.73, -122.94], [40.59, -122.39], [40.88, -121.66], [41.49, -120.54]],
  // CA-120: Manteca -> Oakdale -> Groveland -> Yosemite / Tioga Pass -> Lee Vining
  [[37.80, -121.22], [37.77, -120.85], [37.84, -120.23], [37.80, -119.85], [37.88, -119.35], [37.91, -119.26], [37.96, -119.12]],
  // CA-41: Morro Bay -> Atascadero -> Kettleman City -> Fresno -> Oakhurst -> Yosemite's south entrance, then Wawona Road
  // to Yosemite Valley, where the road really ends (north of Fresno: OpenStreetMap, simplified to 1 km)
  [[35.37, -120.85], [35.49, -120.67], [35.99, -119.96], [36.32, -119.79], [36.74, -119.79], [36.892, -119.796], [37.021, -119.793],
    [37.124, -119.737], [37.260, -119.703], [37.290, -119.649], [37.321, -119.664], [37.377, -119.626], [37.416, -119.627], [37.444, -119.653],
    [37.524, -119.618], [37.563, -119.693], [37.636, -119.683], [37.659, -119.712], [37.716, -119.706], [37.727, -119.615], [37.746, -119.594]],
  // I-580: Marin -> Oakland -> Livermore -> Tracy -> I-5
  [[37.95, -122.49], [37.93, -122.36], [37.81, -122.26], [37.69, -122.08], [37.70, -121.93], [37.69, -121.77], [37.74, -121.54], [37.74, -121.32]],
  // I-680: Fairfield -> Benicia -> Walnut Creek -> Dublin -> Fremont -> San Jose
  [[38.24, -122.12], [38.05, -122.14], [37.90, -122.06], [37.70, -121.92], [37.54, -121.94], [37.34, -121.88]],
  // I-880: Oakland -> Hayward -> Fremont -> San Jose
  [[37.82, -122.29], [37.75, -122.21], [37.65, -122.11], [37.52, -121.98], [37.35, -121.91]],
];

const ROAD_TIER_3 = [
  // I-280: SF -> Daly City -> Woodside -> Cupertino -> San Jose
  [[37.77, -122.40], [37.71, -122.47], [37.57, -122.39], [37.43, -122.25], [37.33, -122.04], [37.32, -121.90]],
  // I-405: San Fernando / I-5 -> Sepulveda Pass -> West LA -> LAX -> Long Beach -> Irvine -> I-5
  [[34.30, -118.48], [34.16, -118.47], [34.05, -118.45], [33.94, -118.37], [33.83, -118.21], [33.76, -118.08], [33.68, -117.88], [33.64, -117.74]],
  // I-210: Sylmar / I-5 -> Pasadena -> Azusa -> Rancho Cucamonga -> San Bernardino -> Redlands
  [[34.31, -118.48], [34.21, -118.22], [34.15, -118.14], [34.13, -117.91], [34.12, -117.58], [34.13, -117.30], [34.06, -117.18]],
  // CA-91: Gardena -> Bellflower -> Anaheim -> Corona -> Riverside
  [[33.87, -118.29], [33.88, -118.12], [33.85, -117.91], [33.88, -117.57], [33.98, -117.37]],
  // CA-24: Oakland -> Caldecott -> Orinda -> Walnut Creek
  [[37.82, -122.27], [37.85, -122.22], [37.88, -122.18], [37.90, -122.07]],
  // CA-4: Hercules -> Martinez -> Concord -> Antioch -> Brentwood -> Stockton
  [[38.01, -122.27], [38.01, -122.13], [38.02, -121.98], [38.00, -121.81], [37.93, -121.69], [37.95, -121.31]],
  // CA-92: Half Moon Bay -> San Mateo Bridge -> Hayward
  [[37.46, -122.43], [37.55, -122.30], [37.59, -122.22], [37.63, -122.11]],
  // CA-84: San Gregorio -> Woodside -> Dumbarton Bridge -> Fremont -> Livermore
  [[37.33, -122.39], [37.44, -122.23], [37.50, -122.12], [37.56, -121.99], [37.65, -121.81]],
  // CA-160: Delta River Road (Antioch -> Rio Vista -> Walnut Grove -> Sacramento)
  [[38.02, -121.75], [38.15, -121.69], [38.16, -121.61], [38.24, -121.51], [38.38, -121.50], [38.55, -121.50]],
  // CA-74: San Juan Capistrano -> Lake Elsinore -> Hemet -> Palm Desert
  [[33.50, -117.66], [33.66, -117.33], [33.75, -116.97], [33.71, -116.65], [33.72, -116.38]],
  // CA-78: Oceanside -> Escondido -> Ramona -> Julian -> Ocotillo Wells -> Brawley
  [[33.19, -117.36], [33.14, -117.08], [33.04, -116.87], [33.08, -116.60], [33.14, -116.13], [32.98, -115.53]],
];

const HIGHWAY_SHIELDS = [
  { label: '5', interstate: true, lat: 39.65, lon: -122.20 },
  { label: '5', interstate: true, lat: 36.18, lon: -120.20 },
  { label: '5', interstate: true, lat: 33.42, lon: -117.61 },
  { label: '101', interstate: false, lat: 39.35, lon: -123.31 },
  { label: '101', interstate: false, lat: 35.75, lon: -120.72 },
  { label: '80', interstate: true, lat: 38.94, lon: -121.02 },
  { label: '99', interstate: false, lat: 37.32, lon: -120.538 },
  { label: '99', interstate: false, lat: 35.85, lon: -119.28 },
  { label: '10', interstate: true, lat: 33.683, lon: -115.542 },
  { label: '15', interstate: true, lat: 35.074, lon: -116.408 },
  { label: '40', interstate: true, lat: 34.724, lon: -115.652 },
  { label: '395', interstate: false, lat: 37.376, lon: -118.421 },
  { label: '8', interstate: true, lat: 32.738, lon: -115.98 },
  // Southern California close up, each on its real freeway (OpenStreetMap)
  { label: '10', interstate: true, lat: 33.9212, lon: -116.7484, minZoom: 4 },
  { label: '15', interstate: true, lat: 33.4005, lon: -117.1696, minZoom: 4 },
  { label: '405', interstate: true, lat: 33.6875, lon: -117.8991, minZoom: 4 },
  { label: '101', interstate: false, lat: 34.1490, lon: -118.6975, minZoom: 4 },
];

// Public Open-Meteo 24-point statewide California weather network
const WEATHER_STATIONS = [
  { id: 'eureka', short: 'Eureka', lat: 40.80, lon: -124.16, pin: true },
  { id: 'redding', short: 'Redding', lat: 40.59, lon: -122.39, pin: true },
  { id: 'mt-shasta', short: 'Mt Shasta', lat: 41.31, lon: -122.31, pin: false },
  { id: 'chico', short: 'Chico', lat: 39.73, lon: -121.84, pin: false },
  { id: 'tahoe', short: 'Tahoe', lat: 39.10, lon: -120.03, pin: true },
  { id: 'santa-rosa', short: 'Santa Rosa', lat: 38.44, lon: -122.71, pin: false },
  { id: 'sacramento', short: 'Sac', lat: 38.58, lon: -121.49, pin: true },
  { id: 'sf', short: 'SF', lat: 37.77, lon: -122.42, pin: true },
  { id: 'oakland', short: 'Oakland', lat: 37.80, lon: -122.27, pin: false },
  { id: 'san-jose', short: 'San José', lat: 37.34, lon: -121.89, pin: false },
  { id: 'monterey', short: 'Monterey', lat: 36.60, lon: -121.89, pin: true },
  { id: 'fresno', short: 'Fresno', lat: 36.74, lon: -119.79, pin: true },
  { id: 'yosemite', short: 'Yosemite', lat: 37.75, lon: -119.59, pin: false },
  { id: 'mammoth', short: 'Mammoth', lat: 37.65, lon: -118.97, pin: false },
  { id: 'bakersfield', short: 'Bakersfield', lat: 35.37, lon: -119.02, pin: true },
  { id: 'slo', short: 'SLO', lat: 35.28, lon: -120.66, pin: false },
  { id: 'santa-barbara', short: 'Santa Barbara', lat: 34.42, lon: -119.70, pin: true },
  { id: 'la', short: 'LA', lat: 34.05, lon: -118.24, pin: true },
  { id: 'riverside', short: 'Riverside', lat: 33.98, lon: -117.38, pin: false },
  { id: 'palm-springs', short: 'Palm Springs', lat: 33.83, lon: -116.55, pin: true },
  { id: 'barstow', short: 'Barstow', lat: 34.90, lon: -117.02, pin: false },
  { id: 'death-valley', short: 'Death Valley', lat: 36.46, lon: -116.87, pin: true },
  { id: 'san-diego', short: 'San Diego', lat: 32.72, lon: -117.16, pin: true },
  { id: 'el-centro', short: 'El Centro', lat: 32.79, lon: -115.56, pin: false },
];

const WEATHER_CACHE_KEY = 'cali_openmeteo_v1';
const WEATHER_TTL_MS = 10 * 60 * 1000;

const USE_PREV_OPENING = new URLSearchParams(location.search).get('opening') === 'prev';
const IS_NARROW = window.innerWidth < 640;
const REGION_PRESETS = {
  state: USE_PREV_OPENING
    ? { lat: 37.15, lon: -119.45, zoom: 1.0, polar: 0.36, azimuth: 0 }
    : (IS_NARROW
      ? { lat: 37.70, lon: -120.62, zoom: 1.34, polar: 0.44, azimuth: 0.60 }
      : { lat: 37.45, lon: -119.60, zoom: 1.31, polar: 0.72, azimuth: -0.34 }),
  norcal: IS_NARROW
    ? { lat: 39.20, lon: -121.84, zoom: 2.24, polar: 0.50, azimuth: 0.24 }
    : { lat: 39.55, lon: -121.20, zoom: 1.92, polar: 0.66, azimuth: -0.32 },
  bay: IS_NARROW
    ? { lat: 37.745, lon: -122.300, zoom: 17.8, polar: 0.72, azimuth: 0.62 }
    : { lat: 37.690, lon: -122.165, zoom: 14.8, polar: 0.82, azimuth: -0.30 },
  sacramento: IS_NARROW
    ? { lat: 38.5768, lon: -121.5000, zoom: 285.0, polar: 0.90, azimuth: -0.80 }
    : { lat: 38.5765, lon: -121.4965, zoom: 290.0, polar: 0.95, azimuth: -0.82 },
  valley: IS_NARROW
    ? { lat: 37.10, lon: -120.30, zoom: 3.6, polar: 0.44, azimuth: 0.50 }      // turned so the valley runs up the screen: Sacramento and the whole of Lake Tahoe at the top, Bakersfield above the buttons
    : { lat: 36.85, lon: -119.85, zoom: 2.40, polar: 0.48, azimuth: -0.14 },
  socal: IS_NARROW
    ? { lat: 33.735, lon: -117.55, zoom: 8.3, polar: 0.66, azimuth: 0.60 }        // the coast runs down the left side, Los Angeles at the top, San Diego above the buttons
    : { lat: 33.77, lon: -117.37, zoom: 7.15, polar: 0.73, azimuth: -0.75 },      // looking inland from the sea: Los Angeles on the left, San Diego on the right
};

// Focused geographic bounds per region chunk so labels outside the active chunk stay out of your way
const PHONE_WIDE_HIDE = new Set(['Chico', 'San Luis Obispo', 'El Centro']);
const DESK_WIDE_HIDE = new Set([...PHONE_WIDE_HIDE, 'Stockton', 'San José', 'Santa Rosa', 'Santa Barbara', 'Palm Springs']);
// the whole state names only a few natural features; the rest wait for a closer view
const PHONE_WIDE_NATURE = new Set(['Sierra Nevada', 'Death Valley', 'Mount Shasta', 'Salton Sea']);
const DESK_WIDE_NATURE = new Set([...PHONE_WIDE_NATURE, 'Salton Sea', 'Lake Tahoe', 'Mojave Desert']);
const CLOSER_NATURE = new Set(['Yosemite', 'Mount Whitney']);
const REGION_FOCUS_BOUNDS = {
  norcal: { minLat: 36.3, maxLat: 42.3, minLon: -125.0, maxLon: -118.4 },
  bay: { minLat: 37.15, maxLat: 38.45, minLon: -123.1, maxLon: -121.55 },
  sacramento: { minLat: 38.28, maxLat: 38.86, minLon: -121.86, maxLon: -121.08 },
  valley: { minLat: 34.8, maxLat: 39.4, minLon: -122.2, maxLon: -117.8 },
  socal: { minLat: 32.3, maxLat: 35.8, minLon: -121.1, maxLon: -114.0 },
};

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const smoothstep = (edge0, edge1, x) => {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

// Deterministic 2D value noise for organic cloud & marine-layer modulation
function hash2(ix, iy) {
  const n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function fbm2(x, y) {
  let val = 0;
  let amp = 0.52;
  let freq = 1;
  for (let o = 0; o < 3; o++) {
    const fx = x * freq;
    const fy = y * freq;
    const ix = Math.floor(fx);
    const iy = Math.floor(fy);
    const tx = fx - ix;
    const ty = fy - iy;
    const ux = tx * tx * (3 - 2 * tx);
    const uy = ty * ty * (3 - 2 * ty);
    const a = hash2(ix, iy);
    const b = hash2(ix + 1, iy);
    const c = hash2(ix, iy + 1);
    const d = hash2(ix + 1, iy + 1);
    const top = a + (b - a) * ux;
    const bot = c + (d - c) * ux;
    val += (top + (bot - top) * uy) * amp;
    freq *= 2.05;
    amp *= 0.48;
  }
  return val;
}

// --- Pacific Time & Astronomical Sun Position (36.8°N, 119.5°W) ---

function parsePreviewTime() {
  const raw = new URLSearchParams(location.search).get('time');
  if (!raw) return null;
  const clean = raw.trim().replace(':', '');
  if (!/^\d{3,4}$/.test(clean)) return null;
  const padded = clean.padStart(4, '0');
  const hour = Number(padded.slice(0, 2));
  const minute = Number(padded.slice(2, 4));
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
  return { hour, minute, label: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}` };
}

function getPacificClock(overrideTime) {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZoneName: 'short',
  });
  const parts = Object.fromEntries(fmt.formatToParts(now).map((p) => [p.type, p.value]));
  const year = Number(parts.year);
  const month = Number(parts.month);
  const day = Number(parts.day);
  let hour = Number(parts.hour) % 24;
  let minute = Number(parts.minute);
  const tzName = parts.timeZoneName || 'PST';
  const tzOffsetHours = tzName.includes('DT') ? -7 : -8;

  if (overrideTime) {
    hour = overrideTime.hour;
    minute = overrideTime.minute;
  }

  const startOfYear = Date.UTC(year, 0, 1);
  const currentDay = Date.UTC(year, month - 1, day);
  const dayOfYear = Math.floor((currentDay - startOfYear) / 86400000) + 1;

  const h12 = hour % 12 || 12;
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayTime = `${h12}:${String(minute).padStart(2, '0')} ${ampm} ${tzName}`;

  return { year, month, day, hour, minute, dayOfYear, tzOffsetHours, tzName, displayTime };
}

function computeSolarPosition(clock, latDeg, lonDeg) {
  const gamma = (2 * Math.PI / 365) * (clock.dayOfYear - 1 + (clock.hour - 12) / 24);
  const eqTime = 229.18 * (
    0.000075
    + 0.001868 * Math.cos(gamma)
    - 0.032077 * Math.sin(gamma)
    - 0.014615 * Math.cos(2 * gamma)
    - 0.040849 * Math.sin(2 * gamma)
  );
  const decl = 0.006918
    - 0.399912 * Math.cos(gamma)
    + 0.070257 * Math.sin(gamma)
    - 0.006758 * Math.cos(2 * gamma)
    + 0.000907 * Math.sin(2 * gamma)
    - 0.002697 * Math.cos(3 * gamma)
    + 0.00148 * Math.sin(3 * gamma);

  const timeOffset = eqTime + 4 * lonDeg - 60 * clock.tzOffsetHours;
  const tst = clock.hour * 60 + clock.minute + timeOffset;
  const haDeg = tst / 4 - 180;
  const ha = haDeg * DEG;
  const lat = latDeg * DEG;

  const cosZenith = Math.max(-1, Math.min(1,
    Math.sin(lat) * Math.sin(decl) + Math.cos(lat) * Math.cos(decl) * Math.cos(ha)
  ));
  const zenith = Math.acos(cosZenith);
  const alt = Math.PI / 2 - zenith;
  const altDeg = alt / DEG;

  const denom = Math.cos(lat) * Math.sin(zenith);
  let azDeg = 180;
  if (Math.abs(denom) > 1e-6) {
    const cosAz = Math.max(-1, Math.min(1,
      (Math.sin(decl) - Math.sin(lat) * cosZenith) / denom
    ));
    azDeg = Math.acos(cosAz) / DEG;
    if (haDeg > 0) azDeg = 360 - azDeg;
  }

  return { alt, altDeg, az: azDeg * DEG, azDeg };
}

function compassDirection(azDeg) {
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return dirs[Math.round(((azDeg % 360) + 360) % 360 / 22.5) % 16];
}

// --- UI Helpers ---

function updateLayersCount(layerState) {
  const active = Object.values(layerState).filter(Boolean).length;
  layersCountEl.textContent = `${active} on`;
}

function setWeatherBadge(text, state = 'ok') {
  weatherBadge.textContent = '';
  weatherBadge.dataset.state = state;
  const dot = document.createElement('span');
  dot.className = 'sf-wx-dot';
  dot.setAttribute('aria-hidden', 'true');
  const label = document.createElement('span');
  label.textContent = text;
  weatherBadge.append(dot, label);
  weatherBadge.hidden = false;
  if (headerEl) {
    weatherBadge.style.top = `${Math.round(headerEl.getBoundingClientRect().bottom + (window.innerWidth < 760 ? 5 : 8))}px`;
  }
}

function showSearchToast(title, detail, linkUrl, linkLabel) {
  searchFeedback.textContent = '';
  const text = document.createElement('span');
  text.textContent = detail ? `${title} · ${detail}` : title;
  searchFeedback.append(text);

  if (linkUrl) {
    const a = document.createElement('a');
    a.className = 'sf-toast-link';
    a.href = linkUrl;
    a.textContent = `${linkLabel || 'Open'} →`;
    searchFeedback.append(a);
  }

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'sf-toast-close';
  close.setAttribute('aria-label', 'Dismiss message');
  close.textContent = '×';
  close.onclick = () => { searchFeedback.hidden = true; };
  searchFeedback.append(close);

  searchFeedback.hidden = false;
  if (headerEl) {
    searchFeedback.style.top = `${Math.round(headerEl.getBoundingClientRect().bottom + 8)}px`;
  }
}

// --- Main Viewer ---

const previewTime = parsePreviewTime();
if (previewTime) {
  modePillEl.textContent = `Preview · ${previewTime.label}`;
  modePillEl.dataset.previewTime = 'true';
}

// the weather line keeps its place under the bar when the information panel opens or closes
new ResizeObserver(() => {
  weatherBadge.style.top = `${Math.round(headerEl.getBoundingClientRect().bottom + (window.innerWidth < 760 ? 5 : 8))}px`;
}).observe(headerEl);

// Info toggle works even if WebGL is unavailable
infoToggle.addEventListener('click', () => {
  const open = detailsEl.hidden;
  detailsEl.hidden = !open;
  infoToggle.setAttribute('aria-expanded', String(open));
  if (open) {
    layersDetails.open = false;
    movePanel.hidden = true;
    moveToggle.setAttribute('aria-expanded', 'false');
  }
});

layersDetails.addEventListener('toggle', () => {
  if (!layersDetails.open) return;
  detailsEl.hidden = true;
  infoToggle.setAttribute('aria-expanded', 'false');
  movePanel.hidden = true;
  moveToggle.setAttribute('aria-expanded', 'false');
});

const scene = new T.Scene();
const camera = new T.OrthographicCamera(-1, 1, 1, -1, 5, 5500);

let renderer;
let controls;
let laStands = false;      // true once the Los Angeles close-up is built

try {
  renderer = new T.WebGLRenderer({ stencil: true, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.8));
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;

  const canvas = renderer.domElement;
  canvas.setAttribute('aria-label', 'Interactive 3D California terrain');
  canvas.tabIndex = 0;
  stage.append(canvas);

  controls = new OrbitControls(camera, canvas);
  controls.mouseButtons = { LEFT: T.MOUSE.PAN, MIDDLE: T.MOUSE.DOLLY, RIGHT: T.MOUSE.ROTATE };
  controls.touches = { ONE: T.TOUCH.PAN, TWO: T.TOUCH.DOLLY_ROTATE };
  canvas.addEventListener('lm:touchzoom', event => {
    event.preventDefault();
    const previous = controls.zoomToCursor;
    controls.zoomToCursor = true;
    try {
      canvas.dispatchEvent(new WheelEvent('wheel', { ...event.detail, cancelable: true }));
    } finally {
      controls.zoomToCursor = previous;
    }
  });
  controls.enableDamping = !reducedMotion.matches;
  controls.dampingFactor = 0.08;
  controls.minZoom = 0.62;
  controls.maxZoom = 240.0;
  controls.minPolarAngle = 0.02;
  controls.maxPolarAngle = 1.24;
  controls.listenToKeyEvents(canvas);

  const [res, land, ground, stateLine] = await Promise.all([
    fetch('./height-dec25.bin?v=pass32-dec25'),
    new T.TextureLoader().loadAsync('./land-coast-dec22b.webp?v=pass32-dec25'),
    loadGroundHeights(FRAME.elevScale),
    // the real inland border, Oregon to Mexico, in hundredths of a page unit (tools/cali/bake_state_edge.py)
    fetch('./state-line.json?v=pass32-dec25').then((r) => (r.ok ? r.json() : [])).catch(() => []),
  ]);
  if (!res.ok) throw new Error('Failed to fetch height.bin');
  const height = new Int16Array(await res.arrayBuffer());
  if (height.length !== FRAME.w * FRAME.h) throw new Error('Unexpected height.bin dimensions');
  // The survey has pits up to 230 m deep in the north end of Lake Tahoe, which shaded its water in patches: nothing there lies below the lake's own 1,898 m
  for (let j = 183; j <= 221; j++) for (let i = 227; i <= 234; i++) { const k = j * FRAME.w + i; if (height[k] > -32768 && height[k] < 1898) height[k] = 1898; }

  land.flipY = false;
  land.colorSpace = T.SRGBColorSpace;
  land.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  land.needsUpdate = true;

  const readCell = (ix, iz) => height[
    Math.min(FRAME.h - 1, Math.max(0, iz)) * FRAME.w + Math.min(FRAME.w - 1, Math.max(0, ix))
  ];

  const coarseElev = (wx, wz) => {
    const gx = (wx - FRAME.x) / FRAME.step;
    const gz = (wz - FRAME.z) / FRAME.step;
    const x0 = Math.max(0, Math.min(FRAME.w - 1, Math.floor(gx)));
    const z0 = Math.max(0, Math.min(FRAME.h - 1, Math.floor(gz)));
    const x1 = Math.min(FRAME.w - 1, x0 + 1);
    const z1 = Math.min(FRAME.h - 1, z0 + 1);
    const tx = Math.max(0, Math.min(1, gx - x0));
    const tz = Math.max(0, Math.min(1, gz - z0));
    const v00 = readCell(x0, z0);
    const v10 = readCell(x1, z0);
    const v01 = readCell(x0, z1);
    const v11 = readCell(x1, z1);
    const h00 = v00 === -32768 ? 0 : v00;
    const h10 = v10 === -32768 ? 0 : v10;
    const h01 = v01 === -32768 ? 0 : v01;
    const h11 = v11 === -32768 ? 0 : v11;
    const top = h00 + (h10 - h00) * tx;
    const bot = h01 + (h11 - h01) * tx;
    return Math.max(-0.7, (top + (bot - top) * tz) * FRAME.elevScale);
  };
  // Northern California reads from the finer ground sheet, blending into the statewide grid at its edges
  const norcalElev = ground ? (wx, wz) => {
    const f = ground.inside(wx, wz);
    if (f <= 0) return coarseElev(wx, wz);
    const g = ground.at(wx, wz);
    return f >= 1 ? g : g * f + coarseElev(wx, wz) * (1 - f);
  } : coarseElev;
  const groundClip = makeGroundClip(ground);
  // Southern California has its own sheet, fetched only when someone goes there
  const socalGround = createSocalGround({
    scene, baseElev: norcalElev, elevScale: FRAME.elevScale, land, frame: FRAME, isPhone: IS_NARROW, dusk: windowNight, latLonToWorld,
    maxAnisotropy: Math.min(renderer.capabilities.getMaxAnisotropy(), 8), onDirty: () => { dirty = true; },
    warm: async (mesh, maps) => {
      mesh.visible = true; await renderer.compileAsync(mesh, camera, scene); mesh.visible = false;
      for (const t of maps) { await new Promise((q) => { requestAnimationFrame(() => setTimeout(q, 0)); setTimeout(q, 80); }); renderer.initTexture(t); }
    },
    onReady: (towers) => {
      const fresh = statewideCities?.settle(norcalElev, sampleElev, socalGround.inside, towers) || [];
      Promise.all(fresh.map((m) => renderer.compileAsync(m, camera, scene))).catch(() => {}).then(() => { for (const m of fresh) { m.visible = true; m.userData.ready?.(); } dirty = true; });
      for (const pin of [...pinItems, ...shieldItems]) {
        if (socalGround.inside(pin.pos.x, pin.pos.z) <= 0) continue;
        pin.pos.y += sampleElev(pin.pos.x, pin.pos.z) - norcalElev(pin.pos.x, pin.pos.z); pin.ground = null;
      }
    },
    // the Los Angeles close-up has finer hills: its landmarks' names settle onto them
    onClose: ({ ground: g, box: b }) => { laStands = true; for (const pin of pinItems) if (pin.pos.x > b.x0 && pin.pos.x < b.x1 && pin.pos.z > b.z0 && pin.pos.z < b.z1) { pin.pos.y += g(pin.pos.x, pin.pos.z) - sampleElev(pin.pos.x, pin.pos.z); pin.ground = null; } },
  });
  const sampleElev = socalGround.elev;
  let groundSheet = null;

  // --- Exact Pacific Ocean Flood-Fill Mask (keeps Oregon/Nevada/Arizona/Mexico dark mat board!) ---
  const totalCells = FRAME.w * FRAME.h;
  const isPacific = new Uint8Array(totalCells);
  {
    const queue = new Int32Array(totalCells);
    let head = 0;
    let tail = 0;
    const canFlood = (x, y) => {
      if (x < 0 || x >= FRAME.w || y < 0 || y >= FRAME.h) return false;
      const idx = y * FRAME.w + x;
      if (isPacific[idx] || height[idx] !== -32768) return false;
      // Seal Oregon land continuation north of 42°N and Baja/Mexico land south of San Diego
      if (y <= 14 && x >= 17) return false;
      if (y >= 603 && x >= 375) return false;
      return true;
    };
    if (canFlood(0, 300)) {
      isPacific[300 * FRAME.w] = 1;
      queue[tail++] = 300 * FRAME.w;
    }
    while (head < tail) {
      const cur = queue[head++];
      const cx = cur % FRAME.w;
      const cy = (cur / FRAME.w) | 0;
      if (canFlood(cx + 1, cy)) { const ni = cur + 1; isPacific[ni] = 1; queue[tail++] = ni; }
      if (canFlood(cx - 1, cy)) { const ni = cur - 1; isPacific[ni] = 1; queue[tail++] = ni; }
      if (canFlood(cx, cy + 1)) { const ni = cur + FRAME.w; isPacific[ni] = 1; queue[tail++] = ni; }
      if (canFlood(cx, cy - 1)) { const ni = cur - FRAME.w; isPacific[ni] = 1; queue[tail++] = ni; }
    }
  }

  // --- Water cells read from the land picture's own shoreline (its alpha): the Bay and inlets count as water ---
  const waterCell = new Uint8Array(totalCells);
  {
    const wc = document.createElement('canvas');
    wc.width = FRAME.w; wc.height = FRAME.h;
    const wctx = wc.getContext('2d', { willReadFrequently: true });
    wctx.drawImage(land.image, 0, 0, FRAME.texW / FRAME.step, FRAME.texH / FRAME.step);
    const wa = wctx.getImageData(0, 0, FRAME.w, FRAME.h).data;
    for (let k = 0; k < totalCells; k++) {
      waterCell[k] = (isPacific[k] || (height[k] !== -32768 && wa[k * 4 + 3] < 96)) ? 1 : 0;
    }
  }
  // where the sea sheet is painted: water, and land within a few cells of it (hidden under the land, so the
  // shoreline can be cut per pixel), but never under land that touches the mat board beyond the state line
  const seaSheet = new Uint8Array(totalCells);
  {
    let cur = Uint8Array.from(waterCell);
    for (let pass = 0; pass < 4; pass++) {
      const nxt = Uint8Array.from(cur);
      for (let y = 1; y < FRAME.h - 1; y++) for (let x = 1; x < FRAME.w - 1; x++) {
        const k = y * FRAME.w + x;
        if (!cur[k] && height[k] !== -32768 && (cur[k - 1] || cur[k + 1] || cur[k - FRAME.w] || cur[k + FRAME.w])) nxt[k] = 1;
      }
      cur = nxt;
    }
    for (let y = 1; y < FRAME.h - 1; y++) for (let x = 1; x < FRAME.w - 1; x++) {
      const k = y * FRAME.w + x;
      if (!cur[k]) continue;
      let edge = false;
      for (let dy = -1; dy <= 1 && !edge; dy++) for (let dx = -1; dx <= 1; dx++) {
        const n = k + dy * FRAME.w + dx;
        if (height[n] === -32768 && !isPacific[n]) { edge = true; break; }
      }
      seaSheet[k] = edge && !waterCell[k] ? 0 : 1;
    }
    for (let k = 0; k < totalCells; k++) if (isPacific[k]) seaSheet[k] = 1;
  }

  // --- Smooth Coastal Distance Field (Chamfer transform) ---
  const distToLand = new Float32Array(totalCells);
  for (let k = 0; k < totalCells; k++) {
    distToLand[k] = (height[k] === -32768 || waterCell[k]) ? 999 : 0;
  }
  const relaxChamfer = (idx, nIdx, stepCost) => {
    const cand = distToLand[nIdx] + stepCost;
    if (cand < distToLand[idx]) distToLand[idx] = cand;
  };
  for (let y = 0; y < FRAME.h; y++) {
    const rowOff = y * FRAME.w;
    for (let x = 0; x < FRAME.w; x++) {
      const idx = rowOff + x;
      if (distToLand[idx] === 0) continue;
      if (x > 0) relaxChamfer(idx, idx - 1, 1);
      if (y > 0) {
        relaxChamfer(idx, idx - FRAME.w, 1);
        if (x > 0) relaxChamfer(idx, idx - FRAME.w - 1, 1.414);
        if (x + 1 < FRAME.w) relaxChamfer(idx, idx - FRAME.w + 1, 1.414);
      }
    }
  }
  for (let y = FRAME.h - 1; y >= 0; y--) {
    const rowOff = y * FRAME.w;
    for (let x = FRAME.w - 1; x >= 0; x--) {
      const idx = rowOff + x;
      if (distToLand[idx] === 0) continue;
      if (x + 1 < FRAME.w) relaxChamfer(idx, idx + 1, 1);
      if (y + 1 < FRAME.h) {
        relaxChamfer(idx, idx + FRAME.w, 1);
        if (x + 1 < FRAME.w) relaxChamfer(idx, idx + FRAME.w + 1, 1.414);
        if (x > 0) relaxChamfer(idx, idx + FRAME.w - 1, 1.414);
      }
    }
  }

  // Offshore, the distance is averaged with its surroundings, so the glow round each island runs into the coast's without a dark seam
  {
    const R = 7, W = FRAME.w, H = FRAME.h;
    let a = Float32Array.from(distToLand);
    for (const [n, m, s, t] of [[H, W, W, 1], [W, H, 1, W], [H, W, W, 1], [W, H, 1, W]]) {
      const b = new Float32Array(totalCells);
      for (let j = 0; j < n; j++) {
        const at = (i) => a[j * s + Math.max(0, Math.min(m - 1, i)) * t];
        let sum = 0;
        for (let i = -R; i <= R; i++) sum += at(i);
        for (let i = 0; i < m; i++) { b[j * s + i * t] = sum / (2 * R + 1); sum += at(i + R + 1) - at(i - R); }
      }
      a = b;
    }
    for (let k = 0; k < totalCells; k++) distToLand[k] += (a[k] - distToLand[k]) * smoothstep(3, 16, distToLand[k]);
  }

  // Adaptive resolution: full stride=1 on desktop for razor-smooth coastlines, stride=2 on phones/light devices
  const lowPowerDevice = window.innerWidth < 820 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
  const stride = lowPowerDevice ? 2 : 1;
  const cols = Math.ceil(FRAME.w / stride);
  const rows = Math.ceil(FRAME.h / stride);
  const ids = new Int32Array(cols * rows).fill(-1);
  const cellKind = new Uint8Array(cols * rows); // 0 = inland empty, 1 = land, 2 = tucked Pacific coastal fringe, 3 = just past the inland state line

  // The land runs a little past the state line (heights carried over from the nearest land), so the picture's own
  // per-pixel cut along the real border decides the edge, not the 1.75 km grid.
  const reach = Int16Array.from(height);
  const pastLine = new Uint8Array(totalCells);
  for (let pass = 0; pass < 2 * stride; pass++) {
    const add = [];
    for (let y = 0; y < FRAME.h; y++) for (let x = 0; x < FRAME.w; x++) {
      const k = y * FRAME.w + x;
      if (reach[k] !== -32768 || isPacific[k]) continue;
      let sum = 0, cnt = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= FRAME.w || ny >= FRAME.h) continue;
        const v = reach[ny * FRAME.w + nx];
        if (v !== -32768) { sum += v; cnt++; }
      }
      if (cnt) add.push(k, Math.round(sum / cnt));
    }
    for (let q = 0; q < add.length; q += 2) { reach[add[q]] = add[q + 1]; pastLine[add[q]] = 1; }
  }

  const verts = [];
  const uvs = [];
  const colors = [];
  const normals = [];
  const cells = [];

  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;

  // High-resolution central-difference surface normal from full 541x618 heightfield
  const computeTerrainNormal = (gx, gz, centerRaw) => {
    const readClamped = (ix, iz) => {
      const v = readCell(ix, iz);
      return v === -32768 ? centerRaw : v;
    };
    const hL = readClamped(gx - 1, gz);
    const hR = readClamped(gx + 1, gz);
    const hU = readClamped(gx, gz - 1);
    const hD = readClamped(gx, gz + 1);
    const reliefGain = 1.52;
    const dhdx = ((hR - hL) * FRAME.elevScale * reliefGain) / (2 * FRAME.step);
    const dhdz = ((hD - hU) * FRAME.elevScale * reliefGain) / (2 * FRAME.step);
    const invLen = 1 / Math.hypot(dhdx, 1, dhdz);
    return [-dhdx * invLen, invLen, -dhdz * invLen];
  };

  const KX_INV = 1 / (111.32 * Math.cos(37.2 * DEG));
  const KY_INV = 1 / 110.57;

  // Pass 1: Classify California land cells & 1-cell tucked Pacific coastal fringe
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const gx = Math.min(FRAME.w - 1, i * stride);
      const gz = Math.min(FRAME.h - 1, j * stride);
      const raw = reach[gz * FRAME.w + gx];
      const gridIdx = j * cols + i;

      if (raw !== -32768) {
        const past = pastLine[gz * FRAME.w + gx];
        cellKind[gridIdx] = past ? 3 : 1;
        const wx = FRAME.x + gx * FRAME.step;
        // Keep below-sea-level basins (Death Valley / Salton Trough) visibly recessed without dipping under the ocean plane (-0.82)
        const wy = Math.max(-0.58, raw * FRAME.elevScale);
        const wz = FRAME.z + gz * FRAME.step;
        if (!past && wx < minX) minX = wx;
        if (!past && wx > maxX) maxX = wx;
        if (!past && wz < minZ) minZ = wz;
        if (!past && wz > maxZ) maxZ = wz;

        ids[gridIdx] = verts.length / 3;
        verts.push(wx, wy, wz);
        uvs.push((gx * FRAME.step) / FRAME.texW, (gz * FRAME.step) / FRAME.texH);

        // Distinct California regional biome shading: Central Valley alluvial warmth, Sierra granite & snow,
        // Mojave/Colorado sandstone deserts, and cool redwood/coastal mountain forests.
        const lat = 37.2 - wz * KY_INV;
        const lon = -119.4 + wx * KX_INV;
        const [nx, ny, nz] = computeTerrainNormal(gx, gz, raw);
        const slope = 1 - ny;

        // 1. Central Valley alluvial basin (warm sunlit golden-wheat / fertile lowland contrast)
        const valleyCenterLon = -121.75 + (40.0 - lat) * 0.62;
        const inValleySpan = smoothstep(34.9, 35.4, lat) * (1 - smoothstep(39.9, 40.5, lat));
        const valleyWidth = 1 - smoothstep(0.45, 0.95, Math.abs(lon - valleyCenterLon));
        const valleyMask = inValleySpan * valleyWidth * (1 - smoothstep(130, 290, raw));

        // 2. Southern & Eastern Deserts (Mojave, Death Valley, Colorado Desert — sun-baked ochre/sandstone)
        const eastOfDivide = smoothstep(-118.2 + (36.8 - lat) * 0.42, -117.1 + (36.8 - lat) * 0.42, lon);
        const desertSouth = 1 - smoothstep(35.8, 37.1, lat);
        const desertMask = Math.min(1, desertSouth * eastOfDivide * (1 - smoothstep(1350, 2150, raw)));
        const saltFlat = desertMask * (1 - smoothstep(-20, 95, raw)) * smoothstep(35.6, 36.2, lat);

        // 3. Sierra Nevada & Cascade alpine granite + bright snowcaps
        const granite = smoothstep(1350, 2450, raw) * smoothstep(35.2, 36.2, lat);
        const snow = smoothstep(2350, 3450, raw);

        // 4. Cool coastal forest & redwood mountain depth (North/Central Coast Ranges & mid-Sierra conifer belt)
        const forestBand = smoothstep(36.0, 38.6, lat) * smoothstep(260, 720, raw) * (1 - smoothstep(1750, 2450, raw));

        let r = 1.0;
        let g = 1.0;
        let b = 1.0;

        // Light touches only: fields, desert, snow and lakes are painted in the picture (tools/cali/bake_state_ground.py)
        r += valleyMask * 0.03;
        g += valleyMask * 0.02;
        b -= valleyMask * 0.02;

        // Apply Mojave / Colorado Desert terracotta-sandstone warmth + pale Death Valley salt basins
        r += desertMask * 0.07 + saltFlat * 0.04;
        g += desertMask * 0.02 + saltFlat * 0.04;
        b -= desertMask * 0.05 - saltFlat * 0.05;

        // Apply deep coastal/Sierra conifer contrast
        r -= forestBand * 0.08;
        g += forestBand * 0.02;
        b -= forestBand * 0.04;

        // Apply Sierra granite & high-elevation snowcap lift + crisp slope rock highlight
        r += granite * 0.06 + snow * 0.08 + slope * 0.12;
        g += granite * 0.07 + snow * 0.09 + slope * 0.10;
        b += granite * 0.11 + snow * 0.11 + slope * 0.08;

        colors.push(r, g, b);
        normals.push(nx, ny, nz);
      } else if (isPacific[gz * FRAME.w + gx]) {
        // Check if this Pacific cell immediately borders coastal land
        let nearGx = gx;
        let nearGz = gz;
        let bestDist = 99;
        let foundLand = false;
        for (let dz = -1; dz <= 1; dz++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (!dx && !dz) continue;
            const ngx = Math.min(FRAME.w - 1, Math.max(0, (i + dx) * stride));
            const ngz = Math.min(FRAME.h - 1, Math.max(0, (j + dz) * stride));
            if (readCell(ngx, ngz) !== -32768) {
              foundLand = true;
              const d = dx * dx + dz * dz;
              if (d < bestDist) {
                bestDist = d;
                nearGx = ngx;
                nearGz = ngz;
              }
            }
          }
        }
        if (foundLand) {
          cellKind[gridIdx] = 2;
          const wx = FRAME.x + gx * FRAME.step;
          const wz = FRAME.z + gz * FRAME.step;
          ids[gridIdx] = verts.length / 3;
          // Tuck fringe cleanly below the ocean plane (-0.92) for a silky coastline intersection
          verts.push(wx, 0.0, wz);
          uvs.push((gx * FRAME.step) / FRAME.texW, (gz * FRAME.step) / FRAME.texH);
          colors.push(-1, nearGx, nearGz);
          normals.push(0, 1, 0);
        }
      }
    }
  }

  // Pass 2: 2-pass tangential Laplacian smoothing on Pacific coastal boundary vertices
  const coastalBoundaryVerts = [];
  for (let j = 1; j < rows - 1; j++) {
    for (let i = 1; i < cols - 1; i++) {
      const idx = j * cols + i;
      if (cellKind[idx] !== 1) continue;
      const hasFringe = cellKind[idx - 1] === 2
        || cellKind[idx + 1] === 2
        || cellKind[idx - cols] === 2
        || cellKind[idx + cols] === 2;
      if (!hasFringe) continue;
      const vid = ids[idx];
      if (verts[vid * 3 + 1] <= 1.25) {
        coastalBoundaryVerts.push([i, j, vid]);
      }
    }
  }
  // fringe vertices take the tint of their nearest land vertex (marked above with -1, gx, gz)
  for (let k = 0; k < colors.length; k += 3) {
    if (colors[k] !== -1) continue;
    const lv = ids[Math.round(colors[k + 2] / stride) * cols + Math.round(colors[k + 1] / stride)];
    if (lv >= 0 && colors[lv * 3] !== -1) { colors[k] = colors[lv * 3]; colors[k + 1] = colors[lv * 3 + 1]; colors[k + 2] = colors[lv * 3 + 2]; }
    else { colors[k] = 0.9; colors[k + 1] = 0.9; colors[k + 2] = 0.86; }
  }
  // (the old sideways smoothing of shore vertices is off: the shoreline is now cut per pixel by the picture)
  for (let pass = 0; pass < 0; pass++) {
    const nextPos = [];
    for (const [i, j, vid] of coastalBoundaryVerts) {
      let sx = verts[vid * 3] * 2;
      let sz = verts[vid * 3 + 2] * 2;
      let w = 2;
      const neighbors = [
        ids[j * cols + (i - 1)],
        ids[j * cols + (i + 1)],
        ids[(j - 1) * cols + i],
        ids[(j + 1) * cols + i],
      ];
      for (const nvid of neighbors) {
        if (nvid >= 0) {
          sx += verts[nvid * 3];
          sz += verts[nvid * 3 + 2];
          w += 1;
        }
      }
      nextPos.push([vid, sx / w, sz / w]);
    }
    for (const [vid, nx, nz] of nextPos) {
      verts[vid * 3] = nx;
      verts[vid * 3 + 2] = nz;
    }
  }

  for (let j = 0; j < rows - 1; j++) {
    for (let i = 0; i < cols - 1; i++) {
      const idx = j * cols + i;
      const A = ids[idx];
      const B = ids[idx + 1];
      const C = ids[idx + cols];
      const D = ids[idx + cols + 1];
      if (A >= 0 && B >= 0 && C >= 0 && D >= 0) {
        if ((cellKind[idx] | cellKind[idx + 1] | cellKind[idx + cols] | cellKind[idx + cols + 1]) & 1) {
          cells.push(A, C, B, B, C, D);
        }
      }
    }
  }

  const terrainGeo = new T.BufferGeometry();
  terrainGeo.setAttribute('position', new T.Float32BufferAttribute(verts, 3));
  terrainGeo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
  terrainGeo.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  terrainGeo.setAttribute('normal', new T.Float32BufferAttribute(normals, 3));
  terrainGeo.setIndex(cells);

  // Painted snow on the high summits keeps a soft light of its own, so a peak facing away from the sun or the moon still reads as white
  const snowLight = (mat) => {
    const prev = mat.onBeforeCompile, key = mat.customProgramCacheKey.bind(mat);
    mat.onBeforeCompile = (s, r) => {
      prev?.call(mat, s, r);
      s.uniforms.uSnowDusk = windowNight;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vSnowY;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSnowY = position.y;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vSnowY; uniform float uSnowDusk;')
        .replace('#include <lights_physical_fragment>', `#ifdef USE_MAP
{ vec3 px = texture2D(map, vMapUv).rgb; float snow = smoothstep(0.17, 0.50, min(px.r, min(px.g, px.b))) * smoothstep(24.0, 32.0, vSnowY);
  totalEmissiveRadiance += snow * mix(vec3(0.16, 0.17, 0.18), vec3(0.17, 0.21, 0.28), uSnowDusk); }
#endif
#include <lights_physical_fragment>`);      // after the town lamps, which set their own level
    };
    mat.customProgramCacheKey = () => key() + '|snow';
  };
  const terrainMat = new T.MeshStandardMaterial({
    map: land,
    alphaTest: 0.5,
    alphaToCoverage: true,        // smooths the per-pixel shore and state line
    vertexColors: true,
    roughness: 0.94,
    metalness: 0.01,
  });
  groundClip.patch(terrainMat); socalGround.patch(terrainMat); townGlow(terrainMat, windowNight, 'vMapUv'); moonlit(terrainMat, windowNight, moonRelief); quietLakes(terrainMat, windowNight); snowLight(terrainMat);
  // after dark every town in the state is lit from real built-up land; fetched the first time it is night
  const terrainNightTint = new T.Color('#aca6c4');
  const terrainWideNight = new T.Color(1.86, 1.76, 1.80);
  const terrainWideMoon = new T.Color(2.45, 2.42, 3.12);     // the two widest views: moonlight bright enough to read every range by
  let stateNightAsked = false;
  function lightTerrain(n) {
    terrainNightTint.set('#aca6c4').lerp(terrainWideNight, groundSheet ? groundSheet.farness() : 1).lerp(terrainWideMoon, wideLook.value);
    terrainMat.color.set('#ffffff').lerp(terrainNightTint, n);
    terrainMat.emissiveIntensity = terrainMat.emissiveMap ? n * (0.25 + 1.45 * (groundSheet ? groundSheet.farness() : 1)) : 0;   // the coarse statewide lamps soften up close
    if (n <= 0.02 || stateNightAsked) return;
    stateNightAsked = true;
    loadTowns(() => { dirty = true; });
    new T.TextureLoader().loadAsync('./state-night-dec22.webp?v=pass32-dec25').then((t) => {
      t.flipY = false; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
      terrainMat.emissive.set('#ffffff'); terrainMat.emissiveMap = t; terrainMat.needsUpdate = true;
      applyAstronomicalLighting();
    }).catch(() => {});
  }
  const terrainMesh = new T.Mesh(terrainGeo, terrainMat);
  scene.add(terrainMesh);

  // Clean architectural cut-board terrain skirt ONLY along inland borders (Oregon/Nevada/Arizona/Mexico)
  const skirtVerts = [], bankVerts = [], BANK = 5, X_MEX = latLonToWorld(32.53, -117.12)[0], MEX_FALL = 20.4 / 213;      // how far north the line runs for each km east
  const skirtBaseY = -1.25;
  const topAt = (wx, wz) => {
    // read between the same points the drawn ground uses, so the top of the cut face follows it without steps
    const gx = (wx - FRAME.x) / FRAME.step / stride, gz = (wz - FRAME.z) / FRAME.step / stride, ix = Math.floor(gx), iz = Math.floor(gz), tx = gx - ix, tz = gz - iz;
    let sum = 0, share = 0;
    for (const [dx, dz] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      const v = reach[Math.min(FRAME.h - 1, Math.max(0, (iz + dz) * stride)) * FRAME.w + Math.min(FRAME.w - 1, Math.max(0, (ix + dx) * stride))], k = (dx ? tx : 1 - tx) * (dz ? tz : 1 - tz);
      if (v !== -32768) { sum += v * k; share += k; }
    }
    let top = share < 0.01 ? skirtBaseY : sum / share * FRAME.elevScale;
    if (wz > 480) {      // along Mexico the close SoCal ground sits lower, so the face stays under the lowest point near it
      const jx = Math.floor((wx - FRAME.x) / FRAME.step), jz = Math.floor((wz - FRAME.z) / FRAME.step);
      let low = Infinity;
      for (const [dx, dz] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
        const v = reach[Math.min(FRAME.h - 1, Math.max(0, jz + dz)) * FRAME.w + Math.min(FRAME.w - 1, Math.max(0, jx + dx))];
        if (v !== -32768) low = Math.min(low, v);
      }
      top = low === Infinity ? skirtBaseY : low * FRAME.elevScale;
      if (low === Infinity) return top;
    }
    return share < 0.01 && wz <= 480 ? skirtBaseY : Math.max(-0.58, top) - 0.05;
  };
  for (let q = 0; q + 3 < stateLine.length; q += 2) {
    const ax = stateLine[q] / 100, az = stateLine[q + 1] / 100, bx = stateLine[q + 2] / 100, bz = stateLine[q + 3] / 100;
    const cuts = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / (FRAME.step * stride)));
    for (let c = 0; c < cuts; c++) {
      const x1 = ax + (bx - ax) * c / cuts, z1 = az + (bz - az) * c / cuts, x2 = ax + (bx - ax) * (c + 1) / cuts, z2 = az + (bz - az) * (c + 1) / cuts;
      const y1 = topAt(x1, z1), y2 = topAt(x2, z2);
      if (z1 > 480 && z2 > 480) {      // the land runs on into Mexico: a soft bank, not a cut face (the close Southern California ground covers its part once it has loaded)
        const f1 = z1 + Math.max(BANK, y1 * 1.2), f2 = z2 + Math.max(BANK, y2 * 1.2);
        bankVerts.push(x1, y1, z1, x2, y2, z2, x1, skirtBaseY, f1, x2, y2, z2, x2, skirtBaseY, f2, x1, skirtBaseY, f1);
        continue;
      }
      skirtVerts.push(x1, y1, z1, x2, y2, z2, x1, skirtBaseY, z1, x2, y2, z2, x2, skirtBaseY, z2, x1, skirtBaseY, z1);
    }
  }
  if (skirtVerts.length) {
    const skirtGeo = new T.BufferGeometry();
    skirtGeo.setAttribute('position', new T.Float32BufferAttribute(skirtVerts, 3));
    skirtGeo.computeVertexNormals();
    const skirtMat = new T.MeshStandardMaterial({
      color: '#111516',
      roughness: 0.98,
      metalness: 0.0,
      side: T.DoubleSide,
    });
    earthFace(skirtMat, windowNight);
    socalGround.patch(skirtMat, 0);
    scene.add(new T.Mesh(skirtGeo, skirtMat));
  }
  let bankMat = null;
  if (bankVerts.length) {
    // tinted like the ground 2 to 5 km inside the line, evened out along it, and fading out at its foot
    const n = bankVerts.length / 3, px = FRAME.texW / land.image.width, x0 = X_MEX - 12, z0 = 484, cw = Math.ceil(230 / px), ch = Math.ceil(44 / px);
    const cut = document.createElement('canvas'); cut.width = cw; cut.height = ch;
    const pen = cut.getContext('2d', { willReadFrequently: true });
    pen.drawImage(land.image, (x0 - FRAME.x) / px, (z0 - FRAME.z) / px, cw, ch, 0, 0, cw, ch);
    const seen = pen.getImageData(0, 0, cw, ch).data, tone = new T.Color();
    const near = (x, z, reachKm) => {
      let red = 0, green = 0, blue = 0, m = 0;
      for (let dx = -reachKm; dx <= reachKm; dx += 0.8) for (let dz = 2; dz <= 5; dz += 0.6) {
        const i = Math.round((x + dx - x0) / px), j = Math.round((z - dx * MEX_FALL - dz - z0) / px), k = (j * cw + i) * 4;
        if (i < 0 || j < 0 || i >= cw || j >= ch || seen[k + 3] < 200 || seen[k + 2] >= seen[k]) continue;      // land only, no water
        red += seen[k]; green += seen[k + 1]; blue += seen[k + 2]; m++;
      }
      return m ? tone.setRGB(red / m / 255, green / m / 255, blue / m / 255, T.SRGBColorSpace) : tone.set('#b9a27a');
    };
    const bankGeo = new T.BufferGeometry(), up = [], tint = [], foot = [0, 0, 1, 0, 1, 1], line = [0, 1, 0, 1, 1, 0];
    for (let k = 0; k < n; k++) {
      const f = foot[k % 6], at = (k - k % 6 + line[k % 6]) * 3, q = near(bankVerts[at], bankVerts[at + 2], 7);
      up.push(0, 1, 0); tint.push(q.r, q.g, q.b, 1 - f);
    }
    bankGeo.setAttribute('position', new T.Float32BufferAttribute(bankVerts, 3)); bankGeo.setAttribute('normal', new T.Float32BufferAttribute(up, 3));
    bankGeo.setAttribute('color', new T.Float32BufferAttribute(tint, 4));
    bankMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.94, metalness: 0.01, transparent: true, side: T.DoubleSide });
    moonlit(bankMat, windowNight, moonRelief);
    socalGround.patch(bankMat, 0);
    const bank = new T.Mesh(bankGeo, bankMat); bank.renderOrder = 1.15;
    scene.add(bank);
  }

  // the far half of Lake Tahoe, so the lake is never cut by the edge
  let tahoe = null;
  if (stateLine.length) createTahoe({ scene, topAt, line: stateLine, frame: FRAME, dusk: windowNight, state: land }).then((t) => { tahoe = t; dirty = true; }).catch(() => {});

  // --- Floating-in-Space Fog-of-War Pacific Bathymetry (ZERO rectangular frame or box lines) ---
  const boardCenterX = (minX + maxX) / 2;
  const boardCenterZ = (minZ + maxZ) / 2;
  const boardW = (maxX - minX) + 180;
  const boardD = (maxZ - minZ) + 180;

  // a lake is water well inside the state line; the ragged picture edge along Nevada and Arizona is not
  const nearLine = (ix, iz) => {
    for (const [a, b] of [[4, 0], [-4, 0], [0, 4], [0, -4], [3, 3], [-3, 3], [3, -3], [-3, -3], [7, 0], [0, 7], [0, -7], [5, 5], [5, -5]]) if (readCell(ix + a, iz + b) === -32768) return true;
    return false;
  };
  function buildBathymetryTexture() {
    const size = 1024;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(size, size);
    const data = img.data;

    for (let py = 0; py < size; py++) {
      const wz = boardCenterZ - boardD / 2 + (py / (size - 1)) * boardD;
      const gz = (wz - FRAME.z) / FRAME.step;
      const iz0 = Math.max(0, Math.min(FRAME.h - 1, Math.floor(gz)));
      const iz1 = Math.min(FRAME.h - 1, iz0 + 1);
      const tz = Math.max(0, Math.min(1, gz - iz0));

      for (let px = 0; px < size; px++) {
        const wx = boardCenterX - boardW / 2 + (px / (size - 1)) * boardW;
        const gx = (wx - FRAME.x) / FRAME.step;
        const ix0 = Math.max(0, Math.min(FRAME.w - 1, Math.floor(gx)));
        const ix1 = Math.min(FRAME.w - 1, ix0 + 1);
        const tx = Math.max(0, Math.min(1, gx - ix0));

        const i00 = iz0 * FRAME.w + ix0;
        const i10 = iz0 * FRAME.w + ix1;
        const i01 = iz1 * FRAME.w + ix0;
        const i11 = iz1 * FRAME.w + ix1;

        const dTop = distToLand[i00] + (distToLand[i10] - distToLand[i00]) * tx;
        const dBot = distToLand[i01] + (distToLand[i11] - distToLand[i01]) * tx;
        const distCells = dTop + (dBot - dTop) * tz;
        // True offshore distance past the height.bin west/north/south margins so Eureka's ocean fades roundly with zero straight edge
        const outX = gx < 0 ? -gx : (gx > FRAME.w - 1 ? gx - (FRAME.w - 1) : 0);
        const outZ = gz < 0 ? -gz : (gz > FRAME.h - 1 ? gz - (FRAME.h - 1) : 0);
        const trueDist = distCells + Math.hypot(outX, outZ);

        const pTop = seaSheet[i00] + (seaSheet[i10] - seaSheet[i00]) * tx;
        const pBot = seaSheet[i01] + (seaSheet[i11] - seaSheet[i01]) * tx;
        let oceanMask = pTop + (pBot - pTop) * tz;

        // Soft north/south coastal ocean feather past Oregon & Baja so there is zero straight cutoff
        const northFade = smoothstep(-24, 14, gz);
        const southFade = 1 - smoothstep(600, 636, gz);
        if (gz <= 15) {
          oceanMask = (1 - smoothstep(12, 22, gx)) * northFade;
        } else if (gz >= 602) {
          oceanMask = (1 - smoothstep(370, 382, gx)) * southFade;
        }

        // Organic fog-of-war fade: Pacific shelf glows out from California's coast, then dissolves seamlessly into pure #000 space
        const fogNoise = fbm2(px * 0.0125 + 3.1, py * 0.0125 + 7.4) * 8 - 4;
        const offshoreFog = 1 - smoothstep(14, 74, trueDist + fogNoise);
        const shelfAlpha = oceanMask * offshoreFog * northFade * southFade;

        const shallow = (1 - smoothstep(0.0, 4.0, trueDist)) * 0.7 * smoothstep(0.25, 0.75, fbm2(px * 0.11 + 5.2, py * 0.11 + 1.9));      // narrow and broken, never an even rim
        const shelf = 1 - smoothstep(4.5, 30.0, trueDist);
        const midSlope = 1 - smoothstep(14.0, 52.0, trueDist);
        const contourBand = 2.5 * Math.exp(-Math.pow((trueDist - 12) / 4.5, 2));

        const oceanR = 17 + midSlope * 14 + shelf * 24 + shallow * 35 + contourBand;
        const oceanG = 38 + midSlope * 20 + shelf * 31 + shallow * 42 + contourBand;
        const oceanB = 56 + midSlope * 27 + shelf * 36 + shallow * 44 + contourBand;

        const o = (py * size + px) * 4;
        // Neighbouring land (Nevada, Oregon, Arizona, Baja): a quiet unmodelled mat that fades out, so the
        // state line is a soft edge on a table rather than a cut-out on black.
        const om = Math.max(0, Math.min(1, oceanMask));
        const edgeIn = Math.min(px, py, size - 1 - px, size - 1 - py) / size;
        const insideState = height[(tz < 0.5 ? iz0 : iz1) * FRAME.w + (tx < 0.5 ? ix0 : ix1)] !== -32768 && outX === 0 && outZ === 0;
        const latP = 37.2 - wz / 110.57, lonP = -119.4 + wx / 88.67;
        const nevadaLine = lonP > -115.3 || latP > 39 ? lonP > -120.35 : latP > 35.1 && lonP > -120.35 + (39 - latP) * 1.35;
        const lake = insideState && !nevadaLine && (om > 0.3 || !nearLine(ix0, iz0));   // never a blue sliver along the inland state line
        // the desert basins lie below sea level but are dry: only the Salton Sea's own bed (about 885 square km, matching the real lake) is water
        const basin = latP < 37.2 && lonP > -117.05;
        const wet = lake && (!basin || (latP > 32.9 && latP < 33.7 && (height[i00] + (height[i10] - height[i00]) * tx) * (1 - tz) + (height[i01] + (height[i11] - height[i01]) * tx) * tz < -66.5));
        const isleSea = wet && ((latP < 34.09 && lonP < -119.0) || (latP < 33.55 && lonP < -118.2));   // open sea around the Channel Islands, not a lake
        const matFade = insideState ? (wet && !isleSea ? 1 : 0) : (1 - om) * (1 - smoothstep(2, 60, trueDist + fogNoise * 2.5)) * smoothstep(0.0, 0.07, edgeIn) * 0.12;
        const grainN = fbm2(px * 0.05 + 11.3, py * 0.05 + 2.7) * 10 - 5;
        // inside the state this sheet only shows through lakes and reservoirs, so there it is lake blue
        const mR = wet ? 58 : 96 + grainN, mG = wet ? 108 : 98 + grainN, mB = wet ? 134 : 96 + grainN;
        const aSea = insideState && !wet ? 0 : Math.max(0, Math.min(1, shelfAlpha)) * smoothstep(0.1, 0.4, om);
        const aAll = Math.max(aSea, matFade);
        const wSea = aAll > 0 ? aSea / (aSea + matFade + 1e-6) : 1;
        data[o] = Math.min(255, Math.round(oceanR * wSea + mR * (1 - wSea)));
        data[o + 1] = Math.min(255, Math.round(oceanG * wSea + mG * (1 - wSea)));
        data[o + 2] = Math.min(255, Math.round(oceanB * wSea + mB * (1 - wSea)));
        data[o + 3] = Math.round(aAll * 255);
      }
    }
    ctx.putImageData(img, 0, 0);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.minFilter = T.LinearFilter;
    tex.magFilter = T.LinearFilter;
    tex.wrapS = T.ClampToEdgeWrapping;
    tex.wrapT = T.ClampToEdgeWrapping;
    tex.needsUpdate = true;
    return tex;
  }

  const oceanTex = buildBathymetryTexture();
  const oceanMat = new T.MeshStandardMaterial({
    map: oceanTex,
    emissiveMap: oceanTex,
    emissive: new T.Color('#3a586a'),
    emissiveIntensity: 0.24,
    color: '#eef5f7',
    roughness: 0.90,
    metalness: 0.02,
    transparent: true,
    depthWrite: false,
  });
  const oceanPlane = new T.Mesh(new T.PlaneGeometry(boardW, boardD), oceanMat);
  oceanPlane.rotateX(-Math.PI / 2);
  oceanPlane.position.set(boardCenterX, -0.1, boardCenterZ);
  oceanPlane.renderOrder = 1;
  scene.add(oceanPlane);
  // the real sea floor and the land next door, in the two widest views only
  const surround = createSurround({ scene, dusk: windowNight, oceanMat, isPhone: IS_NARROW, instant: () => reducedMotion.matches, onDirty: () => { dirty = true; } });
  socalGround.patch(oceanMat, 0.97, 'sea');

  // --- Statewide Night City Glow (subtle warm metropolitan illumination after dark; hidden by day) ---
  const nightCityGroup = new T.Group();
  const nightCityMats = [];
  let currentNightGlow = 0;
  let bayDetail = null;
  let statewideCities = null;
  {
    const glowC = document.createElement('canvas');
    glowC.width = glowC.height = 64;
    const gctx = glowC.getContext('2d');
    const grd = gctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,244,210,1)');
    grd.addColorStop(0.28, 'rgba(255,194,104,0.72)');
    grd.addColorStop(0.62, 'rgba(255,152,66,0.22)');
    grd.addColorStop(1, 'rgba(255,140,60,0)');
    gctx.fillStyle = grd;
    gctx.fillRect(0, 0, 64, 64);
    const glowTex = new T.CanvasTexture(glowC);

    const METROS = [
      // [lat, lon, radiusKm, intensity, clusterDots]
      [34.05, -118.24, 54, 0.92, 26], // Los Angeles Basin
      [33.85, -117.75, 42, 0.72, 16], // Orange County / Inland Empire
      [37.78, -122.34, 38, 0.88, 18], // SF / Oakland Bay Core
      [37.34, -121.89, 34, 0.80, 14], // San Jose / Silicon Valley
      [32.74, -117.15, 36, 0.82, 14], // San Diego
      [38.58, -121.49, 30, 0.76, 12], // Sacramento
      [36.74, -119.79, 24, 0.64,  8], // Fresno
      [35.37, -119.02, 22, 0.60,  7], // Bakersfield
      [37.96, -121.29, 20, 0.56,  6], // Stockton / Modesto
      [34.42, -119.70, 18, 0.52,  5], // Santa Barbara
      [36.60, -121.89, 17, 0.48,  5], // Monterey Bay
      [40.59, -122.39, 18, 0.50,  5], // Redding
      [39.73, -121.84, 15, 0.46,  4], // Chico
      [38.44, -122.71, 18, 0.52,  5], // Santa Rosa
      [33.83, -116.54, 20, 0.52,  5], // Palm Springs / Coachella
      [40.80, -124.16, 14, 0.42,  4], // Eureka
    ];
    let nSeed = 90210;
    const nrnd = () => ((nSeed = (nSeed * 16807) % 2147483647) / 2147483647);

    for (const [lat, lon, rad, k, nDots] of METROS) {
      const [mx, mz] = latLonToWorld(lat, lon);
      const my = sampleElev(mx, mz) + 1.15;
      const mat = new T.MeshBasicMaterial({
        map: glowTex,
        color: '#ffb862',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: T.AdditiveBlending,
        toneMapped: false,
      });
      nightCityMats.push({ mat, k: k * 0.62, x: mx, z: mz });
      const pool = new T.Mesh(new T.PlaneGeometry(rad * 1.30, rad * 1.30), mat);
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(mx, my, mz);
      pool.renderOrder = 3;
      nightCityGroup.add(pool);

      for (let q = 0; q < nDots; q++) {
        const a = nrnd() * Math.PI * 2;
        const rr = Math.pow(nrnd(), 0.75) * rad * 0.72;
        const px = mx + Math.cos(a) * rr;
        const pz = mz + Math.sin(a) * rr * 0.85;
        const gx = Math.round((px - FRAME.x) / FRAME.step);
        const gz = Math.round((pz - FRAME.z) / FRAME.step);
        if (gx < 0 || gx >= FRAME.w || gz < 0 || gz >= FRAME.h || readCell(gx, gz) === -32768) continue;
        const sz = 2.4 + nrnd() * 3.0;
        const dot = new T.Mesh(new T.PlaneGeometry(sz, sz), mat);
        dot.rotation.x = -Math.PI / 2;
        dot.position.set(px, sampleElev(px, pz) + 1.45, pz);
        dot.renderOrder = 4;
        nightCityGroup.add(dot);
      }
    }
    nightCityGroup.visible = false;
    scene.add(nightCityGroup);
  }

  // --- Astronomical Pacific Lighting Rig (36.8°N, 119.5°W) ---
  const hemiLight = new T.HemisphereLight('#eef5fa', '#4a5248', 1.10);
  scene.add(hemiLight);

  const sunLight = new T.DirectionalLight('#ffefd6', 1.92);
  sunLight.target.position.set(boardCenterX, 0, boardCenterZ);
  scene.add(sunLight);
  scene.add(sunLight.target);

  const fillLight = new T.DirectionalLight('#86bce2', 0.34);
  fillLight.target.position.set(boardCenterX, 0, boardCenterZ);
  scene.add(fillLight);
  scene.add(fillLight.target);

  const cDaySun = new T.Color('#fff0d6');
  const cGoldenSun = new T.Color('#ff984e');
  const cNightSun = new T.Color('#b4c4de');

  const cDaySky = new T.Color('#eaf4fc');
  const cGoldenSky = new T.Color('#e8c3a2');
  const cNightSky = new T.Color('#7186a6');

  const cDayGround = new T.Color('#5a5446');
  const cNightGround = new T.Color('#182433');

  const cDayOceanTint = new T.Color('#f4fafc');
  const cGoldenOceanTint = new T.Color('#e0cab8');
  const cNightOceanTint = new T.Color('#5c7c9c');

  const cDayPlinth = new T.Color('#242b2a');
  const cNightPlinth = new T.Color('#151c22');

  const cDayRim = new T.Color('#62706b');
  const cNightRim = new T.Color('#344858');

  let dirty = true;

  function applyAstronomicalLighting() {
    const clock = getPacificClock(previewTime);
    const solar = computeSolarPosition(clock, SUN_LAT, SUN_LON);

    const dayFactor = smoothstep(-3, 18, solar.altDeg);
    const goldenFactor = Math.exp(-Math.pow((solar.altDeg - 4) / 8.5, 2));
    const twilightFactor = smoothstep(-8, 4, solar.altDeg);

    const sunDist = 1300;
    if (solar.altDeg > -4) {
      // Sculptural raking afternoon angle so Sierra Nevada, Cascades & desert ranges cast crisp relief contrast
      const clampedAlt = Math.max(solar.alt, 10 * DEG) * 0.78;
      const sx = boardCenterX + sunDist * Math.cos(clampedAlt) * Math.sin(solar.az);
      const sy = sunDist * Math.sin(clampedAlt);
      const sz = boardCenterZ - sunDist * Math.cos(clampedAlt) * Math.cos(solar.az);
      sunLight.position.set(sx, sy, sz); aimShadows(T, sx - boardCenterX, sy, sz - boardCenterZ);
      fillLight.position.set(
        boardCenterX - (sx - boardCenterX) * 0.7,
        560,
        boardCenterZ - (sz - boardCenterZ) * 0.7
      );
    } else {
      sunLight.position.set(boardCenterX - 640, 400, boardCenterZ - 420);
      fillLight.position.set(boardCenterX + 480, 520, boardCenterZ + 400);
    }

    sunLight.color.copy(cNightSun).lerp(cDaySun, dayFactor).lerp(cGoldenSun, goldenFactor * 0.80);
    sunLight.intensity = 0.78 + dayFactor * 1.12 + goldenFactor * 0.16;

    hemiLight.color.copy(cNightSky).lerp(cDaySky, dayFactor).lerp(cGoldenSky, goldenFactor * 0.45);
    hemiLight.groundColor.copy(cNightGround).lerp(cDayGround, dayFactor);
    hemiLight.intensity = 0.34 + dayFactor * 0.72;

    fillLight.intensity = 0.16 + dayFactor * 0.14;

    const nightGlow = 1 - smoothstep(-6, 3, solar.altDeg);
    currentNightGlow = nightGlow;
    lightTerrain(nightGlow);
    nightCityGroup.visible = nightGlow > 0.02 && !terrainMat.emissiveMap;
    for (const item of nightCityMats) {
      item.mat.opacity = groundSheet?.covers(item.x, item.z) ? 0 : nightGlow * item.k;
    }
    // after dark the highways carry warm light
    roadTier1Mesh.material.color.set('#e6d3a2').lerp(new T.Color('#c98f52'), nightGlow);
    roadTier2Mesh.material.color.set('#b9afa0').lerp(new T.Color('#b07c48'), nightGlow);
    roadTier3Mesh.material.color.set('#9aa5a2').lerp(new T.Color('#a07044'), nightGlow);
    roadTier1Mesh.material.toneMapped = roadTier2Mesh.material.toneMapped = roadTier3Mesh.material.toneMapped = nightGlow < 0.5;

    oceanMat.color.copy(cNightOceanTint).lerp(cDayOceanTint, twilightFactor).lerp(cGoldenOceanTint, goldenFactor * 0.50);
    oceanMat.emissiveIntensity = 0.10 + dayFactor * 0.07;
    if (typeof syncFootprintOpacity === 'function') syncFootprintOpacity();
    windowNight.value = nightGlow;
    if (groundSheet) groundSheet.setNight(nightGlow);
    socalGround.setNight(nightGlow);
    if (bayDetail) bayDetail.setNight(nightGlow);
    if (statewideCities) statewideCities.setNight(nightGlow);

    const skyPhase = solar.altDeg <= -3 ? 'night' : (solar.altDeg < 13 ? 'golden' : 'day');
    document.body.dataset.sky = skyPhase;

    const phaseLabel = skyPhase === 'night'
      ? 'Night'
      : skyPhase === 'golden'
        ? `Golden hour (${Math.round(solar.altDeg)}° alt, ${Math.round(solar.azDeg)}° ${compassDirection(solar.azDeg)})`
        : `Daylight (${Math.round(solar.altDeg)}° alt, ${Math.round(solar.azDeg)}° ${compassDirection(solar.azDeg)})`;

    const suffix = previewTime ? ' · preview time' : '';
    sunLineEl.textContent = `${clock.displayTime} in California · ${String(phaseLabel).replace(/\s*\([^)]*\)/, '')}${suffix}`;
    dirty = true;
  }

  // --- Progressive Zoom-Dependent Highways -> State Routes -> Regional Roads ---
  const roadsGroup = new T.Group();
  scene.add(roadsGroup);

  // is a point east of the Nevada and Arizona line?
  const pastEast = (wx, wz) => {
    let edge = -Infinity;
    for (let q = 0; q + 3 < stateLine.length; q += 2) {
      const z1 = stateLine[q + 1] / 100, z2 = stateLine[q + 3] / 100;
      if (z1 === z2 || (wz - z1) * (wz - z2) > 0) continue;
      edge = Math.max(edge, (stateLine[q] + (stateLine[q + 2] - stateLine[q]) * (wz - z1) / (z2 - z1)) / 100);
    }
    return edge !== -Infinity && wx > edge;
  };
  function buildRoadTierRibbon(routes, { halfWidth, lift, color, opacity, samplesPerSeg = 6 }) {
    const pos = [];
    const fade = [];      // a road thins away over its last 9 km before the state line instead of stopping dead
    const sideAttr = [];
    const idx = [];
    let vertOffset = 0;

    for (const waypoints of routes) {
      if (waypoints.length < 2) continue;
      const ctrlPts = waypoints.map(([lat, lon]) => {
        const [wx, wz] = latLonToWorld(lat, lon);
        return new T.Vector3(wx, 0, wz);
      });
      const curve = new T.CatmullRomCurve3(ctrlPts, false, 'centripetal', 0.45);
      const count = Math.max(8, (waypoints.length - 1) * samplesPerSeg);
      const sampled = curve.getPoints(count);
      // the coast road's few waypoints cut across bays: pull any stretch with open sea on its west side back onto land
      const dry = (x, z) => readCell(Math.round((x - FRAME.x) / FRAME.step), Math.round((z - FRAME.z) / FRAME.step)) > 3;
      const pull = sampled.map((q) => {
        if (q.x > 250 || dry(q.x - 1.5, q.z)) return 0;      // the Imperial Valley lies below sea level, but it is no coast
        for (let k = 3; k < 40; k += 3) if (dry(q.x - k, q.z)) return 0;
        for (let k = 0.5; k < 14; k += 0.5) if (dry(q.x + k, q.z) && dry(q.x + k - 1.5, q.z)) return k;
        return 0;
      });
      sampled.forEach((q, i) => {
        let sum = 0, top = pull[i];
        for (let k = -3; k <= 3; k++) sum += pull[Math.max(0, Math.min(pull.length - 1, i + k))];
        q.x += Math.max(top, sum / 7);
      });
      // a ribbon stops at the state line: no stretch is drawn past the land onto the black mat
      const inState = sampled.map((q) => readCell(Math.round((q.x - FRAME.x) / FRAME.step), Math.round((q.z - FRAME.z) / FRAME.step)) !== -32768 && !pastEast(q.x + 0.05, q.z));

      const left = sampled.map((q, i) => (inState[i] ? Infinity : 0));
      for (let i = 1; i < left.length; i++) left[i] = Math.min(left[i], left[i - 1] + sampled[i].distanceTo(sampled[i - 1]));
      for (let i = left.length - 2; i >= 0; i--) left[i] = Math.min(left[i], left[i + 1] + sampled[i].distanceTo(sampled[i + 1]));
      for (const end of [0, sampled.length - 1]) if (inState[end] && pastEast(sampled[end].x + 6, sampled[end].z)) for (let i = 0; i < left.length; i++) left[i] = Math.min(left[i], sampled[i].distanceTo(sampled[end]));

      for (let i = 0; i < sampled.length; i++) {
        const p = sampled[i];
        const prev = sampled[Math.max(0, i - 1)];
        const next = sampled[Math.min(sampled.length - 1, i + 1)];
        const dx = next.x - prev.x;
        const dz = next.z - prev.z;
        const len = Math.hypot(dx, dz) || 1;
        const nx = (-dz / len) * halfWidth;
        const nz = (dx / len) * halfWidth;

        const lx = p.x + nx;
        const lz = p.z + nz;
        const rx = p.x - nx;
        const rz = p.z - nz;

        // Sample center + edges + slight lookahead so highways hug mountain passes with zero clipping gaps
        const hCenter = sampleElev(p.x, p.z);
        const hL = Math.max(hCenter, sampleElev(lx, lz));
        const hR = Math.max(hCenter, sampleElev(rx, rz));
        // Both edge vertices sit on the centre line; the shader pushes them apart by a width that follows the
        // zoom, so a highway stays a readable line on screen from the statewide view down to a region.
        const hTop = Math.max(hCenter, hL, hR) + lift;
        pos.push(p.x, hTop, p.z);
        pos.push(p.x, hTop, p.z);
        const f = smoothstep(0.6, 9, left[i]); fade.push(f, f);
        sideAttr.push(nx / halfWidth, nz / halfWidth, -nx / halfWidth, -nz / halfWidth);

        if (i > 0 && inState[i] && inState[i - 1]) {
          const a = vertOffset + (i - 1) * 2;
          const b = a + 1;
          const c = a + 2;
          const d = a + 3;
          idx.push(a, c, b, b, c, d);
        }
      }
      vertOffset += sampled.length * 2;
    }

    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.setAttribute('aSide', new T.Float32BufferAttribute(sideAttr, 2));
    geo.setAttribute('aFade', new T.Float32BufferAttribute(fade, 1));

    const mat = new T.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      side: T.DoubleSide,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -6,
    });
    const uHalf = { value: halfWidth };
    mat.userData.uHalf = uHalf;
    mat.userData.baseHalf = halfWidth;
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uHalf = uHalf;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nattribute vec2 aSide; attribute float aFade; varying float vFade;\nuniform float uHalf;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.xz += aSide * uHalf; vFade = aFade;');
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vFade;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.a *= vFade;');
    };
    groundClip.patch(mat, 0.5, true); socalGround.patch(mat, 0.8, true, 0);
    const mesh = new T.Mesh(geo, mat);
    mesh.frustumCulled = false;
    mesh.renderOrder = 3;
    return mesh;
  }

  const roadTier1Casing = buildRoadTierRibbon(ROAD_TIER_1, {
    halfWidth: 0.66,
    lift: 1.32,
    color: '#111618',
    opacity: 0.52,
    samplesPerSeg: 16,
  });
  const roadTier1Mesh = buildRoadTierRibbon(ROAD_TIER_1, {
    halfWidth: 0.41,
    lift: 1.46,
    color: '#e6d3a2',
    opacity: 0.85,
    samplesPerSeg: 16,
  });
  const roadTier2Mesh = buildRoadTierRibbon(ROAD_TIER_2, {
    halfWidth: 0.38,
    lift: 1.40,
    color: '#b9afa0',
    opacity: 0,
    samplesPerSeg: 14,
  });
  const roadTier3Mesh = buildRoadTierRibbon(ROAD_TIER_3, {
    halfWidth: 0.25,
    lift: 1.34,
    color: '#9aa5a2',
    opacity: 0,
    samplesPerSeg: 12,
  });
  roadsGroup.add(roadTier1Casing, roadTier1Mesh, roadTier2Mesh, roadTier3Mesh);

  let lastRoadLevelText = '';
  function updateRoadDetailForZoom() {
    const z = camera.zoom;
    const wxDim = activeUseCase === 'weather' ? 0.55 : 1.0;
    const close = smoothstep(1.1, 3.8, z);

    const calm = smoothstep(5, 11, z);      // close to a town the road is a fine quiet line, never a gold band
    roadTier1Casing.material.opacity = (0.13 + 0.08 * close - 0.09 * calm) * wxDim;
    roadTier1Mesh.material.opacity = (0.66 + 0.16 * close - 0.12 * calm) * wxDim * (1 - 0.35 * currentNightGlow);
    // on-screen half-widths in pixels, turned into kilometres at this zoom
    const kmPerPx = ((camera.top - camera.bottom) / camera.zoom) / Math.max(1, renderer.domElement.clientHeight);
    const px = (m, halfPx) => { m.material.userData.uHalf.value = halfPx * kmPerPx; };
    const slim = IS_NARROW ? 0.76 + 0.24 * smoothstep(1.4, 6, z) : 1;      // a phone shows the whole state small: finer, quieter highways
    if (slim < 1) roadTier1Mesh.material.opacity *= 1 - (1 - slim) * 0.9 * (1 - currentNightGlow);
    px(roadTier1Casing, (1.2 + 0.4 * close) * slim);
    px(roadTier1Mesh, (0.8 + 0.3 * close) * slim);
    px(roadTier2Mesh, 0.85);
    px(roadTier3Mesh, 0.65);

    const t2 = smoothstep(2.05, 2.45, z);
    roadTier2Mesh.visible = t2 > 0.01;
    roadTier2Mesh.material.opacity = t2 * 0.62 * wxDim;

    const t3 = smoothstep(3.45, 3.95, z);
    roadTier3Mesh.visible = t3 > 0.01;
    roadTier3Mesh.material.opacity = t3 * 0.49 * wxDim;

    const levelText = z >= 3.6
      ? 'Highways + State routes + Regional roads'
      : z >= 2.2
        ? 'Major highways + State routes'
        : 'Major highways';
    if (levelText !== lastRoadLevelText) {
      lastRoadLevelText = levelText;
      roadsLevelEl.textContent = levelText;
    }
  }

  // --- 3D Nested Exhibit Footprint Frames ---
  const footprintsGroup = new T.Group();
  scene.add(footprintsGroup);
  const footprintEntries = [];
  groundSheet = createGroundSheet({
    scene, ground, clip: groundClip, coarseElev, land, frame: FRAME, isPhone: IS_NARROW,
    maxAnisotropy: Math.min(renderer.capabilities.getMaxAnisotropy(), 8),
    onDirty: () => { dirty = true; },
  });

  bayDetail = createBayDetailController({
    groundReady: groundSheet?.ready, paper: groundSheet?.paper,
    scene,
    latLonToWorld,
    sampleElev,
    isPhone: IS_NARROW,
    onDirty: () => { dirty = true; }, warm: (g) => renderer.compileAsync(g, camera, scene),
  });

  statewideCities = createStatewideCitiesController({
    hasGround: Boolean(groundSheet),
    scene,
    latLonToWorld,
    sampleElev,
    isPhone: IS_NARROW,
    onDirty: () => { dirty = true; }, warm: (g) => renderer.compileAsync(g, camera, scene),
  });

  function syncFootprintOpacity() {
    const boostExhibits = typeof activeUseCase !== 'undefined' && activeUseCase === 'exhibits';
    const bayCloseFade = camera.zoom >= 3.2 ? 0 : 1;
    const nightDim = (boostExhibits ? 1 : (1 - 0.58 * currentNightGlow)) * bayCloseFade;
    footprintsGroup.visible = layerState.footprints && (boostExhibits || bayCloseFade > 0);
    for (const fp of footprintEntries) {
      if (fp.item.dashed) {
        fp.lineMat.opacity = (boostExhibits ? 0.90 : 0) * nightDim;
        fp.beaconMat.opacity = (boostExhibits ? 0.85 : 0) * nightDim;
        fp.lineMat.visible = fp.beaconMat.visible = boostExhibits;
      } else {
        fp.lineMat.opacity = (boostExhibits ? 1.0 : 0.84) * nightDim;
        fp.beaconMat.opacity = (boostExhibits ? 1.0 : 0.82) * nightDim;
        if (fp.fillMat) fp.fillMat.opacity = (boostExhibits ? 0.22 : 0.08) * nightDim;
      }
    }
  }

  function buildTerrainPath(latA, lonA, latB, lonB, segments, lift) {
    const pts = [];
    for (let s = 0; s < segments; s++) {
      const t = s / segments;
      const lat = latA + (latB - latA) * t;
      const lon = lonA + (lonB - lonA) * t;
      const [wx, wz] = latLonToWorld(lat, lon);
      pts.push(new T.Vector3(wx, sampleElev(wx, wz) + lift, wz));
    }
    return pts;
  }

  function buildFootprintFill(south, west, north, east, colorHex, lift) {
    const seg = 6;
    const pos = [];
    const idx = [];
    for (let j = 0; j <= seg; j++) {
      const lat = south + (north - south) * (j / seg);
      for (let i = 0; i <= seg; i++) {
        const lon = west + (east - west) * (i / seg);
        const [wx, wz] = latLonToWorld(lat, lon);
        pos.push(wx, sampleElev(wx, wz) + lift, wz);
      }
    }
    const strideRow = seg + 1;
    for (let j = 0; j < seg; j++) {
      for (let i = 0; i < seg; i++) {
        const a = j * strideRow + i;
        const b = a + 1;
        const c = a + strideRow;
        const d = c + 1;
        idx.push(a, b, c, b, d, c);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    const mat = new T.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.09,
      side: T.DoubleSide,
      depthWrite: false,
    });
    return new T.Mesh(geo, mat);
  }

  for (const item of DETAIL_CATALOG) {
    if (!item.bounds) continue;
    const [[south, west], [north, east]] = item.bounds;
    const lift = item.dashed ? 1.35 : 1.7;
    const pts = [
      ...buildTerrainPath(south, west, south, east, 14, lift),
      ...buildTerrainPath(south, east, north, east, 14, lift),
      ...buildTerrainPath(north, east, north, west, 14, lift),
      ...buildTerrainPath(north, west, south, west, 14, lift),
    ];

    let line;
    let lineMat;
    if (item.dashed) {
      pts.push(pts[0].clone());
      lineMat = new T.LineDashedMaterial({
        color: item.accentHex,
        dashSize: 6,
        gapSize: 4,
        transparent: true,
        opacity: 0.58,
      });
      line = new T.Line(new T.BufferGeometry().setFromPoints(pts), lineMat);
      line.computeLineDistances();
    } else {
      lineMat = new T.LineBasicMaterial({
        color: item.accentHex,
        transparent: true,
        opacity: 0.88,
      });
      line = new T.LineLoop(new T.BufferGeometry().setFromPoints(pts), lineMat);
    }
    footprintsGroup.add(line);

    const fill = item.dashed ? null : buildFootprintFill(south, west, north, east, item.accentHex, 0.95);
    if (fill) footprintsGroup.add(fill);

    const [cx, cz] = latLonToWorld(item.center[0], item.center[1]);
    const beaconMat = new T.MeshBasicMaterial({
      color: item.accentHex,
      transparent: true,
      opacity: item.dashed ? 0.52 : 0.88,
      side: T.DoubleSide,
      depthWrite: false,
    });
    const beacon = new T.Mesh(new T.RingGeometry(1.8, 3.0, 24), beaconMat);
    beacon.rotateX(-Math.PI / 2);
    beacon.position.set(cx, sampleElev(cx, cz) + 1.6, cz);
    footprintsGroup.add(beacon);

    footprintEntries.push({ item, lineMat, fillMat: fill ? fill.material : null, beaconMat });
  }

  // --- Opt-In Live 24-Point Statewide Spatial Weather Patterns Layer (Open-Meteo) ---
  const WX_BOUNDS = { minX: -455, maxX: 480, minZ: -545, maxZ: 530 };
  const weatherGroup = new T.Group();
  weatherGroup.visible = false;
  scene.add(weatherGroup);

  const weatherCanvas = document.createElement('canvas');
  weatherCanvas.width = 256;
  weatherCanvas.height = 256;
  const weatherCtx = weatherCanvas.getContext('2d');
  const weatherTex = new T.CanvasTexture(weatherCanvas);
  weatherTex.colorSpace = T.SRGBColorSpace;
  weatherTex.minFilter = T.LinearFilter;
  weatherTex.magFilter = T.LinearFilter;
  weatherTex.wrapS = T.ClampToEdgeWrapping;
  weatherTex.wrapT = T.ClampToEdgeWrapping;

  // Terrain-draped regional air-mass thermal field + cloud/fog/rain/Sierra-snow canopy
  function buildWeatherCanopy() {
    const seg = 44;
    const pos = [];
    const uv = [];
    const idx = [];
    for (let j = 0; j <= seg; j++) {
      const v = j / seg;
      const wz = WX_BOUNDS.minZ + (WX_BOUNDS.maxZ - WX_BOUNDS.minZ) * v;
      for (let i = 0; i <= seg; i++) {
        const u = i / seg;
        const wx = WX_BOUNDS.minX + (WX_BOUNDS.maxX - WX_BOUNDS.minX) * u;
        pos.push(wx, sampleElev(wx, wz) + 21.0, wz);
        uv.push(u, 1 - v);
      }
    }
    const rowLen = seg + 1;
    for (let j = 0; j < seg; j++) {
      for (let i = 0; i < seg; i++) {
        const a = j * rowLen + i;
        const b = a + 1;
        const c = a + rowLen;
        const d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    const mat = new T.MeshBasicMaterial({
      map: weatherTex,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      side: T.DoubleSide,
    });
    return new T.Mesh(geo, mat);
  }

  const weatherCanopy = buildWeatherCanopy();
  weatherCanopy.renderOrder = 2.8;          // over the ground sheets, under roads and lights
  weatherGroup.add(weatherCanopy);
  // by default the sky is separate soft clouds; the draped sheet above is only for Use: Weather, where it carries the temperatures
  const awayKm = (wx, wz) => FRAME.step * (sampleDistToLand(wx, wz) + Math.hypot(Math.max(0, FRAME.x - wx, wx - FRAME.x - (FRAME.w - 1) * FRAME.step), Math.max(0, FRAME.z - wz, wz - FRAME.z - (FRAME.h - 1) * FRAME.step)) / FRAME.step);
  let clouds = null;

  // Animated wind flow streamlines (180 trails x 4 segments = 720 segments in 1 draw call)
  const WIND_COUNT = 180;
  const WIND_SEGS = 4;
  const windPositions = new Float32Array(WIND_COUNT * WIND_SEGS * 2 * 3);
  const windColors = new Float32Array(WIND_COUNT * WIND_SEGS * 2 * 3);
  const windGeo = new T.BufferGeometry();
  const windPosAttr = new T.BufferAttribute(windPositions, 3);
  windGeo.setAttribute('position', windPosAttr);
  windGeo.setAttribute('color', new T.BufferAttribute(windColors, 3));
  const windMat = new T.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
  });
  const windLines = new T.LineSegments(windGeo, windMat);
  weatherGroup.add(windLines);

  const WIND_GRID_N = 52;
  const windGridU = new Float32Array(WIND_GRID_N * WIND_GRID_N);
  const windGridV = new Float32Array(WIND_GRID_N * WIND_GRID_N);

  const sampleDistToLand = (wx, wz) => {
    const gx = Math.max(0, Math.min(FRAME.w - 1, Math.round((wx - FRAME.x) / FRAME.step)));
    const gz = Math.max(0, Math.min(FRAME.h - 1, Math.round((wz - FRAME.z) / FRAME.step)));
    return distToLand[gz * FRAME.w + gx];
  };

  function randomWeatherPoint(seedIdx) {
    for (let attempt = 0; attempt < 18; attempt++) {
      const rx = seedIdx !== undefined
        ? WX_BOUNDS.minX + 26 + hash2(seedIdx * 1.37 + attempt * 7.1, 17.3 + attempt) * (WX_BOUNDS.maxX - WX_BOUNDS.minX - 52)
        : WX_BOUNDS.minX + 26 + Math.random() * (WX_BOUNDS.maxX - WX_BOUNDS.minX - 52);
      const rz = seedIdx !== undefined
        ? WX_BOUNDS.minZ + 26 + hash2(41.9 + attempt, seedIdx * 2.13 + attempt * 3.7) * (WX_BOUNDS.maxZ - WX_BOUNDS.minZ - 52)
        : WX_BOUNDS.minZ + 26 + Math.random() * (WX_BOUNDS.maxZ - WX_BOUNDS.minZ - 52);
      if (sampleDistToLand(rx, rz) <= 44) return [rx, rz];
    }
    return [boardCenterX, boardCenterZ];
  }

  const windParticles = [];
  for (let p = 0; p < WIND_COUNT; p++) {
    const [x, z] = randomWeatherPoint(p);
    const seedA = hash2(p * 1.71, 29.1);
    const seedB = hash2(53.4, p * 2.41);
    const history = [];
    for (let s = 0; s <= WIND_SEGS; s++) history.push([x, z]);
    windParticles.push({ x, z, life: Math.floor(seedA * 90), maxLife: 68 + Math.floor(seedB * 56), history });
  }

  // Station world coordinates & microclimate DOM pins
  const weatherStationMeta = WEATHER_STATIONS.map((st) => {
    const [wx, wz] = latLonToWorld(st.lat, st.lon);
    let el = null;
    if (st.pin) {
      el = document.createElement('div');
      el.className = 'cal-wx-pin';
      el.hidden = true;
      stage.append(el);
    }
    return {
      ...st,
      wx,
      wz,
      el,
      pos: new T.Vector3(wx, sampleElev(wx, wz) + 15, wz),
      estW: 96,
      estH: 22,
    };
  });

  const weatherState = {
    loading: false,
    error: false,
    fetchedAt: 0,
    observedLabel: '',
    stations: null,
  };

  function sampleWindField(wx, wz) {
    const u = Math.max(0, Math.min(1, (wx - WX_BOUNDS.minX) / (WX_BOUNDS.maxX - WX_BOUNDS.minX)));
    const v = Math.max(0, Math.min(1, (wz - WX_BOUNDS.minZ) / (WX_BOUNDS.maxZ - WX_BOUNDS.minZ)));
    const gx = Math.min(WIND_GRID_N - 1, Math.floor(u * (WIND_GRID_N - 1)));
    const gz = Math.min(WIND_GRID_N - 1, Math.floor(v * (WIND_GRID_N - 1)));
    const idx = gz * WIND_GRID_N + gx;
    return [windGridU[idx], windGridV[idx]];
  }

  function rebuildWindVertexBuffers() {
    let ptr = 0;
    let cptr = 0;
    for (let p = 0; p < WIND_COUNT; p++) {
      const part = windParticles[p];
      const lifeFade = Math.sin((part.life / part.maxLife) * Math.PI);
      for (let s = 0; s < WIND_SEGS; s++) {
        const a = part.history[s];
        const b = part.history[s + 1];
        const ya = sampleElev(a[0], a[1]) + 24.0;
        const yb = sampleElev(b[0], b[1]) + 24.0;

        windPositions[ptr++] = a[0];
        windPositions[ptr++] = ya;
        windPositions[ptr++] = a[1];
        windPositions[ptr++] = b[0];
        windPositions[ptr++] = yb;
        windPositions[ptr++] = b[1];

        const headFracA = (1 - s / WIND_SEGS) * lifeFade;
        const headFracB = (1 - (s + 1) / WIND_SEGS) * lifeFade;
        windColors[cptr++] = 0.72 * headFracA;
        windColors[cptr++] = 0.93 * headFracA;
        windColors[cptr++] = 1.00 * headFracA;
        windColors[cptr++] = 0.48 * headFracB;
        windColors[cptr++] = 0.78 * headFracB;
        windColors[cptr++] = 0.96 * headFracB;
      }
    }
    windPosAttr.needsUpdate = true;
    windGeo.attributes.color.needsUpdate = true;
  }

  function stepWindStreamlines(dtSec) {
    const dt = Math.min(0.05, Math.max(0.008, dtSec));
    for (let p = 0; p < WIND_COUNT; p++) {
      const part = windParticles[p];
      const [vx, vz] = sampleWindField(part.x, part.z);
      const speedScale = 3.1;
      part.x += vx * speedScale * dt;
      part.z += vz * speedScale * dt;
      part.life += 1;

      const outOfBounds = part.x < WX_BOUNDS.minX + 14
        || part.x > WX_BOUNDS.maxX - 14
        || part.z < WX_BOUNDS.minZ + 14
        || part.z > WX_BOUNDS.maxZ - 14
        || sampleDistToLand(part.x, part.z) > 54;

      if (part.life >= part.maxLife || outOfBounds) {
        const [rx, rz] = randomWeatherPoint();
        part.x = rx;
        part.z = rz;
        part.life = 0;
        for (let s = 0; s <= WIND_SEGS; s++) {
          part.history[s][0] = rx;
          part.history[s][1] = rz;
        }
      } else {
        for (let s = WIND_SEGS; s > 0; s--) {
          part.history[s][0] = part.history[s - 1][0];
          part.history[s][1] = part.history[s - 1][1];
        }
        part.history[0][0] = part.x;
        part.history[0][1] = part.z;
      }
    }
    rebuildWindVertexBuffers();
  }

  // Regional temperature air-mass color ramp: cool marine/alpine blue -> mild mint -> warm desert/SoCal amber
  function sampleAirMassColor(tempF) {
    const tCoolMild = smoothstep(46, 61, tempF);
    const tMildWarm = smoothstep(61, 75, tempF);
    const tWarmHot = smoothstep(75, 90, tempF);

    let r = 74 + (116 - 74) * tCoolMild;
    let g = 166 + (222 - 166) * tCoolMild;
    let b = 236 + (196 - 236) * tCoolMild;

    r += (244 - r) * tMildWarm;
    g += (192 - g) * tMildWarm;
    b += (104 - b) * tMildWarm;

    r += (246 - r) * tWarmHot;
    g += (130 - g) * tWarmHot;
    b += (74 - b) * tWarmHot;

    return [r, g, b];
  }

  function paintSpatialWeather(records) {
    const pts = weatherStationMeta.map((meta, idx) => {
      const r = records[idx] || records[0];
      const speed = Math.max(2.0, Number(r.windMph) || 5);
      // Meteorological direction is wind FROM; flow vector points TOWARD (dir + 180)
      const toRad = ((Number(r.windDir) || 300) + 180) * DEG;
      const vx = speed * Math.sin(toRad);
      const vz = -speed * Math.cos(toRad);
      return {
        wx: meta.wx,
        wz: meta.wz,
        tempF: Number(r.tempF),
        cloud: Number(r.cloud) || 0,
        precip: Number(r.precip) || 0,
        snow: Number(r.snow) || 0,
        windMph: Number(r.windMph) || 0,
        windDir: Number(r.windDir) || 0,
        vx,
        vz,
      };
    });

    // 1. Paint IDW-interpolated regional air-mass thermal field + cloud/fog + rain + Sierra snow
    const size = weatherCanvas.width;
    const thermalMode = activeUseCase === 'weather';
    if (!clouds) { clouds = createClouds({ dusk: windowNight, elev: sampleElev, away: awayKm }); weatherGroup.add(clouds.mesh); }
    clouds.mesh.visible = !thermalMode; weatherCanopy.visible = thermalMode;
    if (!thermalMode) clouds.paint(pts);
    else {
    const img = weatherCtx.createImageData(size, size);
    const data = img.data;

    for (let py = 0; py < size; py++) {
      const v = py / (size - 1);
      const wz = WX_BOUNDS.minZ + (WX_BOUNDS.maxZ - WX_BOUNDS.minZ) * v;
      const edgeY = Math.min(v, 1 - v);

      for (let px = 0; px < size; px++) {
        const u = px / (size - 1);
        const wx = WX_BOUNDS.minX + (WX_BOUNDS.maxX - WX_BOUNDS.minX) * u;
        const edgeX = Math.min(u, 1 - u);
        const edgeMask = smoothstep(0.0, 0.08, Math.min(edgeX, edgeY));

        const dLand = sampleDistToLand(wx, wz);
        const wxGx = Math.max(0, Math.min(FRAME.w - 1, Math.round((wx - FRAME.x) / FRAME.step)));
        const wxGz = Math.max(0, Math.min(FRAME.h - 1, Math.round((wz - FRAME.z) / FRAME.step)));
        const overPac = isPacific[wxGz * FRAME.w + wxGx] > 0 || waterCell[wxGz * FRAME.w + wxGx] > 0;      // the channel between the islands is sea too, or it is left as dark dashes
        // Keep clouds strictly over California + immediate Pacific coast (zero ghostly overhang into black Nevada/Oregon void)
        const stateAirMask = (overPac ? (1 - smoothstep(2, 22, dLand)) : (1 - smoothstep(0, 22, dLand))) * edgeMask;
        if (stateAirMask <= 0.005) {
          const o = (py * size + px) * 4;
          data[o + 3] = 0;
          continue;
        }

        let wSum = 0;
        let cloudSum = 0;
        let precipSum = 0;
        let snowSum = 0;
        let tempSum = 0;

        for (let k = 0; k < pts.length; k++) {
          const pt = pts[k];
          const dx = wx - pt.wx;
          const dz = wz - pt.wz;
          const d2 = dx * dx + dz * dz + 2400;
          const w = 1 / (d2 * Math.sqrt(d2));
          wSum += w;
          cloudSum += pt.cloud * w;
          precipSum += pt.precip * w;
          snowSum += pt.snow * w;
          tempSum += pt.tempF * w;
        }

        const cloud = cloudSum / wSum;
        const precip = precipSum / wSum;
        const snow = snowSum / wSum;
        const tempF = tempSum / wSum;

        // Realistic live sky in Default mode (clear skies stay 100% clear; real cloud cover, rain & snow render where they actually are!).
        // Full thermal air-mass color wash activates when the user picks Use: Weather.
        const noise = fbm2(u * 8.2 + 1.3, v * 8.2 + 2.1);
        let r = 232;
        let g = 240;
        let b = 248;
        let a = 0;

        if (thermalMode) {
          const [airR, airG, airB] = sampleAirMassColor(tempF);
          r = airR;
          g = airG;
          b = airB;
          a = 0.24 + 0.06 * noise;
          const isoFrac = Math.abs(((tempF % 8) + 8) % 8 - 4);
          if (isoFrac < 0.24) {
            r = r * 0.85 + 240 * 0.15;
            g = g * 0.85 + 246 * 0.15;
            b = b * 0.85 + 250 * 0.15;
            a = Math.min(0.42, a + 0.06);
          }
        }

        // Organic live cloud & marine-layer banks — visible wherever real cloud cover exists right now
        const cloudMask = smoothstep(16, 94, cloud) * (0.48 + 0.68 * noise);
        // Keep cloud readable without flattening ridge-to-valley relief. Weather mode retains stronger coverage.
        const night = document.body.dataset.sky === 'night';
        const cloudAlpha = Math.min(thermalMode ? 0.55 : (night ? 0.23 : 0.32),
          cloudMask * (thermalMode ? 0.56 : (night ? 0.28 : 0.36)));
        if (cloudAlpha > 0.015) {
          const mix = cloudAlpha / (cloudAlpha + a * (1 - cloudAlpha) + 1e-4);
          r = r * (1 - mix) + (night ? 130 : 236) * mix;
          g = g * (1 - mix) + (night ? 153 : 243) * mix;
          b = b * (1 - mix) + (night ? 174 : 250) * mix;
          a = Math.max(a, a + cloudAlpha * (1 - a));
        }

        // Active rain & Sierra snow bands
        const precipIntensity = smoothstep(0.002, 0.14, precip + snow * 0.25);
        const isSnow = snow > 0.002 || (precip > 0.002 && tempF <= 35);
        if (precipIntensity > 0.01) {
          const pAlpha = Math.min(thermalMode ? 0.64 : 0.36, precipIntensity * (0.48 + 0.38 * noise));
          if (isSnow) {
            r = r * (1 - precipIntensity) + 230 * precipIntensity;
            g = g * (1 - precipIntensity) + 246 * precipIntensity;
            b = b * (1 - precipIntensity) + 255 * precipIntensity;
            a = Math.max(a, pAlpha);
          } else {
            r = r * (1 - precipIntensity) + 74 * precipIntensity;
            g = g * (1 - precipIntensity) + 196 * precipIntensity;
            b = b * (1 - precipIntensity) + 250 * precipIntensity;
            a = Math.max(a, pAlpha);
          }
        }

        const o = (py * size + px) * 4;
        data[o] = Math.min(255, Math.round(r));
        data[o + 1] = Math.min(255, Math.round(g));
        data[o + 2] = Math.min(255, Math.round(b));
        data[o + 3] = Math.round(Math.min(1, a * stateAirMask) * 255);
      }
    }
    weatherCtx.putImageData(img, 0, 0);
    weatherTex.needsUpdate = true;
    }

    // 2. Populate fast wind vector field grid for 60fps streamline advection
    for (let j = 0; j < WIND_GRID_N; j++) {
      const wz = WX_BOUNDS.minZ + (WX_BOUNDS.maxZ - WX_BOUNDS.minZ) * (j / (WIND_GRID_N - 1));
      for (let i = 0; i < WIND_GRID_N; i++) {
        const wx = WX_BOUNDS.minX + (WX_BOUNDS.maxX - WX_BOUNDS.minX) * (i / (WIND_GRID_N - 1));
        let wSum = 0;
        let vxSum = 0;
        let vzSum = 0;
        for (let k = 0; k < pts.length; k++) {
          const pt = pts[k];
          const dx = wx - pt.wx;
          const dz = wz - pt.wz;
          const w = 1 / (dx * dx + dz * dz + 3200);
          wSum += w;
          vxSum += pt.vx * w;
          vzSum += pt.vz * w;
        }
        const idx = j * WIND_GRID_N + i;
        windGridU[idx] = vxSum / wSum;
        windGridV[idx] = vzSum / wSum;
      }
    }

    // Seed initial trail lengths so even reduced-motion users see crisp wind flow strokes immediately
    for (let step = 0; step <= WIND_SEGS; step++) {
      stepWindStreamlines(0.048);
    }

    // 3. Populate microclimate readout pills
    for (let idx = 0; idx < weatherStationMeta.length; idx++) {
      const meta = weatherStationMeta[idx];
      if (!meta.el) continue;
      const r = records[idx];
      if (!r) continue;
      meta.el.textContent = '';

      const nameSpan = document.createElement('span');
      nameSpan.textContent = meta.short;
      const tempSpan = document.createElement('span');
      tempSpan.className = 'cal-wx-temp';
      const roundedTemp = Math.round(r.tempF);
      tempSpan.dataset.band = roundedTemp >= 72 ? 'warm' : (roundedTemp >= 55 ? 'mild' : 'cool');
      tempSpan.textContent = `${roundedTemp}°`;
      const windSpan = document.createElement('span');
      windSpan.className = 'cal-wx-wind';
      const windText = `${Math.round(r.windMph)} mph ${compassDirection(r.windDir)}`;
      windSpan.textContent = windText;

      meta.el.append(nameSpan, tempSpan, windSpan);
      meta.estW = Math.max(96, Math.ceil((meta.short.length + String(roundedTemp).length + windText.length + 3) * 6.2 + 24));
    }
    dirty = true;
  }

  function parseOpenMeteoResponse(json) {
    const list = Array.isArray(json) ? json : [json];
    const records = list.map((entry) => {
      const cur = entry && entry.current ? entry.current : {};
      return {
        tempF: Number(cur.temperature_2m ?? NaN),
        cloud: Number(cur.cloud_cover ?? 0),
        precip: Number(cur.precipitation ?? 0),
        snow: Number(cur.snowfall ?? 0),
        windMph: Number(cur.wind_speed_10m ?? NaN),
        windDir: Number(cur.wind_direction_10m ?? NaN),
        time: String(cur.time || ''),
      };
    });
    const rawTime = records[0] && records[0].time ? records[0].time : '';
    const match = rawTime.match(/T(\d{2}:\d{2})/);
    const observedLabel = match ? match[1] : getPacificClock(null).displayTime;
    return { records, observedLabel };
  }

  // The clouds fade out in the close views, so when it is cloudy there the badge says it and says they are hidden.
  // The time is the reading's own, never the previewed one.
  function weatherWords() {
    const at = controls.target, seen = weatherState.stations;
    let near = -1, best = Infinity;
    weatherStationMeta.forEach((m, i) => { const d = (m.wx - at.x) ** 2 + (m.wz - at.z) ** 2; if (d < best) { best = d; near = i; } });
    const hidden = camera.zoom > 4.3 && activeUseCase !== 'weather' && seen && seen[near] && Number(seen[near].cloud) >= 40;
    return hidden ? `Cloudy now, hidden up close, ${weatherState.observedLabel} PT · Open-Meteo` : `Weather now, ${weatherState.observedLabel} PT · Open-Meteo`;
  }

  async function ensureLiveWeather() {
    if (weatherState.loading) return;

    // 1. Check in-memory cache
    if (weatherState.stations && (Date.now() - weatherState.fetchedAt) < WEATHER_TTL_MS) {
      weatherGroup.visible = layerState.weather;
      setWeatherBadge(weatherWords(), 'ok');
      dirty = true;
      return;
    }

    // 2. Check sessionStorage cache (10-min TTL)
    try {
      const saved = sessionStorage.getItem(WEATHER_CACHE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.records) && parsed.records.length === WEATHER_STATIONS.length && (Date.now() - parsed.fetchedAt) < WEATHER_TTL_MS) {
          weatherState.stations = parsed.records;
          weatherState.fetchedAt = parsed.fetchedAt;
          weatherState.observedLabel = parsed.observedLabel || '';
          weatherState.error = false;
          paintSpatialWeather(parsed.records);
          weatherGroup.visible = layerState.weather;
          setWeatherBadge(weatherWords(), 'ok');
          return;
        }
      }
    } catch {
      // Ignore storage restrictions
    }

    // 3. Single batched 24-point Open-Meteo request
    weatherState.loading = true;
    weatherState.error = false;
    setWeatherBadge('Loading weather…', 'ok');

    const lats = WEATHER_STATIONS.map((s) => s.lat.toFixed(2)).join(',');
    const lons = WEATHER_STATIONS.map((s) => s.lon.toFixed(2)).join(',');
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=temperature_2m,cloud_cover,precipitation,rain,snowfall,wind_speed_10m,wind_direction_10m,weather_code&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=America%2FLos_Angeles`;

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 9000);
    try {
      const resp = await fetch(url, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const json = await resp.json();
      const { records, observedLabel } = parseOpenMeteoResponse(json);
      if (!records.length || records.some((q) => !Number.isFinite(q.tempF + q.windMph + q.windDir))) throw new Error('Incomplete weather response');

      weatherState.stations = records;
      weatherState.fetchedAt = Date.now();
      weatherState.observedLabel = observedLabel;
      weatherState.error = false;

      try {
        sessionStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify({
          fetchedAt: weatherState.fetchedAt,
          observedLabel,
          records,
        }));
      } catch {
        // Ignore storage quota errors
      }

      paintSpatialWeather(records);
      if (layerState.weather) {
        weatherGroup.visible = true;
        setWeatherBadge(weatherWords(), 'ok');
      }
    } catch {
      clearTimeout(timer);
      weatherState.error = true;
      weatherGroup.visible = false;
      if (layerState.weather) {
        setWeatherBadge('Weather unavailable', 'error');
      }
    } finally {
      weatherState.loading = false;
      dirty = true;
    }
  }

  // --- Regional Labels, Highway Shields & Unified Local Search Catalog ---
  const pinItems = [];
  const shieldItems = [];
  const searchCatalog = [];

  for (const item of DETAIL_CATALOG) {
    const [wx, wz] = latLonToWorld(item.center[0], item.center[1]);
    searchCatalog.push({
      id: item.id,
      name: item.name,
      shortName: item.shortName,
      wx,
      wz,
      zoom: item.cameraZoom,
      url: item.url,
      note: item.note,
      aliases: item.aliases || [],
      presetKey: item.inMapPreset || (item.id === 'bay-area' ? 'bay' : null),
      ensureLayer: 'cities',
    });

    if (!item.url && !item.inMapPreset) continue;
    const a = document.createElement(item.url ? 'a' : 'button');
    a.className = 'cal-pin cal-pin--exhibit';
    if (item.accent === 'gold') a.dataset.accent = 'gold';
    if (item.url) {
      a.href = item.url;
      a.setAttribute('aria-label', `Open ${item.name} miniature`);
    } else {
      a.type = 'button';
      a.dataset.inmapPreset = item.inMapPreset;
      a.setAttribute('aria-label', `Focus ${item.name} close-up`);
      a.addEventListener('click', () => {
        goToPreset(item.inMapPreset);
        detailsEl.hidden = true;
        infoToggle.setAttribute('aria-expanded', 'false');
      });
    }

    // a dot on the real spot and a fine line from it to the name, so the name never covers its own city
    const lead = document.createElement('span');
    lead.className = 'cal-lead';
    if (item.accent === 'gold') lead.dataset.accent = 'gold';
    lead.setAttribute('aria-hidden', 'true');
    lead.hidden = true;
    const txt = document.createElement('span');
    txt.textContent = item.shortName;
    const arr = document.createElement('span');
    arr.className = 'cal-pin-arrow';
    arr.setAttribute('aria-hidden', 'true');
    arr.textContent = '→';
    a.append(txt, arr);
    stage.append(lead, a);

    pinItems.push({
      id: item.id,
      name: item.name,
      lat: item.center[0],
      lon: item.center[1],
      minZoom: 0,
      layer: 'cities',
      kind: 'exhibit',
      priority: item.tier === 'city' ? 1.0 : (item.tier === 'airport' ? 1.4 : 1.55),
      el: a,
      lead,
      pos: new T.Vector3(wx, sampleElev(wx, wz), wz),
      estW: item.shortName.length * 7.2 + 30,
      estH: 26,
    });
  }

  for (const place of REGIONAL_PLACES) {
    const [wx, wz] = latLonToWorld(place.lat, place.lon);
    if (!place.unlisted) searchCatalog.push({
      id: slug(place.name),
      name: place.name,
      shortName: place.name,
      wx,
      wz,
      zoom: place.zoom,
      view: place.view || null,
      url: null,
      note: place.note,
      aliases: place.aliases || [],
      presetKey: null,
      ensureLayer: place.layer,
    });

    const el = document.createElement('span');
    el.className = place.kind === 'landmark'
      ? `cal-pin cal-pin--landmark${place.subtype === 'water' ? ' cal-pin--water' : ''}`
      : 'cal-pin cal-pin--city';
    el.textContent = place.text || place.name;
    if (place.text?.includes('\n')) el.classList.add('cal-pin--two');
    if (place.minor) el.classList.add('cal-pin--minor');
    if (place.mark) el.classList.add('cal-pin--mark');
    if (place.mark === 'dot') el.classList.add('cal-pin--spot');      // a place among the peaks, not a summit
    if (place.side) el.classList.add(place.side < 0 ? 'cal-pin--left' : 'cal-pin--right');
    if (place.lift !== undefined) el.classList.add('cal-pin--close');
    stage.append(el);
    // a close-up landmark's name stands above it on a fine line, so the landmark itself stays in view
    let lead = null;
    if (place.needsLa || place.needsSac) {
      el.classList.add('cal-pin--chip');
      lead = document.createElement('span');
      lead.className = 'cal-lead cal-lead--sight';
      lead.setAttribute('aria-hidden', 'true');
      lead.hidden = true;
      stage.append(lead);
    }

    const spotAt = ([lat, lon]) => {
      const [x, z] = latLonToWorld(lat, lon);
      return new T.Vector3(x, sampleElev(x, z) + (place.lift ?? (place.side || place.wide ? 0 : place.kind === 'landmark' ? 7.5 : 5.0)), z);
    };
    pinItems.push({
      id: slug(place.name),
      name: place.name,
      lat: place.lat,
      lon: place.lon,
      minZoom: place.minZoom || 0,
      maxZoom: place.maxZoom || Infinity,
      layer: place.layer,
      kind: place.kind,
      priority: place.priority,
      el,
      lead,
      side: place.side || 0,
      gap: place.gap || 0,
      minor: Boolean(place.minor),
      mark: Boolean(place.mark),
      needsSac: Boolean(place.needsSac),
      needsLa: Boolean(place.needsLa),
      pos: spotAt(place.at || [place.lat, place.lon]),
      valleyPos: place.atValley ? spotAt(place.atValley) : null,
      phonePos: place.atPhone ? spotAt(place.atPhone) : null,
      underPos: place.under ? spotAt(place.under) : null,      // a second place for the name when the first is taken
      wide: place.wide ? { ...place.wide, pos: spotAt(place.wide.at) } : null,      // beside a lake while it is too small to hold its name
      full: place.text || place.name,
      short: place.short || null,
      left: Boolean(place.left),
      leftWide: Boolean(place.leftWide),      // on the phone's whole state, out over the sea
      ashore: place.ashore ? spotAt(place.ashore) : null,      // the island's south shore: named only while the island itself is in view
      peak: place.mark === true,
      texts: place.textPhone ? [place.text || place.name, place.textPhone] : null,
      estW: place.name.length * 6.8 + 20,
      estH: 22,
    });
  }

  for (const spot of SEARCH_ONLY) {
    const [wx, wz] = latLonToWorld(spot.lat, spot.lon);
    searchCatalog.push({ presetKey: null, ...spot, id: `find-${slug(spot.name)}`, shortName: spot.name, wx, wz, url: null, ensureLayer: null });
  }

  for (const hwy of HIGHWAY_SEARCH_ENTRIES) {
    const [wx, wz] = latLonToWorld(hwy.lat, hwy.lon);
    searchCatalog.push({
      id: hwy.id,
      name: hwy.name,
      shortName: hwy.name,
      wx,
      wz,
      zoom: hwy.zoom,
      url: null,
      note: hwy.note,
      aliases: hwy.aliases || [],
      presetKey: null,
      ensureLayer: 'roads',
    });
  }

  for (const sh of HIGHWAY_SHIELDS) {
    const [wx, wz] = latLonToWorld(sh.lat, sh.lon);
    const el = document.createElement('span');
    el.className = sh.interstate ? 'cal-shield cal-shield--interstate' : 'cal-shield';
    el.textContent = sh.label;
    stage.append(el);
    shieldItems.push({
      el,
      minZoom: sh.minZoom || 0,
      pos: new T.Vector3(wx, sampleElev(wx, wz) + 0.6, wz),
      estW: sh.label.length * 6 + 14,
      estH: 18,
    });
  }

  const seenNames = new Set();
  for (const entry of searchCatalog) {
    if (seenNames.has(entry.name)) continue;
    seenNames.add(entry.name);
    const opt = document.createElement('option');
    opt.value = entry.name;
    searchList.append(opt);
  }

  // --- Layer & Use Case State (live weather ON by default so California reflects real conditions!) ---
  const layerState = {
    roads: true,
    footprints: false,
    cities: true,
    landmarks: true,
    weather: true,
    alertCameras: false,
  };
  const alertCameras=installAlertCameras(stage,({id,name,lat,lon,button})=>{
    const [wx,wz]=latLonToWorld(lat,lon);
    pinItems.push({id:'alert-'+id,name,lat,lon,minZoom:0,layer:'alertCameras',kind:'camera',
      priority:6,el:button,pos:new T.Vector3(wx,sampleElev(wx,wz)+5,wz),estW:30,estH:30});
  },()=>{dirty=true;},(lat,lon)=>{
    const [x,z]=latLonToWorld(lat,lon);
    const point=new T.Vector3(x,sampleElev(x,z)+5,z).project(camera);
    return {x:(1+point.x)*stage.clientWidth/2,y:(1-point.y)*stage.clientHeight/2,visible:Math.abs(point.z)<1};
  });
  let activeUseCase = 'default';
  let featuredPinId = null;
  let lastWeatherThermalMode = false;

  function applyVisualMode() {
    footprintsGroup.visible = layerState.footprints;
    roadsGroup.visible = layerState.roads;

    const boostExhibits = activeUseCase === 'exhibits';
    const boostTopo = activeUseCase === 'topography';
    const weatherFocus = activeUseCase === 'weather';

    syncFootprintOpacity();

    for (const pin of pinItems) {
      const dimmed = (boostExhibits && pin.kind !== 'exhibit')
        || (boostTopo && pin.kind === 'city')
        || (weatherFocus && pin.kind === 'city');
      pin.el.classList.toggle('cal-pin--dimmed', dimmed);
      pin.el.classList.toggle('cal-pin--featured', pin.id === featuredPinId);
    }

    windLines.visible=layerState.weather&&activeUseCase==='weather';
    if (layerState.weather) {
      ensureLiveWeather();
      const wantThermal = activeUseCase === 'weather';
      if (weatherState.stations && wantThermal !== lastWeatherThermalMode) {
        lastWeatherThermalMode = wantThermal;
        paintSpatialWeather(weatherState.stations);
      }
      weatherGroup.visible = Boolean(weatherState.stations) && !weatherState.error;
    } else {
      weatherGroup.visible = false;
      weatherBadge.hidden = true;
      for (const st of weatherStationMeta) {
        if (st.el) st.el.hidden = true;
      }
    }

    updateRoadDetailForZoom();
    updateLayersCount(layerState);
    alertCameras.set(layerState.alertCameras);
    dirty = true;
  }

  function setLayer(name, enabled) {
    layerState[name] = enabled;
    const input = layerInputs.find((i) => i.dataset.layer === name);
    if (input) input.checked = enabled;
    applyVisualMode();
  }

  useCaseSelect.addEventListener('change', () => {
    activeUseCase = useCaseSelect.value;
    if (activeUseCase === 'default') {
      layerState.roads = true;
      layerState.footprints = false;
      layerState.cities = true;
      layerState.landmarks = true;
      layerState.weather = true;
    } else if (activeUseCase === 'exhibits') {
      layerState.roads = true;
      layerState.footprints = true;
      layerState.cities = true;
      layerState.landmarks = false;
      layerState.weather = false;
    } else if (activeUseCase === 'weather') {
      layerState.roads = true;
      layerState.footprints = false;
      layerState.cities = true;
      layerState.landmarks = false;
      layerState.weather = true;
    } else if (activeUseCase === 'topography') {
      layerState.roads = false;
      layerState.footprints = false;
      layerState.cities = true;
      layerState.landmarks = true;
      layerState.weather = false;
    }
    for (const input of layerInputs) {
      input.checked = Boolean(layerState[input.dataset.layer]);
    }
    applyVisualMode();
  });

  for (const input of layerInputs) {
    input.addEventListener('change', () => {
      layerState[input.dataset.layer] = input.checked;
      applyVisualMode();
    });
  }

  // --- Camera Sizing, Modes & Smooth Flights ---
  let cameraMode = 'tilted';
  let activePreset = 'state';
  let activeFlight = null;

  const DEFAULT_RADIUS = 1220;
  const _sph = new T.Spherical();
  const _offset = new T.Vector3();

  function fitViewport() {
    const w = stage.clientWidth;
    const ht = stage.clientHeight;
    if (!w || !ht) return;
    const ratio = w / ht;
    const v = Math.max(1260, 1080 / ratio);
    camera.left = (-v * ratio) / 2;
    camera.right = (v * ratio) / 2;
    camera.top = v / 2;
    camera.bottom = -v / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(w, ht);
    if (!weatherBadge.hidden && headerEl) {
      weatherBadge.style.top = `${Math.round(headerEl.getBoundingClientRect().bottom + (window.innerWidth < 760 ? 5 : 8))}px`;
    }
    if (!searchFeedback.hidden && headerEl) {
      searchFeedback.style.top = `${Math.round(headerEl.getBoundingClientRect().bottom + 8)}px`;
    }
    dirty = true;
  }

  // On an ordinary desktop screen the two widest views are drawn at twice the pixels, so the state line and the
  // coast come out as clean lines. Closer views, phones and sharper screens keep their own setting.
  const baseRatio = renderer.getPixelRatio();
  function syncSharpness() {
    const want = baseRatio < 1.5 && window.innerWidth >= 820 && !lowPowerDevice && wideLook.value > 0.5 ? 2
      : baseRatio === 1.8 && wideLook.value > 0.5 ? Math.min(devicePixelRatio, 2) : baseRatio;      // whole pixels on a 2x phone, so edges are not resampled
    if (renderer.getPixelRatio() !== want) renderer.setPixelRatio(want);
  }

  function applyPolarLock() {
    if (cameraMode === 'top') {
      controls.minPolarAngle = 0.001;
      controls.maxPolarAngle = 0.012;
    } else {
      controls.minPolarAngle = 0.02;
      controls.maxPolarAngle = 1.24;
    }
  }

  function cancelFlight() {
    if (!activeFlight) return;
    activeFlight = null;
    applyPolarLock();
    controls.update();
  }

  // Sacramento and central Los Angeles have real buildings to look at, so the camera may go closer there than anywhere else
  const [sacX, sacZ] = latLonToWorld(38.5790, -121.4945), [dtlaX, dtlaZ] = latLonToWorld(34.0720, -118.2800);
  function setReach(tx, tz) {
    if (Math.hypot(tx - sacX, tz - sacZ) < 12 || Math.hypot(tx - dtlaX, tz - dtlaZ) < 9) controls.maxZoom = 360.0;
    else if (camera.zoom <= 240) controls.maxZoom = 240.0;
  }

  function setCameraPose(tx, tz, zoom, polar, azimuth, syncControls = true) {
    setReach(tx, tz);
    controls.target.set(tx, 0, tz);
    _sph.set(DEFAULT_RADIUS, polar, azimuth);
    _offset.setFromSpherical(_sph);
    camera.position.copy(controls.target).add(_offset);
    camera.lookAt(controls.target);
    camera.zoom = T.MathUtils.clamp(zoom, controls.minZoom, controls.maxZoom);
    camera.updateProjectionMatrix();
    if (syncControls) {
      applyPolarLock();
      controls.update();
    }
    dirty = true;
  }

  // a drag still gliding is stopped where it is, so it cannot push the view off its mark after the flight lands
  function stopGlide() {
    const soft = controls.enableDamping, at = controls.target.clone(), from = camera.position.clone();
    controls.enableDamping = false; controls.update(); controls.enableDamping = soft;
    controls.target.copy(at); camera.position.copy(from); camera.lookAt(at);
  }

  function flyTo({ tx, tz, zoom, polar, azimuth, duration = 760, instant = false, hold = 0 }) {
    stopGlide();
    setReach(tx, tz);
    _offset.copy(camera.position).sub(controls.target);
    _sph.setFromVector3(_offset);
    const fromPolar = _sph.phi;
    const fromAz = _sph.theta;

    const targetPolar = polar !== undefined
      ? polar
      : (cameraMode === 'top' ? 0.006 : fromPolar);
    const targetAz = azimuth !== undefined ? azimuth : fromAz;
    const targetZoom = T.MathUtils.clamp(zoom !== undefined ? zoom : camera.zoom, controls.minZoom, controls.maxZoom);

    // hold: the ground this many pixels below the screen's middle stays where it is while the zoom changes
    const slide = hold ? hold * (camera.top - camera.bottom) / stage.clientHeight / Math.cos(fromPolar) : 0, slideX = slide * Math.sin(fromAz), slideZ = slide * Math.cos(fromAz);
    if (hold) {
      const by = 1 / camera.zoom - 1 / targetZoom;
      tx = T.MathUtils.clamp(tx + slideX * by, minX - 80, maxX + 80); tz = T.MathUtils.clamp(tz + slideZ * by, minZ - 80, maxZ + 80);
    }

    if (instant || reducedMotion.matches) {
      activeFlight = null;
      setCameraPose(tx, tz, targetZoom, targetPolar, targetAz, true);
      return;
    }

    let dAz = ((targetAz - fromAz + Math.PI) % (2 * Math.PI)) - Math.PI;
    if (dAz < -Math.PI) dAz += 2 * Math.PI;

    controls.minPolarAngle = 0.001;
    controls.maxPolarAngle = 1.24;

    activeFlight = {
      start: performance.now(),
      duration,
      fromTx: controls.target.x,
      fromTz: controls.target.z,
      fromZoom: camera.zoom,
      fromPolar,
      fromAz,
      toTx: tx,
      toTz: tz,
      toZoom: targetZoom,
      toPolar: targetPolar,
      toAz: fromAz + dAz,
      hold: Boolean(hold),
    };
    dirty = true;
  }

  function setPresetState(key) {
    activePreset = key;
    for (const btn of presetButtons) {
      btn.setAttribute('aria-pressed', String(btn.dataset.cal === key));
    }
  }

  // The lit region follows the camera: it stays while its own ground is in view and changes once the camera is plainly somewhere else.
  const inBox = (key, lat, lon, slack = 0) => { const b = REGION_FOCUS_BOUNDS[key]; return lat > b.minLat - slack && lat < b.maxLat + slack && lon > b.minLon - slack && lon < b.maxLon + slack; };
  const HOLD_ZOOM = { norcal: 1.25, bay: 4.5, sacramento: 10, valley: 1.25, socal: 2 };
  function regionAt(lat, lon, zoom) {
    if (zoom >= 14 && inBox('sacramento', lat, lon)) return 'sacramento';
    if (zoom >= (activePreset ? 6 : 4.6) && inBox('bay', lat, lon)) return 'bay';      // a search lands on a Bay place a little wider
    if (zoom < 1.9) return 'state';
    if (lat < 35.15 && inBox('socal', lat, lon)) return zoom < 2.6 ? 'state' : 'socal';
    if (lat < 38.3 && inBox('valley', lat, lon) && lon > -119.5 - (lat - 35.1) * 0.75) return 'valley';      // east of the Coast Ranges
    return inBox('norcal', lat, lon) ? 'norcal' : inBox('socal', lat, lon) ? 'socal' : 'state';
  }
  function followRegion() {
    const zoom = camera.zoom, lat = 37.2 - controls.target.z / 110.57, lon = controls.target.x / (111.32 * Math.cos(37.2 * DEG)) - 119.4;
    const next = regionAt(lat, lon, zoom), closeUp = next === 'sacramento' || next === 'bay';
    if (next === activePreset) return;
    if (activePreset === 'state' && zoom < 4.2) return;
    const held = HOLD_ZOOM[activePreset] && zoom >= HOLD_ZOOM[activePreset] && inBox(activePreset, lat, lon, 0.3);
    if (held && (!closeUp || activePreset === 'bay' || activePreset === 'sacramento')) return;
    setPresetState(next);
    dirty = true;
  }

  function goToPreset(key, { instant = false, arrival = false } = {}) {
    alertCameras.close();
    const preset = REGION_PRESETS[key] || REGION_PRESETS.state;
    const [tx, tz] = latLonToWorld(preset.lat, preset.lon);
    const zoom = preset.zoom;
    const polar = cameraMode === 'top' ? 0.006 : preset.polar;
    featuredPinId = null;
    applyVisualMode();
    setPresetState(key);

    if (key === 'bay' && bayDetail) {
      void bayDetail.ensureLoaded();
    }
    if (key === 'sacramento' && statewideCities) {
      void statewideCities.ensureSacramentoLoaded();
    }
    if (arrival && !reducedMotion.matches) {
      setCameraPose(tx, tz, zoom * 0.80, 0.22, preset.azimuth, false);
      flyTo({ tx, tz, zoom, polar, azimuth: preset.azimuth, duration: 960, instant: false });
      return;
    }
    flyTo({ tx, tz, zoom, polar, azimuth: preset.azimuth, instant });
  }

  function setCameraMode(mode, animate = true) {
    cameraMode = mode;
    controls.enableRotate = mode === 'tilted';
    for (const btn of camModeButtons) {
      btn.setAttribute('aria-pressed', String(btn.dataset.camMode === mode));
    }
    flyTo({
      tx: controls.target.x,
      tz: controls.target.z,
      zoom: camera.zoom,
      polar: mode === 'top' ? 0.006 : 0.40,
      duration: 620,
      instant: !animate,
    });
  }

  for (const evt of ['pointerdown', 'wheel', 'touchstart']) {
    canvas.addEventListener(evt, cancelFlight, { passive: true });
  }
  canvas.addEventListener('keydown', cancelFlight);

  for (const btn of presetButtons) {
    btn.addEventListener('click', () => goToPreset(btn.dataset.cal));
  }

  for (const btn of camModeButtons) {
    btn.addEventListener('click', () => setCameraMode(btn.dataset.camMode, true));
  }

  resetBtn.addEventListener('click', () => {
    searchFeedback.hidden = true;
    cameraMode = 'tilted';
    controls.enableRotate = true;
    controls.minPolarAngle = 0.02;
    controls.maxPolarAngle = 1.24;
    for (const btn of camModeButtons) {
      btn.setAttribute('aria-pressed', String(btn.dataset.camMode === 'tilted'));
    }
    goToPreset(REGION_PRESETS[activePreset] ? activePreset : 'state');      // back to the opening of the view you are in
  });

  // the panels standing over the map right now (a closed Layers panel still has a size, so ask whether it is open)
  const openPanels = () => [movePanel.hidden ? null : movePanel, layersDetails.open ? layersDetails.querySelector('.sf-popover') : null].filter(Boolean);
  // on a phone the panels cover part of the map: how far the middle of what is left lies below the screen's own middle, in pixels
  function openMiddle() {
    const s = stage.getBoundingClientRect(), dock = document.querySelector('#cal-dock');
    const top = headerEl.getBoundingClientRect().bottom + (weatherBadge.hidden ? 6 : 26);
    let bottom = dock.getBoundingClientRect().top;
    for (const el of openPanels()) bottom = Math.min(bottom, el.getBoundingClientRect().top);
    return bottom - top < 100 ? 0 : (top + bottom) / 2 - (s.top + s.bottom) / 2;
  }

  for (const btn of zoomButtons) {
    btn.addEventListener('click', () => {
      const factor = btn.dataset.calZoom === 'in' ? 1.32 : 0.76;
      const targetZoom = T.MathUtils.clamp(camera.zoom * factor, controls.minZoom, controls.maxZoom);
      flyTo({
        tx: controls.target.x,
        tz: controls.target.z,
        zoom: targetZoom,
        duration: 320,
        hold: window.innerWidth < 760 ? openMiddle() : 0,
      });
    });
  }

  // --- Working Move Popover (Pan + Turn + Tilt, tap or press-and-hold) ---
  moveToggle.addEventListener('click', () => {
    const open = movePanel.hidden;
    movePanel.hidden = !open;
    moveToggle.setAttribute('aria-expanded', String(open));
    if (open) {
      layersDetails.open = false;
      detailsEl.hidden = true;
      infoToggle.setAttribute('aria-expanded', 'false');
    }
  });

  const panForward = new T.Vector3();
  const panRight = new T.Vector3();
  const upAxis = new T.Vector3(0, 1, 0);

  function applyMoveAction(action) {
    cancelFlight();
    _offset.copy(camera.position).sub(controls.target);
    _sph.setFromVector3(_offset);

    if (action.startsWith('pan-')) {
      panForward.copy(controls.target).sub(camera.position);
      panForward.y = 0;
      if (panForward.lengthSq() < 1e-4) {
        panForward.set(-Math.sin(_sph.theta), 0, -Math.cos(_sph.theta));
      } else {
        panForward.normalize();
      }
      panRight.crossVectors(panForward, upAxis).normalize();

      const step = 52 / Math.max(camera.zoom, 0.7);
      const delta = new T.Vector3();
      if (action === 'pan-n') delta.copy(panForward).multiplyScalar(step);
      if (action === 'pan-s') delta.copy(panForward).multiplyScalar(-step);
      if (action === 'pan-e') delta.copy(panRight).multiplyScalar(step);
      if (action === 'pan-w') delta.copy(panRight).multiplyScalar(-step);

      const nextX = T.MathUtils.clamp(controls.target.x + delta.x, minX - 80, maxX + 80);
      const nextZ = T.MathUtils.clamp(controls.target.z + delta.z, minZ - 80, maxZ + 80);
      const dx = nextX - controls.target.x;
      const dz = nextZ - controls.target.z;
      controls.target.x = nextX;
      controls.target.z = nextZ;
      camera.position.x += dx;
      camera.position.z += dz;
      controls.update();
      dirty = true;
      return;
    }

    if (action === 'turn-l' || action === 'turn-r') {
      _sph.theta += action === 'turn-l' ? 0.22 : -0.22;
      _offset.setFromSpherical(_sph);
      camera.position.copy(controls.target).add(_offset);
      controls.update();
      dirty = true;
      return;
    }

    if (action === 'tilt-up' || action === 'tilt-down') {
      if (cameraMode === 'top' && action === 'tilt-down') {
        cameraMode = 'tilted';
        controls.enableRotate = true;
        controls.minPolarAngle = 0.02;
        controls.maxPolarAngle = 1.24;
        for (const btn of camModeButtons) {
          btn.setAttribute('aria-pressed', String(btn.dataset.camMode === 'tilted'));
        }
      }
      const nextPhi = T.MathUtils.clamp(
        _sph.phi + (action === 'tilt-down' ? 0.14 : -0.14),
        controls.minPolarAngle,
        controls.maxPolarAngle
      );
      _sph.phi = nextPhi;
      _offset.setFromSpherical(_sph);
      camera.position.copy(controls.target).add(_offset);
      controls.update();
      dirty = true;
    }
  }

  let moveRepeatTimer = null;
  const stopMoveRepeat = () => {
    if (moveRepeatTimer !== null) {
      clearInterval(moveRepeatTimer);
      moveRepeatTimer = null;
    }
  };

  for (const btn of moveButtons) {
    const action = btn.dataset.move;
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      stopMoveRepeat();
      applyMoveAction(action);
      moveRepeatTimer = setInterval(() => applyMoveAction(action), 115);
    });
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        applyMoveAction(action);
      }
    });
  }
  window.addEventListener('pointerup', stopMoveRepeat);
  window.addEventListener('pointercancel', stopMoveRepeat);
  window.addEventListener('blur', stopMoveRepeat);

  document.addEventListener('pointerdown', (e) => {
    if (!movePanel.hidden && !movePanel.contains(e.target) && !moveToggle.contains(e.target)) {
      movePanel.hidden = true;
      moveToggle.setAttribute('aria-expanded', 'false');
    }
    if (layersDetails.open && !layersDetails.contains(e.target)) {
      layersDetails.open = false;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    detailsEl.hidden = true;
    infoToggle.setAttribute('aria-expanded', 'false');
    layersDetails.open = false;
    movePanel.hidden = true;
    moveToggle.setAttribute('aria-expanded', 'false');
    searchFeedback.hidden = true;
  });

  // --- Client-Side Local Search (Zero Outbound Requests) ---
  function findBestPlace(query) {
    const q = fold(query.trim()).replace(/^(?:highway|hwy|route|freeway)\s+(?=\d)/, '');
    if (!q) return null;

    let best = null;
    let bestScore = -1;
    for (const item of searchCatalog) {
      const names = [item.name, item.shortName, ...item.aliases].map(fold);
      let score = -1;
      for (const n of names) {
        if (n === q) score = Math.max(score, 100);
        else if (n.startsWith(q)) score = Math.max(score, 80 - (n.length - q.length) * 0.2);
        else if (n.includes(q)) score = Math.max(score, 50);
      }
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    }
    return best;
  }

  searchInput.addEventListener('input', () => {
    if (!searchInput.value.trim()) {
      featuredPinId = null;
      searchFeedback.hidden = true;
      applyVisualMode();
    }
  });

  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = searchInput.value.trim();
    if (!raw) {
      featuredPinId = null;
      searchFeedback.hidden = true;
      applyVisualMode();
      return;
    }
    const match = findBestPlace(raw);
    if (!match) {
      showSearchToast(`No match for "${raw}"`, 'Try San Francisco, Los Angeles, Yosemite, Big Sur, Death Valley, or I-5.', null, null);
      return;
    }

    featuredPinId = match.id;
    if (match.ensureLayer && !layerState[match.ensureLayer]) {
      setLayer(match.ensureLayer, true);
    } else {
      applyVisualMode();
    }

    if (match.presetKey && REGION_PRESETS[match.presetKey]) {
      goToPreset(match.presetKey);
    } else {
      setPresetState(match.presetKey || '');
      const tilted = cameraMode !== 'top', view = tilted ? match.view : null;      // some places have a best side and a best tilt
      const [tx, tz] = view ? latLonToWorld(...view.at) : [match.wx, match.wz];
      flyTo({ tx, tz, zoom: view ? view.zoom : match.zoom, polar: view ? view.polar : tilted ? 0.48 : 0.006, azimuth: view ? view.azimuth : undefined });
    }
    showSearchToast(
      match.name,
      match.note,
      match.url,
      match.url ? `Step into ${match.shortName}` : null
    );
    searchInput.blur();
    if (window.innerWidth < 760) {      // on a phone the panel would cover the place just found
      detailsEl.hidden = true;
      infoToggle.setAttribute('aria-expanded', 'false');
      searchFeedback.style.top = `${Math.round(headerEl.getBoundingClientRect().bottom + 30)}px`;
    }
  });

  // --- Proximity "Step inside" Pill ---
  const tierRank = { airport: 0, city: 1, region: 2 };
  const exhibitEntries = DETAIL_CATALOG
    .filter((d) => Boolean(d.url))
    .sort((a, b) => (tierRank[a.tier] ?? 9) - (tierRank[b.tier] ?? 9))
    .map((item) => {
      const [wx, wz] = latLonToWorld(item.center[0], item.center[1]);
      return { item, wx, wz };
    });

  let activeStepInId = null;
  const phoneBarNow = matchMedia('(max-width: 759px)');

  function updateStepInside() {
    let matched = null;
    for (const entry of exhibitEntries) {
      if (camera.zoom < entry.item.enterZoom) continue;
      const distKm = Math.hypot(controls.target.x - entry.wx, controls.target.z - entry.wz);
      if (distKm <= entry.item.enterRadiusKm) {
        matched = entry.item;
        break;
      }
    }

    if (!matched) {
      if (activeStepInId !== null) {
        activeStepInId = null;
        stepInEl.hidden = true;
      }
      return;
    }

    if (activeStepInId !== matched.id) {
      activeStepInId = matched.id;
      stepInEl.href = matched.url;
      stepInEl.textContent = '';
      const dot = document.createElement('span');
      dot.className = 'sf-step-dot';
      dot.style.background = matched.accentHex || '#8ff5cf';
      dot.setAttribute('aria-hidden', 'true');
      const label = document.createElement('span');
      label.textContent = `Step into ${matched.shortName} →`;
      stepInEl.append(dot, label);
    }
    // on a phone the city's own name is already the way in, whenever it is in the picture
    stepInEl.hidden = phoneBarNow.matches && pinItems.some((p) => p.id === matched.id && !p.el.hidden);
  }

  // --- Render & Collision-Aware Label / Shield / Microclimate Projection ---
  const _proj = new T.Vector3();

  // names that would sit right on the small thing they name step aside, in screen pixels
  const SKYLINE_KM = { 'Los Angeles': 3.8, 'San Diego': 2.8, 'Long Beach': 2.0, 'San José': 1.2 };
  const LABEL_ASIDE = { 'Channel Islands': [52, 30] };
  // where a linked name may stand, in pixels from its city to the name's near end; the first clear place wins
  const EXHIBIT_ASIDE = {
    sf: [[-34, 12], [-34, -18], [30, 34]],
    sacramento: [[-26, -24], [26, -26], [-26, 26], [26, 26]],
    sjc: [[-30, 26], [-34, 6], [30, -30], [30, 26]],
  };
  const EXHIBIT_ASIDE_BAY = {
    sf: [[-104, 52], [-46, 10], [-34, 46], [40, 44]],
    sjc: [[46, -46], [-52, 34], [-46, -30]],
  };
  const EXHIBIT_ASIDE_PHONE = {
    sf: [[-46, 10], [-34, 46], [40, 44]],
    sjc: [[34, -40], [-52, 34], [-46, -30]],
  };

  const EXHIBIT_ASIDE_VALLEY = { sjc: [[30, 28], [30, -30]] };      // below the bay on a phone, which leaves Stockton its name

  // A label's looks are decided on paper first and written to the page afterwards, only where something changed. Its size is
  // read once for each wording and kept until the window, the fonts or the use case change.
  const labelFaces = new Map();
  class LabelFace {
    constructor(el) { this.el = el; this.hidden = el.hidden; this.text = null; this.marks = {}; this.move = this.wide = this.dot = this.key = ''; this.size = null; this.sizes = new Map(); this.done = { text: null, move: '', wide: '', dot: '', marks: {} }; }
    mark(name, on) { this.marks[name] = Boolean(on); }
    get words() { return this.text ?? (this.text = this.done.text = this.el.textContent); }
    set words(value) { this.text = value; }
    dress() {
      if (this.text !== this.done.text) this.el.textContent = this.done.text = this.text;
      for (const name in this.marks) if (this.marks[name] !== this.done.marks[name]) this.el.classList.toggle(name, this.done.marks[name] = this.marks[name]);
    }
    measure() {
      const key = `${this.text ?? this.el.textContent}|${this.marks['cal-pin--quiet'] ? 1 : 0}${this.marks['cal-pin--two'] ? 1 : 0}`;
      const known = this.sizes.get(key); if (known) return known;
      const was = this.el.hidden; this.dress(); this.el.hidden = false;
      const size = [this.el.offsetWidth, this.el.offsetHeight]; this.el.hidden = was;
      if (size[0]) this.sizes.set(key, size);
      return size;
    }
    get width() { return this.hidden ? 0 : this.measure()[0]; }
    get height() { return this.hidden ? 0 : this.measure()[1]; }
    write() {
      const { el, done } = this;
      if (!this.hidden) {
        this.dress();
        if (this.dot !== done.dot) el.style.setProperty('--dot-back', done.dot = this.dot);
        if (this.wide !== done.wide) el.style.width = done.wide = this.wide;
        if (this.move !== done.move) el.style.transform = done.move = this.move;
      }
      if (el.hidden !== this.hidden) el.hidden = this.hidden;
    }
  }
  const face = (el) => { let f = labelFaces.get(el); if (!f) labelFaces.set(el, f = new LabelFace(el)); return f; };
  let labelsStale = true, labelsAt = 0, labelsDue = false, labelFrame = null;
  const labelPose = new Float64Array(6);
  const chooseLabels = () => { labelsStale = true; dirty = true; };
  const forgetSizes = () => { for (const f of labelFaces.values()) f.sizes.clear(); chooseLabels(); };
  document.fonts?.addEventListener?.('loadingdone', forgetSizes);
  // where the page's own bars and cards stand, read together before anything is written
  const readFrame = () => {
    const w = stage.clientWidth, h = stage.clientHeight, origin = stage.getBoundingClientRect(), cards = [];
    const topSafe = (headerEl ? headerEl.getBoundingClientRect().bottom : 68) + (w < 760 ? 30 : 14);
    // the search card, the weather line and an open panel are part of the page, not the map: names, lines and shields keep clear of them
    for (const [el, room] of [[searchFeedback, 2], [weatherBadge, w < 760 ? 2 : 8], ...openPanels().map((el) => [el, 0])]) {
      if (el.hidden) continue;
      const c = el.getBoundingClientRect();
      cards.push({ x: (c.left + c.right) / 2 - origin.left, y: (c.top + c.bottom) / 2 - origin.top, halfW: c.width / 2 + room, halfH: c.height / 2 + room });
    }
    return { w, h, topSafe, cards };
  };

  // While the map moves, the names already chosen follow the ground every frame; all of them are weighed again a few times a second and when it rests
  function projectLabels() {
    const now = performance.now(), p = labelPose;
    const pose = [camera.position.x, camera.position.y, camera.position.z, camera.quaternion.y, camera.quaternion.w, camera.zoom];
    const moving = pose.some((v, i) => Math.abs(v - p[i]) > 1e-9), leap = Math.abs(Math.log(pose[5] / (p[5] || 1))) > 0.25;
    p.set(pose);
    const all = labelsStale || !moving || leap || !labelFrame || now - labelsAt >= 200;
    if (all) { labelsStale = false; labelsAt = now; labelFrame = readFrame(); if (sizedCase !== activeUseCase) { sizedCase = activeUseCase; for (const f of labelFaces.values()) f.sizes.clear(); } }
    labelsDue = moving;
    placeLabels(all, labelFrame);
    if (all) placeLabels(all, labelFrame);      // a name just let in is checked once more at its true size
    for (const f of labelFaces.values()) f.write();
    alertCameras.draw();
  }
  let sizedCase = null, labelOrder = [];
  const restLabels = () => { if (labelsDue) { labelsDue = false; labelsStale = true; projectLabels(); } };

  function placeLabels(all, { w, h, topSafe, cards }) {
    if (all && layerState.weather && weatherState.stations && !weatherState.loading && !weatherState.error) { const words = weatherWords(); if (weatherBadge.textContent !== words) setWeatherBadge(words, 'ok'); }
    const bottomSafe = w < 760 ? 92 : 74;
    const sideSafe = 44;

    const placed = [...cards];
    const underCard = (x, y) => cards.some((c) => Math.abs(c.x - x) < c.halfW + 4 && Math.abs(c.y - y) < c.halfH + 4);

    const tryPlace = (pos, el, estW, estH, padX = 8, padY = 5, clampEdgeX = false, nudgeX = 0, nudgeY = 0) => {
      _proj.copy(pos).project(camera);
      let x = (_proj.x + 1) * w * 0.5 + nudgeX;
      const y = (1 - _proj.y) * h * 0.5 + nudgeY;

      const rawInBounds = _proj.z > -1
        && _proj.z < 1
        && x >= (clampEdgeX ? 12 : sideSafe)
        && x <= w - (clampEdgeX ? 12 : sideSafe)
        && y >= topSafe
        && y <= h - bottomSafe;

      if (!rawInBounds) {
        el.hidden = true;
        return false;
      }

      const measuredHalfW = (el.width || estW) * 0.5;
      if (clampEdgeX) {
        // Strictly clamp weather pill center inside [56px, width - 56px] and keep full pill clear of viewport edges
        const minCx = Math.max(56, measuredHalfW + 8);
        const maxCx = w - Math.max(56, measuredHalfW + 8);
        if (minCx <= maxCx) {
          x = Math.max(minCx, Math.min(maxCx, x));
        } else {
          x = w * 0.5;
        }
      } else if (x - measuredHalfW < 6 || x + measuredHalfW > w - 6) {
        el.hidden = true;
        return false;
      }

      const halfW = measuredHalfW + padX;
      const halfH = (el.height || estH) * 0.5 + padY;
      const collides = placed.some((o) => (
        Math.abs(o.x - x) < (o.halfW + halfW) && Math.abs(o.y - y) < (o.halfH + halfH)
      ));

      if (collides) {
        el.hidden = true;
        return false;
      }

      placed.push({ x, y, halfW, halfH });
      el.hidden = false;
      el.move = `translate(${Math.round(x)}px, ${Math.round(y)}px) translate(-50%, -50%)`;
      return true;
    };

    const placeExhibit = (pin, options) => {
      _proj.copy(pin.pos).project(camera);
      const sx = (_proj.x + 1) * w * 0.5, sy = (1 - _proj.y) * h * 0.5;
      pin.face.hidden = false;
      const halfW = (pin.face.width || pin.estW) * 0.5, halfH = (pin.face.height || pin.estH) * 0.5;
      const hit = (x, y, hw, hh) => placed.some((o) => Math.abs(o.x - x) < o.halfW + hw && Math.abs(o.y - y) < o.halfH + hh);
      if (Math.abs(_proj.z) < 1 && sx > 10 && sx < w - 10 && sy > topSafe - 6 && sy < h - bottomSafe + 10 && !underCard(sx, sy)) {
        for (const [dx, dy] of options) {
          const side = Math.sign(dx);
          const x = Math.max(halfW + 8, Math.min(w - halfW - 8, sx + dx + side * halfW)), y = sy + dy;
          const ex = x - side * halfW, run = (ex - sx) * side;      // from the city to the name's near end
          if (run < 14 && Math.abs(dy) < halfH + 14) continue;
          if (y < topSafe + halfH || y > h - bottomSafe || hit(x, y, halfW + 5, halfH + 5)) continue;
          if (cards.length && [0.25, 0.5, 0.75].some((t) => underCard(sx + (ex - sx) * t, sy + (y - sy) * t))) continue;      // nor may its line run under a card
          placed.push({ x, y, halfW: halfW + 5, halfH: halfH + 5 }, { x: sx, y: sy, halfW: 5, halfH: 5 },
            { x: (sx + ex) / 2, y: (sy + y) / 2, halfW: Math.abs(ex - sx) * 0.25, halfH: Math.abs(y - sy) * 0.25 });
          pin.face.move = `translate(${Math.round(x)}px, ${Math.round(y)}px) translate(-50%, -50%)`;
          pin.line.wide = `${Math.hypot(ex - sx, y - sy).toFixed(1)}px`;
          pin.line.move = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) rotate(${Math.atan2(y - sy, ex - sx).toFixed(4)}rad)`;
          pin.line.hidden = false;
          return;
        }
      }
      pin.face.hidden = pin.line.hidden = true;
    };

    // straight up from the landmark's top to its name; where names would meet, one shifts to the side or stands higher
    const placeSight = (pin) => {
      _proj.copy(pin.pos).project(camera);
      const sx = (_proj.x + 1) * w * 0.5, sy = (1 - _proj.y) * h * 0.5;
      pin.face.hidden = false;
      const halfW = (pin.face.width || pin.estW) * 0.5, halfH = (pin.face.height || pin.estH) * 0.5;
      const hit = (x, y, hw, hh) => placed.some((o) => Math.abs(o.x - x) < o.halfW + hw && Math.abs(o.y - y) < o.halfH + hh);
      if (Math.abs(_proj.z) < 1 && sx > 10 && sx < w - 10 && sy < h - bottomSafe) {
        for (const rise of w < 760 ? [22, 43] : [26, 48, 70]) {
          for (const side of [0, -1, 1]) {
            const x = sx + side * (halfW - 5), y = sy - rise - halfH, foot = y + halfH, mid = (sy + foot) / 2;
            if (x - halfW < 6 || x + halfW > w - 6 || y - halfH < topSafe) continue;
            if (hit(x, y, halfW + 5, halfH + 3) || hit(sx, mid, 2, (sy - foot) / 2)) continue;
            placed.push({ x, y, halfW: halfW + 5, halfH: halfH + 3 }, { x: sx, y: mid, halfW: 3, halfH: (sy - foot) / 2 });
            pin.face.move = `translate(${Math.round(x)}px, ${Math.round(y)}px) translate(-50%, -50%)`;
            pin.line.wide = `${(sy - foot).toFixed(1)}px`;
            pin.line.move = `translate(${Math.round(sx) + 0.5}px, ${sy.toFixed(1)}px) rotate(-90deg)`;
            pin.line.hidden = false;
            return;
          }
        }
      }
      pin.face.hidden = true;
    };

    // 1. Live weather microclimate pills show in Use: Weather mode (Default keeps live clouds/wind uncluttered!)
    const showWxPins = layerState.weather && activeUseCase === 'weather' && Boolean(weatherState.stations) && !weatherState.error;
    for (const st of weatherStationMeta) {
      if (!st.el || (!all && face(st.el).hidden)) continue;
      if (!showWxPins) {
        face(st.el).hidden = true;
        continue;
      }
      tryPlace(st.pos, face(st.el), st.estW, st.estH, 7, 5, true);
    }

    // 2. Exhibit, city, and natural landmark pins
    let visibleCameras=0;
    const cameraCap=camera.zoom<1.45?(w<760?9:17):camera.zoom<2.75?(w<760?15:27):80;
    if (all) for (const pin of pinItems) if (!pin.face) { pin.face = face(pin.el); if (pin.lead) pin.line = face(pin.lead); }
    const ordered = !all ? labelOrder : labelOrder = [...pinItems].sort((a, b) => {
      const fa = a.id === featuredPinId ? -10 : 0;
      const fb = b.id === featuredPinId ? -10 : 0;
      const pa = a.priority + fa + (activeUseCase === 'topography' && a.kind === 'landmark' ? -1.2 : 0);
      const pb = b.priority + fb + (activeUseCase === 'topography' && b.kind === 'landmark' ? -1.2 : 0);
      return pa - pb;
    });

    const focusBox = REGION_FOCUS_BOUNDS[activePreset] || null;
    const tight = w < 760 && camera.zoom < 2.6;     // phone, whole state or NorCal: room for two pills across, no more
    const cityShown = statewideCities?.getMetrics();
    for (const pin of ordered) {
      if (!all && !pin.chosen) continue;
      if (pin.line) pin.line.hidden = true;
      if (all && (pin.kind !== 'landmark' || pin.needsLa || pin.needsSac)) {      // well off the screen no name can reach back into view
        _proj.copy(pin.pos).project(camera);
        if (Math.abs(_proj.x) * w > w + 900 || Math.abs(_proj.y) * h > h + 700) { pin.face.hidden = true; continue; }
      }
      // a landmark is named once its model stands, not before
      if (pin.needsSac && !(cityShown?.sacVisible && cityShown.sacLandmarks)) { pin.face.hidden = true; continue; }
      if (pin.needsLa && !laStands) { pin.face.hidden = true; continue; }
      // a phone shows the same ground in half the pixels, so all but the first Los Angeles names wait a little longer there
      const from = pin.needsLa && pin.id === featuredPinId ? 40 : pin.needsLa && w < 760 && pin.minZoom > 40 ? pin.minZoom * 1.4 : pin.minor && w < 760 ? pin.minZoom * 1.05 : pin.minZoom || 0;
      if (!layerState[pin.layer] || camera.zoom < from || (camera.zoom > pin.maxZoom && pin.id !== featuredPinId)) {
        pin.face.hidden = true;
        continue;
      }
      // the whole-state view names the cities; the airport model gets its pill from the next view in
      if (pin.id === 'sjc' && (tight || camera.zoom < 1.7) && pin.id !== featuredPinId) { pin.face.hidden = true; continue; }
      // every town is a plain name; only the places you can step into get a pill. The whole state names the main ones, the rest wait for a closer view
      const wide = camera.zoom < 1.7 && pin.id !== featuredPinId && !(activeUseCase === 'topography' && pin.kind === 'landmark');
      const nature = pin.kind === 'landmark';
      if (wide && (nature ? !(w < 760 ? PHONE_WIDE_NATURE : DESK_WIDE_NATURE).has(pin.name) : (w < 760 ? PHONE_WIDE_HIDE : DESK_WIDE_HIDE).has(pin.name))) { pin.face.hidden = true; continue; }
      if (nature && camera.zoom < 2.1 && activeUseCase !== 'topography' && pin.id !== featuredPinId && CLOSER_NATURE.has(pin.name)) { pin.face.hidden = true; continue; }
      pin.face.mark('cal-pin--quiet', pin.kind === 'city' || (tight && pin.kind === 'exhibit'));
      if (pin.id === 'sacramento' && activePreset === 'sacramento' && camera.zoom >= 16) {
        pin.face.hidden = true;
        continue;
      }
      // among the towers the landmarks speak for the city
      if (pin.id === 'los-angeles' && laStands && camera.zoom >= (w < 760 ? 150 : 110)) { pin.face.hidden = true; continue; }
      if (focusBox && pin.id !== featuredPinId && (pin.lat < focusBox.minLat || pin.lat > focusBox.maxLat || pin.lon < focusBox.minLon || pin.lon > focusBox.maxLon)) {
        pin.face.hidden = true;
        continue;
      }
      if(pin.kind==='camera'&&visibleCameras>=cameraCap&&pin.el.getAttribute('aria-pressed')!=='true'){pin.face.hidden=true;continue;}
      if (pin.kind === 'exhibit') { placeExhibit(pin, w < 760 && activePreset === 'valley' && camera.zoom < 6 && EXHIBIT_ASIDE_VALLEY[pin.id] ? EXHIBIT_ASIDE_VALLEY[pin.id] : camera.zoom > 6 ? (w < 760 ? EXHIBIT_ASIDE_PHONE : EXHIBIT_ASIDE_BAY)[pin.id] || EXHIBIT_ASIDE[pin.id] : EXHIBIT_ASIDE[pin.id]); continue; }
      if (pin.needsLa || pin.needsSac) { placeSight(pin); continue; }
      // a plain name has a bare dot, so the dot sits exactly on the town and the name runs beside it
      const plain = pin.kind === 'city';
      if (pin.ashore) {
        _proj.copy(pin.ashore).project(camera);
        const y = (1 - _proj.y) * h * 0.5;
        if (Math.abs(_proj.x) > 0.96 || y < topSafe || y > h - bottomSafe) { pin.face.hidden = true; continue; }
      }
      if (pin.short && pin.face.words !== pin.full) pin.face.words = pin.full;
      // where a downtown stands enlarged, the name steps clear to its right and the dot stays on the spot
      const past = camera.zoom < 4 ? 0 : SKYLINE_KM[pin.name] * ((pin.name === 'San José' ? bayDetail?.getMetrics().skyline : statewideCities?.getMetrics().skyline) || 0) || 0;
      const aside = past ? [Math.max(0, past * camera.zoom * h / (camera.top - camera.bottom) - 9), 0] : LABEL_ASIDE[pin.name];
      if (plain) pin.face.dot = `${past ? -Math.round(aside[0]) : 0}px`;
      if (plain) { pin.face.hidden = false; pin.ground ||= new T.Vector3(pin.pos.x, sampleElev(pin.pos.x, pin.pos.z), pin.pos.z); }
      // a peak's name runs beside its marker, which sits on the summit
      let nudgeX = aside ? aside[0] : 0;
      if (plain) nudgeX += pin.face.width * 0.5 - 7;
      const beside = pin.wide && camera.zoom < pin.wide.below ? pin.wide : pin;
      if (!plain && beside.side) { pin.face.hidden = false; nudgeX = beside.side * (pin.face.width * 0.5 - (pin.mark ? 8 : 0) + beside.gap); }
      const snug = Boolean(pin.phonePos) && w < 760 && (tight || (activePreset === 'valley' && Boolean(pin.valleyPos) && camera.zoom < 5));      // the small phone map keeps the name on its own ground
      if (pin.texts && pin.face.words !== pin.texts[snug ? 1 : 0]) { pin.face.words = pin.texts[snug ? 1 : 0]; pin.face.mark('cal-pin--two', snug); }
      if (plain) {      // close in, a town by the right edge has its name on the left
        _proj.copy(pin.ground).project(camera);
        const flip = pin.left || (pin.leftWide && wide) || camera.zoom >= 5 && (_proj.x + 1) * w * 0.5 + nudgeX + pin.face.width * 0.5 > w - 6;
        if (flip) { nudgeX = -nudgeX; pin.face.dot = `${past ? Math.round(aside[0]) : 0}px`; }
        pin.face.mark('cal-pin--flip', flip);
      }
      const at = plain ? pin.ground : snug ? pin.phonePos : activePreset === 'valley' && pin.valleyPos ? pin.valleyPos : beside.pos;
      const padX = pin.minor ? 16 : 8, padY = pin.minor ? 11 : 5;
      let stood = tryPlace(at, pin.face, pin.estW, pin.estH, padX, padY, false, nudgeX, aside ? aside[1] * (past ? 1 : Math.min(2, Math.max(1, camera.zoom / 3.5))) : pin.peak ? -6 : 0);      // a peak's marker stands on its summit and leaves the snow in sight
      if (!stood && pin.minor) {      // a smaller place may have its name on the other side, or a shorter one
        const flip = pin.face.marks['cal-pin--flip'];
        for (const [text, left] of [[pin.full, !flip], ...(pin.short ? [[pin.short, false], [pin.short, true]] : [])]) {
          pin.face.hidden = false; pin.face.words = text; pin.face.mark('cal-pin--flip', left);
          stood = tryPlace(at, pin.face, pin.estW, pin.estH, padX, padY, false, (left ? -1 : 1) * (pin.face.width * 0.5 - 7), 0);
          if (stood) break;
        }
      }
      if (!stood && pin.underPos) stood = tryPlace(pin.underPos, pin.face, pin.estW, pin.estH);
      if (stood && pin.kind === 'camera') visibleCameras++;
    }

    // 3. Highway shields appear in clean open gaps along major corridors when Roads layer is ON (hidden when close city detail hands off)
    const sacActive = Boolean(statewideCities && statewideCities.getMetrics().sacVisible && camera.zoom >= 6.0);
    const hideStateShields = camera.zoom < 1.65 || activePreset === 'bay' || activePreset === 'sacramento' || sacActive || (bayDetail && bayDetail.group.visible && camera.zoom >= 6.5);
    for (const sh of shieldItems) {
      sh.face ||= face(sh.el);
      if (!all && !sh.chosen) continue;
      if (!layerState.roads || hideStateShields || camera.zoom < sh.minZoom) {
        sh.face.hidden = true;
        continue;
      }
      tryPlace(sh.pos, sh.face, sh.estW, sh.estH, 6, 4, false);
    }
    if (all) { for (const pin of pinItems) pin.chosen = !pin.face.hidden; for (const sh of shieldItems) sh.chosen = !sh.face.hidden; }
  }

  controls.addEventListener('change', () => { dirty = true; });
  new MutationObserver(chooseLabels).observe(searchFeedback, { attributes: true, childList: true });      // names step aside for the search card, and come back after it
  new MutationObserver(chooseLabels).observe(weatherBadge, { attributes: true, childList: true });
  new MutationObserver(chooseLabels).observe(movePanel, { attributes: true });
  layersDetails.addEventListener('toggle', chooseLabels);
  new ResizeObserver(() => {
    fitViewport();
    forgetSizes();
  }).observe(stage);

  applyAstronomicalLighting();
  if (!previewTime) {
    setInterval(applyAstronomicalLighting, 60000);
    setInterval(() => { if (layerState.weather && !document.hidden && Date.now() - weatherState.fetchedAt >= WEATHER_TTL_MS) ensureLiveWeather(); }, 60000);
  }

  applyVisualMode();
  fitViewport();
  const qp = new URLSearchParams(location.search);
  const rawHash = location.hash.replace(/^#/, '').trim().toLowerCase();
  const initialPreset = (qp.get('preset') || qp.get('place') || qp.get('view') || rawHash || '').trim().toLowerCase();
  const presetAlias = initialPreset === 'sac' ? 'sacramento' : (initialPreset === 'bay-area' ? 'bay' : initialPreset);
  if (presetAlias && REGION_PRESETS[presetAlias]) {
    goToPreset(presetAlias, { instant: true });
  } else {
    goToPreset('state', { arrival: true });
  }

  window.__calUnified = {
    preset: () => activePreset,
    zoom: () => camera.zoom,
    target: () => [controls.target.x, controls.target.z],
    bayMetrics: () => (bayDetail ? bayDetail.getMetrics() : null),
    cityMetrics: () => (statewideCities ? statewideCities.getMetrics() : null),
    goToPreset: (k, opts) => goToPreset(k, opts),
    // tools only: put the camera at an exact place for a check picture
    pose: (lat, lon, zoom, polar, az) => { const [x, z] = latLonToWorld(lat, lon); cancelFlight(); setCameraPose(x, z, zoom, polar, az); },
  };

  let lastFrameMs = performance.now();

  renderer.setAnimationLoop(() => {
    if (document.hidden) return;
    const now = performance.now();
    const dtSec = (now - lastFrameMs) / 1000;
    lastFrameMs = now;

    let moved = false;
    if (activeFlight) {
      const rawT = (now - activeFlight.start) / activeFlight.duration;
      const t = Math.min(1, Math.max(0, rawT));
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const zoom = activeFlight.fromZoom + (activeFlight.toZoom - activeFlight.fromZoom) * ease;
      // a held point needs the slide to follow the zoom itself, or it would swim on the way
      const along = activeFlight.hold && activeFlight.toZoom !== activeFlight.fromZoom ? (1 / activeFlight.fromZoom - 1 / zoom) / (1 / activeFlight.fromZoom - 1 / activeFlight.toZoom) : ease;
      const tx = activeFlight.fromTx + (activeFlight.toTx - activeFlight.fromTx) * along;
      const tz = activeFlight.fromTz + (activeFlight.toTz - activeFlight.fromTz) * along;
      const polar = activeFlight.fromPolar + (activeFlight.toPolar - activeFlight.fromPolar) * ease;
      const az = activeFlight.fromAz + (activeFlight.toAz - activeFlight.fromAz) * ease;

      const done = t >= 1;
      setCameraPose(tx, tz, zoom, polar, az, done);
      if (done) activeFlight = null;
      moved = true;
    } else {
      moved = controls.update();
    }

    const animateWeather = windLines.visible
      && Boolean(weatherState.stations)
      && !weatherState.error
      && !reducedMotion.matches;

    if (animateWeather) {
      stepWindStreamlines(dtSec);
      dirty = true;
    }

    if (!dirty && !moved) { restLabels(); return; }
    dirty = false;
    if (!activeFlight) { setReach(controls.target.x, controls.target.z); followRegion(); }

    if (layerState.roads) {
      updateRoadDetailForZoom();
    }
    surround.update(camera.zoom, activePreset, controls.target.z);
    syncSharpness();
    if (groundSheet) groundSheet.update(camera.zoom, controls.target.x, controls.target.z);
    socalGround.update(camera.zoom, controls.target.x, controls.target.z, activePreset);
    if (currentNightGlow > 0.02) lightTerrain(currentNightGlow);
    tahoe?.update(terrainMat.color);
    bankMat?.color.copy(terrainMat.color);
    let closeDetailHandOff = false;
    if (bayDetail) {
      bayDetail.update({
        zoom: camera.zoom,
        targetX: controls.target.x,
        targetZ: controls.target.z,
        activePreset,
      });
      if (bayDetail.group.visible && camera.zoom >= 6.5) closeDetailHandOff = true;
    }
    if (statewideCities) {
      statewideCities.update({
        zoom: camera.zoom,
        targetX: controls.target.x,
        targetZ: controls.target.z,
        activePreset,
      });
      if (statewideCities.getMetrics().sacVisible && camera.zoom >= 6.0) closeDetailHandOff = true;
    }
    roadsGroup.visible = layerState.roads && !closeDetailHandOff;
    if (nightCityGroup.visible) {
      const statePoolScale = closeDetailHandOff ? 0.16 : (camera.zoom > 6 ? 0.55 : 1);
      for (const item of nightCityMats) {
        item.mat.opacity = groundSheet?.covers(item.x, item.z) ? 0 : currentNightGlow * item.k * statePoolScale;
      }
    }
    syncFootprintOpacity();

    renderer.render(scene, camera);
    projectLabels();
    updateStepInside();
  });

  statusEl.hidden = true;
  stage.dataset.ready = 'true';
} catch {
  statusEl.textContent = '3D is unavailable here. Open Map information above to visit San Francisco, Bay Area, Sacramento, or San José Airport.';
  detailsEl.hidden = false;
  infoToggle.setAttribute('aria-expanded', 'true');
}
