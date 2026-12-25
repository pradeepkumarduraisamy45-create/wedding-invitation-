const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const FONT_GROUPS = [
  ['Script & Calligraphy', ['Great Vibes', 'Alex Brush', 'Parisienne', 'Allura', 'Sacramento', 'Pinyon Script', 'Dancing Script', 'Tangerine']],
  ['Editorial & Luxury Serif', ['Instrument Serif', 'Bodoni Moda', 'Cormorant Garamond', 'Playfair Display', 'Cinzel', 'Fraunces', 'Lora', 'Prata', 'Marcellus', 'Libre Baskerville']],
  ['Modern Sans', ['Plus Jakarta Sans', 'Poppins', 'Montserrat', 'Quicksand']]
];
const FONTS = FONT_GROUPS.flatMap(([, list]) => list);

const mk = ([name, cat, bg, color, accent, font, layout, _deco, dark = 0, art = '', grain = 0]) => ({
  name, cat, bg, color, accent, font, layout, deco: '', dark: Boolean(dark), art, grain: Boolean(grain)
});

// Curated Gen-Z Trendy, Illustrated Floral Garland & Modern Coastal Templates
const T = [
  // Floral Garland & Mandap (rich illustrated style like reference image)
  ['Jasmine & Vilakku', 'Floral Garland', 'radial-gradient(circle at 50% 45%,#f4f8ee,#dfead5 68%,#cddcc2)', '#1e4222', '#c89b3c', 'Great Vibes', 'editorial', '', 0, 'garland-mandap', 1],
  ['Rose Mandap Ivory', 'Floral Garland', 'radial-gradient(circle at 50% 45%,#fffaf3,#f8eadc 70%,#edd5c5)', '#6b1d2f', '#d9738c', 'Great Vibes', 'editorial', '', 0, 'rose-arch', 1],
  ['Lotus Courtyard', 'Floral Garland', 'radial-gradient(circle at 50% 45%,#f7fcf9,#dff2ea 68%,#cbe6dc)', '#134e4a', '#d96b86', 'Dancing Script', 'editorial', '', 0, 'lotus-garden', 1],
  ['Marigold Toran', 'Floral Garland', 'radial-gradient(circle at 50% 45%,#fffbe8,#fcebc0 72%,#f2d493)', '#6e1919', '#e68a00', 'Playfair Display', 'editorial', '', 0, 'marigold-toran', 1],
  ['Botanical Canopy', 'Floral Garland', 'radial-gradient(circle at 50% 45%,#f7faf4,#e5eee0 70%,#d5e2cf)', '#263a29', '#7d9b76', 'Cormorant Garamond', 'editorial', '', 0, 'botanical', 1],

  // Gen-Z Trendy
  ['Wedding Times', 'Gen-Z Trendy', 'linear-gradient(180deg,#f7f3ea,#ede6d8)', '#171717', '#525252', 'Bodoni Moda', 'newspaper', '', 0, 'newspaper', 1],
  ['Matcha & Butter', 'Gen-Z Trendy', 'radial-gradient(circle at 30% 20%,#fff7c2,transparent 50%),linear-gradient(165deg,#f8f5d7,#e4edd4)', '#2a4629', '#5a8248', 'Instrument Serif', 'genz', '', 0, 'wavy', 1],
  ['Aura Lavender', 'Gen-Z Trendy', 'radial-gradient(circle at 20% 20%,#e9d5ff,transparent 50%),radial-gradient(circle at 80% 80%,#fbcfe8,transparent 50%),radial-gradient(circle at 75% 20%,#bae6fd,transparent 48%),#f8fafc', '#2e1065', '#9333ea', 'Instrument Serif', 'glass', '', 0, 'modern-arch', 0],
  ['Coquette Bow', 'Gen-Z Trendy', 'radial-gradient(circle at 50% 30%,#fff9fb,#fce7f3 65%,#fbcfe8)', '#7a1c42', '#e1709a', 'Great Vibes', 'genz', '', 0, 'coquette', 1],
  ['Cherry Espresso', 'Gen-Z Trendy', 'radial-gradient(circle at 50% 25%,#631124,#330610)', '#fdf2e9', '#f2b5c4', 'Bodoni Moda', 'editorial', '', 1, 'modern-arch', 0],
  ['Amalfi Citrus', 'Gen-Z Trendy', 'radial-gradient(circle at 50% 20%,#fef9c3,#fde68a 45%,#dbeafe 100%)', '#1e3a8a', '#eab308', 'Instrument Serif', 'genz', '', 0, 'citrus', 1],
  ['Disco Afterparty', 'Gen-Z Trendy', 'radial-gradient(circle at 50% 18%,rgba(192,132,252,.35),transparent 42%),radial-gradient(circle at 80% 80%,rgba(56,189,248,.22),transparent 45%),linear-gradient(160deg,#090a14,#1b1136)', '#f8fafc', '#e2c6ff', 'Bodoni Moda', 'genz', '', 1, 'disco', 0],
  ['Glassmorphic Aurora', 'Gen-Z Trendy', 'radial-gradient(circle at 18% 20%,#bde9f7,transparent 48%),radial-gradient(circle at 82% 25%,#e5cbf7,transparent 46%),radial-gradient(circle at 50% 85%,#ffd9c9,transparent 50%),#f6f8fc', '#1e293b', '#7c3aed', 'Plus Jakarta Sans', 'glass', '', 0, 'modern-arch', 0],
  ['Terracotta Boho', 'Gen-Z Trendy', 'radial-gradient(circle at 50% 25%,#fdf5ed,#f2decb 65%,#e4c2a8)', '#4e2618', '#c05638', 'Cormorant Garamond', 'editorial', '', 0, 'modern-boho', 1],
  ['Old Money Riviera', 'Gen-Z Trendy', 'linear-gradient(180deg,#fcfaf2,#f3ede0)', '#143326', '#255c44', 'Bodoni Moda', 'editorial', '', 0, 'riviera', 1],

  // Beach & Coastal (upgraded with SVG coastal frames & modern editorial fonts)
  ['Sunset Beach', 'Beach & Coastal', 'radial-gradient(circle at 50% 22%,rgba(255,235,160,.65) 0,transparent 36%),linear-gradient(180deg,#ff9a76 0%,#ff6f91 48%,#6b4899 100%)', '#ffffff', '#ffe9b0', 'Great Vibes', 'genz', '', 1, 'coastal-waves', 0],
  ['Tropical Lagoon', 'Beach & Coastal', 'radial-gradient(circle at 80% 15%,rgba(255,246,195,.72),transparent 36%),linear-gradient(180deg,#7ee8fa 0%,#28c7d8 48%,#0b7285 100%)', '#ffffff', '#fff0b3', 'Instrument Serif', 'genz', '', 1, 'coastal-palms', 0],
  ['Ocean Breeze', 'Beach & Coastal', 'radial-gradient(circle at 20% 15%,rgba(255,255,255,.78),transparent 42%),linear-gradient(180deg,#d8f3fc 0%,#9be2f5 54%,#f6e5c3 100%)', '#134b5f', '#1f8a9c', 'Cormorant Garamond', 'editorial', '', 0, 'coastal-waves', 1],
  ['Golden Shore', 'Beach & Coastal', 'radial-gradient(circle at 50% 18%,rgba(255,222,135,.65),transparent 38%),linear-gradient(180deg,#1a4b6e 0%,#488fb1 50%,#f3d7a4 100%)', '#fff9ec', '#ffd98a', 'Bodoni Moda', 'editorial', '', 1, 'coastal-waves', 0],
  ['Coral Bay', 'Beach & Coastal', 'radial-gradient(circle at 75% 20%,rgba(255,220,180,.62),transparent 40%),linear-gradient(160deg,#ff7b72 0%,#ffb088 55%,#ffe6cc 100%)', '#5c1e26', '#d94e4e', 'Dancing Script', 'genz', '', 0, 'wavy', 1],
  ['Starry Shore', 'Beach & Coastal', 'radial-gradient(circle at 50% 16%,rgba(195,225,255,.35),transparent 35%),linear-gradient(180deg,#081c38 0%,#12385b 55%,#1f607d 100%)', '#f5efe0', '#e9c87b', 'Instrument Serif', 'genz', '', 1, 'disco', 0],

  // Floral Frame (geometric gold & watercolor floral stationery style)
  ['Blush Geo Gold', 'Floral Frame', 'radial-gradient(circle at 50% 45%,#fffdf9,#faf1ea 70%,#f3e2d8)', '#3d2b2e', '#c89b3c', 'Cormorant Garamond', 'editorial', '', 0, 'geo-floral', 1],
  ['Navy & Gold Wreath', 'Floral Frame', 'radial-gradient(circle at 50% 40%,#152849,#0c172c)', '#f7ebd2', '#d4af37', 'Bodoni Moda', 'editorial', '', 1, 'geo-floral', 0],
  ['Emerald Geo Botanical', 'Floral Frame', 'radial-gradient(circle at 50% 40%,#124739,#092820)', '#f4e7c8', '#d4af37', 'Cormorant Garamond', 'editorial', '', 1, 'geo-floral', 0],
  ['Dusty Blue Floral', 'Floral Frame', 'radial-gradient(circle at 50% 45%,#f4f8fc,#e2ebf5 70%,#d2dfee)', '#1f3354', '#b49250', 'Instrument Serif', 'editorial', '', 0, 'geo-floral', 1],
  ['Eucalyptus Gold Hoop', 'Floral Frame', 'radial-gradient(circle at 50% 45%,#fefcf8,#f6f2e8 70%,#ebe4d4)', '#2b362e', '#c29b45', 'Cormorant Garamond', 'editorial', '', 0, 'floral-wreath', 1],
  ['Peach Peony Wreath', 'Floral Frame', 'radial-gradient(circle at 50% 45%,#fff8f5,#fdebe3 70%,#f7d7ca)', '#592434', '#c9786b', 'Great Vibes', 'editorial', '', 0, 'floral-wreath', 1],
  ['Lavender Foil Frame', 'Floral Frame', 'radial-gradient(circle at 50% 45%,#faf7fd,#eee6f7 70%,#e0d3f0)', '#3e2654', '#b4975a', 'Bodoni Moda', 'editorial', '', 0, 'floral-wreath', 1],

  // Royal & Luxury (modern luxe frames)
  ['Noir & Pearl', 'Royal & Luxury', 'radial-gradient(circle at 50% 35%,#1e222b,#0e1015)', '#f1f5f9', '#cbd5e1', 'Bodoni Moda', 'editorial', '', 1, 'modern-noir', 0],
  ['Olive & Gold Foil', 'Royal & Luxury', 'radial-gradient(circle at 50% 30%,#344731,#1c281a)', '#f3e3b8', '#d4af37', 'Playfair Display', 'editorial', '', 1, 'botanical', 0],
  ['Cobalt & Cream', 'Royal & Luxury', 'radial-gradient(circle at 50% 20%,#245096,#122d5c)', '#fffdf7', '#d4af37', 'Bodoni Moda', 'editorial', '', 1, 'riviera', 0],
  ['Emerald Gold', 'Royal & Luxury', 'linear-gradient(160deg,#0b5d46,#04302a)', '#f3dc9a', '#d4af37', 'Playfair Display', 'editorial', '', 1, 'modern-noir', 0],
  ['Burgundy Velvet', 'Royal & Luxury', 'radial-gradient(circle at 50% 30%,#8c1c3d,#3a0818)', '#f6dfc0', '#e0b36a', 'Cormorant Garamond', 'editorial', '', 1, 'modern-arch', 0],
  ['Champagne Silk', 'Royal & Luxury', 'radial-gradient(circle at 50% 40%,#fffaf0,#f1e2c0 70%,#dcc59a)', '#5b4524', '#b8924a', 'Great Vibes', 'editorial', '', 0, 'riviera', 1]
].map(mk);

const CATS = ['All', 'Floral Frame', 'Gen-Z Trendy', 'Floral Garland', 'Beach & Coastal', 'Royal & Luxury'];

// Built-in fallback backgrounds (including beach options, zero network required)
const FB = [
  ['Tropical ocean', 'radial-gradient(circle at 75% 18%,rgba(255,244,185,.7),transparent 36%),linear-gradient(180deg,#7ee8fa 0%,#28c7d8 52%,#0b7285 100%)'],
  ['Sunset waves', 'radial-gradient(circle at 50% 25%,rgba(255,225,140,.7),transparent 35%),linear-gradient(180deg,#ff9a76 0%,#ff6f91 50%,#5f3d8c 100%)'],
  ['Sandy palm', 'radial-gradient(circle at 15% 15%,rgba(46,139,87,.22),transparent 42%),linear-gradient(180deg,#e0f7fa 0%,#f5efe0 65%,#e8d3b0 100%)'],
  ['Gold florals', 'radial-gradient(circle at 10% 10%,#f6d98a 0,transparent 30%),radial-gradient(circle at 90% 90%,#f6d98a 0,transparent 30%),#fffaf0'],
  ['Rose garden', 'radial-gradient(circle at 15% 20%,#f7b6c8,transparent 40%),radial-gradient(circle at 85% 85%,#f08aa7,transparent 40%),#fff5f7'],
  ['Royal night', 'radial-gradient(circle at 50% 0,#6d1a36,#1a0a14)'],
  ['Temple dawn', 'linear-gradient(180deg,#ffd98a,#e08a3a)'],
  ['Pastel sky', 'linear-gradient(160deg,#dff0ff,#ffe3f0)'],
  ['Emerald', 'linear-gradient(160deg,#0f4c3a,#07251c)']
].map(([n, b]) => ({ n, b }));

const FMT = { '2:3': '2/3', '4:5': '4/5', '3:4': '3/4', '1:1': '1/1', '16:9': '16/9', 'A5': '148/210', '9:16': '9/16' };
const FMT_LEN = { '2:3': 150, '4:5': 125, '3:4': 133, '1:1': 100, '16:9': 56, 'A5': 142, '9:16': 175 };
const SAMPLE = {
  groom: 'Arjun Kumar',
  bride: 'Meera Nair',
  date: '2027-02-14',
  time: '10:30',
  venue: 'Grand Palace Convention Hall',
  address: '12 Lake View Road, Coimbatore, Tamil Nadu',
  rdate: '2027-02-14',
  rtime: '19:00',
  rvenue: 'Rose Garden Lawns',
  gparents: 'Mr. & Mrs. Kumar',
  bparents: 'Mr. & Mrs. Nair',
  phone: '+91 98765 43210',
  message: 'Together with our families, we joyfully invite you to celebrate our wedding.',
  guest: '',
  event2: '',
  event2time: '',
  event2venue: '',
  upi: '',
  mapUrl: ''
};

const DEF = {
  tpl: 0,
  font: T[0].font,
  size: 20,
  color: T[0].color,
  bgc: '#f4f8ee',
  align: 'center',
  border: 'none',
  bcolor: T[0].accent,
  deco: T[0].deco,
  fmt: '2:3',
  cardLen: 150,
  bg: null,
  bgSpace: 10,
  bgPos: 'center',
  bgGlass: 'none',
  bgZoom: 100,
  bgX: 50,
  bgY: 50,
  photo: null,
  pz: 100,
  px: 0,
  py: 0,
  pf: 'circle',
  pe: 'none',
  locQr: false,
  gallery: [],
  bgOverride: false
};

let d = { ...SAMPLE };
let s = JSON.parse(JSON.stringify(DEF));
let hist = [], fut = [], step = 0, activeCat = 'All';
let coverOpen = true, gifShimmer = true;

const NAMES = ['Details', 'Template', 'Photo', 'Background', 'Customize', 'Preview', 'Share'];
const esc = x => String(x || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmtDate = v => v ? new Date(v + 'T00:00').toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '';
const fmtTime = v => v ? new Date('1970-01-01T' + v).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }) : '';
const extractBgUrl = bg => {
  if (!bg) return '';
  if (bg.startsWith('data:') || bg.startsWith('http') || bg.startsWith('blob:')) return bg;
  const m = bg.match(/url\((['"]?)(.*?)\1\)/);
  return m ? m[2] : '';
};
const isBgImage = bg => Boolean(extractBgUrl(bg));
const isDarkColor = hex => {
  const m = String(hex || '').match(/^#?([0-9a-f]{6})$/i);
  if (!m) return false;
  const n = parseInt(m[1], 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  // Light text color (#fff...) usually sits on dark background
  return (0.299 * r + 0.587 * g + 0.114 * b) > 165;
};

const snap = () => {
  hist.push(JSON.stringify({ s, d }));
  if (hist.length > 60) hist.shift();
  fut = [];
};
const restore = j => {
  const o = JSON.parse(j);
  s = { ...DEF, ...o.s };
  d = { ...SAMPLE, ...o.d };
  sync();
  render();
};

function artMarkup(art, accent) {
  if (!art) return '';
  const fl = art === 'marigold-toran' ? '#f59e0b' : art === 'lotus-garden' ? '#ec4899' : '#e46982';
  const lf = '#5f8f4e';
  const gd = accent || '#c89b3c';
  if (art === 'garland-mandap' || art === 'rose-arch' || art === 'lotus-garden' || art === 'marigold-toran') {
    const strands = [14, 28, 44, 62, 82, 104, 128, 172, 196, 218, 238, 256, 272, 286].map((x, i) => {
      const dist = Math.abs(150 - x) / 140;
      const len = Math.round(34 + dist * dist * 108);
      return `<path d="M${x} 0 Q${x + (i % 2 ? 3 : -3)} ${len * .5} ${x} ${len}" fill="none" stroke="${lf}" stroke-width="1.5" opacity=".78"/>
        <ellipse cx="${x - 3}" cy="${len * .3}" rx="2.5" ry="1.3" fill="${lf}" opacity=".65"/>
        <ellipse cx="${x + 3}" cy="${len * .58}" rx="2.5" ry="1.3" fill="${lf}" opacity=".65"/>
        <circle cx="${x}" cy="${len * .22}" r="3.4" fill="#fff9e2"/>
        <circle cx="${x}" cy="${len * .48}" r="3.6" fill="#fef3c7"/>
        <circle cx="${x}" cy="${len * .76}" r="4.2" fill="${fl}"/>
        <circle cx="${x}" cy="${len}" r="3.5" fill="#fff7dc"/>`;
    }).join('');
    const bells = art === 'garland-mandap' || art === 'marigold-toran'
      ? `<g fill="${gd}" stroke="${gd}"><line x1="38" y1="0" x2="38" y2="86" stroke-width="1"/><path d="M32 86 L44 86 L47 96 L29 96 Z"/><circle cx="38" cy="98" r="2"/><line x1="262" y1="0" x2="262" y2="86" stroke-width="1"/><path d="M256 86 L268 86 L271 96 L253 96 Z"/><circle cx="262" cy="98" r="2"/></g>`
      : '';
    const lamps = art === 'garland-mandap' || art === 'marigold-toran'
      ? `<g fill="${gd}"><rect x="34" y="88" width="4" height="32"/><ellipse cx="36" cy="122" rx="9" ry="3"/><path d="M28 88 Q36 95 44 88 Z"/><ellipse cx="36" cy="83" rx="2.6" ry="5" fill="#fbbf24"/><rect x="262" y="88" width="4" height="32"/><ellipse cx="264" cy="122" rx="9" ry="3"/><path d="M256 88 Q264 95 272 88 Z"/><ellipse cx="264" cy="83" rx="2.6" ry="5" fill="#fbbf24"/></g>`
      : '';
    const couple = `<g opacity=".92">
      <!-- Bride -->
      <circle cx="136" cy="70" r="6" fill="#d9a882"/>
      <path d="M128 76 L144 76 L151 124 L121 124 Z" fill="#9f1239"/>
      <path d="M129 76 L143 76 L140 94 L132 94 Z" fill="#f59e0b" opacity=".55"/>
      <!-- Groom -->
      <circle cx="164" cy="66" r="6" fill="#d9a882"/>
      <path d="M156 72 L172 72 L174 124 L154 124 Z" fill="#fef3c7" stroke="#d4af37" stroke-width=".8"/>
      <path d="M158 75 Q164 88 170 75" fill="none" stroke="${fl}" stroke-width="2.5"/>
      <path d="M130 78 Q136 92 142 78" fill="none" stroke="#fff7dc" stroke-width="2.4"/>
    </g>`;
    return `<div class="card-art">
      <svg class="art-top" viewBox="0 0 300 150" preserveAspectRatio="none">${strands}${bells}</svg>
      <svg class="art-bot" viewBox="0 0 300 135" preserveAspectRatio="none">
        <path d="M62 128 L62 62 A88 54 0 0 1 238 62 L238 128" fill="none" stroke="${gd}" stroke-width="2.4" opacity=".75"/>
        <path d="M62 70 Q84 95 72 126 M238 70 Q216 95 228 126" fill="none" stroke="#fbcfe8" stroke-width="10" stroke-linecap="round" opacity=".55"/>
        <path d="M60 62 A90 56 0 0 1 240 62" fill="none" stroke="${lf}" stroke-width="6.5" stroke-linecap="round" opacity=".68"/>
        <circle cx="96" cy="30" r="6.5" fill="${fl}"/><circle cx="150" cy="11" r="7.5" fill="${fl}"/><circle cx="204" cy="30" r="6.5" fill="${fl}"/>
        <circle cx="122" cy="17" r="5" fill="#fff7dc"/><circle cx="178" cy="17" r="5" fill="#fff7dc"/>
        ${couple}${lamps}
        <circle cx="22" cy="118" r="15" fill="${lf}" opacity=".48"/><circle cx="14" cy="110" r="7" fill="${fl}"/><circle cx="32" cy="122" r="6" fill="#fff5dc"/>
        <circle cx="278" cy="118" r="15" fill="${lf}" opacity=".48"/><circle cx="286" cy="110" r="7" fill="${fl}"/><circle cx="268" cy="122" r="6" fill="#fff5dc"/>
      </svg>
    </div>`;
  }
  if (art === 'coquette') {
    return `<div class="card-art"><svg class="art-frame" viewBox="0 0 300 500" preserveAspectRatio="none">
      <rect x="20" y="20" width="260" height="460" rx="20" fill="none" stroke="${gd}" stroke-width="1.4" stroke-dasharray="3 5" opacity=".75"/>
      <path d="M150 38 C132 22 118 32 132 44 C140 48 148 42 150 38 C152 42 160 48 168 44 C182 32 168 22 150 38 Z" fill="${gd}" opacity=".85"/>
      <path d="M148 40 L138 58 M152 40 L162 58" stroke="${gd}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M150 462 C132 446 118 456 132 468 C140 472 148 466 150 462 C152 466 160 472 168 468 C182 456 168 446 150 462 Z" fill="${gd}" opacity=".85"/>
    </svg></div>`;
  }
  if (art === 'wavy') {
    return `<div class="card-art"><svg class="art-frame" viewBox="0 0 300 500" preserveAspectRatio="none">
      <path d="M24 30 Q45 18 66 30 T108 30 T150 30 T192 30 T234 30 T276 30 L276 470 Q255 482 234 470 T192 470 T150 470 T108 470 T66 470 T24 470 Z" fill="none" stroke="${gd}" stroke-width="1.8" opacity=".65"/>
      <path d="M150 44 L153 52 L161 55 L153 58 L150 66 L147 58 L139 55 L147 52 Z" fill="${gd}" opacity=".7"/>
    </svg></div>`;
  }
  if (art === 'citrus') {
    return `<div class="card-art"><svg class="art-frame" viewBox="0 0 300 500" preserveAspectRatio="none">
      <path d="M22 476 L22 130 A128 110 0 0 1 278 130 L278 476 Z" fill="none" stroke="${gd}" stroke-width="2" opacity=".7"/>
      <circle cx="46" cy="48" r="10" fill="${gd}" opacity=".75"/><circle cx="254" cy="48" r="10" fill="${gd}" opacity=".75"/>
      <ellipse cx="60" cy="44" rx="8" ry="3.5" transform="rotate(-25 60 44)" fill="#2e7d32" opacity=".7"/>
      <ellipse cx="240" cy="44" rx="8" ry="3.5" transform="rotate(25 240 44)" fill="#2e7d32" opacity=".7"/>
    </svg></div>`;
  }
  if (art === 'disco') {
    return `<div class="card-art"><svg class="art-frame" viewBox="0 0 300 500" preserveAspectRatio="none">
      <rect x="20" y="20" width="260" height="460" rx="14" fill="none" stroke="${gd}" stroke-width="1" opacity=".45"/>
      <path d="M55 56 L58 66 L68 69 L58 72 L55 82 L52 72 L42 69 L52 66 Z" fill="${gd}" opacity=".85"/>
      <path d="M245 410 L248 420 L258 423 L248 426 L245 436 L242 426 L232 423 L242 420 Z" fill="${gd}" opacity=".85"/>
      <circle cx="240" cy="65" r="3" fill="${gd}" opacity=".7"/><circle cx="60" cy="430" r="3" fill="${gd}" opacity=".7"/>
    </svg></div>`;
  }
  if (art === 'riviera') {
    return `<div class="card-art"><svg class="art-frame" viewBox="0 0 300 500" preserveAspectRatio="none">
      <rect x="16" y="16" width="268" height="468" fill="none" stroke="${gd}" stroke-width="2.2" opacity=".72"/>
      <rect x="23" y="23" width="254" height="454" fill="none" stroke="${gd}" stroke-width=".8" opacity=".48"/>
    </svg></div>`;
  }
  if (art === 'coastal-waves' || art === 'coastal-palms') {
    const palm = art === 'coastal-palms'
      ? `<path d="M20 0 Q55 36 92 14 M20 0 Q42 54 64 56 M280 0 Q245 36 208 14 M280 0 Q258 54 236 56" fill="none" stroke="${gd}" stroke-width="2.4" opacity=".65"/>`
      : `<circle cx="150" cy="46" r="14" fill="${gd}" opacity=".28"/>`;
    return `<div class="card-art"><svg class="art-frame" viewBox="0 0 300 500" preserveAspectRatio="none">
      ${palm}
      <path d="M0 456 Q50 440 100 456 T200 456 T300 456 L300 500 L0 500 Z" fill="${gd}" opacity=".18"/>
      <path d="M0 472 Q50 458 100 472 T200 472 T300 472 L300 500 L0 500 Z" fill="${gd}" opacity=".25"/>
    </svg></div>`;
  }
  if (art === 'botanical') {
    return `<div class="card-art">
      <svg class="art-top" viewBox="0 0 300 100" preserveAspectRatio="none">
        <path d="M0 0 Q55 45 105 18 M300 0 Q245 45 195 18" fill="none" stroke="${lf}" stroke-width="2" opacity=".7"/>
        <ellipse cx="42" cy="24" rx="9" ry="4" transform="rotate(28 42 24)" fill="${lf}" opacity=".6"/>
        <ellipse cx="72" cy="30" rx="8" ry="3.5" transform="rotate(-18 72 30)" fill="${lf}" opacity=".55"/>
        <ellipse cx="258" cy="24" rx="9" ry="4" transform="rotate(-28 258 24)" fill="${lf}" opacity=".6"/>
        <ellipse cx="228" cy="30" rx="8" ry="3.5" transform="rotate(18 228 30)" fill="${lf}" opacity=".55"/>
        <circle cx="26" cy="16" r="6" fill="${gd}" opacity=".55"/><circle cx="274" cy="16" r="6" fill="${gd}" opacity=".55"/>
      </svg>
      <svg class="art-bot" viewBox="0 0 300 90" preserveAspectRatio="none">
        <path d="M0 90 Q60 48 115 74 M300 90 Q240 48 185 74" fill="none" stroke="${lf}" stroke-width="2" opacity=".7"/>
        <circle cx="28" cy="70" r="7" fill="${gd}" opacity=".5"/><circle cx="272" cy="70" r="7" fill="${gd}" opacity=".5"/>
      </svg>
    </div>`;
  }
  if (art === 'modern-arch' || art === 'modern-boho') {
    const sun = art === 'modern-boho' ? `<circle cx="150" cy="48" r="16" fill="none" stroke="${gd}" stroke-width="1.2" opacity=".6"/><circle cx="150" cy="48" r="8" fill="${gd}" opacity=".25"/>` : '';
    return `<div class="card-art"><svg class="art-frame" viewBox="0 0 300 500" preserveAspectRatio="none">
      <path d="M22 478 L22 150 A128 128 0 0 1 278 150 L278 478 Z" fill="none" stroke="${gd}" stroke-width="1.4" opacity=".55"/>
      <path d="M30 470 L30 154 A120 120 0 0 1 270 154 L270 470 Z" fill="none" stroke="${gd}" stroke-width=".7" opacity=".38"/>
      ${sun}
    </svg></div>`;
  }
  if (art === 'geo-floral' || art === 'floral-wreath') {
    const lf2 = '#6a8e62';
    const rose = art === 'floral-wreath' ? '#e88b84' : '#e595a3';
    const cream = '#fff6e8';
    const cluster = (cx, cy, rot = 0) => `<g transform="translate(${cx} ${cy}) rotate(${rot})">
      <ellipse cx="-26" cy="-10" rx="14" ry="5" transform="rotate(-28 -26 -10)" fill="${lf2}" opacity=".75"/>
      <ellipse cx="26" cy="-8" rx="14" ry="5" transform="rotate(24 26 -8)" fill="${lf2}" opacity=".7"/>
      <ellipse cx="-16" cy="20" rx="12" ry="4.5" transform="rotate(35 -16 20)" fill="${lf2}" opacity=".7"/>
      <ellipse cx="20" cy="18" rx="12" ry="4.5" transform="rotate(-30 20 18)" fill="${lf2}" opacity=".68"/>
      <circle cx="-12" cy="-6" r="10" fill="${rose}" opacity=".9"/>
      <circle cx="12" cy="-4" r="9" fill="${cream}" opacity=".95"/>
      <circle cx="0" cy="8" r="11" fill="${rose}" opacity=".82"/>
      <circle cx="0" cy="-12" r="7.5" fill="${cream}" opacity=".9"/>
      <circle cx="-12" cy="-6" r="3" fill="${gd}"/><circle cx="12" cy="-4" r="2.8" fill="${gd}"/><circle cx="0" cy="8" r="3.2" fill="${gd}"/>
    </g>`;
    const frame = art === 'geo-floral'
      ? `<polygon points="150,22 276,92 276,408 150,478 24,408 24,92" fill="none" stroke="${gd}" stroke-width="1.8" opacity=".82"/>
         <polygon points="150,32 268,98 268,402 150,468 32,402 32,98" fill="none" stroke="${gd}" stroke-width=".9" opacity=".52"/>`
      : `<ellipse cx="150" cy="250" rx="126" ry="214" fill="none" stroke="${gd}" stroke-width="1.8" opacity=".8"/>
         <ellipse cx="150" cy="250" rx="119" ry="206" fill="none" stroke="${gd}" stroke-width=".85" opacity=".48"/>`;
    return `<div class="card-art"><svg class="art-frame" viewBox="0 0 300 500" preserveAspectRatio="none">
      ${frame}
      ${cluster(58, 66, -18)}
      ${cluster(242, 434, 162)}
    </svg></div>`;
  }
  if (art === 'modern-noir') {
    return `<div class="card-art"><svg class="art-frame" viewBox="0 0 300 500" preserveAspectRatio="none">
      <rect x="18" y="18" width="264" height="464" fill="none" stroke="${gd}" stroke-width="1" opacity=".45"/>
      <path d="M18 46 L46 18 M254 18 L282 46 M18 454 L46 482 M254 482 L282 454" stroke="${gd}" stroke-width="1.2" opacity=".65"/>
    </svg></div>`;
  }
  return '';
}

const getMapQuery = () => {
  const custom = (d.mapUrl || '').trim();
  if (custom) {
    const coords = custom.match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
    if (coords) return `${coords[1]},${coords[2]}`;
    const qParam = custom.match(/[?&](?:q|query)=([^&]+)/);
    if (qParam) return decodeURIComponent(qParam[1]);
    const place = custom.match(/\/place\/([^/]+)/);
    if (place) return decodeURIComponent(place[1].replace(/\+/g, ' '));
  }
  return [d.venue, d.address].filter(Boolean).join(', ') || 'Wedding Venue';
};

const getMapUrl = () => {
  const custom = (d.mapUrl || '').trim();
  if (custom && /^https?:\/\//i.test(custom)) return custom;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(getMapQuery())}`;
};

let mapTimer = null;
function updateMapPreview(immediate = false) {
  const frame = $('#gmapFrame'), linkEl = $('#openGmaps');
  if (!frame || !linkEl) return;
  const run = () => {
    const q = encodeURIComponent(getMapQuery());
    const nextSrc = `https://maps.google.com/maps?q=${q}&z=15&output=embed`;
    if (frame.dataset.src !== nextSrc) {
      frame.dataset.src = nextSrc;
      frame.src = nextSrc;
    }
    linkEl.href = getMapUrl();
  };
  clearTimeout(mapTimer);
  if (immediate) run();
  else mapTimer = setTimeout(run, 450);
}

function makeQrSvg(url) {
  if (typeof window.qrcode === 'function') {
    try {
      const qr = window.qrcode(0, 'M');
      qr.addData(url);
      qr.make();
      const n = qr.getModuleCount();
      let rects = '';
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          if (qr.isDark(r, c)) rects += `<rect x="${c}" y="${r}" width="1" height="1"/>`;
        }
      }
      return `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges"><rect width="${n}" height="${n}" fill="#fff"/><g fill="#111">${rects}</g></svg>`;
    } catch {}
  }
  return `<svg viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zm4 4h3v3h-3zm0-4h3"/></svg>`;
}

function render() {
  const t = T[s.tpl] || T[0];
  const c = $('#card');
  const lenPct = Math.max(65, Math.min(175, Number(s.cardLen) || 150));
  c.style.aspectRatio = `100 / ${lenPct}`;
  c.classList.toggle('is-wide', lenPct <= 85);
  c.classList.toggle('has-grain', Boolean(t.grain && !s.bg));

  const hasCustomBg = Boolean(s.bg);
  const showArt = !hasCustomBg && Boolean(t.art);
  const hasTopBotArt = showArt && ['garland-mandap', 'rose-arch', 'lotus-garden', 'marigold-toran'].includes(t.art);

  const cardW = Math.max(c.clientWidth || 420, 260);
  const cardH = cardW * (lenPct / 100);
  const qrBump = s.locQr ? 3 : 0;
  const hDiv = (hasTopBotArt ? (s.photo ? 41 : 34) : (s.photo ? 35 : 31)) + qrBump;
  const baseScale = lenPct <= 85 ? Math.min(cardW / 24, cardH / 22) : Math.min(cardW / 22, cardH / hDiv);
  c.style.fontSize = `${Math.max(8, (s.size / 20) * baseScale)}px`;

  const imgUrl = extractBgUrl(s.bg);
  const activeBg = s.bg ? (imgUrl ? 'none' : s.bg) : (s.bgOverride ? s.bgc : t.bg);
  c.style.background = activeBg;
  c.style.color = s.color;
  c.style.fontFamily = `'${s.font}', serif`;

  const bgImgHtml = imgUrl
    ? `<img class="card-bg-img" src="${esc(imgUrl)}" alt="" style="object-position:${s.bgX}% ${s.bgY}%;transform:scale(${s.bgZoom / 100});transform-origin:${s.bgX}% ${s.bgY}%">`
    : '';

  const bd = s.border === 'none' ? '' : `<div class="bd" style="border:${s.border === 'double' ? '6px double' : '2px solid'} ${s.bcolor}"></div>`;
  const phFilter = { none: 'none', warm: 'sepia(.4) saturate(1.2)', bw: 'grayscale(1)', soft: 'brightness(1.08) contrast(.92) blur(.4px)' }[s.pe] || 'none';
  const ph = s.photo
    ? `<div class="ph ${s.pf}" style="filter:${phFilter}"><img src="${s.photo}" alt="" style="transform:translate(calc(-50% + ${s.px}%),calc(-50% + ${s.py}%)) scale(${s.pz / 100})"></div>`
    : '';
  const rec = d.rdate || d.rvenue ? `<p class="pm">Reception · ${esc(fmtDate(d.rdate))} ${esc(fmtTime(d.rtime))}<br>${esc(d.rvenue)}</p>` : '';

  const artHtml = showArt ? artMarkup(t.art, s.bcolor) : '';
  const stagePad = hasCustomBg ? s.bgSpace : (hasTopBotArt ? 8 : 10);
  const posClass = hasCustomBg ? `pos-${s.bgPos}` : '';
  const isGlassTpl = !hasCustomBg && t.layout === 'glass';
  const glassClass = hasCustomBg && s.bgGlass !== 'none'
    ? `backdrop-${s.bgGlass} ${isDarkColor(s.color) ? 'dark-card' : ''}`
    : (isGlassTpl ? 'is-glass-tpl' : '');
  const spaceClass = hasCustomBg && s.bgSpace >= 12 ? 'has-bg-space' : '';
  const artSpaceClass = hasTopBotArt ? 'has-art' : '';

  const dc = s.deco ? `<div class="dc" style="color:${s.bcolor}">${s.deco}</div>` : '';
  const dtObj = d.date ? new Date(d.date + 'T00:00') : null;
  const isEd = ['editorial', 'genz', 'glass', 'newspaper'].includes(t.layout);
  const edDateHtml = isEd && dtObj && !isNaN(dtObj)
    ? `<div class="ed-date"><div class="ed-day">${dtObj.getDate()}</div><div class="ed-meta"><span>${dtObj.toLocaleDateString('en-IN', { weekday: 'long' })}</span><span>${dtObj.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</span></div></div><p><b>${esc(fmtTime(d.time))}</b></p>`
    : `<p><b>${esc(fmtDate(d.date))}</b><br>${esc(fmtTime(d.time))}</p>`;
  const edHeadHtml = t.layout === 'newspaper'
    ? `<div class="news-mast"><span>Special Edition</span><span>Save The Date</span></div><div class="news-title">The Wedding Times</div>`
    : t.layout === 'genz' || t.layout === 'glass'
      ? `<div class="genz-pill">You're Invited</div>`
      : t.layout === 'editorial'
        ? `<div class="ed-head">You Are Invited</div><div class="ed-sub">We're Getting Married</div>`
        : '';
  const venueHtml = isEd
    ? `<div class="ed-vlabel">- Venue -</div><p><b>${esc(d.venue)}</b><br>${esc(d.address)}</p>`
    : `<p>${esc(d.venue)}<br>${esc(d.address)}</p>`;

  const sparkleHtml = gifShimmer
    ? `<div class="card-sparkle">${Array.from({ length: 10 }, (_, i) => `<i style="left:${8 + i * 9}%;top:${12 + ((i * 29) % 76)}%;animation-delay:-${(i * 0.45).toFixed(2)}s"></i>`).join('')}</div>`
    : '';
  const doorBg = t.dark
    ? `linear-gradient(155deg,${t.accent}22,rgba(12,18,30,.92))`
    : `linear-gradient(155deg,${s.bcolor}33,rgba(98,38,54,.88))`;
  const initials = `${((d.groom || 'A').trim()[0] || 'A').toUpperCase()} & ${((d.bride || 'M').trim()[0] || 'M').toUpperCase()}`;
  const coverHtml = `<div class="env-cover ${coverOpen ? 'is-open' : ''}" id="envCover" role="button" aria-label="Tap center to open invitation">
    <div class="env-door left" style="background:${doorBg}"></div>
    <div class="env-door right" style="background:${doorBg}"></div>
    <div class="env-seal" style="background:radial-gradient(circle at 30% 30%,${s.bcolor},#6d1a36)">
      <strong>${esc(initials)}</strong>
      <span>Tap to Open</span>
    </div>
  </div>`;

  const stageStyle = hasTopBotArt ? '' : `padding:${stagePad}% ${stagePad}% ${stagePad + 4}%`;
  const stageClass = hasTopBotArt ? 'stage-art' : '';

  const qrHtml = s.locQr
    ? `<a class="loc-qr" href="${esc(getMapUrl())}" target="_blank" rel="noopener" title="Scan or tap for venue directions">${makeQrSvg(getMapUrl())}<span>Scan for<br>Location</span></a>`
    : '';

  c.innerHTML = bgImgHtml + artHtml + bd + `<div class="card-stage ${posClass} ${stageClass}" style="${stageStyle}">
    <div class="in ${glassClass} ${spaceClass} ${artSpaceClass} ${t.layout === 'newspaper' ? 'is-news' : ''}" style="text-align:${s.align};align-items:${{ center: 'center', left: 'flex-start', right: 'flex-end' }[s.align]}">
      ${dc}
      ${edHeadHtml}
      <p class="pm">${esc(d.gparents)}${d.gparents && d.bparents ? ' &amp; ' : ''}${esc(d.bparents)}</p>
      ${isEd ? '' : `<p>${esc(d.message)}</p>`}${ph}
      <h3>${esc(d.groom) || 'Groom'}</h3><div class="amp" style="color:${s.bcolor}">&amp;</div><h3>${esc(d.bride) || 'Bride'}</h3>
      ${edDateHtml}
      ${venueHtml}${rec}
      <p class="pm">${esc(d.phone)}</p>
      ${qrHtml}
      ${dc}
    </div></div>` + sparkleHtml + coverHtml;

  const cov = $('#envCover');
  if (cov) {
    cov.onclick = () => {
      if (coverOpen) return;
      coverOpen = true;
      cov.classList.add('is-open');
      c.classList.remove('just-opened');
      void c.offsetWidth;
      c.classList.add('just-opened');
      $('#toggleCover').textContent = '✉ Close & Tap-to-Open';
      boom();
    };
  }
  $('#toggleCover').textContent = coverOpen ? '✉ Close & Tap-to-Open' : '🔓 Open Invitation';
  $('#gifToggle').textContent = `✨ GIF Shimmer: ${gifShimmer ? 'On' : 'Off'}`;

  $$('.tcard').forEach(e => e.classList.toggle('on', Number(e.dataset.i) === s.tpl));
  $$('.bgc').forEach(e => e.classList.toggle('on', e.dataset.b === s.bg));
  $$('.chip[data-f]').forEach(e => e.classList.toggle('on', e.dataset.f === s.fmt));
  $$('.chip[data-cat]').forEach(e => e.classList.toggle('on', e.dataset.cat === activeCat));

  $('#bgCtl').hidden = !hasCustomBg;
  $('#bgImgCtl').hidden = !imgUrl;
  $('#bgSpaceVal').textContent = `${s.bgSpace}%`;
  $('#bgZoomVal').textContent = `${s.bgZoom}%`;
  $('#cardLenVal').textContent = `${lenPct}%`;
}

function sync() {
  $$('#form [name]').forEach(i => { i.value = d[i.name] || ''; });
  ['font', 'size', 'color', 'bgc', 'align', 'border', 'bcolor', 'deco', 'pz', 'px', 'py', 'pf', 'pe', 'bgSpace', 'bgPos', 'bgGlass', 'bgZoom', 'bgX', 'bgY', 'cardLen'].forEach(k => {
    const el = $('#' + k);
    if (el) el.value = s[k];
  });
  $('#photoCtl').hidden = !s.photo;
  $('#locQr').checked = Boolean(s.locQr);
  updateMapPreview(true);
  renderGallery();
}

function renderGallery() {
  const box = $('#galList');
  if (!box) return;
  const imgs = Array.isArray(s.gallery) ? s.gallery : [];
  box.innerHTML = imgs.map((src, idx) => `<div class="gal-item"><img src="${src}" alt=""><button type="button" data-gi="${idx}" aria-label="Remove photo">×</button></div>`).join('');
}

function applyTpl(i, keep) {
  snap();
  const t = T[i] || T[0];
  Object.assign(s, {
    tpl: i,
    font: t.font,
    color: t.color,
    bcolor: t.accent,
    deco: t.deco,
    border: t.art ? 'none' : 'double',
    bgOverride: false
  });
  if (!keep) {
    s.bg = t.ai ? t.bg : null;
    if (t.ai && isBgImage(t.bg)) {
      s.bgSpace = Math.max(s.bgSpace, 16);
      if (s.bgGlass === 'none') s.bgGlass = 'frosted';
    } else if (!t.ai) {
      s.bgSpace = 10;
      s.bgGlass = 'none';
      s.bgPos = 'center';
    }
  }
  const m = t.bg.match(/#([0-9a-f]{6})/i);
  s.bgc = m ? '#' + m[1] : (t.dark ? '#182438' : '#ffffff');
  sync();
  render();
}

function setBackground(bg, isPhotoImage = false) {
  snap();
  s.bg = bg;
  s.bgOverride = false;
  if (isPhotoImage || isBgImage(bg)) {
    s.bgSpace = Math.max(s.bgSpace, 16);
    if (s.bgGlass === 'none') s.bgGlass = 'frosted';
    s.bgZoom = 100;
    s.bgX = 50;
    s.bgY = 50;
  } else {
    s.bgSpace = Math.max(s.bgSpace, 12);
  }
  sync();
  render();
}

// ---------- build UI ----------
$('#steps').innerHTML = NAMES.map((n, i) => `<li data-i="${i}">${i + 1}. ${n}</li>`).join('');
$('#tplCats').innerHTML = CATS.map(c => `<span class="chip" data-cat="${c}">${c}</span>`).join('');

function renderTpls() {
  const list = T.map((t, i) => ({ t, i })).filter(({ t }) => activeCat === 'All' || t.cat === activeCat);
  $('#tpls').innerHTML = list.map(({ t, i }) => {
    const tag = t.cat === 'Beach & Coastal' ? 'Beach' : t.cat === 'Floral Garland' ? 'Garland' : t.cat === 'Floral Frame' ? 'Frame' : t.cat === 'Gen-Z Trendy' ? 'Gen-Z' : t.cat.split(' ')[0];
    const thumbArt = t.art ? `<svg viewBox="0 0 100 60" preserveAspectRatio="none">
      ${['garland-mandap', 'rose-arch', 'lotus-garden', 'marigold-toran'].includes(t.art)
        ? `<path d="M8 0 V26 M20 0 V18 M80 0 V18 M92 0 V26" stroke="#5f8f4e" stroke-width="2"/><circle cx="8" cy="24" r="3" fill="${t.accent}"/><circle cx="92" cy="24" r="3" fill="${t.accent}"/><path d="M22 60 A28 20 0 0 1 78 60" fill="none" stroke="${t.accent}" stroke-width="2.5"/>`
        : t.art === 'geo-floral' || t.art === 'floral-wreath'
          ? `${t.art === 'geo-floral' ? `<polygon points="50,4 92,16 92,44 50,56 8,44 8,16" fill="none" stroke="${t.accent}" stroke-width="1.5"/>` : `<ellipse cx="50" cy="30" rx="40" ry="24" fill="none" stroke="${t.accent}" stroke-width="1.5"/>`}<circle cx="16" cy="14" r="4" fill="#e595a3"/><circle cx="84" cy="46" r="4" fill="#e595a3"/>`
        : t.art === 'coquette'
          ? `<rect x="6" y="5" width="88" height="50" rx="8" fill="none" stroke="${t.accent}" stroke-dasharray="3 3" stroke-width="1.5"/>`
          : t.art === 'wavy'
            ? `<path d="M8 8 Q20 3 32 8 T56 8 T80 8 T92 8 V52 Q80 57 68 52 T44 52 T20 52 T8 52 Z" fill="none" stroke="${t.accent}" stroke-width="1.5"/>`
            : `<rect x="7" y="6" width="86" height="48" rx="6" fill="none" stroke="${t.accent}" stroke-width="1.3" opacity=".7"/>`}
    </svg>` : '';
    return `<div class="tcard" data-i="${i}">
      ${t.ai ? '<b class="ai">AI</b>' : ''}
      <span class="tcat">${tag}</span>
      <div class="tprev" style="background:${t.bg};color:${t.color};font-family:'${t.font}',serif">
        ${thumbArt}
        <span>A &amp; M</span>
        <small>${tag}</small>
      </div>
      ${esc(t.name)}
    </div>`;
  }).join('');
  $$('.tcard').forEach(e => e.classList.toggle('on', Number(e.dataset.i) === s.tpl));
}
renderTpls();

$('#bgs').innerHTML = '';
const addBg = (b, t) => {
  const e = document.createElement('div');
  e.className = 'bgc';
  e.dataset.b = b;
  e.title = t;
  const u = extractBgUrl(b);
  e.style.background = u ? `url("${u}") center/cover` : b;
  e.innerHTML = `<span>${esc(t)}</span>`;
  e.onclick = () => setBackground(b, Boolean(u));
  $('#bgs').appendChild(e);
};
FB.forEach(f => addBg(f.b, f.n));

$('#font').innerHTML = FONT_GROUPS.map(([grp, list]) =>
  `<optgroup label="${grp}">${list.map(f => `<option value="${f}" style="font-family:'${f}',serif">${f}</option>`).join('')}</optgroup>`
).join('');
$('#fmts').innerHTML = Object.keys(FMT).map(f => `<span class="chip" data-f="${f}">${f}</span>`).join('');
$('#petals').innerHTML = Array.from({ length: 14 }, (_, i) => `<i style="left:${i * 7 + 3}%;animation-duration:${8 + (i % 5) * 3}s;animation-delay:-${i * 1.3}s;font-size:${14 + (i % 4) * 6}px">❀</i>`).join('');

// ---------- events ----------
$('#tplCats').onclick = e => {
  const c = e.target.closest('.chip[data-cat]');
  if (!c) return;
  activeCat = c.dataset.cat;
  renderTpls();
  render();
};
$('#tpls').onclick = e => {
  const c = e.target.closest('.tcard');
  if (c) applyTpl(+c.dataset.i);
};
$('#fmts').onclick = e => {
  const c = e.target.closest('.chip[data-f]');
  if (c) {
    snap();
    s.fmt = c.dataset.f;
    s.cardLen = FMT_LEN[s.fmt] || 150;
    sync();
    render();
  }
};
const stepLen = delta => {
  snap();
  s.cardLen = Math.max(65, Math.min(175, (Number(s.cardLen) || 150) + delta));
  sync();
  render();
};
$('#lenDec').onclick = () => stepLen(-10);
$('#lenInc').onclick = () => stepLen(10);
$('#form').oninput = e => {
  d[e.target.name] = e.target.value;
  if (['venue', 'address', 'mapUrl'].includes(e.target.name)) updateMapPreview();
  render();
};
$('#form').onchange = snap;
$('#locQr').onchange = () => {
  snap();
  s.locQr = $('#locQr').checked;
  render();
};
$('#navLocQr').onclick = () => {
  if (!currentUser) {
    startGoogleLogin();
    return;
  }
  go(0);
  if (!s.locQr) {
    snap();
    s.locQr = true;
    sync();
    render();
  }
  setTimeout(() => $('#locQr').scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
};

async function searchPlaces() {
  const q = ($('#mapSearch').value || [d.venue, d.address].filter(Boolean).join(', ')).trim();
  const box = $('#mapResults');
  if (!q) return;
  const frame = $('#gmapFrame');
  if (frame) frame.src = `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=15&output=embed`;
  box.hidden = false;
  box.innerHTML = '<div style="font-size:.74rem;padding:6px;color:#7a6a5a">Searching locations…</div>';
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=5&q=${encodeURIComponent(q)}`);
    const list = await r.json();
    if (!Array.isArray(list) || !list.length) {
      box.innerHTML = '<div style="font-size:.74rem;padding:6px;color:#7a6a5a">No exact matches found — preview updated on Google Maps above.</div>';
      return;
    }
    box.innerHTML = '';
    list.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = `📍 ${item.display_name}`;
      btn.onclick = () => {
        snap();
        const parts = item.display_name.split(',').map(x => x.trim());
        d.venue = parts[0] || d.venue;
        d.address = parts.slice(1, 5).join(', ') || item.display_name;
        d.mapUrl = `https://www.google.com/maps/search/?api=1&query=${item.lat},${item.lon}`;
        box.hidden = true;
        sync();
        render();
      };
      box.appendChild(btn);
    });
  } catch {
    box.innerHTML = '<div style="font-size:.74rem;padding:6px;color:#7a6a5a">Map preview updated. Use Open Google Maps to copy an exact pin link.</div>';
  }
}

$('#mapSearchBtn').onclick = searchPlaces;
$('#mapSearch').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); searchPlaces(); } };
$('#useMyLoc').onclick = () => {
  if (!navigator.geolocation) return alert('Geolocation is not supported by your browser.');
  navigator.geolocation.getCurrentPosition(async pos => {
    snap();
    const lat = pos.coords.latitude.toFixed(6), lon = pos.coords.longitude.toFixed(6);
    d.mapUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
    try {
      const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
      const info = await r.json();
      if (info && info.display_name) {
        const parts = info.display_name.split(',').map(x => x.trim());
        if (!d.venue || d.venue === SAMPLE.venue) d.venue = parts[0] || d.venue;
        d.address = parts.slice(0, 4).join(', ');
      }
    } catch {}
    sync();
    render();
  }, err => alert('Could not get current location: ' + err.message));
};

const NUM_KEYS = new Set(['size', 'pz', 'px', 'py', 'bgSpace', 'bgZoom', 'bgX', 'bgY', 'cardLen']);
['font', 'size', 'color', 'bgc', 'align', 'border', 'bcolor', 'deco', 'pz', 'px', 'py', 'pf', 'pe', 'bgSpace', 'bgPos', 'bgGlass', 'bgZoom', 'bgX', 'bgY', 'cardLen'].forEach(k => {
  const el = $('#' + k);
  if (!el) return;
  el.oninput = () => {
    s[k] = NUM_KEYS.has(k) ? +el.value : el.value;
    if (k === 'bgc') { s.bg = null; s.bgOverride = true; }
    render();
  };
  el.onchange = snap;
});

$('#undo').onclick = () => { if (hist.length) { fut.push(JSON.stringify({ s, d })); restore(hist.pop()); } };
$('#redo').onclick = () => { if (fut.length) { hist.push(JSON.stringify({ s, d })); restore(fut.pop()); } };
$('#reset').onclick = () => { snap(); s = JSON.parse(JSON.stringify(DEF)); d = { ...SAMPLE }; sync(); render(); };
$('#menu').onclick = () => $('#links').classList.toggle('open');
$('#links').onclick = () => $('#links').classList.remove('open');

// Couple photo upload
function wireDrop(dropEl, fileEl, onFile) {
  dropEl.onclick = () => fileEl.click();
  ['dragover', 'dragenter'].forEach(ev => dropEl.addEventListener(ev, e => { e.preventDefault(); dropEl.classList.add('over'); }));
  ['dragleave', 'drop'].forEach(ev => dropEl.addEventListener(ev, e => { e.preventDefault(); dropEl.classList.remove('over'); }));
  dropEl.addEventListener('drop', e => { if (e.dataTransfer.files[0]) onFile(e.dataTransfer.files[0]); });
  fileEl.onchange = () => { if (fileEl.files[0]) onFile(fileEl.files[0]); fileEl.value = ''; };
}

wireDrop($('#drop'), $('#file'), f => {
  if (!f || !f.type.startsWith('image/')) return alert('Please choose an image file.');
  const r = new FileReader();
  r.onload = () => { snap(); s.photo = r.result; $('#photoCtl').hidden = false; render(); };
  r.readAsDataURL(f);
});
$('#rmPhoto').onclick = () => { snap(); s.photo = null; $('#photoCtl').hidden = true; render(); };

// Gallery album upload (up to 6 photos for the wedding website)
const galDrop = $('#galDrop'), galFile = $('#galFile');
galDrop.onclick = () => galFile.click();
['dragover', 'dragenter'].forEach(ev => galDrop.addEventListener(ev, e => { e.preventDefault(); galDrop.classList.add('over'); }));
['dragleave', 'drop'].forEach(ev => galDrop.addEventListener(ev, e => { e.preventDefault(); galDrop.classList.remove('over'); }));
const addGalFiles = files => {
  const list = [...files].filter(f => f && f.type.startsWith('image/'));
  if (!list.length) return;
  const cur = Array.isArray(s.gallery) ? [...s.gallery] : [];
  const room = Math.max(0, 6 - cur.length);
  if (!room) return alert('You can add up to 6 album photos.');
  let left = Math.min(room, list.length);
  snap();
  list.slice(0, room).forEach(f => {
    const r = new FileReader();
    r.onload = () => {
      cur.push(r.result);
      if (--left === 0) { s.gallery = cur; renderGallery(); }
    };
    r.readAsDataURL(f);
  });
};
galDrop.addEventListener('drop', e => addGalFiles(e.dataTransfer.files));
galFile.onchange = () => { addGalFiles(galFile.files); galFile.value = ''; };
$('#galList').onclick = e => {
  const btn = e.target.closest('button[data-gi]');
  if (!btn) return;
  snap();
  s.gallery = (s.gallery || []).filter((_, i) => i !== +btn.dataset.gi);
  renderGallery();
};

// User background image upload (gives the image generous space automatically)
wireDrop($('#bgDrop'), $('#bgFile'), f => {
  if (!f || !f.type.startsWith('image/')) return alert('Please choose an image file.');
  const r = new FileReader();
  r.onload = () => {
    addBg(r.result, f.name.replace(/\.[^.]+$/, '').slice(0, 14) || 'My image');
    setBackground(r.result, true);
  };
  r.readAsDataURL(f);
});

$('#rmBg').onclick = () => {
  snap();
  s.bg = null;
  s.bgSpace = 7;
  s.bgPos = 'center';
  s.bgGlass = 'none';
  s.bgZoom = 100;
  s.bgX = 50;
  s.bgY = 50;
  s.bgOverride = false;
  sync();
  render();
};

// AI background
$('#gen').onclick = async () => {
  const g = $('#gen'), L = $('#loader');
  $('#genErr').textContent = '';
  L.hidden = false;
  g.disabled = true;
  const p = `${$('#aiPrompt').value}. ${$('#aiStyle').value} wedding style. Theme: ${(T[s.tpl] || T[0]).name}.`;
  try {
    const r = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: p }) });
    const j = await r.json();
    if (!r.ok) throw new Error(j.error || 'Generation failed');
    addBg(j.image, 'AI');
    setBackground(j.image, true);
  } catch (e) {
    $('#genErr').textContent = 'AI unavailable (' + e.message + '). Upload your own image above or pick a built-in background below.';
  } finally {
    L.hidden = true;
    g.disabled = false;
  }
};

// Design assistant
$('#assistGo').onclick = () => {
  const q = $('#assist').value.toLowerCase().trim();
  if (!q) return;
  const findTpl = name => T.findIndex(t => t.name === name);
  const map = [
    ['geo|hexagon|blush geo', 'Blush Geo Gold'],
    ['navy|wreath', 'Navy & Gold Wreath'],
    ['emerald.*botanical|emerald.*geo', 'Emerald Geo Botanical'],
    ['dusty|slate', 'Dusty Blue Floral'],
    ['eucalyptus|hoop', 'Eucalyptus Gold Hoop'],
    ['peony|peach', 'Peach Peony Wreath'],
    ['lavender.*foil|lilac', 'Lavender Foil Frame'],
    ['jasmine|vilakku|garland', 'Jasmine & Vilakku'],
    ['mandap', 'Rose Mandap Ivory'],
    ['lotus', 'Lotus Courtyard'],
    ['marigold|toran', 'Marigold Toran'],
    ['botanical|canopy|eucalyptus', 'Botanical Canopy'],
    ['news|times|paper|editorial', 'Wedding Times'],
    ['matcha|butter|green', 'Matcha & Butter'],
    ['aura|lavender|purple', 'Aura Lavender'],
    ['coquette|bow|pink', 'Coquette Bow'],
    ['cherry|espresso|burgundy', 'Cherry Espresso'],
    ['amalfi|citrus|lemon', 'Amalfi Citrus'],
    ['disco|party|night|sparkle', 'Disco Afterparty'],
    ['aurora|glass', 'Glassmorphic Aurora'],
    ['terracotta|boho', 'Terracotta Boho'],
    ['riviera|old money|classic', 'Old Money Riviera'],
    ['sunset.*beach|beach.*sunset', 'Sunset Beach'],
    ['lagoon|tropical', 'Tropical Lagoon'],
    ['ocean|breeze|wave', 'Ocean Breeze'],
    ['shore|golden.*beach', 'Golden Shore'],
    ['coral', 'Coral Bay'],
    ['beach|sea|coast', 'Tropical Lagoon'],
    ['noir|pearl|black', 'Noir & Pearl'],
    ['olive|gold', 'Olive & Gold Foil'],
    ['cobalt|blue', 'Cobalt & Cream'],
    ['emerald', 'Emerald Gold'],
    ['champagne|silk', 'Champagne Silk'],
    ['genz|gen-z|modern|trendy', 'Matcha & Butter']
  ];
  const hit = map.find(([k]) => new RegExp(k).test(q));
  if (!hit) return alert('Try words like jasmine, matcha, coquette, newspaper, disco, amalfi, beach, aurora…');
  const idx = findTpl(hit[1]);
  if (idx >= 0) applyTpl(idx);
  if (/beach|ocean|sea|tropical/.test(q) && /sunset/.test(q)) setBackground(FB[1].b, false);
  else if (/beach|ocean|lagoon/.test(q)) setBackground(FB[0].b, false);
  else if (/palm|sand/.test(q)) setBackground(FB[2].b, false);
  if (/couple photo|cinematic/.test(q) && !s.photo) alert('Upload a couple photo in step 3 to complete this look.');
};

const MSGS = [
  'Together with our families, we joyfully invite you to celebrate our wedding.',
  'With the blessings of our parents, we request the pleasure of your company at our marriage.',
  'Two hearts, one journey. Join us as we begin forever.'
];
let mi = 0;
$('#suggest').onclick = () => { d.message = MSGS[mi++ % 3]; sync(); render(); };

// ---------- AI-generated templates ----------
const AI_THEMES = [
  { n: 'Tropical Beach', cat: 'Beach & Coastal', p: 'tropical turquoise ocean beach shoreline, white sand, subtle palm leaf shadow border', dark: 1, font: 'Playfair Display' },
  { n: 'Sunset Shore', cat: 'Beach & Coastal', p: 'golden coral beach sunset over calm ocean waves, warm romantic sky glow', dark: 1, font: 'Great Vibes' },
  { n: 'Ocean Pearl', cat: 'Beach & Coastal', p: 'soft pastel seashells and sea glass pearls on sunlit ivory beach sand', dark: 0, font: 'Cormorant Garamond' },
  { n: 'Royal Gold', cat: 'Royal & Luxury', p: 'royal gold wedding invitation background, ornate gold filigree on deep burgundy', dark: 1, font: 'Cinzel' },
  { n: 'Pink Floral', cat: 'Floral & Pastel', p: 'soft pink watercolor roses and peonies on ivory, airy and romantic', dark: 0, font: 'Great Vibes' },
  { n: 'Temple Sunrise', cat: 'Traditional', p: 'South Indian temple gopuram silhouette, warm golden sunrise, jasmine garlands', dark: 0, font: 'Playfair Display' },
  { n: 'Mandap Night', cat: 'Traditional', p: 'Indian mandap with marigold garlands and glowing fairy lights at night', dark: 1, font: 'Cinzel' },
  { n: 'Boho Pastel', cat: 'Floral & Pastel', p: 'boho pastel dried flowers and pampas grass, muted peach and sage', dark: 0, font: 'Dancing Script' },
  { n: 'Arabesque Emerald', cat: 'Royal & Luxury', p: 'emerald green and gold arabesque patterns, elegant Islamic geometry', dark: 1, font: 'Cormorant Garamond' },
  { n: 'Peacock Feather', cat: 'Royal & Luxury', p: 'peacock feathers in teal and gold, luxurious and ornate', dark: 1, font: 'Cinzel' },
  { n: 'Lotus Lake', cat: 'Floral & Pastel', p: 'lotus flowers floating on calm water at dawn, soft pink and gold', dark: 0, font: 'Great Vibes' },
  { n: 'Starry Romance', cat: 'Modern', p: 'starry midnight sky with soft golden bokeh, romantic and cinematic', dark: 1, font: 'Playfair Display' }
];
const hash = x => [...x].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
function procBg(p, dark) {
  const h = hash(p) % 360;
  return `radial-gradient(circle at 20% 15%,hsl(${h},70%,${dark ? 32 : 88}%),transparent 55%),radial-gradient(circle at 80% 85%,hsl(${(h + 45) % 360},65%,${dark ? 22 : 80}%),transparent 55%),linear-gradient(160deg,hsl(${h},45%,${dark ? 12 : 96}%),hsl(${(h + 20) % 360},55%,${dark ? 22 : 90}%))`;
}

async function aiTemplate(name, cat, p, dark, font) {
  const full = `${p}. ${$('#aiStyle').value} wedding style`;
  let bg, fell = false;
  try {
    const r = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: full }) });
    const j = await r.json();
    if (!r.ok) throw new Error(j.error || 'failed');
    bg = `url("${j.image}") center/cover`;
  } catch {
    bg = procBg(p, dark);
    fell = true;
  }
  const h = hash(p) % 360;
  T.push({
    name: 'AI · ' + name,
    cat: cat || 'Modern',
    bg,
    color: dark ? '#f6e7c1' : '#3a2a2a',
    accent: dark ? '#e7c76a' : `hsl(${h},55%,45%)`,
    font,
    layout: 'center',
    deco: '',
    dark: Boolean(dark),
    ai: true
  });
  return fell;
}

$('#tplGen').onclick = async () => {
  const q = $('#tplPrompt').value.trim(), btn = $('#tplGen'), L = $('#loader');
  $('#tplErr').textContent = '';
  L.hidden = false;
  btn.disabled = true;
  const dark = /night|dark|black|royal|navy|emerald|burgundy|velvet|cinematic|neon|luxury|peacock|sunset/i.test(q);
  const cat = /beach|ocean|sea|tropical|coast|lagoon|island|palm/i.test(q) ? 'Beach & Coastal' : 'Modern';
  const jobs = q
    ? [['Custom ' + (T.filter(t => t.ai).length + 1), cat, q, dark, FONTS[hash(q) % FONTS.length]]]
    : [...AI_THEMES].sort(() => Math.random() - .5).slice(0, 4).map(t => [t.n, t.cat, t.p, t.dark, t.font]);
  const first = T.length;
  const res = await Promise.all(jobs.map(j => aiTemplate(...j)));
  if (res.some(Boolean)) $('#tplErr').textContent = 'AI image service not reachable — created styled templates instead. Add your API key to get full AI artwork.';
  activeCat = 'All';
  renderTpls();
  applyTpl(first);
  L.hidden = true;
  btn.disabled = false;
  $('#tpls').children[first]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
};

$('#toggleCover').onclick = () => {
  coverOpen = !coverOpen;
  if (coverOpen) {
    $('#card').classList.remove('just-opened');
    void $('#card').offsetWidth;
    $('#card').classList.add('just-opened');
    boom();
  }
  render();
};
$('#gifToggle').onclick = () => {
  gifShimmer = !gifShimmer;
  render();
};

// stepper
function go(n) {
  step = Math.max(0, Math.min(6, n));
  if (step > 0 && !valid()) step = 0;
  if (step === 5) coverOpen = false;
  else if (step < 5) coverOpen = true;
  $$('.pane').forEach(p => p.classList.toggle('on', +p.dataset.step === step));
  $$('#steps li').forEach((l, i) => { l.classList.toggle('on', i === step); l.classList.toggle('done', i < step); });
  $('#prev').disabled = step === 0;
  $('#next').textContent = step === 6 ? 'Finish 🎉' : 'Next';
  if (step === 6) boom();
  setTimeout(render, 50);
}
function valid() {
  const req = $$('#form [required]');
  let msg = '';
  for (const i of req) {
    if (!i.value.trim()) {
      msg = `Please fill in: ${i.closest('label').firstChild.textContent.trim()}`;
      break;
    }
  }
  $('#err').textContent = msg;
  return !msg;
}
$('#next').onclick = () => { if (step === 0 && !valid()) return; if (step === 6) return boom(); go(step + 1); };
$('#prev').onclick = () => go(step - 1);
$('#steps').onclick = e => { const l = e.target.closest('li'); if (l) go(+l.dataset.i); };

// export
async function shot(scale = 4) {
  const c = $('#card');
  const cov = $('#envCover'), sp = $('.card-sparkle', c);
  if (cov) cov.style.display = 'none';
  if (sp) sp.style.display = 'none';
  try {
    return await html2canvas(c, { scale, useCORS: true, backgroundColor: null });
  } finally {
    if (cov) cov.style.display = '';
    if (sp) sp.style.display = '';
  }
}
$$('[data-dl]').forEach(b => b.onclick = async () => {
  const k = b.dataset.dl, cv = await shot(), name = 'wedaura-invitation';
  if (k === 'pdf') {
    const { jsPDF } = window.jspdf, w = cv.width, h = cv.height;
    const pdf = new jsPDF({ orientation: w > h ? 'l' : 'p', unit: 'px', format: [w, h] });
    pdf.addImage(cv.toDataURL('image/jpeg', .95), 'JPEG', 0, 0, w, h);
    pdf.save(name + '.pdf');
  } else {
    const a = document.createElement('a');
    a.href = cv.toDataURL(k === 'png' ? 'image/png' : 'image/jpeg', .95);
    a.download = `${name}.${k}`;
    a.click();
  }
  boom();
});

const safeBgForLink = () => (s.bg && s.bg.includes('data:') ? null : s.bg);
const link = () => location.origin + location.pathname + '#d=' + btoa(unescape(encodeURIComponent(JSON.stringify({ d, s: { ...s, photo: null, gallery: [], bg: safeBgForLink() } }))));
$('#wa').onclick = () => open('https://wa.me/?text=' + encodeURIComponent(`You're invited to the wedding of ${d.groom} & ${d.bride} on ${fmtDate(d.date)} at ${d.venue}.\n${link()}`));
$('#copy').onclick = async () => { try { await navigator.clipboard.writeText(link()); alert('Link copied!'); } catch { prompt('Copy this link:', link()); } };
$('#save').onclick = () => { try { localStorage.setItem('wedaura-design', JSON.stringify({ d, s })); alert('Design saved in this browser.'); } catch { alert('Could not save (storage full — try removing large images).'); } };

function buildWeddingWebsiteHtml() {
  const t = T[s.tpl] || T[0];
  const wasOpen = coverOpen;
  coverOpen = false;
  render();
  const cardMarkup = $('#card').outerHTML;
  coverOpen = wasOpen;
  render();

  const accent = s.bcolor || t.accent || '#b8924a';
  const darkTheme = Boolean(t.dark);
  const pageBg = darkTheme ? '#0e1118' : '#faf7f2';
  const cardSurface = darkTheme ? '#171c28' : '#ffffff';
  const textInk = darkTheme ? '#f3efe6' : '#2f2424';
  const mutedInk = darkTheme ? '#b8b2a6' : '#6f5f5f';
  const borderCol = darkTheme ? 'rgba(255,255,255,.12)' : 'rgba(184,146,74,.25)';
  const guestParam = new URLSearchParams(location.search).get('guest') || d.guest || '';
  const targetIso = `${d.date || '2027-02-14'}T${d.time || '10:30'}:00`;
  const mapQuery = encodeURIComponent(getMapQuery());
  const mapUrl = getMapUrl();
  const mapEmbed = `https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  const events = [];
  if (d.event2) {
    events.push({
      title: d.event2,
      date: fmtDate(d.date),
      time: fmtTime(d.event2time) || 'Evening',
      venue: d.event2venue || d.venue
    });
  }
  events.push({
    title: 'Wedding Ceremony',
    date: fmtDate(d.date),
    time: fmtTime(d.time) || 'Morning',
    venue: [d.venue, d.address].filter(Boolean).join(' · ')
  });
  if (d.rdate || d.rvenue) {
    events.push({
      title: 'Wedding Reception',
      date: fmtDate(d.rdate || d.date),
      time: fmtTime(d.rtime) || 'Evening',
      venue: d.rvenue || d.venue
    });
  }

  const album = [...(s.photo ? [s.photo] : []), ...((Array.isArray(s.gallery) ? s.gallery : []))];
  const galleryHtml = album.length
    ? `<section id="gallery" class="ws-sec"><p class="ws-eyebrow">Our Moments</p><h2>Photo Album</h2><div class="ws-gal">${album.map((src, i) => `<img src="${src}" alt="Couple photo ${i + 1}" class="ws-gimg">`).join('')}</div></section>`
    : '';

  const giftHtml = d.upi
    ? `<section id="gift" class="ws-sec"><p class="ws-eyebrow">Blessings</p><h2>Gift Box</h2><div class="ws-card ws-center"><p>Your warm wishes mean the world to us. If you wish to send a blessing:</p><div class="ws-upi" id="upiText">${esc(d.upi)}</div>${d.upi.includes('@') ? `<button class="ws-btn" id="copyUpi" type="button">Copy UPI ID</button>` : ''}</div></section>`
    : '';

  const siteKey = 'wedaura-site-' + (d.groom + d.bride).toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 20);

  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(d.groom)} &amp; ${esc(d.bride)} · Wedding Invitation</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;1,500&family=Great+Vibes&family=Alex+Brush&family=Sacramento&family=Parisienne&family=Allura&family=Pinyon+Script&family=Cinzel:wght@500;700&family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500&family=Poppins:wght@300;400;600&family=Dancing+Script:wght@600&family=Tangerine:wght@700&family=Bodoni+Moda:ital,wght@0,500;0,700;1,500&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Lora:ital,wght@0,500;0,700;1,500&family=Prata&family=Marcellus&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Montserrat:wght@400;500;600&family=Quicksand:wght@500;600;700&display=swap" rel="stylesheet">
<style>
  :root{--bg:${pageBg};--card:${cardSurface};--ink:${textInk};--muted:${mutedInk};--accent:${accent};--bd:${borderCol}}
  *{box-sizing:border-box}html{scroll-behavior:smooth}
  body{margin:0;background:var(--bg);color:var(--ink);font-family:'Plus Jakarta Sans',Poppins,sans-serif;padding-bottom:84px;line-height:1.55}
  .ws-top{position:sticky;top:0;z-index:30;display:flex;justify-content:space-between;align-items:center;padding:10px 18px;background:${darkTheme ? 'rgba(14,17,24,.84)' : 'rgba(250,247,242,.86)'};backdrop-filter:blur(12px);border-bottom:1px solid var(--bd)}
  .ws-brand{font-family:'${s.font}',serif;font-size:1.15rem;color:var(--accent);font-weight:700}
  .ws-music{border:1px solid var(--bd);background:var(--card);color:var(--ink);border-radius:999px;padding:6px 12px;font:600 .75rem Poppins,sans-serif;cursor:pointer;display:flex;align-items:center;gap:6px}
  .ws-music.playing{border-color:var(--accent);color:var(--accent)}
  .ws-hero{padding:24px 16px 12px;display:flex;flex-direction:column;align-items:center;text-align:center}
  .ws-guest{font-size:.82rem;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);font-weight:600;margin-bottom:10px}
  .ws-wrap{width:min(94vw,420px)}
  #card{position:relative;width:100%;overflow:hidden;box-shadow:0 22px 50px rgba(0,0,0,.28);background-size:cover;background-position:center;border-radius:10px;perspective:1400px}
  .card-art{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}
  .card-art svg{position:absolute;left:0;width:100%;display:block}
  .card-art .art-top{top:0;height:auto;max-height:20%}
  .card-art .art-bot{bottom:0;height:auto;max-height:20%}
  .card-art .art-frame{inset:0;height:100%}
  .card-bg-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0;pointer-events:none}
  .card-stage{position:relative;width:100%;height:100%;z-index:2;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:10% 10% 14%;box-sizing:border-box}
  .card-stage.stage-art{position:absolute;top:18%;bottom:27%;left:7%;right:7%;width:auto;height:auto;padding:0}
  .card-stage.pos-bottom{justify-content:flex-end}.card-stage.pos-top{justify-content:flex-start}
  .in{width:100%;display:flex;flex-direction:column;justify-content:center;gap:.45em;padding:7% 8%;border-radius:12px;position:relative;z-index:2}
  .in.has-art{padding:2% 4%;gap:.32em}
  .in.backdrop-frosted{background:rgba(255,255,255,.22);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.28)}
  .in.backdrop-frosted.dark-card{background:rgba(12,18,28,.45);border-color:rgba(255,255,255,.18)}
  .in.backdrop-tint{background:rgba(255,255,255,.68)}.in.backdrop-tint.dark-card{background:rgba(10,15,25,.66)}
  .in.is-glass-tpl{background:rgba(255,255,255,.34);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.5);border-radius:16px}
  .bd{position:absolute;inset:4%;pointer-events:none;z-index:1;border-radius:4px}
  .in h3{margin:.04em 0;font-size:1.68em;line-height:1.15;font-weight:400}.in p{margin:0;font-size:.58em;line-height:1.55}
  .in .amp{font-size:.95em;opacity:.82;line-height:1;display:flex;align-items:center;gap:.55em;justify-content:center;width:65%;margin:.1em 0}
  .in .amp::before,.in .amp::after{content:'';flex:1;height:1px;background:currentColor;opacity:.35}
  .in .pm{font-size:.48em;opacity:.88}.dc{font-size:1.25em;opacity:.85;line-height:1}
  .ed-head{font-family:'Great Vibes',cursive;font-size:1.08em;line-height:1.15}
  .ed-sub{font-size:.46em;letter-spacing:.22em;text-transform:uppercase;font-weight:600;opacity:.88;margin-bottom:.35em}
  .ed-date{display:inline-flex;align-items:center;gap:.65em;margin:.42em 0;padding:.2em 0}
  .ed-day{font-size:1.85em;font-weight:700;line-height:.95;padding-right:.32em;border-right:1.5px solid currentColor}
  .ed-meta{display:flex;flex-direction:column;text-align:left;font-size:.46em;letter-spacing:.14em;text-transform:uppercase;line-height:1.5;font-weight:600}
  .ed-meta span:first-child{border-bottom:1px solid currentColor;padding-bottom:3px;margin-bottom:3px}
  .ed-vlabel{font-size:.44em;letter-spacing:.22em;text-transform:uppercase;opacity:.75;margin-top:.32em}
  .loc-qr{display:inline-flex;align-items:center;gap:.45em;background:rgba(255,255,255,.92);color:#222;padding:.24em .5em;border-radius:8px;margin-top:.25em;box-shadow:0 3px 12px rgba(0,0,0,.14);text-decoration:none;border:1px solid rgba(0,0,0,.08)}
  .loc-qr svg{width:2.35em;height:2.35em;display:block;flex:none}
  .loc-qr span{font-family:'Plus Jakarta Sans',Poppins,sans-serif;font-size:.4em;font-weight:700;letter-spacing:.06em;text-transform:uppercase;line-height:1.2;text-align:left}
  .news-mast{width:100%;border-top:2px solid currentColor;border-bottom:1px solid currentColor;padding:3px 0;margin-bottom:4px;font-size:.44em;letter-spacing:.22em;text-transform:uppercase;font-weight:700;display:flex;justify-content:space-between}
  .news-title{font-size:1.05em;font-weight:700;letter-spacing:.08em;text-transform:uppercase;border-bottom:2px solid currentColor;width:100%;padding-bottom:3px;margin-bottom:3px}
  .genz-pill{display:inline-block;padding:3px 10px;border:1px solid currentColor;border-radius:999px;font-size:.43em;letter-spacing:.18em;text-transform:uppercase;font-weight:600}
  .ph{width:5.6em;height:5.6em;overflow:hidden;margin:.18em auto;border:2.5px solid currentColor;position:relative;flex:none}
  .ph img{position:absolute;left:50%;top:50%;min-width:100%;min-height:100%;width:100%;height:100%;object-fit:cover;max-width:none}
  .ph.circle{border-radius:50%}.ph.oval{border-radius:50%;height:7.2em}.ph.arch{border-radius:50% 50% 0 0;height:7.2em}.ph.heart{border-radius:50% 50% 50% 50%/60% 60% 40% 40%}
  .card-sparkle{position:absolute;inset:0;pointer-events:none;z-index:4;overflow:hidden}
  .card-sparkle::before{content:'';position:absolute;inset:-40%;background:linear-gradient(115deg,transparent 42%,rgba(255,255,255,.16) 50%,transparent 58%);animation:gifSweep 4.5s ease-in-out infinite}
  .card-sparkle i{position:absolute;width:6px;height:6px;border-radius:50%;background:rgba(255,245,200,.85);box-shadow:0 0 8px rgba(255,235,170,.9);animation:gifFloat 4s ease-in-out infinite}
  @keyframes gifSweep{0%{transform:translateX(-55%)}55%,100%{transform:translateX(55%)}}
  @keyframes gifFloat{0%,100%{transform:translateY(0) scale(.6);opacity:.2}50%{transform:translateY(-18px) scale(1.15);opacity:.9}}
  .env-cover{position:absolute;inset:0;z-index:10;pointer-events:auto;cursor:pointer;transform-style:preserve-3d}
  .env-cover.is-open{pointer-events:none}
  .env-door{position:absolute;top:0;bottom:0;width:50.5%;transition:transform .95s cubic-bezier(.22,1,.36,1),opacity .7s ease;backface-visibility:hidden}
  .env-door.left{left:0;transform-origin:left center;border-right:1.5px solid rgba(255,255,255,.35)}
  .env-door.right{right:0;transform-origin:right center;border-left:1.5px solid rgba(255,255,255,.35)}
  .env-cover.is-open .env-door.left{transform:rotateY(-108deg) translateX(-12%);opacity:0}
  .env-cover.is-open .env-door.right{transform:rotateY(108deg) translateX(12%);opacity:0}
  .env-seal{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:3;width:96px;height:96px;border-radius:50%;border:2px solid rgba(255,255,255,.78);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;color:#fff;box-shadow:0 10px 26px rgba(0,0,0,.35);animation:sealPulse 2s ease-in-out infinite;transition:transform .45s,opacity .35s;text-align:center}
  .env-seal strong{font:700 1.12rem "Playfair Display";line-height:1}.env-seal span{font:600 .52rem Poppins;letter-spacing:.14em;text-transform:uppercase}
  .env-cover.is-open .env-seal{transform:translate(-50%,-50%) scale(1.35);opacity:0}
  @keyframes sealPulse{0%,100%{box-shadow:0 12px 32px rgba(0,0,0,.35),0 0 0 0 rgba(255,255,255,.45)}50%{box-shadow:0 12px 36px rgba(0,0,0,.4),0 0 0 14px rgba(255,255,255,0)}}
  #card.just-opened .in{animation:cardBloom .85s cubic-bezier(.22,1,.36,1)}
  @keyframes cardBloom{0%{transform:scale(.9);opacity:.3}100%{transform:scale(1);opacity:1}}

  .ws-sec{max-width:640px;margin:28px auto;padding:0 16px}
  .ws-eyebrow{text-align:center;font-size:.7rem;letter-spacing:.22em;text-transform:uppercase;color:var(--accent);font-weight:700;margin:0 0 4px}
  .ws-sec h2{text-align:center;font-family:'${s.font}',serif;font-size:1.75rem;margin:0 0 16px;color:var(--ink)}
  .ws-card{background:var(--card);border:1px solid var(--bd);border-radius:16px;padding:18px;box-shadow:0 8px 26px rgba(0,0,0,.06)}
  .ws-center{text-align:center}
  .ws-cd{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
  .ws-cd div{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:14px 6px;text-align:center}
  .ws-cd strong{display:block;font-size:1.65rem;font-family:'${s.font}',serif;color:var(--accent);line-height:1.1}
  .ws-cd span{font-size:.66rem;text-transform:uppercase;letter-spacing:.12em;color:var(--muted)}
  .ws-tl{display:grid;gap:12px}
  .ws-ev{display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:start;background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:14px 16px}
  .ws-dot{width:12px;height:12px;border-radius:50%;background:var(--accent);margin-top:6px;box-shadow:0 0 0 4px ${darkTheme ? 'rgba(255,255,255,.08)' : 'rgba(184,146,74,.16)'}}
  .ws-ev h3{margin:0 0 3px;font-size:1rem}.ws-ev p{margin:0;font-size:.84rem;color:var(--muted)}
  .ws-map{width:100%;height:220px;border:0;border-radius:12px;margin:12px 0;background:#e5e7eb}
  .ws-btn{display:inline-block;background:var(--accent);color:#fff;border:0;padding:10px 20px;border-radius:999px;font:600 .84rem Poppins,sans-serif;text-decoration:none;cursor:pointer}
  .ws-gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}
  .ws-gimg{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:12px;cursor:pointer;border:1px solid var(--bd);transition:transform .2s}
  .ws-gimg:hover{transform:scale(1.03)}
  .ws-form label{display:block;font-size:.78rem;color:var(--muted);margin:10px 0 4px}
  .ws-form input,.ws-form select,.ws-form textarea{width:100%;padding:10px 12px;border:1px solid var(--bd);border-radius:10px;font:inherit;background:${darkTheme ? '#0e1118' : '#fff'};color:var(--ink)}
  .ws-msg{margin-top:10px;font-size:.85rem;color:var(--accent);font-weight:600}
  .ws-wishes{display:grid;gap:10px;margin-top:14px}
  .ws-wish{background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:12px 14px}
  .ws-wish b{color:var(--accent);font-size:.86rem}.ws-wish p{margin:4px 0 0;font-size:.84rem}
  .ws-upi{font:700 1rem monospace;padding:10px 14px;border:1px dashed var(--accent);border-radius:10px;display:inline-block;margin:10px 0}
  .ws-nav{position:fixed;bottom:12px;left:50%;transform:translateX(-50%);z-index:40;display:flex;gap:4px;background:${darkTheme ? 'rgba(23,28,40,.92)' : 'rgba(255,255,255,.94)'};backdrop-filter:blur(12px);border:1px solid var(--bd);border-radius:999px;padding:5px 8px;box-shadow:0 10px 30px rgba(0,0,0,.16);max-width:95vw;overflow-x:auto}
  .ws-nav a{text-decoration:none;color:var(--ink);font-size:.72rem;font-weight:600;padding:6px 10px;border-radius:999px;white-space:nowrap}
  .ws-nav a:hover{background:var(--accent);color:#fff}
  .ws-lb{position:fixed;inset:0;background:rgba(0,0,0,.88);display:none;align-items:center;justify-content:center;z-index:60;padding:20px}
  .ws-lb.on{display:flex}.ws-lb img{max-width:92vw;max-height:86vh;border-radius:12px}
</style></head><body>
<header class="ws-top"><div class="ws-brand">${esc(d.groom)} &amp; ${esc(d.bride)}</div><button class="ws-music" id="musicBtn" type="button">🎵 Play Music</button></header>

<section id="invite" class="ws-hero">
  ${guestParam ? `<div class="ws-guest">Specially for ${esc(guestParam)}</div>` : `<div class="ws-guest">You Are Cordially Invited</div>`}
  <div class="ws-wrap">${cardMarkup}</div>
</section>

<section id="countdown" class="ws-sec"><p class="ws-eyebrow">Save The Date</p><h2>Counting Down</h2>
  <div class="ws-cd"><div><strong id="cdD">00</strong><span>Days</span></div><div><strong id="cdH">00</strong><span>Hours</span></div><div><strong id="cdM">00</strong><span>Mins</span></div><div><strong id="cdS">00</strong><span>Secs</span></div></div>
</section>

<section id="schedule" class="ws-sec"><p class="ws-eyebrow">Celebration</p><h2>Wedding Schedule</h2>
  <div class="ws-tl">${events.map(ev => `<div class="ws-ev"><span class="ws-dot"></span><div><h3>${esc(ev.title)}</h3><p><b>${esc(ev.date)}</b> · ${esc(ev.time)}</p><p>${esc(ev.venue)}</p></div></div>`).join('')}</div>
</section>

<section id="map" class="ws-sec"><p class="ws-eyebrow">Location</p><h2>Venue &amp; Directions</h2>
  <div class="ws-card ws-center">
    <p style="margin-top:0"><b>${esc(d.venue)}</b><br><span style="color:var(--muted);font-size:.86rem">${esc(d.address)}</span></p>
    <iframe class="ws-map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${mapEmbed}" title="Venue map"></iframe>
    <a class="ws-btn" href="${mapUrl}" target="_blank" rel="noopener">Open in Google Maps</a>
  </div>
</section>

${galleryHtml}

<section id="rsvp" class="ws-sec"><p class="ws-eyebrow">Be Our Guest</p><h2>RSVP</h2>
  <form class="ws-card ws-form" id="rsvpForm">
    <label>Your Name<input id="rName" required placeholder="Enter your full name" value="${esc(guestParam)}"></label>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      <label>Attendance<select id="rStatus"><option value="Joyfully Accepts">Joyfully Accepts</option><option value="Regretfully Declines">Regretfully Declines</option></select></label>
      <label>Guests<select id="rCount"><option>1</option><option selected>2</option><option>3</option><option>4</option><option>5+</option></select></label>
    </div>
    <label>Note (optional)<input id="rNote" placeholder="Dietary preference or arrival note"></label>
    <button class="ws-btn" type="submit" style="margin-top:12px;width:100%">Confirm Attendance</button>
    <div class="ws-msg" id="rsvpMsg"></div>
  </form>
</section>

<section id="wishes" class="ws-sec"><p class="ws-eyebrow">Guestbook</p><h2>Warm Wishes</h2>
  <form class="ws-card ws-form" id="wishForm">
    <label>Your Name<input id="wName" required placeholder="Your name"></label>
    <label>Your Blessing / Message<textarea id="wText" rows="2" required placeholder="Write a warm wish for the couple..."></textarea></label>
    <button class="ws-btn" type="submit" style="margin-top:12px;width:100%">Send Wish</button>
  </form>
  <div class="ws-wishes" id="wishList"></div>
</section>

${giftHtml}

<div class="ws-lb" id="lb"><img id="lbImg" alt=""></div>

<nav class="ws-nav">
  <a href="#invite">Invite</a><a href="#countdown">Countdown</a><a href="#schedule">Schedule</a><a href="#map">Map</a>${album.length ? '<a href="#gallery">Photos</a>' : ''}<a href="#rsvp">RSVP</a><a href="#wishes">Wishes</a>
</nav>

<script>
  const cov=document.getElementById('envCover'),card=document.getElementById('card');
  if(cov&&card){cov.addEventListener('click',()=>{cov.classList.add('is-open');card.classList.add('just-opened');});}

  // Live countdown
  const tgt=new Date('${targetIso}').getTime();
  function tick(){
    const diff=Math.max(0,tgt-Date.now());
    const d=Math.floor(diff/864e5),h=Math.floor(diff%864e5/36e5),m=Math.floor(diff%36e5/6e4),s=Math.floor(diff%6e4/1e3);
    document.getElementById('cdD').textContent=String(d).padStart(2,'0');
    document.getElementById('cdH').textContent=String(h).padStart(2,'0');
    document.getElementById('cdM').textContent=String(m).padStart(2,'0');
    document.getElementById('cdS').textContent=String(s).padStart(2,'0');
  }
  tick();setInterval(tick,1000);

  // Gallery lightbox
  const lb=document.getElementById('lb'),lbImg=document.getElementById('lbImg');
  document.querySelectorAll('.ws-gimg').forEach(im=>im.addEventListener('click',()=>{lbImg.src=im.src;lb.classList.add('on');}));
  lb.addEventListener('click',()=>lb.classList.remove('on'));

  // RSVP & Guestbook persistence
  const K='${siteKey}';
  const rf=document.getElementById('rsvpForm'),rm=document.getElementById('rsvpMsg');
  try{const prev=JSON.parse(localStorage.getItem(K+'-rsvp')||'null');if(prev)rm.textContent='Saved: '+prev.name+' — '+prev.status+' ('+prev.count+' guest(s))';}catch{}
  rf.addEventListener('submit',e=>{
    e.preventDefault();
    const entry={name:document.getElementById('rName').value.trim(),status:document.getElementById('rStatus').value,count:document.getElementById('rCount').value,note:document.getElementById('rNote').value.trim()};
    try{localStorage.setItem(K+'-rsvp',JSON.stringify(entry));}catch{}
    rm.textContent='Thank you, '+entry.name+'! Your RSVP ('+entry.status+') has been recorded.';
    rf.reset();
  });

  const defaults=[{n:'Priya & Karthik',t:'Wishing you both a lifetime of love, laughter, and beautiful memories!'},{n:'Ananya',t:'So excited to celebrate your big day with you!'}];
  const getW=()=>{try{return JSON.parse(localStorage.getItem(K+'-wishes')||'null')||defaults;}catch{return defaults;}};
  const renderW=()=>{document.getElementById('wishList').innerHTML=getW().map(w=>'<div class="ws-wish"><b>'+w.n.replace(/[&<>"]/g,'')+'</b><p>'+w.t.replace(/[&<>"]/g,'')+'</p></div>').join('');};
  renderW();
  document.getElementById('wishForm').addEventListener('submit',e=>{
    e.preventDefault();
    const n=document.getElementById('wName').value.trim(),t=document.getElementById('wText').value.trim();
    if(!n||!t)return;
    const list=[{n,t},...getW()];
    try{localStorage.setItem(K+'-wishes',JSON.stringify(list));}catch{}
    e.target.reset();renderW();
  });

  // Gift UPI copy
  const cu=document.getElementById('copyUpi');
  if(cu){cu.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(document.getElementById('upiText').textContent);cu.textContent='Copied!';}catch{}});}

  // Gentle ambient Web Audio chime loop
  let ctx=null,tm=null,playing=false;
  const mb=document.getElementById('musicBtn');
  const notes=[261.63,329.63,392.00,493.88,523.25,392.00,329.63,293.66];
  let ni=0;
  function playNote(){
    if(!ctx)return;
    const o=ctx.createOscillator(),g=ctx.createGain();
    o.type='sine';o.frequency.value=notes[ni++%notes.length];
    g.gain.setValueAtTime(0.001,ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.045,ctx.currentTime+0.15);
    g.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+1.4);
    o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+1.45);
  }
  mb.addEventListener('click',()=>{
    playing=!playing;
    if(playing){
      ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();
      if(ctx.state==='suspended')ctx.resume();
      playNote();tm=setInterval(playNote,950);
      mb.textContent='🔊 Music On';mb.classList.add('playing');
    }else{
      clearInterval(tm);mb.textContent='🎵 Play Music';mb.classList.remove('playing');
    }
  });
</script></body></html>`;
}

function openWeddingWebsite() {
  const w = open('');
  if (!w) return alert('Please allow pop-ups to open the wedding website.');
  w.document.write(buildWeddingWebsiteHtml());
  w.document.close();
}

$('#page').onclick = openWeddingWebsite;
$('#openWebBtn').onclick = openWeddingWebsite;
$('#heroWeb').onclick = openWeddingWebsite;
$('#dlSite').onclick = () => {
  const blob = new Blob([buildWeddingWebsiteHtml()], { type: 'text/html' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'wedaura-wedding-website.html';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  boom();
};

// confetti
function boom() {
  const cv = $('#confetti'), x = cv.getContext('2d');
  cv.width = innerWidth;
  cv.height = innerHeight;
  const P = Array.from({ length: 140 }, () => ({
    x: Math.random() * cv.width, y: -20, v: 2 + Math.random() * 4, r: 3 + Math.random() * 5,
    c: ['#d4af37', '#c9657a', '#6d1a36', '#f6d98a', '#28c7d8'][Math.random() * 5 | 0], a: Math.random() * 6
  }));
  let f = 0;
  (function t() {
    x.clearRect(0, 0, cv.width, cv.height);
    P.forEach(p => { p.y += p.v; p.x += Math.sin(p.a += .05) * 2; x.fillStyle = p.c; x.fillRect(p.x, p.y, p.r, p.r * 1.6); });
    if (++f < 180) requestAnimationFrame(t);
    else x.clearRect(0, 0, cv.width, cv.height);
  })();
}

// ---------- Sample showcase & Google Sign-In gate ----------
const SAMPLE_SHOWCASE = [
  { tpl: 'Jasmine & Vilakku', couple: 'Gopinath & Nandhini', date: '19 Nov 2026' },
  { tpl: 'Blush Geo Gold', couple: 'Aarav & Rhea', date: '14 Feb 2027' },
  { tpl: 'Wedding Times', couple: 'Kabir & Tara', date: '08 Dec 2026' },
  { tpl: 'Matcha & Butter', couple: 'Rohan & Diya', date: '22 Jan 2027' },
  { tpl: 'Tropical Lagoon', couple: 'Vikram & Maya', date: '05 Mar 2027' },
  { tpl: 'Noir & Pearl', couple: 'Dev & Ananya', date: '28 Nov 2026' }
];

let currentUser = null;
let googleClientId = '';
let pendingTplIdx = null;
try { currentUser = JSON.parse(localStorage.getItem('wedaura-user') || 'null'); } catch {}

function renderSamples() {
  const box = $('#sampleCards');
  if (!box) return;
  box.innerHTML = SAMPLE_SHOWCASE.map(item => {
    const idx = Math.max(0, T.findIndex(t => t.name === item.tpl));
    const t = T[idx] || T[0];
    const art = t.art ? artMarkup(t.art, t.accent) : '';
    return `<article class="s-card">
      <div class="s-preview" style="background:${t.bg};color:${t.color};font-family:'${t.font}',serif">
        ${art}
        <div class="s-txt">
          <small>You Are Invited</small>
          <h4>${esc(item.couple)}</h4>
          <small>${esc(item.date)}</small>
        </div>
      </div>
      <div class="s-foot">
        <span>${esc(t.name)}</span>
        <div style="display:flex;gap:5px">
          <button type="button" class="btn ghost sm" data-sprev="${idx}">Preview</button>
          <button type="button" class="btn sm" data-suse="${idx}">${currentUser ? 'Design' : 'Use'}</button>
        </div>
      </div>
    </article>`;
  }).join('');
}

$('#sampleCards').onclick = e => {
  const prevBtn = e.target.closest('button[data-sprev]');
  if (prevBtn) {
    const idx = +prevBtn.dataset.sprev;
    const t = T[idx] || T[0];
    const snapS = JSON.stringify(s), snapD = JSON.stringify(d);
    const item = SAMPLE_SHOWCASE.find(x => x.tpl === t.name);
    if (item && item.couple.includes('&')) {
      const [g, b] = item.couple.split('&').map(v => v.trim());
      d.groom = g; d.bride = b;
    }
    Object.assign(s, { tpl: idx, font: t.font, color: t.color, bcolor: t.accent, border: t.art ? 'none' : 'double', bg: null, bgOverride: false });
    openWeddingWebsite();
    s = JSON.parse(snapS); d = JSON.parse(snapD);
    render();
    return;
  }
  const useBtn = e.target.closest('button[data-suse]');
  if (useBtn) {
    const idx = +useBtn.dataset.suse;
    if (!currentUser) {
      pendingTplIdx = idx;
      startGoogleLogin();
      return;
    }
    applyTpl(idx);
    go(0);
    $('#studio').scrollIntoView({ behavior: 'smooth' });
  }
};

const GOOGLE_ICON = '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#4285F4" d="M23.74 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-8.97z"/><path fill="#34A853" d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.13H1.02v3.14C3.04 21.2 7.21 24 12 24z"/><path fill="#FBBC05" d="M5.03 14.04c-.25-.74-.39-1.53-.39-2.34s.14-1.6.39-2.34V6.22H1.02C.37 7.51 0 8.97 0 11.7s.37 4.19 1.02 5.48l4.01-3.14z"/><path fill="#EA4335" d="M12 4.75c1.79 0 3.4.62 4.66 1.82l3.49-3.49C18.07 1.19 15.3 0 12 0 7.21 0 3.04 2.8 1.02 6.86l4.01 3.14c.98-2.94 3.73-5.25 6.97-5.25z"/></svg>';

function completeSignIn(user) {
  const email = (user.email || '').trim();
  const cleanUser = { email, picture: user.picture || '' };
  currentUser = cleanUser;
  try {
    localStorage.setItem('wedaura-user', JSON.stringify(cleanUser));
    const list = JSON.parse(localStorage.getItem('wedaura-accounts') || '[]').filter(e => e !== email);
    if (email) localStorage.setItem('wedaura-accounts', JSON.stringify([email, ...list].slice(0, 4)));
  } catch {}
  $('#gModal').hidden = true;
  renderAuth();
  if (pendingTplIdx !== null) {
    applyTpl(pendingTplIdx);
    pendingTplIdx = null;
  } else {
    setTimeout(render, 60);
  }
  boom();
  $('#studio').scrollIntoView({ behavior: 'smooth' });
}

function renderAuth() {
  const nav = $('#authNav');
  if (currentUser) {
    const label = currentUser.email || currentUser.name || 'User';
    const av = currentUser.picture
      ? `<img src="${esc(currentUser.picture)}" alt="">`
      : `<span class="user-av">${esc(label[0].toUpperCase())}</span>`;
    nav.innerHTML = `<div class="user-pill">${av}<span>${esc(label)}</span><button type="button" id="signOutBtn">Sign out</button></div>`;
    $('#signOutBtn').onclick = () => {
      currentUser = null;
      try { localStorage.removeItem('wedaura-user'); } catch {}
      if (window.google?.accounts?.id) google.accounts.id.disableAutoSelect();
      renderAuth();
    };
  } else {
    nav.innerHTML = `<button class="g-btn" id="navGoogleBtn" type="button">${GOOGLE_ICON}<span>Sign in with Google</span></button>`;
    $('#navGoogleBtn').onclick = startGoogleLogin;
  }
  $('#studioGate').hidden = Boolean(currentUser);
  $('#studioMain').hidden = !currentUser;
  $('#samples').hidden = Boolean(currentUser);
  const sampleLink = $('#links a[href="#samples"]');
  if (sampleLink) sampleLink.hidden = Boolean(currentUser);
  $('#heroStart').href = currentUser ? '#studio' : '#samples';
  if (!currentUser) renderSamples();
  if (currentUser) setTimeout(render, 50);
}

function decodeJwtPayload(token) {
  const part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
  return JSON.parse(decodeURIComponent(escape(atob(part))));
}

function renderSavedAccounts() {
  const box = $('#gSavedList');
  if (!box) return;
  let list = [];
  try { list = JSON.parse(localStorage.getItem('wedaura-accounts') || '[]'); } catch {}
  box.innerHTML = list.map(em => `<button type="button" class="g-acct" data-em="${esc(em)}"><i>${esc(em[0].toUpperCase())}</i><span>${esc(em)}</span></button>`).join('');
}

let oauthTokenClient = null;
function startGoogleLogin() {
  if (googleClientId && oauthTokenClient) {
    oauthTokenClient.requestAccessToken({ prompt: 'select_account' });
    return;
  }
  if (googleClientId && window.google?.accounts?.id) {
    google.accounts.id.prompt();
    $('#studio').scrollIntoView({ behavior: 'smooth' });
    return;
  }
  renderSavedAccounts();
  $('#gEmail').value = '';
  $('#gModal').hidden = false;
  $('#gEmail').focus();
}

$('#loginForm').onsubmit = e => {
  e.preventDefault();
  const email = $('#loginEmail').value.trim(), pass = $('#loginPass').value;
  if (!email || !pass) return;
  completeSignIn({ email, picture: '' });
};
$('#gSavedList').onclick = e => {
  const btn = e.target.closest('button[data-em]');
  if (btn) completeSignIn({ email: btn.dataset.em, picture: '' });
};
$('#gateGoogleBtn').onclick = startGoogleLogin;
$('#gCancel').onclick = () => { $('#gModal').hidden = true; pendingTplIdx = null; };
$('#gModal').onclick = e => { if (e.target === $('#gModal')) { $('#gModal').hidden = true; pendingTplIdx = null; } };
$('#gForm').onsubmit = e => {
  e.preventDefault();
  const email = $('#gEmail').value.trim();
  if (!email) return;
  completeSignIn({ email, picture: '' });
};

async function initGoogleAuth() {
  try {
    const r = await fetch('/api/config');
    if (r.ok) {
      const cfg = await r.json();
      googleClientId = (cfg.googleClientId || '').trim();
    }
  } catch {}
  if (!googleClientId) return;
  const setupGis = () => {
    if (!window.google?.accounts?.id) return setTimeout(setupGis, 200);
    google.accounts.id.initialize({
      client_id: googleClientId,
      callback: resp => {
        try {
          const p = decodeJwtPayload(resp.credential);
          completeSignIn({ email: p.email, picture: p.picture || '' });
        } catch {}
      }
    });
    if (window.google?.accounts?.oauth2?.initTokenClient) {
      oauthTokenClient = google.accounts.oauth2.initTokenClient({
        client_id: googleClientId,
        scope: 'email',
        callback: async resp => {
          if (!resp || !resp.access_token) return;
          try {
            const u = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
              headers: { Authorization: `Bearer ${resp.access_token}` }
            });
            const info = await u.json();
            if (info.email) completeSignIn({ email: info.email, picture: info.picture || '' });
          } catch {}
        }
      });
    }
    google.accounts.id.renderButton($('#gisGateBtn'), { theme: 'outline', size: 'large', shape: 'rectangular', width: 260 });
    $('#gateGoogleBtn').hidden = true;
  };
  setupGis();
}

// boot: restore shared link / saved design
let startStep = 0;
try {
  const h = location.hash;
  if (h.startsWith('#d=')) {
    const o = JSON.parse(decodeURIComponent(escape(atob(h.slice(3)))));
    d = { ...SAMPLE, ...o.d };
    s = { ...DEF, ...o.s };
    startStep = 5;
  } else {
    const sv = localStorage.getItem('wedaura-design');
    if (sv) {
      const o = JSON.parse(sv);
      d = { ...SAMPLE, ...o.d };
      s = { ...DEF, ...o.s };
    }
  }
} catch {}
sync();
go(startStep);
renderAuth();
initGoogleAuth();
addEventListener('resize', render);
document.fonts && document.fonts.ready.then(render);
