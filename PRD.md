# Naturale Charms Website (v1) - Build PRD

> Single-page brand + catalog site for Naturale Charms, a mall-kiosk jewellery shop in KL. Contact-to-order via WhatsApp/IG, no checkout. Deadline: shareable link by Mon Aug 3.
> In Claude Code (plan mode), from this folder, run:
> *"Read PRD.md and open hero-reference.html in a browser to see the hero spec. Show me a plan before writing code, then build it end to end and note anywhere the spec was ambiguous and what you decided."*

## 1. What it is
A classy, mobile-first, single-page website for Sherry's jewellery kiosk (brand: **NATURALE CHARMS**). Shows the brand, a product catalog, her services, and routes every "I want this" to WhatsApp. Built to look like a $2,000 site: restrained, warm, one signature animated hero. This is Bryan's first real client ship.

## 2. Core behavior
One `index.html`, five sections top to bottom:
1. **Floating hero (signature moment)** — dark espresso, spotlit; jewellery pieces float scattered with ambient drift + mouse parallax, then assemble around the headline on scroll. **`hero-reference.html` in this folder is the working spec — port its mechanics (sticky stage, lerp assembly, settled state), don't reinvent.** Pieces are placeholder SVGs now; build them as `<img>` slots fed from the product data so real cut-out photos drop in later with zero code changes.
2. **Category row** — Earrings · Rings · Necklaces & Pearls · Press-on Nails · Hair Accessories (anchor-scrolls to catalog filters or just labeled sections; simplest working thing).
3. **Catalog ("From the display wall")** — product cards (image, name, price in RM, optional badge: Bestseller / New / Sale). Data-driven from one `products.js` array so swapping placeholder → real photos/prices is a one-line edit per item. ~10 placeholder items across categories. Each card's CTA = WhatsApp deep link prefilled: `https://wa.me/<NUMBER>?text=Hi! I'm interested in <product name>`.
4. **Services strip** — piercing service; press-on nail fitting (RM15, free with RM88+ purchase); trio pack 3-from-RM19; membership prices. Short cards, no detail pages.
5. **Order/contact band + footer** — "No checkout, just chat": WhatsApp CTA (primary, pink), Instagram link, kiosk location line.

## 3. Platform and stack
- **Target:** static web, mobile-first. Vanilla HTML/CSS/JS in a single `index.html` + `products.js` + `/img`. No frameworks, no build step (matches Bryan's GitHub Pages deploy loop).
- **Fonts:** Google Fonts — Cormorant Garamond (headings, letterspaced caps like her signage) + Jost (UI/body).
- **Motion stack (amended Jul 28 after client-side review):** **GSAP + ScrollTrigger + Lenis** (all free; load from CDN). Port hero-reference.html's *composition* (layout, palette, piece positions, settled state) but reimplement its scroll mechanics on ScrollTrigger, and run the page on Lenis inertia scrolling. `prefers-reduced-motion` disables Lenis + non-essential animation.

## 4. Design system (locked with client — do not re-decide)
- **Palette A "kiosk faithful":** cream base `#F7F2EA`, espresso structure `#241812`/`#2E1F15`, brown `#6B4A33`, brass `#C9A25E`, hot pink `#E8336E` ONLY for CTAs/price stickers/badges. Dark hero → cream body transition is intentional (lit display case seen from the mall corridor).
- Price stickers echo her kiosk tags: pink pill "RM 19" etc.
- Tone of copy: warm, simple English (client + customers are not native speakers; short sentences). Reuse signage language: "Premium earrings, all silver posts", "Trendy designs updated with every fashion wave", materials list (sterling silver, genuine pearls, cubic zirconia & crystal, jade/emerald, 14K gold plated).

## 5. Motion & luxury spec (amended Jul 28 — this is the "$2,000 feel" checklist)
Principle: **weight, not quantity.** Few things moving slowly with mass > many things moving. All scroll-driven (works on mobile); cursor effects are desktop garnish only.
- **Hero:** as per hero-reference.html composition + staggered settle: headline mask-reveals line by line (~120ms stagger), then sub, then CTA.
- **Section headlines:** mask reveal (text slides up from a clipped line) on every section.
- **Marquee strip** between hero and catalog: slow continuous loop — "Sterling Silver · Genuine Pearls · Cubic Zirconia & Crystal · Jade / Emerald · 14K Gold Plated ·" — Cormorant italic, brass on espresso.
- **Catalog cards:** staggered fade-up on enter; image scales ~1.05 inside its frame on hover; price sticker "stamps" in (scale 1.15→1 with damped ease).
- **Materials/texture pass:** soft gold gradient on brass text/elements, layered drop shadows (tight + wide), faint vignette/grain on dark sections, glossy card hover. No flat hexes on hero-critical elements.
- **Dark bookends:** footer/contact band returns to espresso, mirroring the hero.
- **Desktop garnish:** custom cursor (small ring, grows over links/cards). No cursor-trailing pieces (explicitly rejected). Traveling margin piece CUT from v1 (Jul 28) — revisit in a later draft; listed in v2 ideas.
- **Kiosk motifs (from store photos — evergreen elements only, no seasonal decor):**
  - Catalog cards styled as her white earring display cards: rounded top, two small punch-holes, hung on a subtle black peg against an espresso wood-tone band in the "From the display wall" section.
  - Warm spotlight pools (her angle-poise lamps) as a recurring lighting motif: soft radial glows on dark sections, hero included.
  - Brass corner brackets (from her display trays) as thin gold corner accents on featured cards/section frames.
  - Nav/footer NATURALE CHARMS wordmark gets a faint warm backlit glow on dark backgrounds, like her illuminated sign.
  - Price stickers shaped like her red RM19 lozenge tags, recolored to the pink accent.
- **Easing discipline:** long durations (0.8-1.2s), damped custom eases, generous stagger. Nothing snaps, bounces, or wiggles.

### 5a. Performance constraints (added Jul 29 — site lags on real hardware; fix BEFORE any new features)
Hard rules, in priority order:
1. **Animate ONLY `transform` and `opacity`.** Never animate/scrub `top/left/width/height`, `box-shadow`, or `filter`. Anything currently doing so gets rewritten.
2. **Kill per-frame `filter: drop-shadow` on the floating pieces** — this is the likely biggest cost. Shadows become static pseudo-elements (or baked into the asset) whose *opacity* animates.
3. **One animation loop.** Drive Lenis via GSAP's ticker (`gsap.ticker.add(t => lenis.raf(t*1000))`, `lenis.on('scroll', ScrollTrigger.update)`); remove any independent `requestAnimationFrame` loops (the ported hero prototype had its own — it must not run alongside).
4. `will-change: transform` only on actively animating elements (hero pieces, traveling layers) — not sprayed globally.
5. Mousemove parallax: single listener, values lerped in the ticker, fully disabled under 700px.
6. Grain/vignette: static overlay with fixed opacity; no `mix-blend-mode` or `backdrop-filter` over animated content.
7. Only ONE pinned/scrubbed section (the hero). Everything else uses cheap enter-once reveals.
8. **Bug:** a stray empty circle renders in-flow near the category section (see Bryan's screenshot — likely the custom-cursor ring not `position: fixed; pointer-events: none`, or an orphaned element). Fix; hide the ring entirely on touch/coarse pointers.
- **Acceptance:** Chrome DevTools Performance recording of a full-page scroll shows steady ~60fps, no long tasks >50ms during scroll; smooth on a Windows trackpad (Bryan's Lenovo Yoga is the reference device).

### 5b. Lenis feel — RESOLVED Jul 29: no changes needed. The perceived scroll lag was entirely the 5a repaint cost; once fixed, default Lenis config feels right on the reference trackpad. Section kept for the fallback rationale only.
(original tuning notes below, unused)
The current smoothing fights Windows precision trackpads (they already emit fine-grained, inertial wheel events; heavy lerp on top reads as lag, not luxury).
1. Tune toward responsive-with-a-hint-of-weight: start at `lerp: 0.18` (up from default 0.1), `wheelMultiplier: 1`, and iterate by feel on the reference trackpad — the target is "scroll stops when my fingers stop, with a short soft settle," never "page catches up to me."
2. Keep touch native: `smoothTouch/syncTouch` stay OFF — phones get the browser's own scrolling.
3. Anchor links (category pills, back-to-top) must route through `lenis.scrollTo()` so they inherit the same easing.
4. If after tuning the trackpad still feels worse than native, the fallback is honest: disable Lenis (`prefers-reduced-motion` users already get this path) and keep ScrollTrigger on native scroll — the choreography survives without inertia. Luxe is not worth a laggy-feeling page.
- **Acceptance:** Bryan two-finger scrolls the full page on the Yoga trackpad and it tracks his fingers with no rubber-band lag; flick, stop, and slow-drag all feel controlled; category pill click glides.

### 5c. Typography scale-up (added Jul 29 — pass 3 of 3: bigger and bolder throughout)
Current type is timid (client-side review, Bryan's screenshot). Direction: confident editorial scale, still Cormorant + Jost, fluid `clamp()` everywhere.
1. **Hero H1:** scale up to `clamp(56px, 10vw, 120px)`, Cormorant weight 600. Letterspacing can tighten slightly as size grows (large + tracked-out + light = weak; large + slightly tracked + 600 = luxe).
2. **Section H2s:** `clamp(40px, 6vw, 68px)`, Cormorant 600 (currently reads ~500 and small). Add `text-wrap: balance`.
3. **Body/subtitles:** 17-18px (up from ~15), line-height 1.65, `max-width: 55-65ch`, `text-wrap: pretty` — kills orphan wraps like the "it." in the category subtitle.
4. **Eyebrows/kickers:** 13-14px, keep wide tracking — they're the small counterpoint that makes big headlines read designed.
5. **Muted text color:** darken from the current value to ≥ `#6E5B49` on cream — the light brown reads washed-out and contributes to "not bold enough." Check WCAG AA (4.5:1) for all body text.
6. **Category pills / buttons:** 14-15px text, proportionally more padding so pills grow with their labels.
7. **Price lozenges + numerals:** larger — prices are content on this site, not metadata.
- **Acceptance:** at arm's length on a phone, every section headline is unmissable and body text comfortably readable; no orphaned single-word lines anywhere; all text passes AA contrast; the page reads *more* confident at 390px, not less.

## 6. Data / placeholders
- `products.js`: `{id, name, category, priceRM, badge?, img, materials?, desc?}` (materials: e.g. "Sterling silver, cubic zirconia"; desc: 1-2 short sentences; both optional with graceful fallback). Placeholder images: reuse the line-art SVG style from hero-reference.html (brass/pearl strokes on cream card) as inline SVG data-URIs or files in `/img/placeholder/`.
- WhatsApp number: use `601116702262` (from kiosk signage 011-1670 2262) but put it in ONE constant at the top of `products.js` — **flagged: Bryan must confirm with Sherry this is her WhatsApp before the site goes to her.** IG handle: placeholder `#` link, same constant treatment.

## 7. Product detail page (added Jul 29)
`product.html?id=<id>` — one static file rendering from products.js client-side. **The point is shareable links: Sherry can send a customer a direct product URL in WhatsApp.**
- Unknown/missing id → soft redirect to `index.html#shop`.
- Layout: minimal top nav (wordmark small, "back to the wall" link). Desktop two-column: LEFT — product image framed as a large white earring-card (punch-holes, brass corner brackets) in a warm spotlight pool on cream; RIGHT — category eyebrow (Jost caps, brass), product name (large Cormorant), pink lozenge price, materials line (Jost, muted), short desc, then primary CTA "Order on WhatsApp" (pink, prefilled with product name + page URL) and secondary "Ask a question" (same wa.me, different prefill). Mobile stacks image-first.
- Motion: fade-up entrance stagger (image, then text block), image glow on load. No heavy choreography here — the page should feel calm and boutique.
- Catalog cards on index link here; the card's own WhatsApp button also remains.
- Footer: same dark bookend as index.

## Explicitly OUT OF SCOPE (v1)
- Payments/checkout of any kind (phase 2, hosted provider, Malaysia support to be verified separately).
- CMS, admin panel, cart, search, filters beyond simple category anchors.
- Multi-page routing beyond product.html; blog; SEO beyond title/meta description/OG tags (per-product OG previews impossible with client-side rendering — note as v2 via generated static pages).
- On the product page: image gallery/carousel, related-items row, reviews.
- 3D anything; scroll-jacking beyond the pinned hero.
- Cursor-trailing piece cluster (rejected: invisible on mobile, pulls against luxe).
- Traveling margin piece (cut Jul 28; revisit in a later draft — now the most worthwhile v2 item).
- Display-wall "cards sway on hooks" interaction (v2 flourish).
- Seasonal decor skins (CNY lanterns/sakura garland from the kiosk photos) — cute v2 idea, not v1.
- Real product photography (arrives ~Aug 15-28 in person; v1 ships placeholders).
Do NOT build these. Capture them as v2 ideas in the README.

## Definition of done
- [ ] `index.html` opens locally: hero assembles on scroll, replays on scroll-up, mouse parallax on desktop, degrades gracefully on mobile width (DevTools mobile view).
- [ ] All five sections present, responsive 360px → 1440px, no horizontal scroll.
- [ ] Every product card + both CTAs open a prefilled `wa.me` link in a new tab.
- [ ] Every catalog card opens `product.html?id=<id>`; every id renders correctly; bad id redirects home; the page's WhatsApp CTA prefill includes product name + URL.
- [ ] Swapping one entry in `products.js` (name/price/img) changes the site with no other edits.
- [ ] Lighthouse mobile performance ≥ 85 even with GSAP/Lenis (defer scripts; no heavy assets).
- [ ] Traveling piece visibly moves through ≥ 4 sections and rests in the footer; marquee loops seamlessly; headline mask reveals fire once per section.
- [ ] `prefers-reduced-motion: reduce` → page is fully usable with animations off.
- [ ] README: how to run (open index.html), how to swap products/photos, how to change the WhatsApp number/IG handle, deploy note (GitHub Pages from main root, same loop as sherry-mockups repo).

## Deliver
- Working site + README.
- Decisions list where this spec was ambiguous.
- "v2 ideas" note (sway interaction, real photos swap, payments) — captured, not built.

## Note for testing
Hero: test by scrolling; add `?debug=1` support that overlays the scroll-progress value 0→1 so assembly tuning is visible. WhatsApp links: verify the URL scheme opens (target number correctness is Bryan's check with Sherry, not the build's).
