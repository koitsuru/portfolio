// =========================================================================
// PENGATURAN PEMILIK WEB (Ganti PIN & link Spotify default di sini)
// =========================================================================
const OWNER_PIN = "2424";
const DEFAULT_SPOTIFY_URL = ""; // Contoh: "https://open.spotify.com/playlist/..."
const DEFAULT_CATEGORIES = ["Music Video", "Commercial", "Short Film", "Reels"];

// =========================================================================
// DAFTAR KARYA BAWAAN (Bisa dihapus satu per satu atau sekaligus lewat + Upload)
// `video` mendukung: file .mp4, URL MP4, link YouTube, Vimeo, atau Instagram.
// =========================================================================
const DEFAULT_WORKS = [
  {
    id: "def_lampu",
    category: "Music Video",
    cluster: "cluster-1",
    slot: "piece-lampu",
    title: "Lampu",
    year: "2026",
    ratio: "ar-16-9",
    style: "style-filmstrip rot-n1",
    fx: "",
    tapes: ["tape-tl"],
    badge: "star-yellow",
    badgePos: "badge-tr",
    thumb: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
  },
  {
    id: "def_laju",
    category: "Commercial",
    cluster: "cluster-1",
    slot: "piece-laju",
    title: "Laju",
    year: "2026",
    ratio: "ar-4-5",
    style: "style-cobalt rot-p2",
    fx: "fx-bw",
    tapes: [],
    badge: "star-white",
    badgePos: "badge-br",
    thumb: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80",
    video: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id: "def_sore",
    category: "Reels",
    cluster: "cluster-1",
    slot: "piece-sore",
    title: "Sore",
    year: "2025",
    ratio: "ar-4-5",
    style: "style-polaroid rot-n2",
    fx: "",
    tapes: ["tape-top"],
    badge: null,
    thumb: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
  },
  {
    id: "def_rute",
    category: "Short Film",
    cluster: "cluster-2",
    slot: "piece-rute",
    title: "Rute",
    year: "2025",
    type: "contact-sheet",
    style: "style-contact-sheet rot-n1",
    tapes: ["tape-tl", "tape-tr"],
    badge: null,
    thumb: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1000&q=80",
    frames: [
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=600&q=80"
    ],
    video: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id: "def_kaset",
    category: "Reels",
    cluster: "cluster-2",
    slot: "piece-kaset",
    title: "Kaset",
    year: "2025",
    type: "pixel-duotone",
    ratio: "ar-4-5",
    style: "style-pixel-duotone rot-p2",
    tapes: ["tape-top"],
    badge: null,
    thumb: "https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?auto=format&fit=crop&w=900&q=80",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
  },
  {
    id: "def_malam",
    category: "Short Film",
    cluster: "cluster-3",
    slot: "piece-malam",
    title: "Malam",
    year: "2025",
    ratio: "ar-4-3",
    style: "style-raw-torn rot-n2",
    fx: "fx-bw",
    tapes: ["tape-tl"],
    badge: "crown-red",
    badgePos: "badge-tr",
    thumb: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1000&q=80",
    video: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id: "def_pagi",
    category: "Commercial",
    cluster: "cluster-3",
    slot: "piece-pagi",
    title: "Pagi",
    year: "2024",
    ratio: "ar-16-9",
    style: "style-double-stack rot-p1",
    fx: "",
    tapes: ["tape-tr"],
    badge: "star-cyan",
    badgePos: "badge-br",
    thumb: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1100&q=80",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
  },
  {
    id: "def_hujan",
    category: "Music Video",
    cluster: "cluster-3",
    slot: "piece-hujan",
    title: "Hujan",
    year: "2024",
    ratio: "ar-16-9",
    style: "style-vhs-lime rot-n1",
    fx: "",
    tapes: ["tape-top"],
    checker: true,
    badge: "star-red",
    badgePos: "badge-tl",
    thumb: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1000&q=80",
    video: "https://www.w3schools.com/html/mov_bbb.mp4"
  }
];

const FRAME_PRESETS = {
  filmstrip: {
    ratio: "ar-16-9",
    style: "style-filmstrip rot-n1",
    tapes: ["tape-tl"],
    badge: "star-yellow",
    badgePos: "badge-tr"
  },
  cobalt: {
    ratio: "ar-4-5",
    style: "style-cobalt rot-p2",
    tapes: [],
    badge: "star-white",
    badgePos: "badge-br"
  },
  polaroid: {
    ratio: "ar-4-5",
    style: "style-polaroid rot-n2",
    tapes: ["tape-top"],
    badge: null
  },
  pixel: {
    type: "pixel-duotone",
    ratio: "ar-4-5",
    style: "style-pixel-duotone rot-p1",
    tapes: ["tape-top"],
    badge: null
  },
  torn: {
    ratio: "ar-4-3",
    style: "style-raw-torn rot-n2",
    tapes: ["tape-tl"],
    badge: "crown-red",
    badgePos: "badge-tr"
  },
  vhs: {
    ratio: "ar-16-9",
    style: "style-vhs-lime rot-p1",
    tapes: ["tape-top"],
    checker: true,
    badge: "star-red",
    badgePos: "badge-tl"
  }
};

const HIDDEN_KEY = "bima_hidden_defaults_v1";
const CATEGORIES_KEY = "bima_categories_v1";
const DEFAULT_CAT_MAP_KEY = "bima_default_cat_map_v1";
const LAYOUT_MAP_KEY = "bima_layout_map_v1";
const SPOTIFY_TRACKS_KEY = "bima_spotify_tracks_v1";

let allWorks = [];
let visibleWorks = [];
let userRecords = [];
let publishedWorks = [];
let localEditorActive = false;
let categories = loadCategories();
let layoutMap = loadLayoutMap();
let spotifyTracks = loadSavedSpotifyTracks();
let activeCategory = "All";
const activeObjectUrls = [];

function loadLayoutMap() {
  try {
    const raw = localStorage.getItem(LAYOUT_MAP_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveLayoutMap(map) {
  try {
    localStorage.setItem(LAYOUT_MAP_KEY, JSON.stringify(map));
  } catch {}
}

function loadSavedSpotifyTracks() {
  try {
    const raw = localStorage.getItem(SPOTIFY_TRACKS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveSpotifyTracks(list) {
  try {
    localStorage.setItem(SPOTIFY_TRACKS_KEY, JSON.stringify(list));
  } catch {}
}

// Local editor helpers (active only when running edit-web.bat)
async function detectLocalEditor() {
  try {
    const res = await fetch("/api/ping", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      localEditorActive = Boolean(data?.ok);
    }
  } catch {
    localEditorActive = false;
  }
}

async function uploadMediaToDisk(blobOrFile, filename) {
  const res = await fetch("/api/upload-media", {
    method: "POST",
    headers: { "X-Filename": encodeURIComponent(filename || "media.bin") },
    body: blobOrFile
  });
  if (!res.ok) throw new Error("Gagal menyimpan file media ke folder.");
  const data = await res.json();
  return data.path;
}

async function deleteMediaFromDisk(filePath) {
  if (!localEditorActive || !filePath || !filePath.startsWith("media/")) return;
  try {
    await fetch("/api/delete-media", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ filePath })
    });
  } catch {}
}

async function syncDataJsonToDisk() {
  if (!localEditorActive) return;
  const payload = {
    profile,
    spotifyUrl: savedSpotifyUrl,
    spotifyTracks,
    categories,
    hiddenDefaultIds: [...getHiddenDefaults()],
    defaultCatMap: getDefaultCatMap(),
    layoutMap,
    works: publishedWorks
  };
  try {
    await fetch("/api/save-data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } catch {}
}

async function loadPublishedDataJson() {
  try {
    const res = await fetch(`./data.json?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    if (data.profile) {
      profile = { ...DEFAULT_PROFILE, ...data.profile };
    }
    if (typeof data.spotifyUrl === "string") {
      savedSpotifyUrl = data.spotifyUrl;
    }
    if (Array.isArray(data.spotifyTracks)) {
      spotifyTracks = data.spotifyTracks;
      saveSpotifyTracks(spotifyTracks);
    }
    if (Array.isArray(data.categories)) {
      categories = data.categories;
      saveCategories(categories);
    }
    if (Array.isArray(data.hiddenDefaultIds)) {
      saveHiddenDefaults(new Set(data.hiddenDefaultIds));
    }
    if (data.defaultCatMap && typeof data.defaultCatMap === "object") {
      saveDefaultCatMap(data.defaultCatMap);
    }
    if (data.layoutMap && typeof data.layoutMap === "object") {
      layoutMap = data.layoutMap;
      saveLayoutMap(layoutMap);
    }
    if (Array.isArray(data.works)) {
      publishedWorks = data.works;
    }
  } catch {}
}

function loadCategories() {
  try {
    const raw = localStorage.getItem(CATEGORIES_KEY);
    if (raw === null) return [...DEFAULT_CATEGORIES];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...DEFAULT_CATEGORIES];
  } catch {
    return [...DEFAULT_CATEGORIES];
  }
}

function saveCategories(list) {
  try {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(list));
  } catch {}
}

function getDefaultCatMap() {
  try {
    const raw = localStorage.getItem(DEFAULT_CAT_MAP_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveDefaultCatMap(map) {
  try {
    localStorage.setItem(DEFAULT_CAT_MAP_KEY, JSON.stringify(map));
  } catch {}
}

function getHiddenDefaults() {
  try {
    const raw = localStorage.getItem(HIDDEN_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function saveHiddenDefaults(set) {
  try {
    localStorage.setItem(HIDDEN_KEY, JSON.stringify([...set]));
  } catch {}
}

// Corner badges attached to frames
const BADGES = {
  "star-yellow": `
    <svg viewBox="0 0 96 96" width="68" height="68" aria-hidden="true">
      <polygon points="48,4 58,32 88,14 68,42 94,54 64,62 80,90 50,70 36,94 34,64 6,72 28,46 6,28 36,34 22,6 44,28"
        fill="#FFE02E" stroke="#FFFFFF" stroke-width="5" stroke-linejoin="round"/>
    </svg>`,
  "star-red": `
    <svg viewBox="0 0 96 96" width="68" height="68" aria-hidden="true">
      <polygon points="48,4 58,32 88,14 68,42 94,54 64,62 80,90 50,70 36,94 34,64 6,72 28,46 6,28 36,34 22,6 44,28"
        fill="#E31E24" stroke="#FFFFFF" stroke-width="5" stroke-linejoin="round"/>
    </svg>`,
  "star-cyan": `
    <svg viewBox="0 0 96 96" width="66" height="66" aria-hidden="true">
      <polygon points="48,4 58,34 90,20 66,46 92,62 60,64 72,92 48,70 24,92 36,64 4,62 30,46 6,20 38,34"
        fill="#2AD4FF" stroke="#FFFFFF" stroke-width="5" stroke-linejoin="round"/>
    </svg>`,
  "star-white": `
    <svg viewBox="0 0 80 80" width="58" height="58" aria-hidden="true">
      <polygon points="40,4 48,30 76,28 53,46 62,74 40,56 18,74 27,46 4,28 32,30"
        fill="#FFFFFF" stroke="#111111" stroke-width="3.5" stroke-linejoin="round"/>
    </svg>`,
  "crown-red": `
    <svg viewBox="0 0 96 68" width="74" height="54" aria-hidden="true">
      <path d="M12 52 L8 18 L30 35 L48 10 L66 35 L88 18 L82 52 Z"
        fill="#FFE02E" stroke="#111111" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
};

// Loose Die-Cut Sticker Templates
const STICKER_TEMPLATES = {
  coil: () => `
    <svg viewBox="0 0 110 88" width="96" height="76">
      <path d="M55 12c24 0 42 7 42 16S79 44 55 44 13 37 13 28s18-16 42-16z" fill="#FF5500" stroke="#FF5500" stroke-width="18" stroke-linejoin="round"/>
      <path d="M55 28c24 0 42 7 42 16S79 60 55 60 13 53 13 44s18-16 42-16z" fill="#FF5500" stroke="#FF5500" stroke-width="18" stroke-linejoin="round"/>
      <path d="M55 44c24 0 42 7 42 16S79 76 55 76 13 69 13 60s18-16 42-16z" fill="#FF5500" stroke="#FF5500" stroke-width="18" stroke-linejoin="round"/>
      <ellipse cx="55" cy="27" rx="37" ry="12" fill="none" stroke="#111" stroke-width="3.2"/>
      <ellipse cx="55" cy="44" rx="37" ry="12" fill="none" stroke="#111" stroke-width="3.2"/>
      <ellipse cx="55" cy="61" rx="37" ry="12" fill="none" stroke="#111" stroke-width="3.2"/>
    </svg>`,
  tri: () => `
    <svg viewBox="0 0 104 96" width="84" height="78">
      <path d="M52 8 L96 86 Q98 90 92 90 L12 90 Q6 90 8 86 Z" fill="#0038FF" stroke="#FFFFFF" stroke-width="6" stroke-linejoin="round"/>
      <g stroke="#111111" stroke-width="5.5" stroke-linecap="round">
        <line x1="52" y1="44" x2="52" y2="74"/>
        <line x1="39" y1="51.5" x2="65" y2="66.5"/>
        <line x1="65" y1="51.5" x2="39" y2="66.5"/>
      </g>
    </svg>`,
  fps: () => `<div class="sticker-24fps"><span>24 FPS</span><span>X</span></div>`,
  invader: () => `
    <svg viewBox="0 0 56 44" width="78" height="62">
      <path d="M14 6h4v4h-4zm24 0h4v4h-4zM18 10h4v4h-4zm16 0h4v4h-4zM14 14h28v4H14zM10 18h8v4h-8zm12 0h12v4H22zm16 0h8v4h-8zM6 22h44v4H6zm0 4h4v8H6zm8 0h28v4H14zm32 0h4v8h-4zM14 30h4v4h-4zm24 0h4v4h-4zm-20 4h8v4h-8zm12 0h8v4h-8z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="7" stroke-linejoin="round"/>
      <path d="M14 6h4v4h-4zm24 0h4v4h-4zM18 10h4v4h-4zm16 0h4v4h-4zM14 14h28v4H14zM10 18h8v4h-8zm12 0h12v4H22zm16 0h8v4h-8zM6 22h44v4H6zm0 4h4v8H6zm8 0h28v4H14zm32 0h4v8h-4zM14 30h4v4h-4zm24 0h4v4h-4zm-20 4h8v4h-8zm12 0h8v4h-8z" fill="#111111"/>
    </svg>`,
  smiley: () => `
    <svg viewBox="0 0 110 110" width="90" height="90">
      <circle cx="55" cy="55" r="47" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="6"/>
      <circle cx="55" cy="55" r="43" fill="#FFFFFF" stroke="#111111" stroke-width="3.5"/>
      <ellipse cx="55" cy="55" rx="22" ry="43" fill="none" stroke="#111111" stroke-width="2.6"/>
      <line x1="12" y1="55" x2="98" y2="55" stroke="#111111" stroke-width="2.6"/>
      <path d="M19 34 Q55 44 91 34" fill="none" stroke="#111111" stroke-width="2.6"/>
      <path d="M19 76 Q55 66 91 76" fill="none" stroke="#111111" stroke-width="2.6"/>
      <circle cx="42" cy="48" r="4.2" fill="#111111"/>
      <circle cx="68" cy="48" r="4.2" fill="#111111"/>
      <path d="M38 63 Q55 77 72 63" fill="none" stroke="#111111" stroke-width="3.8" stroke-linecap="round"/>
    </svg>`,
  limeDots: () => `
    <svg viewBox="0 0 80 80" width="74" height="74">
      <rect x="4" y="4" width="72" height="72" rx="4" fill="#C8FF00" stroke="#FFFFFF" stroke-width="5"/>
      <g fill="#111111">
        <circle cx="40" cy="18" r="4"/><circle cx="51" cy="21" r="4"/><circle cx="59" cy="29" r="4"/>
        <circle cx="62" cy="40" r="4"/><circle cx="59" cy="51" r="4"/><circle cx="51" cy="59" r="4"/>
        <circle cx="40" cy="62" r="4"/><circle cx="29" cy="59" r="4"/><circle cx="21" cy="51" r="4"/>
        <circle cx="18" cy="40" r="4"/><circle cx="21" cy="29" r="4"/><circle cx="29" cy="21" r="4"/>
      </g>
    </svg>`,
  star: () => {
    const colors = ["#FFE02E", "#FF2EF5", "#2AD4FF", "#C8FF00", "#FF5500"];
    const fill = colors[Math.floor(Math.random() * colors.length)];
    return `
      <svg viewBox="0 0 110 110" width="84" height="84">
        <polygon points="55,4 65,38 98,16 76,48 106,60 72,68 88,102 56,78 40,106 38,72 6,84 32,54 6,34 40,38 26,8 50,32"
          fill="${fill}" stroke="#FFFFFF" stroke-width="6" stroke-linejoin="round"/>
      </svg>`;
  },
  warn: () => `
    <svg viewBox="0 0 64 58" width="68" height="62">
      <path d="M28 4h8v8h4v8h4v8h4v8h4v8h4v10H8V44h4v-8h4v-8h4v-8h4v-8h4V4z" fill="#FFFFFF"/>
      <path d="M29 8h6v6h4v8h4v8h4v8h4v8H13v-8h4v-8h4v-8h4v-8h4V8zm-2 14v12h10V22H27zm0 16v6h10v-6H27z" fill="#0038FF" fill-rule="evenodd"/>
    </svg>`,
  colorbar: () => `
    <div class="sticker-colorbar">
      <span style="background:#C8FF00"></span>
      <span style="background:#0038FF"></span>
      <span style="background:#FF1E1E"></span>
      <span style="background:#FFFFFF"></span>
    </div>`,
  checker: () => `<div class="sticker-checker-patch"></div>`,
  recTape: () => `<div class="sticker-tape-word">FINAL_V3.MP4</div>`
};

const DEFAULT_STICKERS = [
  { kind: "coil",     top: "62px",   left: "2%",   r: -9 },
  { kind: "tri",      top: "86px",   right: "3%",  r: 10 },
  { kind: "invader",  top: "430px",  left: "1.8%", r: -12 },
  { kind: "fps",      top: "495px",  right: "2%",  r: -6 },
  { kind: "colorbar", top: "730px",  left: "2.2%", r: -3 },
  { kind: "smiley",   top: "960px",  right: "2.5%",r: 14 },
  { kind: "limeDots", top: "1060px", left: "2.4%", r: 7 },
  { kind: "checker",  top: "1450px", left: "3%",   r: -8 },
  { kind: "recTape",  top: "1520px", right: "2.5%",r: 5 },
  { kind: "warn",     top: "1890px", left: "2.6%", r: 6 },
  { kind: "star",     top: "2020px", right: "4%",  r: -14 }
];

// =========================================================================
// INDEXEDDB STORAGE
// =========================================================================
const DB_NAME = "bima_mixmedia_uploads";
const STORE_NAME = "works";

function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function dbGetAll() {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const req = tx.objectStore(STORE_NAME).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

async function dbPut(record) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function dbDelete(id) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function dbClearAll() {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function esc(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function makeGraphicThumb(title, badgeText = "") {
  const safe = esc(title).slice(0, 18);
  const badge = badgeText
    ? `<rect x="44" y="42" width="150" height="44" fill="#FF2EF5" stroke="#FFFFFF" stroke-width="4"/><text x="119" y="72" text-anchor="middle" fill="#111111" font-family="monospace" font-weight="900" font-size="22">${esc(badgeText)}</text>`
    : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <rect width="800" height="450" fill="#121212"/>
    <circle cx="680" cy="90" r="140" fill="#0038FF" opacity="0.85"/>
    <circle cx="140" cy="390" r="130" fill="#E31E24" opacity="0.85"/>
    ${badge}
    <text x="50%" y="56%" text-anchor="middle" fill="#C8FF00" font-family="sans-serif" font-weight="900" font-size="64">${safe}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// Clamp ratio safely so ultra-thin or extreme ratios don't break the collage grid
function clampRatio(r) {
  if (!r || !Number.isFinite(r) || r <= 0) return null;
  return Math.max(0.5, Math.min(2.45, r));
}

function slotForAspectRatio(r) {
  if (!r) return "piece-user-wide";
  if (r <= 0.82) return "piece-user-portrait";
  if (r <= 1.25) return "piece-user-square";
  return "piece-user-wide";
}

// Extract first non-black visible frame + exact aspect ratio from local video file
function captureVideoMeta(file) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const v = document.createElement("video");
    v.muted = true;
    v.playsInline = true;
    v.preload = "auto";
    v.src = url;

    let done = false;
    let detectedRatio = null;
    let seekSteps = [0.05];
    let stepIdx = 0;

    const finish = (blob) => {
      if (done) return;
      done = true;
      URL.revokeObjectURL(url);
      resolve({ blob, aspectRatio: detectedRatio });
    };

    const isFrameDark = (ctx, w, h) => {
      try {
        const data = ctx.getImageData(0, 0, w, h).data;
        let sum = 0;
        let count = 0;
        for (let i = 0; i < data.length; i += 40) {
          sum += (data[i] + data[i + 1] + data[i + 2]) / 3;
          count++;
        }
        return count > 0 && sum / count < 14;
      } catch {
        return false;
      }
    };

    const captureCurrent = () => {
      try {
        const w = v.videoWidth || 800;
        const h = v.videoHeight || 450;
        detectedRatio = clampRatio(w / h);
        const canvas = document.createElement("canvas");
        canvas.width = Math.min(960, w);
        canvas.height = Math.round(canvas.width * (h / w));
        const ctx = canvas.getContext("2d");
        ctx.drawImage(v, 0, 0, canvas.width, canvas.height);

        // If frame is a black fade-in and we have more probe times, try next timestamp
        if (isFrameDark(ctx, canvas.width, canvas.height) && stepIdx + 1 < seekSteps.length) {
          stepIdx += 1;
          v.currentTime = seekSteps[stepIdx];
          return;
        }

        canvas.toBlob((blob) => finish(blob || null), "image/jpeg", 0.9);
      } catch {
        finish(null);
      }
    };

    v.onloadedmetadata = () => {
      if (v.videoWidth && v.videoHeight) {
        detectedRatio = clampRatio(v.videoWidth / v.videoHeight);
      }
      const dur = v.duration && Number.isFinite(v.duration) ? v.duration : 0;
      if (dur > 0.5) {
        seekSteps = [
          Math.min(0.05, dur * 0.02),
          Math.min(0.8, dur * 0.12),
          Math.min(2.0, dur * 0.28)
        ];
      }
    };

    v.onloadeddata = () => {
      if (v.videoWidth && v.videoHeight) {
        detectedRatio = clampRatio(v.videoWidth / v.videoHeight);
      }
      try {
        v.currentTime = seekSteps[0];
      } catch {
        captureCurrent();
      }
    };

    v.onseeked = captureCurrent;
    v.onerror = () => finish(null);
    setTimeout(() => finish(null), 6000);
  });
}

function readImageAspectRatio(file) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const r = clampRatio(img.naturalWidth / img.naturalHeight);
      URL.revokeObjectURL(url);
      resolve(r);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(null);
    };
    img.src = url;
  });
}

function getYoutubeId(url) {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]+)/);
  return m ? m[1] : null;
}

function getInstagramInfo(url) {
  if (!url) return null;
  const m = url.match(/instagram\.com\/(p|reels?|tv)\/([\w-]+)/i);
  if (!m) return null;
  const isReel = m[1].toLowerCase().startsWith("reel");
  const kind = isReel ? "reel" : "p";
  return {
    kind,
    code: m[2],
    embedUrl: `https://www.instagram.com/${kind}/${m[2]}/embed/`,
    canonicalUrl: `https://www.instagram.com/${kind}/${m[2]}/`
  };
}

function getEmbedUrl(url) {
  if (!url) return null;
  const ytId = getYoutubeId(url);
  if (ytId) return `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`;
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`;
  const ig = getInstagramInfo(url);
  if (ig) return ig.embedUrl;
  return null;
}

function clearObjectUrls() {
  while (activeObjectUrls.length) {
    URL.revokeObjectURL(activeObjectUrls.pop());
  }
}

function hydrateUserRecord(rec) {
  const preset = FRAME_PRESETS[rec.frameStyle] || FRAME_PRESETS.filmstrip;
  let thumbUrl = rec.thumbUrl || "";
  if (rec.thumbBlob) {
    thumbUrl = URL.createObjectURL(rec.thumbBlob);
    activeObjectUrls.push(thumbUrl);
  }

  let videoSrc = rec.videoUrl || "";
  if (rec.videoBlob) {
    videoSrc = URL.createObjectURL(rec.videoBlob);
    activeObjectUrls.push(videoSrc);
  }

  const isDirectVideo = Boolean(videoSrc) && !getEmbedUrl(videoSrc);
  let useVideoFirstFrame = false;
  let aspectRatio = clampRatio(rec.aspectRatio);

  if (!thumbUrl) {
    const ytId = getYoutubeId(rec.videoUrl);
    const ig = getInstagramInfo(rec.videoUrl);
    if (ytId) {
      thumbUrl = `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`;
      if (!aspectRatio) aspectRatio = rec.videoUrl.includes("/shorts/") ? 9 / 16 : 16 / 9;
    } else if (isDirectVideo) {
      useVideoFirstFrame = true;
    } else if (ig) {
      thumbUrl = makeGraphicThumb(rec.title, ig.kind === "reel" ? "IG REEL" : "IG POST");
      if (!aspectRatio) aspectRatio = ig.kind === "reel" ? 9 / 16 : 4 / 5;
    } else {
      thumbUrl = makeGraphicThumb(rec.title);
    }
  }

  return {
    id: rec.id,
    isUserUpload: true,
    useVideoFirstFrame,
    aspectRatio,
    category: rec.category || categories[0] || "Umum",
    cluster: "cluster-1",
    ...preset,
    slot: slotForAspectRatio(aspectRatio),
    title: rec.title,
    year: rec.year || "2026",
    thumb: thumbUrl,
    video: videoSrc
  };
}

// =========================================================================
// RENDER 3 COLLAGE ZONES
// =========================================================================
function buildMediaHtml(item) {
  const safeTitle = esc(item.title);
  const ratioAttr = item.aspectRatio ? ` style="aspect-ratio: ${item.aspectRatio.toFixed(4)};"` : "";
  const ratioClass = item.aspectRatio ? "" : (item.ratio || "ar-16-9");

  if (item.type === "contact-sheet") {
    const cells = item.frames
      .map((src) => `<div class="contact-cell"><img src="${src}" alt="${safeTitle}" loading="lazy" /></div>`)
      .join("");
    return `
      <div class="contact-grid">
        ${cells}
        <svg class="contact-burst" viewBox="0 0 110 110" width="94" height="94" aria-hidden="true">
          <polygon points="55,4 65,38 98,16 76,48 106,60 72,68 88,102 56,78 40,106 38,72 6,84 32,54 6,34 40,38 26,8 50,32"
            fill="#FFE02E" stroke="#111111" stroke-width="3.5" stroke-linejoin="round"/>
        </svg>
        <video class="piece-vid" muted loop playsinline preload="none"></video>
      </div>`;
  }

  if (item.type === "pixel-duotone") {
    const mediaTag = item.useVideoFirstFrame
      ? `<video class="piece-img piece-vid is-poster" muted loop playsinline preload="metadata" src="${item.video}#t=0.05"></video>`
      : `<img class="piece-img" src="${item.thumb}" alt="${safeTitle}" loading="lazy" />
        <video class="piece-vid" muted loop playsinline preload="none"></video>`;
    return `
      <div class="frame-box ${ratioClass}"${ratioAttr}>
        ${mediaTag}
        <svg class="pixel-overlay" viewBox="0 0 200 250" preserveAspectRatio="none" aria-hidden="true">
          <g fill="#FF2EF5">
            <rect x="0" y="0" width="24" height="24"/><rect x="24" y="0" width="24" height="24"/>
            <rect x="0" y="24" width="24" height="24"/><rect x="48" y="24" width="24" height="24"/>
            <rect x="152" y="0" width="24" height="24"/><rect x="176" y="0" width="24" height="24"/>
            <rect x="176" y="24" width="24" height="24"/>
            <rect x="0" y="202" width="24" height="24"/><rect x="0" y="226" width="24" height="24"/>
            <rect x="24" y="226" width="24" height="24"/>
            <rect x="152" y="226" width="24" height="24"/><rect x="176" y="226" width="24" height="24"/>
            <rect x="176" y="202" width="24" height="24"/>
          </g>
        </svg>
      </div>`;
  }

  if (item.useVideoFirstFrame) {
    return `
      <div class="frame-box ${ratioClass}"${ratioAttr}>
        <video class="piece-img piece-vid is-poster" muted loop playsinline preload="metadata" src="${item.video}#t=0.05"></video>
      </div>`;
  }

  return `
    <div class="frame-box ${ratioClass}"${ratioAttr}>
      <img class="piece-img" src="${item.thumb}" alt="${safeTitle}" loading="lazy" />
      <video class="piece-vid" muted loop playsinline preload="none"></video>
    </div>`;
}

function renderClusters() {
  const buckets = { "cluster-1": [], "cluster-2": [], "cluster-3": [] };
  const isFiltered = activeCategory !== "All";

  visibleWorks = isFiltered
    ? allWorks.filter((w) => (w.category || "") === activeCategory)
    : [...allWorks];

  visibleWorks.forEach((item, i) => {
    const safeTitle = esc(item.title);
    const tapesHtml = (item.tapes || [])
      .map((t) => `<span class="tape ${t}" aria-hidden="true"></span>`)
      .join("");

    const badgeHtml = item.badge
      ? `<span class="corner-badge ${item.badgePos}" aria-hidden="true">${BADGES[item.badge]}</span>`
      : "";

    const labelHtml = item.checker
      ? `<div class="piece-label"><span>${safeTitle}</span><span class="checker-mini" aria-hidden="true"></span></div>`
      : `<div class="piece-label">${safeTitle}</div>`;

    const slotClass = isFiltered
      ? (item.aspectRatio ? slotForAspectRatio(item.aspectRatio) : (item.ratio === "ar-4-5" ? "piece-user-tall" : "piece-user-wide"))
      : item.slot;

    const html = `
      <article
        class="piece ${slotClass} ${item.style} ${item.fx || ""}"
        data-idx="${i}"
        data-work-id="${esc(item.id)}"
        role="button"
        tabindex="0"
        aria-label="Putar ${safeTitle}"
      >
        <button type="button" class="piece-move-handle owner-only" title="Geser posisi video" aria-label="Geser posisi ${safeTitle}">✥</button>
        <button type="button" class="piece-resize-handle owner-only" title="Ubah ukuran video" aria-label="Ubah ukuran ${safeTitle}">⤢</button>
        ${tapesHtml}
        ${badgeHtml}
        ${buildMediaHtml(item)}
        ${labelHtml}
      </article>
    `;

    const targetCluster = isFiltered ? "cluster-1" : item.cluster;
    buckets[targetCluster]?.push(html);
  });

  Object.entries(buckets).forEach(([id, list]) => {
    const target = document.getElementById(id);
    if (!target) return;
    const zone = target.closest(".zone");
    target.classList.remove("is-freeform");
    target.style.minHeight = "";

    if (id === "cluster-1" && visibleWorks.length === 0) {
      zone?.classList.remove("is-empty");
      target.innerHTML = isOwner
        ? `<button type="button" id="empty-upload-cta" class="empty-board-cta">+ Upload karya${isFiltered ? ` ke ${esc(activeCategory)}` : " pertama"}</button>`
        : `<p style="grid-column:1/-1;text-align:center;opacity:0.6;font-weight:700;padding:48px 0;">Belum ada video di playlist ini.</p>`;
      document.getElementById("empty-upload-cta")?.addEventListener("click", openUploadModal);
      return;
    }

    target.innerHTML = list.join("");
    zone?.classList.toggle("is-empty", list.length === 0);

    // Apply saved custom freeform positions & sizes (desktop) when not filtered
    if (!isFiltered && list.length > 0) {
      const cards = [...target.querySelectorAll(".piece")];
      const hasAnyCustom = cards.some((c) => Boolean(layoutMap[c.dataset.workId]));
      if (hasAnyCustom) {
        applyFreeformCluster(target);
      }
    }
  });

  bindPieces();
}

let pieceTopZ = 40;

function updateFreeformClusterHeight(clusterEl) {
  if (!clusterEl || !clusterEl.classList.contains("is-freeform")) return;
  let maxBottom = 460;
  clusterEl.querySelectorAll(".piece.is-free").forEach((card) => {
    const bottom = card.offsetTop + card.offsetHeight;
    if (bottom > maxBottom) maxBottom = bottom;
  });
  clusterEl.style.minHeight = `${Math.ceil(maxBottom + 64)}px`;
}

function snapshotClusterToFreeform(clusterEl) {
  if (!clusterEl) return;
  const clusterRect = clusterEl.getBoundingClientRect();
  const cw = clusterRect.width || 1000;
  const cards = [...clusterEl.querySelectorAll(".piece")];

  // Snapshot any card not yet in layoutMap BEFORE switching to absolute
  const measured = cards.map((card, i) => {
    const id = card.dataset.workId;
    if (layoutMap[id]) return { card, id, pos: layoutMap[id] };
    const r = card.getBoundingClientRect();
    const pos = {
      xPct: Number((((r.left - clusterRect.left) / cw) * 100).toFixed(2)),
      yPx: Math.max(0, Math.round(r.top - clusterRect.top)),
      wPct: Number(Math.max(18, Math.min(92, (r.width / cw) * 100)).toFixed(2)),
      z: 24 + i
    };
    layoutMap[id] = pos;
    return { card, id, pos };
  });

  clusterEl.classList.add("is-freeform");
  measured.forEach(({ card, pos }) => {
    card.classList.add("is-free");
    card.style.left = `${pos.xPct}%`;
    card.style.top = `${pos.yPx}px`;
    card.style.width = `${pos.wPct}%`;
    card.style.zIndex = String(pos.z || 25);
  });
  updateFreeformClusterHeight(clusterEl);
}

function applyFreeformCluster(clusterEl) {
  if (!clusterEl) return;
  const cards = [...clusterEl.querySelectorAll(".piece")];
  // First let browser compute layout for any new card without saved coordinates
  const needsSnapshot = cards.some((c) => !layoutMap[c.dataset.workId]);
  if (needsSnapshot) {
    requestAnimationFrame(() => snapshotClusterToFreeform(clusterEl));
    return;
  }
  clusterEl.classList.add("is-freeform");
  cards.forEach((card) => {
    const pos = layoutMap[card.dataset.workId];
    if (!pos) return;
    card.classList.add("is-free");
    card.style.left = `${pos.xPct}%`;
    card.style.top = `${pos.yPx}px`;
    card.style.width = `${pos.wPct}%`;
    card.style.zIndex = String(pos.z || 25);
    if ((pos.z || 25) > pieceTopZ) pieceTopZ = pos.z;
  });
  requestAnimationFrame(() => updateFreeformClusterHeight(clusterEl));
}

function bindPieces() {
  document.querySelectorAll(".piece").forEach((el) => {
    const idx = Number(el.dataset.idx);
    const workId = el.dataset.workId;
    const vid = el.querySelector(".piece-vid");
    const frameBox = el.querySelector(".frame-box");
    const moveHandle = el.querySelector(".piece-move-handle");
    const resizeHandle = el.querySelector(".piece-resize-handle");
    const work = visibleWorks[idx];
    let suppressClick = false;

    // Auto-adapt card frame & grid width when a direct video URL loads metadata
    if (vid && work?.useVideoFirstFrame) {
      vid.addEventListener("loadedmetadata", () => {
        if (!vid.videoWidth || !vid.videoHeight) return;
        const r = clampRatio(vid.videoWidth / vid.videoHeight);
        if (!r || !frameBox) return;
        frameBox.style.aspectRatio = r.toFixed(4);
        if (!el.classList.contains("is-free")) {
          el.classList.remove("piece-user-wide", "piece-user-square", "piece-user-portrait", "piece-user-tall");
          el.classList.add(slotForAspectRatio(r));
        }
        updateFreeformClusterHeight(el.closest(".cluster"));
      });
    }

    // Admin Move Handle (Drag video anywhere on canvas)
    moveHandle?.addEventListener("click", (e) => e.stopPropagation());
    moveHandle?.addEventListener("pointerdown", (e) => {
      if (!isOwner) return;
      e.stopPropagation();
      e.preventDefault();
      const clusterEl = el.closest(".cluster");
      if (!clusterEl) return;

      if (!clusterEl.classList.contains("is-freeform")) {
        snapshotClusterToFreeform(clusterEl);
      }

      pieceTopZ += 1;
      el.style.zIndex = String(pieceTopZ);
      el.classList.add("is-moving");
      moveHandle.setPointerCapture(e.pointerId);

      const cw = clusterEl.getBoundingClientRect().width || 1000;
      const startX = e.clientX;
      const startY = e.clientY;
      const cur = layoutMap[workId] || { xPct: 0, yPx: 0, wPct: 45, z: pieceTopZ };
      const origXPct = cur.xPct;
      const origYPx = cur.yPx;
      cur.z = pieceTopZ;
      suppressClick = true;

      const onMove = (ev) => {
        const dxPct = ((ev.clientX - startX) / cw) * 100;
        const dyPx = ev.clientY - startY;
        const nextX = Math.max(-4, Math.min(100 - cur.wPct + 4, origXPct + dxPct));
        const nextY = Math.max(0, Math.round(origYPx + dyPx));
        cur.xPct = Number(nextX.toFixed(2));
        cur.yPx = nextY;
        el.style.left = `${cur.xPct}%`;
        el.style.top = `${cur.yPx}px`;
        updateFreeformClusterHeight(clusterEl);
      };

      const onUp = (ev) => {
        el.classList.remove("is-moving");
        if (moveHandle.hasPointerCapture(ev.pointerId)) moveHandle.releasePointerCapture(ev.pointerId);
        moveHandle.removeEventListener("pointermove", onMove);
        moveHandle.removeEventListener("pointerup", onUp);
        moveHandle.removeEventListener("pointercancel", onUp);
        layoutMap[workId] = cur;
        saveLayoutMap(layoutMap);
        syncDataJsonToDisk();
        renderManageList();
        setTimeout(() => { suppressClick = false; }, 120);
      };

      moveHandle.addEventListener("pointermove", onMove);
      moveHandle.addEventListener("pointerup", onUp);
      moveHandle.addEventListener("pointercancel", onUp);
    });

    // Admin Resize Handle (Scale video bigger or smaller preserving aspect ratio)
    resizeHandle?.addEventListener("click", (e) => e.stopPropagation());
    resizeHandle?.addEventListener("pointerdown", (e) => {
      if (!isOwner) return;
      e.stopPropagation();
      e.preventDefault();
      const clusterEl = el.closest(".cluster");
      if (!clusterEl) return;

      if (!clusterEl.classList.contains("is-freeform")) {
        snapshotClusterToFreeform(clusterEl);
      }

      pieceTopZ += 1;
      el.style.zIndex = String(pieceTopZ);
      el.classList.add("is-resizing");
      resizeHandle.setPointerCapture(e.pointerId);

      const cw = clusterEl.getBoundingClientRect().width || 1000;
      const startX = e.clientX;
      const cur = layoutMap[workId] || { xPct: 0, yPx: 0, wPct: 45, z: pieceTopZ };
      const origWPct = cur.wPct;
      cur.z = pieceTopZ;
      suppressClick = true;

      const onMove = (ev) => {
        const dwPct = ((ev.clientX - startX) / cw) * 100;
        const nextW = Math.max(18, Math.min(92, origWPct + dwPct));
        cur.wPct = Number(nextW.toFixed(2));
        el.style.width = `${cur.wPct}%`;
        updateFreeformClusterHeight(clusterEl);
      };

      const onUp = (ev) => {
        el.classList.remove("is-resizing");
        if (resizeHandle.hasPointerCapture(ev.pointerId)) resizeHandle.releasePointerCapture(ev.pointerId);
        resizeHandle.removeEventListener("pointermove", onMove);
        resizeHandle.removeEventListener("pointerup", onUp);
        resizeHandle.removeEventListener("pointercancel", onUp);
        layoutMap[workId] = cur;
        saveLayoutMap(layoutMap);
        syncDataJsonToDisk();
        renderManageList();
        setTimeout(() => { suppressClick = false; }, 120);
      };

      resizeHandle.addEventListener("pointermove", onMove);
      resizeHandle.addEventListener("pointerup", onUp);
      resizeHandle.addEventListener("pointercancel", onUp);
    });

    el.addEventListener("mouseenter", () => {
      if (!vid || !work?.video || getEmbedUrl(work.video)) return;
      if (!vid.src) vid.src = work.video;
      vid.play().then(() => vid.classList.add("ready")).catch(() => {});
    });

    el.addEventListener("mouseleave", () => {
      if (!vid) return;
      vid.pause();
      if (!work?.useVideoFirstFrame) {
        vid.classList.remove("ready");
      }
    });

    el.addEventListener("click", () => {
      if (suppressClick) return;
      openLightbox(idx);
    });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });
}

async function refreshGalleryFromDb() {
  clearObjectUrls();
  try {
    const rows = await dbGetAll();
    userRecords = rows.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  } catch {
    userRecords = [];
  }

  const hidden = getHiddenDefaults();
  const catOverrides = getDefaultCatMap();
  const visibleDefaults = DEFAULT_WORKS
    .filter((w) => !hidden.has(w.id))
    .map((w) => ({ ...w, category: catOverrides[w.id] || w.category }));
  const hydratedPublished = publishedWorks.map((r) => ({ ...hydrateUserRecord(r), isPublished: true }));
  const pubIds = new Set(publishedWorks.map((r) => r.id));
  const hydratedLocal = userRecords.filter((r) => !pubIds.has(r.id)).map(hydrateUserRecord);

  allWorks = [...hydratedLocal, ...hydratedPublished, ...visibleDefaults];
  if (activeCategory !== "All" && !categories.includes(activeCategory)) {
    activeCategory = "All";
  }
  renderCategoryPanel();
  populateUploadCategorySelect();
  renderClusters();
  renderManageList();
  syncMusicPlayer();
}

// =========================================================================
// VIDEO PLAYLIST / CATEGORY PANEL (Owner bisa tambah & hapus kategori)
// =========================================================================
const playlistChips = document.getElementById("playlist-chips");
const addCatToggle = document.getElementById("add-cat-toggle");
const addCatForm = document.getElementById("add-cat-form");
const newCatInput = document.getElementById("new-cat-input");
const upCategorySelect = document.getElementById("up-category");

function renderCategoryPanel() {
  if (!playlistChips) return;

  const items = ["All", ...categories];
  playlistChips.innerHTML = items
    .map((cat) => {
      const count = cat === "All"
        ? allWorks.length
        : allWorks.filter((w) => (w.category || "") === cat).length;
      const activeCls = activeCategory === cat ? " is-active" : "";
      const delBtn = cat !== "All"
        ? `<button type="button" class="cat-del-x owner-only" data-del-cat="${esc(cat)}" title="Hapus kategori ${esc(cat)}" aria-label="Hapus kategori ${esc(cat)}">×</button>`
        : "";
      return `
        <div class="cat-chip-wrap">
          <button type="button" class="cat-chip${activeCls}" data-cat="${esc(cat)}">
            <span>${esc(cat)}</span>
            <span class="cat-count">${count}</span>
          </button>
          ${delBtn}
        </div>`;
    })
    .join("");

  playlistChips.querySelectorAll("[data-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderCategoryPanel();
      renderClusters();
    });
  });

  playlistChips.querySelectorAll("[data-del-cat]").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.stopPropagation();
      if (!isOwner) return;
      const targetCat = btn.dataset.delCat;
      categories = categories.filter((c) => c !== targetCat);
      saveCategories(categories);
      if (activeCategory === targetCat) activeCategory = "All";
      await syncDataJsonToDisk();
      renderCategoryPanel();
      populateUploadCategorySelect();
      renderClusters();
      renderManageList();
    });
  });
}

function populateUploadCategorySelect() {
  if (!upCategorySelect) return;
  const opts = categories.length ? categories : ["Umum"];
  const prevVal = upCategorySelect.value;
  upCategorySelect.innerHTML = opts
    .map((c) => `<option value="${esc(c)}">${esc(c)}</option>`)
    .join("");
  if (activeCategory !== "All" && opts.includes(activeCategory)) {
    upCategorySelect.value = activeCategory;
  } else if (prevVal && opts.includes(prevVal)) {
    upCategorySelect.value = prevVal;
  }
}

addCatToggle?.addEventListener("click", () => {
  if (!isOwner || !addCatForm) return;
  addCatForm.hidden = !addCatForm.hidden;
  if (!addCatForm.hidden) {
    newCatInput.value = "";
    newCatInput.focus();
  }
});

document.getElementById("cancel-cat-btn")?.addEventListener("click", () => {
  if (addCatForm) addCatForm.hidden = true;
});

addCatForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!isOwner) return;
  const name = newCatInput.value.trim();
  if (!name) return;
  const exists = categories.some((c) => c.toLowerCase() === name.toLowerCase());
  const isNew = !exists && name.toLowerCase() !== "all";
  if (isNew) {
    categories.push(name);
    saveCategories(categories);
    await syncDataJsonToDisk();
  }
  activeCategory = categories.find((c) => c.toLowerCase() === name.toLowerCase()) || name;
  addCatForm.hidden = true;
  newCatInput.value = "";
  renderCategoryPanel();
  populateUploadCategorySelect();
  renderClusters();
  renderManageList();
  if (isNew && allWorks.length) {
    openCatAssignModal(activeCategory);
  }
});

// Shared helper to update a work's category across publishedWorks / IndexedDB / defaults
async function setWorkCategory(id, isUser, nextCat, skipSync = false) {
  const pubRec = publishedWorks.find((r) => r.id === id);
  if (pubRec) {
    pubRec.category = nextCat;
  } else if (isUser) {
    const rec = userRecords.find((r) => r.id === id);
    if (rec) {
      rec.category = nextCat;
      await dbPut(rec);
    }
  } else {
    const map = getDefaultCatMap();
    map[id] = nextCat;
    saveDefaultCatMap(map);
  }
  if (!skipSync) await syncDataJsonToDisk();
}

const catAssignModal = document.getElementById("cat-assign-modal");
const catAssignHeading = document.getElementById("cat-assign-heading");
const catAssignList = document.getElementById("cat-assign-list");
const catAssignForm = document.getElementById("cat-assign-form");
let assignTargetCategory = "";

function openCatAssignModal(catName) {
  if (!isOwner || !catAssignModal) return;
  assignTargetCategory = catName;
  catAssignHeading.textContent = `Pilih Video → ${catName}`;
  catAssignList.innerHTML = allWorks
    .map((item) => {
      const checked = item.category === catName ? " checked" : "";
      const curTag = item.category && item.category !== catName ? `<small>${esc(item.category)}</small>` : "";
      return `
      <li>
        <label class="cat-assign-row">
          <input type="checkbox" value="${esc(item.id)}" data-is-user="${item.isUserUpload ? "1" : "0"}"${checked} />
          <span>${esc(item.title)}</span>
          ${curTag}
        </label>
      </li>`;
    })
    .join("");
  catAssignModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCatAssignModal() {
  if (!catAssignModal) return;
  catAssignModal.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("cat-assign-close")?.addEventListener("click", closeCatAssignModal);
document.getElementById("cat-assign-scrim")?.addEventListener("click", closeCatAssignModal);

catAssignForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!isOwner || !assignTargetCategory) return;
  const boxes = [...catAssignList.querySelectorAll('input[type="checkbox"]')];
  for (const box of boxes) {
    const id = box.value;
    const isUser = box.dataset.isUser === "1";
    const work = allWorks.find((w) => w.id === id);
    if (box.checked) {
      await setWorkCategory(id, isUser, assignTargetCategory, true);
    } else if (work?.category === assignTargetCategory) {
      await setWorkCategory(id, isUser, "", true);
    }
  }
  await syncDataJsonToDisk();
  closeCatAssignModal();
  await refreshGalleryFromDb();
});

// =========================================================================
// UPLOAD & MANAGE MODAL LOGIC
// =========================================================================
const uploadModal = document.getElementById("upload-modal");
const uploadForm = document.getElementById("upload-form");
const upTitle = document.getElementById("up-title");
const upYear = document.getElementById("up-year");
const upVideoFile = document.getElementById("up-video-file");
const upThumbFile = document.getElementById("up-thumb-file");
const upVideoUrl = document.getElementById("up-video-url");
const upVideoLabel = document.getElementById("up-video-label");
const upThumbLabel = document.getElementById("up-thumb-label");
const uploadError = document.getElementById("upload-error");
const uploadSubmit = document.getElementById("upload-submit");
const uploadedList = document.getElementById("uploaded-list");
const resetLayoutBtn = document.getElementById("reset-layout-btn");
const restoreDefaultsBtn = document.getElementById("restore-defaults-btn");
const clearAllBtn = document.getElementById("clear-all-btn");
const dropVideoBox = document.getElementById("drop-video-box");
const dropThumbBox = document.getElementById("drop-thumb-box");
const globalDropOverlay = document.getElementById("global-drop-overlay");

let selectedStyle = "filmstrip";
let droppedVideoFile = null;
let droppedThumbFile = null;

function setSelectedVideoFile(file) {
  droppedVideoFile = file || null;
  upVideoLabel.textContent = file ? file.name : "Drag & drop / pilih video";
  dropVideoBox?.classList.toggle("has-file", Boolean(file));
  if (file && !upTitle.value.trim()) {
    const clean = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim().slice(0, 32);
    if (clean) upTitle.value = clean;
  }
}

function setSelectedThumbFile(file) {
  droppedThumbFile = file || null;
  upThumbLabel.textContent = file ? file.name : "Drop / pilih thumbnail";
  dropThumbBox?.classList.toggle("has-file", Boolean(file));
}

function wireDropBox(box, acceptPrefix, onFile) {
  if (!box) return;
  ["dragenter", "dragover"].forEach((evt) => {
    box.addEventListener(evt, (e) => {
      e.preventDefault();
      e.stopPropagation();
      box.classList.add("is-dragover");
    });
  });
  ["dragleave", "drop"].forEach((evt) => {
    box.addEventListener(evt, (e) => {
      e.preventDefault();
      e.stopPropagation();
      box.classList.remove("is-dragover");
    });
  });
  box.addEventListener("drop", (e) => {
    const file = e.dataTransfer?.files?.[0];
    if (file && (!acceptPrefix || file.type.startsWith(acceptPrefix))) {
      onFile(file);
    }
  });
}

wireDropBox(dropVideoBox, "video/", setSelectedVideoFile);
wireDropBox(dropThumbBox, "image/", setSelectedThumbFile);

// Global Drag & Drop Video onto the page (Owner Mode Only)
let dragDepth = 0;
window.addEventListener("dragenter", (e) => {
  if (!isOwner || !e.dataTransfer?.types?.includes("Files")) return;
  dragDepth += 1;
  if (uploadModal.hidden && globalDropOverlay) globalDropOverlay.hidden = false;
});
window.addEventListener("dragover", (e) => {
  if (!isOwner || !e.dataTransfer?.types?.includes("Files")) return;
  e.preventDefault();
});
window.addEventListener("dragleave", () => {
  if (!isOwner) return;
  dragDepth = Math.max(0, dragDepth - 1);
  if (dragDepth === 0 && globalDropOverlay) globalDropOverlay.hidden = true;
});
window.addEventListener("drop", (e) => {
  if (!isOwner) return;
  dragDepth = 0;
  if (globalDropOverlay) globalDropOverlay.hidden = true;
  if (!uploadModal.hidden) return;
  const files = [...(e.dataTransfer?.files || [])];
  const vidFile = files.find((f) => f.type.startsWith("video/"));
  const imgFile = files.find((f) => f.type.startsWith("image/"));
  if (!vidFile && !imgFile) return;
  e.preventDefault();
  openUploadModal();
  if (vidFile) setSelectedVideoFile(vidFile);
  if (imgFile) setSelectedThumbFile(imgFile);
});

function openUploadModal() {
  if (!isOwner) return;
  populateUploadCategorySelect();
  uploadError.hidden = true;
  uploadModal.hidden = false;
  document.body.style.overflow = "hidden";
  upTitle.focus();
}

function closeUploadModal() {
  uploadModal.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("open-upload-btn")?.addEventListener("click", openUploadModal);
document.getElementById("upload-close")?.addEventListener("click", closeUploadModal);
document.getElementById("upload-scrim")?.addEventListener("click", closeUploadModal);

document.querySelectorAll("#style-picker .style-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#style-picker .style-chip").forEach((c) => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    selectedStyle = chip.dataset.style;
  });
});

upVideoFile?.addEventListener("change", () => {
  setSelectedVideoFile(upVideoFile.files?.[0] || null);
});

upThumbFile?.addEventListener("change", () => {
  setSelectedThumbFile(upThumbFile.files?.[0] || null);
});

function renderManageList() {
  const hidden = getHiddenDefaults();
  if (resetLayoutBtn) resetLayoutBtn.hidden = Object.keys(layoutMap).length === 0;
  if (restoreDefaultsBtn) restoreDefaultsBtn.hidden = hidden.size === 0;
  if (clearAllBtn) clearAllBtn.hidden = allWorks.length === 0;

  if (!allWorks.length) {
    uploadedList.innerHTML = `<li style="justify-content:center;opacity:0.65;">Galeri kosong</li>`;
    return;
  }

  const catOpts = categories.length ? categories : ["Umum"];
  uploadedList.innerHTML = allWorks
    .map((item) => {
      const curCat = item.category || catOpts[0];
      const optsList = catOpts.includes(curCat) ? catOpts : [curCat, ...catOpts];
      const optionsHtml = optsList
        .map((c) => `<option value="${esc(c)}"${c === curCat ? " selected" : ""}>${esc(c)}</option>`)
        .join("");
      return `
      <li>
        <span>${esc(item.title)} (${esc(item.year || "2026")})</span>
        <div class="manage-item-right">
          <select
            class="manage-cat-select"
            data-cat-id="${esc(item.id)}"
            data-is-user="${item.isUserUpload ? "1" : "0"}"
            aria-label="Kategori ${esc(item.title)}"
          >${optionsHtml}</select>
          <button
            type="button"
            class="del-work-btn"
            data-del-id="${esc(item.id)}"
            data-is-user="${item.isUserUpload ? "1" : "0"}"
            aria-label="Hapus ${esc(item.title)}"
          >Hapus</button>
        </div>
      </li>`;
    })
    .join("");

  uploadedList.querySelectorAll("[data-cat-id]").forEach((sel) => {
    sel.addEventListener("change", async () => {
      await setWorkCategory(sel.dataset.catId, sel.dataset.isUser === "1", sel.value);
      await refreshGalleryFromDb();
    });
  });

  uploadedList.querySelectorAll("[data-del-id]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.delId;
      const pubIdx = publishedWorks.findIndex((r) => r.id === id);
      if (pubIdx !== -1) {
        const [removed] = publishedWorks.splice(pubIdx, 1);
        await deleteMediaFromDisk(removed.videoUrl);
        await deleteMediaFromDisk(removed.thumbUrl);
        await syncDataJsonToDisk();
      } else if (btn.dataset.isUser === "1") {
        await dbDelete(id);
      } else {
        const set = getHiddenDefaults();
        set.add(id);
        saveHiddenDefaults(set);
        await syncDataJsonToDisk();
      }
      await refreshGalleryFromDb();
    });
  });
}

resetLayoutBtn?.addEventListener("click", async () => {
  layoutMap = {};
  saveLayoutMap(layoutMap);
  await syncDataJsonToDisk();
  renderClusters();
  renderManageList();
});

restoreDefaultsBtn?.addEventListener("click", async () => {
  saveHiddenDefaults(new Set());
  await syncDataJsonToDisk();
  await refreshGalleryFromDb();
});

clearAllBtn?.addEventListener("click", async () => {
  await dbClearAll();
  for (const w of publishedWorks) {
    await deleteMediaFromDisk(w.videoUrl);
    await deleteMediaFromDisk(w.thumbUrl);
  }
  publishedWorks = [];
  saveHiddenDefaults(new Set(DEFAULT_WORKS.map((w) => w.id)));
  await syncDataJsonToDisk();
  await refreshGalleryFromDb();
});

uploadForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  uploadError.hidden = true;

  const title = upTitle.value.trim();
  const year = upYear.value.trim() || "2026";
  const videoFile = droppedVideoFile || upVideoFile.files?.[0] || null;
  const thumbFile = droppedThumbFile || upThumbFile.files?.[0] || null;
  const videoUrl = upVideoUrl.value.trim();

  if (!title) {
    uploadError.textContent = "Isi judul karya dulu.";
    uploadError.hidden = false;
    return;
  }

  if (!videoFile && !videoUrl && !thumbFile) {
    uploadError.textContent = "Pilih file video, thumbnail, atau paste link video.";
    uploadError.hidden = false;
    return;
  }

  uploadSubmit.disabled = true;
  uploadSubmit.textContent = "Menyimpan...";

  try {
    let finalThumbBlob = thumbFile;
    let aspectRatio = null;

    if (videoFile) {
      const meta = await captureVideoMeta(videoFile);
      aspectRatio = meta.aspectRatio;
      if (!finalThumbBlob) finalThumbBlob = meta.blob;
    }

    if (!aspectRatio && thumbFile) {
      aspectRatio = await readImageAspectRatio(thumbFile);
    }

    const workId = `work_${Date.now()}`;
    const chosenCat = upCategorySelect?.value || categories[0] || "Umum";

    if (localEditorActive) {
      // Save files directly to media/ folder and update data.json for GitHub push!
      let savedVideoPath = videoUrl;
      if (videoFile) {
        savedVideoPath = await uploadMediaToDisk(videoFile, videoFile.name || `${workId}.mp4`);
      }
      let savedThumbPath = "";
      if (finalThumbBlob) {
        const thumbName = thumbFile?.name || `${workId}_thumb.jpg`;
        savedThumbPath = await uploadMediaToDisk(finalThumbBlob, thumbName);
      }
      publishedWorks.unshift({
        id: workId,
        createdAt: Date.now(),
        title,
        year,
        category: chosenCat,
        frameStyle: selectedStyle,
        aspectRatio,
        videoUrl: savedVideoPath,
        thumbUrl: savedThumbPath
      });
      await syncDataJsonToDisk();
    } else {
      const record = {
        id: workId,
        createdAt: Date.now(),
        title,
        year,
        category: chosenCat,
        frameStyle: selectedStyle,
        aspectRatio,
        videoBlob: videoFile || null,
        thumbBlob: finalThumbBlob || null,
        videoUrl: videoFile ? "" : videoUrl
      };
      await dbPut(record);
    }
    await refreshGalleryFromDb();

    uploadForm.reset();
    upYear.value = "2026";
    setSelectedVideoFile(null);
    setSelectedThumbFile(null);

    closeUploadModal();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch {
    uploadError.textContent = "Gagal menyimpan file (cek ruang penyimpanan browser).";
    uploadError.hidden = false;
  } finally {
    uploadSubmit.disabled = false;
    uploadSubmit.textContent = "Tempel ke Galeri";
  }
});

// =========================================================================
// DRAGGABLE & STAMPABLE DIE-CUT STICKERS
// =========================================================================
const stickerStage = document.getElementById("sticker-stage");
let topZ = 75;

function makeDraggable(el) {
  let active = false;
  let sx = 0, sy = 0, ox = 0, oy = 0;

  el.addEventListener("pointerdown", (e) => {
    active = true;
    topZ += 1;
    el.style.zIndex = String(topZ);
    el.classList.add("dragging");
    el.setPointerCapture(e.pointerId);

    const rect = el.getBoundingClientRect();
    const parentRect = stickerStage.getBoundingClientRect();
    ox = rect.left - parentRect.left;
    oy = rect.top - parentRect.top;
    sx = e.clientX;
    sy = e.clientY;

    el.style.right = "auto";
    el.style.bottom = "auto";
    el.style.left = `${ox}px`;
    el.style.top = `${oy}px`;
  });

  el.addEventListener("pointermove", (e) => {
    if (!active) return;
    el.style.left = `${ox + (e.clientX - sx)}px`;
    el.style.top = `${oy + (e.clientY - sy)}px`;
  });

  const stop = (e) => {
    if (!active) return;
    active = false;
    el.classList.remove("dragging");
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
  };

  el.addEventListener("pointerup", stop);
  el.addEventListener("pointercancel", stop);
}

function createStickerNode(cfg, animate = false) {
  const tpl = STICKER_TEMPLATES[cfg.kind];
  if (!tpl) return null;

  const node = document.createElement("div");
  node.className = `diecut${animate ? " pop-in" : ""}`;
  node.style.setProperty("--r", `${cfg.r}deg`);
  if (cfg.top) node.style.top = cfg.top;
  if (cfg.left) node.style.left = cfg.left;
  if (cfg.right) node.style.right = cfg.right;
  node.innerHTML = tpl();

  makeDraggable(node);
  return node;
}

function renderDefaultStickers() {
  stickerStage.innerHTML = "";
  DEFAULT_STICKERS.forEach((cfg) => {
    const node = createStickerNode(cfg, false);
    if (node) stickerStage.appendChild(node);
  });
}

document.querySelectorAll("[data-spawn]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const kind = btn.dataset.spawn;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const x = Math.round(vw * (0.18 + Math.random() * 0.64));
    const y = Math.round(window.scrollY + vh * (0.18 + Math.random() * 0.56));
    const rot = Math.round(-18 + Math.random() * 36);

    const node = createStickerNode({ kind, top: `${y}px`, left: `${x}px`, r: rot }, true);
    if (node) {
      topZ += 1;
      node.style.zIndex = String(topZ);
      stickerStage.appendChild(node);
    }
  });
});

document.getElementById("reset-stickers")?.addEventListener("click", renderDefaultStickers);

// =========================================================================
// CINEMA LIGHTBOX (Auto-fits video's true aspect ratio!)
// =========================================================================
const lightbox = document.getElementById("lightbox");
const lbScreen = document.querySelector(".lb-screen");
const lbTitle = document.getElementById("lb-title");
const lbYear = document.getElementById("lb-year");
let currentIdx = 0;

function loadWork(idx) {
  const list = visibleWorks.length ? visibleWorks : allWorks;
  if (!list.length) return;
  currentIdx = (idx + list.length) % list.length;
  const item = list[currentIdx];
  lbTitle.textContent = item.title;
  lbYear.textContent = item.year;

  document.getElementById("lb-ig-link")?.remove();

  const ig = getInstagramInfo(item.video);
  const embed = getEmbedUrl(item.video);

  lbScreen.classList.remove("is-instagram", "is-video");

  if (ig) {
    lbScreen.classList.add("is-instagram");
    lbScreen.innerHTML = `<iframe src="${ig.embedUrl}" allowtransparency="true" allowfullscreen scrolling="no" title="${esc(item.title)}"></iframe>`;
    const ext = document.createElement("a");
    ext.id = "lb-ig-link";
    ext.className = "lb-ext-link";
    ext.href = ig.canonicalUrl;
    ext.target = "_blank";
    ext.rel = "noreferrer";
    ext.textContent = "IG ↗";
    document.querySelector(".lb-info")?.appendChild(ext);
  } else if (embed) {
    lbScreen.innerHTML = `<iframe src="${embed}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${esc(item.title)}"></iframe>`;
  } else if (item.video) {
    lbScreen.classList.add("is-video");
    const posterAttr = item.thumb ? ` poster="${item.thumb}"` : "";
    lbScreen.innerHTML = `<video id="lb-video" controls playsinline${posterAttr} src="${item.video}"></video>`;
    lbScreen.querySelector("video")?.play().catch(() => {});
  } else {
    lbScreen.classList.add("is-video");
    lbScreen.innerHTML = `<img src="${item.thumb}" alt="${esc(item.title)}" />`;
  }
}

function openLightbox(idx) {
  loadWork(idx);
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const vid = lbScreen.querySelector("video");
  if (vid) {
    vid.pause();
    vid.removeAttribute("src");
    vid.load();
  }
  lbScreen.innerHTML = "";
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("lb-close")?.addEventListener("click", closeLightbox);
document.getElementById("lb-scrim")?.addEventListener("click", closeLightbox);
document.getElementById("lb-prev")?.addEventListener("click", () => loadWork(currentIdx - 1));
document.getElementById("lb-next")?.addEventListener("click", () => loadWork(currentIdx + 1));

window.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "e") {
    e.preventDefault();
    if (isOwner) setOwnerMode(false);
    else openOwnerModal();
    return;
  }
  if (e.key === "Escape") {
    if (!ownerModal.hidden) closeOwnerModal();
    if (!profileModal.hidden) closeProfileModal();
    if (catAssignModal && !catAssignModal.hidden) closeCatAssignModal();
    if (!uploadModal.hidden) closeUploadModal();
    if (!lightbox.hidden) closeLightbox();
    return;
  }
  if (lightbox.hidden) return;
  if (e.key === "ArrowRight") loadWork(currentIdx + 1);
  if (e.key === "ArrowLeft") loadWork(currentIdx - 1);
});

// =========================================================================
// OWNER MODE (Cuma pemilik web yang bisa edit Spotify, Profil & Upload)
// =========================================================================
const OWNER_SESSION_KEY = "bima_owner_unlocked_v1";
const ownerModal = document.getElementById("owner-modal");
const ownerForm = document.getElementById("owner-form");
const ownerPinInput = document.getElementById("owner-pin-input");
const ownerError = document.getElementById("owner-error");

let isOwner = false;
try {
  isOwner = sessionStorage.getItem(OWNER_SESSION_KEY) === "1";
} catch {}

function setOwnerMode(active) {
  isOwner = Boolean(active);
  document.body.classList.toggle("is-owner", isOwner);
  try {
    if (isOwner) sessionStorage.setItem(OWNER_SESSION_KEY, "1");
    else sessionStorage.removeItem(OWNER_SESSION_KEY);
  } catch {}
  if (!isOwner && spotifyForm) {
    spotifyForm.hidden = true;
  }
  if (!isOwner && addCatForm) {
    addCatForm.hidden = true;
  }
  if (!isOwner) closeCatAssignModal();
  renderCategoryPanel();
  renderClusters();
  syncMusicPlayer();
}

function openOwnerModal() {
  ownerError.hidden = true;
  ownerPinInput.value = "";
  ownerModal.hidden = false;
  document.body.style.overflow = "hidden";
  ownerPinInput.focus();
}

function closeOwnerModal() {
  ownerModal.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("owner-close")?.addEventListener("click", closeOwnerModal);
document.getElementById("owner-scrim")?.addEventListener("click", closeOwnerModal);
document.getElementById("exit-owner-btn")?.addEventListener("click", () => setOwnerMode(false));

ownerForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (ownerPinInput.value.trim() === OWNER_PIN) {
    closeOwnerModal();
    setOwnerMode(true);
  } else {
    ownerError.hidden = false;
    ownerPinInput.select();
  }
});

// Secret trigger: klik 3x pada logo nama di pojok kiri atas
let brandClickCount = 0;
let brandClickTimer = null;
document.querySelector(".artist-mark")?.addEventListener("click", (e) => {
  e.preventDefault();
  brandClickCount += 1;
  clearTimeout(brandClickTimer);
  brandClickTimer = setTimeout(() => { brandClickCount = 0; }, 700);
  if (brandClickCount >= 3) {
    brandClickCount = 0;
    if (isOwner) setOwnerMode(false);
    else openOwnerModal();
  }
});

// Optional URL trigger: ?admin=1
if (new URLSearchParams(window.location.search).get("admin") === "1" && !isOwner) {
  setTimeout(openOwnerModal, 250);
}

// =========================================================================
// EDITABLE PROFILE ID CARD + WIN95 CD PLAYER
// =========================================================================
const PROFILE_KEY = "bima_profile_v1";
const DEFAULT_PROFILE = {
  name: "Bima Pratama",
  role: "Filmmaker / DOP",
  city: "Jakarta, ID",
  format: "24 FPS / Digital",
  sig: "Bima :)",
  instagram: "https://instagram.com",
  email: "bima@example.com",
  photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80"
};

function loadProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? { ...DEFAULT_PROFILE, ...JSON.parse(raw) } : { ...DEFAULT_PROFILE };
  } catch {
    return { ...DEFAULT_PROFILE };
  }
}

function saveProfile(p) {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
  } catch {}
}

let profile = loadProfile();

const profName = document.getElementById("prof-name");
const profRole = document.getElementById("prof-role");
const profCity = document.getElementById("prof-city");
const profFormat = document.getElementById("prof-format");
const profSig = document.getElementById("prof-sig");
const profPhoto = document.getElementById("profile-photo");
const cdArtist = document.getElementById("cd-artist");
const cdTrack = document.getElementById("cd-track");
const cdCover = document.getElementById("cd-cover");
const cdThumb = document.getElementById("cd-thumb");
const markPill = document.querySelector(".mark-pill");
const navInstagram = document.getElementById("nav-instagram");
const navEmail = document.getElementById("nav-email");

function normalizeInstagramUrl(val) {
  const s = String(val || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  return `https://instagram.com/${s.replace(/^@/, "")}`;
}

const SPOTIFY_KEY = "bima_spotify_v1";
const spotifyMount = document.getElementById("spotify-embed-mount");
const spotifyForm = document.getElementById("spotify-form");
const spotifyInput = document.getElementById("spotify-url-input");
const spotifyClearBtn = document.getElementById("spotify-clear-btn");
const cdPlayBtn = document.getElementById("cd-play");
const cdStopBtn = document.getElementById("cd-stop");
const cdRail = document.getElementById("cd-rail");

function parseSpotifyUrl(url) {
  if (!url) return null;
  const m = url.match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(playlist|track|album)\/([a-zA-Z0-9]+)/i);
  if (!m) return null;
  const kind = m[1].toLowerCase();
  const id = m[2];
  return {
    kind,
    id,
    uri: `spotify:${kind}:${id}`,
    canonicalUrl: `https://open.spotify.com/${kind}/${id}`
  };
}

function trackUriToUrl(uri) {
  if (!uri) return "";
  const parts = uri.split(":");
  if (parts.length === 3) return `https://open.spotify.com/${parts[1]}/${parts[2]}`;
  return "";
}

function loadSavedSpotify() {
  try {
    return localStorage.getItem(SPOTIFY_KEY) || DEFAULT_SPOTIFY_URL;
  } catch {
    return DEFAULT_SPOTIFY_URL;
  }
}

function saveSpotifyUrl(url) {
  try {
    if (url) localStorage.setItem(SPOTIFY_KEY, url);
    else localStorage.removeItem(SPOTIFY_KEY);
  } catch {}
}

let savedSpotifyUrl = loadSavedSpotify();
let spTrackIdx = 0;
let cdIndex = 0;

// Native HTML5 Audio engine for reliable Spotify preview MP3 playback (zero iframe bugs!)
const musicAudio = new Audio();
musicAudio.preload = "metadata";

// Fallback official Spotify IFrame API (only used if a track lacks previewUrl)
let spotifyApiPromise = null;
let spController = null;
let spReady = false;
let spPendingPlay = false;
let spCurrentUri = "";
let spIsPlaying = false;
let spPositionMs = 0;
let spDurationMs = 0;

function loadSpotifyIframeApi() {
  if (spotifyApiPromise) return spotifyApiPromise;
  spotifyApiPromise = new Promise((resolve) => {
    window.onSpotifyIframeApiReady = (IFrameAPI) => resolve(IFrameAPI);
    const script = document.createElement("script");
    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.async = true;
    document.head.appendChild(script);
  });
  return spotifyApiPromise;
}

musicAudio.addEventListener("play", () => {
  spIsPlaying = true;
  updatePlayButtonVisual();
});

musicAudio.addEventListener("pause", () => {
  spIsPlaying = false;
  updatePlayButtonVisual();
});

musicAudio.addEventListener("timeupdate", () => {
  if (!musicAudio.duration || !Number.isFinite(musicAudio.duration)) return;
  const pct = Math.max(4, Math.min(96, (musicAudio.currentTime / musicAudio.duration) * 100));
  if (cdThumb) cdThumb.style.left = `${pct.toFixed(1)}%`;
});

musicAudio.addEventListener("ended", () => {
  if (spotifyTracks.length > 1) {
    switchSpotifyTrack(1, true);
  } else {
    spIsPlaying = false;
    updatePlayButtonVisual();
    if (cdThumb) cdThumb.style.left = "8%";
  }
});

async function resolveSpotifyTracksFromUrl(url) {
  // 1. Best path: use local-editor.js server endpoint to extract full tracklist (artist + title + MP3 preview)
  if (localEditorActive) {
    try {
      const res = await fetch("/api/spotify-meta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url })
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.tracks) && data.tracks.length) {
          return data.tracks;
        }
      }
    } catch {}
  }

  // 2. Fallback: official oEmbed for basic title + cover
  const sp = parseSpotifyUrl(url);
  if (!sp) return [];
  try {
    const res = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(sp.canonicalUrl)}`);
    if (res.ok) {
      const data = await res.json();
      return [{
        title: data.title || "Spotify Track",
        artist: profile.name || "Spotify",
        uri: sp.uri,
        previewUrl: "",
        cover: data.thumbnail_url || ""
      }];
    }
  } catch {}
  return [{ title: "Spotify Track", artist: "Spotify", uri: sp.uri, previewUrl: "", cover: "" }];
}

async function mountFallbackSpotifyIframe(uri, autoPlay = false) {
  if (!uri) return;
  spCurrentUri = uri;
  const IFrameAPI = await loadSpotifyIframeApi();
  if (spCurrentUri !== uri) return;

  if (spController) {
    spReady = true;
    spController.loadUri(uri);
    if (autoPlay) setTimeout(() => spController?.play(), 300);
    return;
  }

  spReady = false;
  spPendingPlay = autoPlay;
  IFrameAPI.createController(
    spotifyMount,
    { uri, width: "100%", height: 152, theme: "dark" },
    (controller) => {
      spController = controller;
      controller.addListener("ready", () => {
        spReady = true;
        if (spPendingPlay) {
          spPendingPlay = false;
          controller.play();
        }
      });
      controller.addListener("playback_update", (e) => {
        const d = e?.data || {};
        spIsPlaying = !d.isPaused;
        spPositionMs = d.position || 0;
        spDurationMs = d.duration || 0;
        updatePlayButtonVisual();
        if (spDurationMs > 0 && cdThumb) {
          const pct = Math.max(4, Math.min(96, (spPositionMs / spDurationMs) * 100));
          cdThumb.style.left = `${pct.toFixed(1)}%`;
        }
      });
    }
  );
}

function loadCurrentSpotifyTrack(autoPlay = false) {
  if (!spotifyTracks.length) return;
  spTrackIdx = ((spTrackIdx % spotifyTracks.length) + spotifyTracks.length) % spotifyTracks.length;
  const tr = spotifyTracks[spTrackIdx];

  if (cdArtist) cdArtist.textContent = (tr.artist || "ARTIST").toUpperCase();
  if (cdTrack) cdTrack.textContent = (tr.title || "TRACK").toUpperCase();
  if (cdCover && tr.cover) cdCover.src = tr.cover;
  if (cdThumb) cdThumb.style.left = "8%";

  // Pause previous engine cleanly
  musicAudio.pause();
  if (spController) {
    try { spController.pause(); } catch {}
  }
  spIsPlaying = false;
  updatePlayButtonVisual();

  if (tr.previewUrl) {
    musicAudio.src = tr.previewUrl;
    musicAudio.currentTime = 0;
    if (autoPlay) {
      musicAudio.play().catch(() => {});
    }
  } else if (tr.uri) {
    musicAudio.removeAttribute("src");
    mountFallbackSpotifyIframe(tr.uri, autoPlay);
  }
}

function switchSpotifyTrack(delta, autoPlay) {
  if (!spotifyTracks.length) return;
  spTrackIdx = ((spTrackIdx + delta) % spotifyTracks.length + spotifyTracks.length) % spotifyTracks.length;
  loadCurrentSpotifyTrack(autoPlay);
}

function updatePlayButtonVisual() {
  if (!cdPlayBtn || !cdStopBtn) return;
  cdPlayBtn.textContent = spIsPlaying ? "❚❚" : "▶";
  cdPlayBtn.classList.toggle("is-focused", spIsPlaying);
  cdStopBtn.classList.toggle("is-focused", !spIsPlaying);
}

function renderProfile() {
  if (profName) profName.textContent = profile.name;
  if (profRole) profRole.textContent = profile.role;
  if (profCity) profCity.textContent = profile.city;
  if (profFormat) profFormat.textContent = profile.format;
  if (profSig) profSig.textContent = profile.sig;
  if (profPhoto) profPhoto.src = profile.photo;
  if (cdArtist && !spotifyTracks.length && !parseSpotifyUrl(savedSpotifyUrl)) {
    cdArtist.textContent = profile.name.toUpperCase();
  }
  if (markPill) markPill.textContent = profile.name.split(/\s+/)[0].toUpperCase();
  if (navInstagram) {
    const igHref = normalizeInstagramUrl(profile.instagram);
    navInstagram.hidden = !igHref;
    if (igHref) navInstagram.href = igHref;
  }
  if (navEmail) {
    const mail = String(profile.email || "").trim().replace(/^mailto:/i, "");
    navEmail.hidden = !mail;
    if (mail) navEmail.href = `mailto:${mail}`;
  }
}

async function syncMusicPlayer() {
  const sp = parseSpotifyUrl(savedSpotifyUrl);
  if (spotifyClearBtn) spotifyClearBtn.hidden = !sp && !spotifyTracks.length;

  if (spotifyTracks.length) {
    loadCurrentSpotifyTrack(false);
    return;
  }

  if (sp) {
    if (cdArtist) cdArtist.textContent = "SPOTIFY";
    if (cdTrack) cdTrack.textContent = "LOADING...";
    spotifyTracks = await resolveSpotifyTracksFromUrl(savedSpotifyUrl);
    if (spotifyTracks.length) {
      saveSpotifyTracks(spotifyTracks);
      if (localEditorActive) syncDataJsonToDisk();
      loadCurrentSpotifyTrack(false);
    }
    return;
  }

  // No Spotify link saved: stop audio & fall back to gallery preview
  musicAudio.pause();
  musicAudio.removeAttribute("src");
  spCurrentUri = "";
  spIsPlaying = false;
  updatePlayButtonVisual();
  if (spController) {
    try { spController.destroy(); } catch {}
    spController = null;
    if (spotifyMount) spotifyMount.innerHTML = "";
  }

  if (cdArtist) cdArtist.textContent = profile.name.toUpperCase();
  if (!allWorks.length) {
    if (cdTrack) cdTrack.textContent = isOwner ? "PASTE SPOTIFY LINK" : "NO TRACK";
    if (cdThumb) cdThumb.style.left = "14%";
    return;
  }
  cdIndex = ((cdIndex % allWorks.length) + allWorks.length) % allWorks.length;
  const item = allWorks[cdIndex];
  if (cdTrack) cdTrack.textContent = `${item.title.toUpperCase()} (${item.year || "2026"})`;
  if (cdCover) cdCover.src = item.thumb || makeGraphicThumb(item.title);
  const pct = allWorks.length > 1 ? 10 + (cdIndex / (allWorks.length - 1)) * 80 : 50;
  if (cdThumb) cdThumb.style.left = `${pct.toFixed(1)}%`;
}

function openSpotifyInput() {
  if (!isOwner || !spotifyForm) return;
  spotifyForm.hidden = false;
  spotifyInput.value = savedSpotifyUrl;
  spotifyInput.focus();
}

document.getElementById("toggle-spotify-input")?.addEventListener("click", () => {
  if (!isOwner || !spotifyForm) return;
  if (spotifyForm.hidden) openSpotifyInput();
  else spotifyForm.hidden = true;
});

function handlePlayToggle() {
  if (spotifyTracks.length) {
    const tr = spotifyTracks[spTrackIdx];
    if (tr?.previewUrl) {
      if (musicAudio.paused) {
        if (!musicAudio.src) musicAudio.src = tr.previewUrl;
        musicAudio.play().catch(() => {});
      } else {
        musicAudio.pause();
      }
      return;
    }
    if (spController && spReady) {
      spController.togglePlay();
    } else if (tr?.uri) {
      mountFallbackSpotifyIframe(tr.uri, true);
    }
    return;
  }
  if (allWorks.length) openLightbox(cdIndex);
}

cdPlayBtn?.addEventListener("click", handlePlayToggle);
document.getElementById("cd-cover-wrap")?.addEventListener("click", handlePlayToggle);
document.getElementById("cd-track-box")?.addEventListener("click", () => {
  if (spotifyTracks.length) handlePlayToggle();
  else if (isOwner) openSpotifyInput();
  else if (allWorks.length) openLightbox(cdIndex);
});

// Prev Song (Mundur Lagu)
document.getElementById("cd-prev")?.addEventListener("click", () => {
  if (spotifyTracks.length) {
    switchSpotifyTrack(-1, spIsPlaying || true);
    return;
  }
  cdIndex -= 1;
  syncMusicPlayer();
});

// Next Song (Next Lagu)
document.getElementById("cd-next")?.addEventListener("click", () => {
  if (spotifyTracks.length) {
    switchSpotifyTrack(1, spIsPlaying || true);
    return;
  }
  cdIndex += 1;
  syncMusicPlayer();
});

cdStopBtn?.addEventListener("click", () => {
  if (spotifyTracks.length) {
    musicAudio.pause();
    musicAudio.currentTime = 0;
    if (spController) {
      try { spController.pause(); spController.seek(0); } catch {}
    }
    spIsPlaying = false;
    updatePlayButtonVisual();
    if (cdThumb) cdThumb.style.left = "8%";
    return;
  }
  cdIndex = 0;
  syncMusicPlayer();
});

document.getElementById("cd-rec")?.addEventListener("click", () => {
  const tr = spotifyTracks[spTrackIdx];
  const sp = parseSpotifyUrl(savedSpotifyUrl);
  const link = trackUriToUrl(tr?.uri) || sp?.canonicalUrl;
  if (link) {
    window.open(link, "_blank", "noreferrer");
  } else if (isOwner) {
    openSpotifyInput();
  }
});

cdRail?.addEventListener("click", (e) => {
  const rect = cdRail.getBoundingClientRect();
  const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  if (musicAudio.duration && Number.isFinite(musicAudio.duration)) {
    musicAudio.currentTime = pct * musicAudio.duration;
    return;
  }
  if (spController && spDurationMs) {
    spController.seek(Math.floor((pct * spDurationMs) / 1000));
  }
});

spotifyForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!isOwner) return;
  const raw = spotifyInput.value.trim();
  const parsed = parseSpotifyUrl(raw);
  if (!parsed) {
    spotifyInput.setCustomValidity("Masukkan link playlist, track, atau album dari open.spotify.com");
    spotifyInput.reportValidity();
    return;
  }
  spotifyInput.setCustomValidity("");
  savedSpotifyUrl = raw;
  saveSpotifyUrl(raw);
  spotifyForm.hidden = true;
  if (cdArtist) cdArtist.textContent = "LOADING...";
  if (cdTrack) cdTrack.textContent = "MENGAMBIL LAGU...";

  spTrackIdx = 0;
  spotifyTracks = await resolveSpotifyTracksFromUrl(raw);
  saveSpotifyTracks(spotifyTracks);
  await syncDataJsonToDisk();
  loadCurrentSpotifyTrack(false);
  if (spotifyClearBtn) spotifyClearBtn.hidden = false;
});

spotifyInput?.addEventListener("input", () => spotifyInput.setCustomValidity(""));

spotifyClearBtn?.addEventListener("click", async () => {
  savedSpotifyUrl = "";
  spotifyTracks = [];
  spTrackIdx = 0;
  saveSpotifyUrl("");
  saveSpotifyTracks([]);
  await syncDataJsonToDisk();
  spotifyInput.value = "";
  spotifyForm.hidden = true;
  syncMusicPlayer();
});

// Photo upload directly on ID Card
document.getElementById("profile-photo-input")?.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    const size = 480;
    const ratio = img.naturalWidth / img.naturalHeight;
    canvas.width = ratio >= 1 ? size : Math.round(size * ratio);
    canvas.height = ratio >= 1 ? Math.round(size / ratio) : size;
    canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);

    if (localEditorActive) {
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        try {
          const prevPhoto = profile.photo;
          profile.photo = await uploadMediaToDisk(blob, "profile.jpg");
          if (prevPhoto && prevPhoto.startsWith("media/")) {
            await deleteMediaFromDisk(prevPhoto);
          }
          saveProfile(profile);
          await syncDataJsonToDisk();
          renderProfile();
        } catch {}
      }, "image/jpeg", 0.88);
    } else {
      profile.photo = canvas.toDataURL("image/jpeg", 0.85);
      saveProfile(profile);
      renderProfile();
    }
    URL.revokeObjectURL(url);
  };
  img.src = url;
});

// Edit Profile Modal
const profileModal = document.getElementById("profile-modal");
const pfName = document.getElementById("pf-name");
const pfRole = document.getElementById("pf-role");
const pfCity = document.getElementById("pf-city");
const pfFormat = document.getElementById("pf-format");
const pfSig = document.getElementById("pf-sig");
const pfInstagram = document.getElementById("pf-instagram");
const pfEmail = document.getElementById("pf-email");

function openProfileModal() {
  if (!isOwner) return;
  pfName.value = profile.name;
  pfRole.value = profile.role;
  pfCity.value = profile.city;
  pfFormat.value = profile.format;
  pfSig.value = profile.sig;
  pfInstagram.value = profile.instagram || "";
  pfEmail.value = profile.email || "";
  profileModal.hidden = false;
  document.body.style.overflow = "hidden";
  pfName.focus();
}

function closeProfileModal() {
  profileModal.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("edit-profile-btn")?.addEventListener("click", openProfileModal);
document.getElementById("profile-close")?.addEventListener("click", closeProfileModal);
document.getElementById("profile-scrim")?.addEventListener("click", closeProfileModal);

document.getElementById("profile-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  profile.name = pfName.value.trim() || DEFAULT_PROFILE.name;
  profile.role = pfRole.value.trim() || DEFAULT_PROFILE.role;
  profile.city = pfCity.value.trim() || DEFAULT_PROFILE.city;
  profile.format = pfFormat.value.trim() || DEFAULT_PROFILE.format;
  profile.sig = pfSig.value.trim() || profile.name.split(/\s+/)[0];
  profile.instagram = pfInstagram.value.trim();
  profile.email = pfEmail.value.trim().replace(/^mailto:/i, "");
  saveProfile(profile);
  await syncDataJsonToDisk();
  renderProfile();
  closeProfileModal();
});

async function bootstrap() {
  await detectLocalEditor();
  await loadPublishedDataJson();
  document.body.classList.toggle("is-owner", isOwner);
  renderProfile();
  renderDefaultStickers();
  await refreshGalleryFromDb();
}

bootstrap();
