# Naturale Charms — website (v1)

A single-page, mobile-first site for **Naturale Charms**, Sherry's jewellery kiosk
in Kuala Lumpur. Brand hero + product catalog + services, with every "I want this"
routed to WhatsApp. No checkout, no build step. Motion runs on **GSAP +
ScrollTrigger + Lenis** (loaded from CDN, deferred).

## Run it

Open `index.html` in a browser. That's the whole thing — plain HTML/CSS/JS plus
three CDN scripts (needs an internet connection for the motion libraries + fonts).

- Test the hero by scrolling down and back up: the floating pieces assemble around
  the headline, then scatter again on scroll-up. Move the mouse for parallax
  (desktop). On a narrow/mobile width the pieces shrink and parallax eases off.
- Watch the single **brass earring** travel down the page margin and come to rest
  in the footer — that's the signature "thread."
- Add `?debug=1` to the URL (e.g. `index.html?debug=1`) to overlay the hero's
  scroll-progress value `0 → 1` in the top-left, for tuning the assembly.
- **Reduced motion:** with the OS "reduce motion" setting on, Lenis and all the
  animation are skipped — the hero renders settled, everything is static and fully
  usable.

## Change the WhatsApp number / Instagram / location

All three live at the **top of `products.js`** as single constants:

```js
const WHATSAPP_NUMBER = '601116702262';   // Malaysia format, no "+" or spaces
const IG_URL          = '#';              // real Instagram URL
const KIOSK_LOCATION  = 'Ground floor kiosk · Kuala Lumpur';
```

> ⚠️ **Before sending Sherry the link:** confirm `601116702262` is really her
> WhatsApp. It was read off the kiosk signage (011-1670 2262), not verified. Also
> drop in the real Instagram URL and the exact mall/floor.

## Swap a product (name / price / photo)

Everything shown on the site is data. Edit the `PRODUCTS` array in `products.js` —
one line per item:

```js
{ id: 'e1', name: 'Silver Post Studs', category: 'Earrings', priceRM: 19, badge: 'Bestseller', img: card(MOTIF.studs) },
```

- `name`, `priceRM`, `badge` (`'Bestseller' | 'New' | 'Sale'`, or omit) — change and save.
- `category` must match one of the labels in `CATEGORIES`.
- **Real photos:** replace `img: card(MOTIF.studs)` with a path, e.g.
  `img: 'img/silver-studs.jpg'`. Nothing else changes — the card, price sticker,
  and WhatsApp link all rebuild from that one line.

### Real photos in the hero

The floating hero pieces are also data — the `HERO_PIECES` array in `products.js`.
Each piece is an `<img>` slot. Swap its `img:` for a **transparent cut-out** photo
(PNG with no background) and the float/assembly keeps working unchanged. The
`sx,sy → ex,ey` numbers are the scattered-start and settled-end positions.

## Deploy (GitHub Pages)

Same loop as the `sherry-mockups` repo: push these files to the repo root on `main`,
then in the repo **Settings → Pages**, set Source = `main` / root. The site is served
from the root `index.html`. No build step.

---

## Decisions (where the spec was ambiguous)

- **Motion stack (§3 amendment):** GSAP + ScrollTrigger + Lenis via CDN, `defer`red.
  The hero's *composition* (positions, palette, settled state, parallax) is ported
  verbatim from `hero-reference.html`; its scroll mechanic is reimplemented as a
  ScrollTrigger **pin** on `#stage`, with assembly progress finishing at ~72% of the
  pin (then a dwell), matching the reference feel. Lenis is wired into GSAP's ticker.
- **Marquee placement:** put between the hero and the category row (i.e. before the
  catalog) — it doubles as the dark-hero → cream-body transition the PRD calls for.
- **Traveling margin piece: CUT** (per the Jul 28 PRD amendment — it was built, then
  the spec pulled it back to v2). Removed from `index.html` and `products.js`; see the
  v2 list below.
- **Contact band → espresso** (dark bookend, §5). It now mirrors the hero; the footer
  was already dark, so the two form the bookend pair.
- **Custom cursor is additive**, not a replacement — a brass ring that follows and
  grows over links/cards, on `pointer:fine` devices only. The native cursor stays
  visible (safer for usability); no cursor-trailing pieces (explicitly rejected).
- **Section headline mask reveals** fire once, on scroll-in. The hero headline reveals
  on load (kicker → line 1 → line 2 → sub → CTA, ~120ms staggers).
- **Hero pieces = separate `HERO_PIECES` config, not the catalog products.** The PRD
  says hero pieces should be `<img>` slots "fed from the product data." The floating
  hero needs *transparent cut-outs* while catalog cards need *framed photos* — different
  art. I kept both data-driven in `products.js` but in two arrays, so each swaps
  independently with zero code change. If you'd rather the hero pull directly from
  `PRODUCTS`, that's a small edit.
- **Category row → anchor links to labeled catalog sections** (the "simplest working
  thing" option in the PRD). The catalog is grouped by category with an id per group;
  category chips jump to them. No filter UI (out of scope).
- **Catalog placeholders show "PHOTO COMING SOON".** Reinforces that real photography
  arrives later; remove the `<text>` line in the `card()` helper if you dislike it.
- **10 products, ~2 per category**, spread across all five categories so every category
  chip lands somewhere real.
- **Services copy** (piercing, RM15 press-on fitting free with RM88+, trio 3-from-RM19,
  membership) is paraphrased warmly from the PRD; membership is intentionally vague
  ("ask about member pricing") since no specific rates were given.
- **Kiosk location line is a placeholder** ("Ground floor kiosk · Kuala Lumpur") — the
  PRD didn't give an exact mall/floor. Fill in `KIOSK_LOCATION`.
- **Instagram link is `#`** until a real handle is provided (opens nothing meaningful
  yet — set `IG_URL`).
- **WhatsApp text is URL-encoded** so spaces/punctuation work across phones. The
  visible message still reads `Hi! I'm interested in <product>`.
- **Reduced motion:** users with "reduce motion" set get no Lenis, no drift/loops, and
  no scroll animation — the hero renders in its settled state and the page is a normal
  static layout (fully usable, per §5).

## v2 ideas (captured, not built)

- **Traveling margin piece** — one brass earring travelling down the page margin,
  resting in the footer (built once, then cut Jul 28; now the most worthwhile v2 item).
- **Kiosk motifs** from her store photos — catalog cards styled as her white
  earring-display cards (rounded top, punch-holes, black peg on an espresso wood band),
  brass corner brackets, backlit wordmark glow, angle-poise spotlight pools on dark
  sections. Evergreen only.
- **Display-wall "cards sway on hooks"** hover/scroll interaction.
- **Seasonal decor skins** (CNY lanterns / sakura garland from the kiosk photos) — a
  swappable seasonal layer, not v1.
- **Real product photography** swap (cut-outs for the hero, framed shots for cards) —
  arrives ~Aug 15–28; the data-driven setup means it's a per-item one-line edit.
- **Payments / checkout** — phase 2, via a hosted provider with verified Malaysia
  support. Out of scope for v1 on purpose.
- Possible later: real category *filtering*, search, a lightbox on product images.
