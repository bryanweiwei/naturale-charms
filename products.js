/* ===========================================================================
   Naturale Charms — site data
   ---------------------------------------------------------------------------
   Everything the site shows lives in this ONE file. To update the live site
   you normally only touch the two constants below and the PRODUCTS array.

   >>> BRYAN: confirm this WhatsApp number with Sherry before sending her the
   >>> link. It was read off the kiosk signage (011-1670 2262) — not verified.
   =========================================================================== */

const WHATSAPP_NUMBER = '601116702262';   // Malaysia format, no "+" or spaces
const IG_URL          = '#';              // TODO: real Instagram URL, e.g. https://instagram.com/naturalecharms
const KIOSK_LOCATION  = 'Ground floor kiosk · Kuala Lumpur';   // TODO: confirm exact mall + floor

/* Build a prefilled WhatsApp "I want this" link for a product (or general chat). */
function waLink(productName) {
  const text = productName
    ? `Hi! I'm interested in ${productName}`
    : `Hi! I'd like to ask about Naturale Charms`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/* ---------------------------------------------------------------------------
   PLACEHOLDER ARTWORK
   Line-art SVGs in the brand style, returned as data-URIs so there are no
   image files to manage yet. When Sherry's real cut-out photos arrive (~Aug
   15–28), just replace a product's `img:` (and a hero piece's `img:`) with a
   file path like 'img/pearl-necklace.png' — nothing else changes.
   --------------------------------------------------------------------------- */

// Reusable jewellery motifs, drawn in a 100x100 box (pearls in 140x80).
const MOTIF = {
  studs:  `<circle cx='50' cy='50' r='13'/><circle cx='50' cy='50' r='4'/><path d='M50 22v7M50 71v7M22 50h7M71 50h7M31 31l5 5M64 64l5 5M69 31l-5 5M36 64l-5 5'/>`,
  drop:   `<path d='M50 14c-6 0-9 5-6 9'/><circle cx='50' cy='27' r='3.2'/><path d='M50 33c-11 0-19 10-19 23 0 12 9 19 19 19s19-7 19-19c0-13-8-23-19-23z'/><circle cx='50' cy='57' r='6'/>`,
  hoop:   `<ellipse cx='50' cy='52' rx='26' ry='30'/><ellipse cx='50' cy='52' rx='19' ry='23'/><circle cx='50' cy='20' r='3.5'/>`,
  ring:   `<circle cx='50' cy='58' r='24'/><path d='M50 34l-8 8 8 8 8-8z'/><path d='M42 42h16'/>`,
  pearls: `<circle cx='15' cy='40' r='7'/><circle cx='35' cy='52' r='8'/><circle cx='58' cy='58' r='9'/><circle cx='82' cy='58' r='9'/><circle cx='105' cy='52' r='8'/><circle cx='125' cy='40' r='7'/>`,
  chain:  `<path d='M20 22c0 28 30 28 30 52'/><path d='M80 22c0 28-30 28-30 52'/><circle cx='50' cy='78' r='8'/><circle cx='20' cy='20' r='4'/><circle cx='80' cy='20' r='4'/>`,
  nails:  `<path d='M30 74c0-6 2-30 2-38 0-9 4-14 10-14s10 5 10 14c0 8 2 32 2 38 0 6-4 8-12 8s-12-2-12-8z' transform='translate(-12 0)'/><path d='M30 74c0-6 2-30 2-38 0-9 4-14 10-14s10 5 10 14c0 8 2 32 2 38 0 6-4 8-12 8s-12-2-12-8z' transform='translate(12 0)'/><path d='M22 40h16M46 40h16'/>`,
  clip:   `<rect x='24' y='40' width='52' height='20' rx='10'/><path d='M30 40c0-10 40-10 40 0'/><circle cx='36' cy='50' r='2.4'/><circle cx='50' cy='50' r='2.4'/><circle cx='64' cy='50' r='2.4'/>`,
  pin:    `<path d='M40 20v46c0 8 12 8 12 0'/><path d='M52 20v40'/><circle cx='40' cy='16' r='6'/><circle cx='52' cy='16' r='6'/>`,
};

const BRASS = '#C9A25E', PEARL = '#EDE6DA', PINKC = '#F2A0BE', BRASS_DIM = '#8C6A3E';

/* Cut-out style — transparent background, for the floating hero pieces. */
function cutout(motif, color, box = '0 0 100 100') {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='${box}' fill='none' ` +
    `stroke='${color}' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'>${motif}</svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

/* Card style — motif centered on a warm cream panel, for catalog product cards. */
function card(motif, box = '0 0 100 100') {
  // Center the motif's own box inside a 200x240 card panel.
  const [, , bw, bh] = box.split(' ').map(Number);
  const scale = 120 / Math.max(bw, bh);
  const tx = (200 - bw * scale) / 2;
  const ty = (240 - bh * scale) / 2;
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 240'>` +
      `<rect width='200' height='240' fill='#F1E7D7'/>` +
      `<rect x='8' y='8' width='184' height='224' fill='none' stroke='#E0D0B4' stroke-width='1.5'/>` +
      `<g transform='translate(${tx} ${ty}) scale(${scale})' fill='none' stroke='${BRASS_DIM}' ` +
        `stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>${motif}</g>` +
      `<text x='100' y='224' text-anchor='middle' font-family='Jost, sans-serif' font-size='9' ` +
        `letter-spacing='2' fill='#B7A488'>PHOTO COMING SOON</text>` +
    `</svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

/* ---------------------------------------------------------------------------
   PRODUCTS — the catalog. ~10 placeholders across all five categories.
   Shape: { id, name, category, priceRM, badge?, img }
   - category must match one of the CATEGORIES labels below.
   - badge is optional: 'Bestseller' | 'New' | 'Sale'
   - img: swap the placeholder for a real photo path when photos arrive.
   --------------------------------------------------------------------------- */

const CATEGORIES = [
  'Earrings',
  'Rings',
  'Necklaces & Pearls',
  'Press-on Nails',
  'Hair Accessories',
];

const PRODUCTS = [
  { id: 'e1', name: 'Silver Post Studs',        category: 'Earrings',           priceRM: 19, badge: 'Bestseller', img: card(MOTIF.studs) },
  { id: 'e2', name: 'Crystal Drop Earrings',    category: 'Earrings',           priceRM: 25, badge: 'New',        img: card(MOTIF.drop) },
  { id: 'e3', name: 'Pearl Hoop Earrings',      category: 'Earrings',           priceRM: 29,                     img: card(MOTIF.hoop) },
  { id: 'r1', name: 'Jade Band Ring',           category: 'Rings',              priceRM: 22,                     img: card(MOTIF.ring) },
  { id: 'r2', name: 'Cubic Zirconia Ring',      category: 'Rings',              priceRM: 27, badge: 'Sale',       img: card(MOTIF.ring) },
  { id: 'n1', name: 'Freshwater Pearl Necklace',category: 'Necklaces & Pearls', priceRM: 49, badge: 'Bestseller', img: card(MOTIF.pearls, '0 0 140 80') },
  { id: 'n2', name: 'Layered Chain Necklace',   category: 'Necklaces & Pearls', priceRM: 35,                     img: card(MOTIF.chain) },
  { id: 'p1', name: 'French Tip Press-on Set',  category: 'Press-on Nails',     priceRM: 19, badge: 'New',        img: card(MOTIF.nails) },
  { id: 'h1', name: 'Crystal Hair Clip',        category: 'Hair Accessories',   priceRM: 15,                     img: card(MOTIF.clip) },
  { id: 'h2', name: 'Pearl Hair Pin Set',       category: 'Hair Accessories',   priceRM: 18,                     img: card(MOTIF.pin) },
];

/* ---------------------------------------------------------------------------
   HERO_PIECES — the floating jewellery in the signature hero.
   Positions/motion are ported from hero-reference.html:
     sx,sy = scattered start %   ex,ey = settled end %   (of viewport w/h)
     w     = render width px (desktop)   depth = parallax strength
     rot   = start rotation deg
   `img` is a cut-out placeholder now; drop a real transparent cut-out photo
   in its place later and the float/assembly keeps working unchanged.
   --------------------------------------------------------------------------- */

// ex,ey = assembled top-left corner as % of viewport (w × h). Text block spans ~x:24–76%, y:22–58%.
// Pieces are placed in corners/edge bleeds to frame the wordmark without crossing letter forms.
const HERO_PIECES = [
  { img: cutout(MOTIF.drop,  BRASS),                alt: 'Drop earring', w: 260, sx: -4, sy: 20, ex: -3, ey: 22, depth: 1.5, rot: -14 }, // left-edge bleed
  { img: cutout(MOTIF.hoop,  PEARL),                alt: 'Hoop earring', w: 310, sx: 78, sy: 6,  ex: 82, ey:  8, depth: 2.2, rot:  12 }, // upper-right bleed
  { img: cutout(MOTIF.pearls, PEARL, '0 0 140 80'), alt: 'Pearl strand', w: 420, sx: 2,  sy: 70, ex: -2, ey: 68, depth: 1.2, rot:  -7 }, // lower-left bleed
  { img: cutout(MOTIF.ring,  BRASS),                alt: 'Ring',         w: 240, sx: 84, sy: 62, ex: 76, ey: 65, depth: 2.6, rot:  16 }, // lower-right corner
  { img: cutout(MOTIF.studs, BRASS),                alt: 'Stud earring', w: 190, sx: 44, sy: -8, ex:  4, ey: 76, depth: 3.2, rot: -20 }, // lower-left (clear of text)
  { img: cutout(MOTIF.drop,  PEARL),                alt: 'Drop earring', w: 200, sx: 66, sy: 82, ex: 56, ey: 76, depth: 1.8, rot:  22 }, // bottom-centre-right
];

/* ---------------------------------------------------------------------------
   SERVICES — the services strip. Short cards, no detail pages.
   --------------------------------------------------------------------------- */

const SERVICES = [
  { title: 'Ear Piercing',        desc: 'Safe, quick piercing at the kiosk with your choice of first studs.' },
  { title: 'Press-on Nail Fitting', desc: 'Fitted in-store — RM15, or free with any purchase RM88 and above.' },
  { title: 'Trio Pack',           desc: 'Mix any 3 pieces from RM19 — the easiest way to refresh your look.' },
  { title: 'Membership Prices',   desc: 'Ask about member pricing for regulars — better rates every visit.' },
];

/* ---------------------------------------------------------------------------
   MATERIALS — the marquee strip text (materials list from the signage).
   --------------------------------------------------------------------------- */

const MATERIALS = [
  'Sterling Silver',
  'Genuine Pearls',
  'Cubic Zirconia & Crystal',
  'Jade / Emerald',
  '14K Gold Plated',
];

/* Expose for index.html (plain <script>, no modules/build step). */
window.NC = { WHATSAPP_NUMBER, IG_URL, KIOSK_LOCATION, waLink, CATEGORIES, PRODUCTS,
  HERO_PIECES, SERVICES, MATERIALS };
