# Build prompt: "Ridged" landing page, pixel-accurate

You are a senior front-end developer. Build the landing page specified below so that at a 1440px viewport it matches the Figma design as closely as a browser allows. Do not redesign, "improve", add or remove sections. The site will be rebranded for a different product afterwards, so keep all copy, images and colours easy to swap.

- Figma file: https://www.figma.com/design/maagurnhzFayCYfQqcjKaO/ (frame `Landing page`, node `1:2`, 1440 × 4707)
- Public original: https://www.figma.com/community/file/1496915715518964408
- This document is self-contained. The Figma MCP is on a Starter plan with a low call limit, so do not depend on it. If calls are available, spend one on `get_screenshot` for node `1:2` with `maxDimension: 4707` and use that as the visual target.

## 1. Stack and structure

If the project folder already contains an app, follow its stack. Otherwise use Next.js (App Router), TypeScript and Tailwind CSS.

- `content/site.ts`: every piece of text, price, link, image path and alt text. No hardcoded copy in components.
- `app/globals.css`: design tokens as CSS variables.
- `components/`: `Header`, `Hero`, `Review`, `BenefitsPanel`, `Intro`, `ProductFeature`, `QualityStrip`, `PromoBanner`, `Subscribe`, `Footer`, plus shared `PillButton`, `CircleIconButton`, `AccentBlock`, `OutlineText`.
- `public/images/` and `public/icons/`: local assets.

## 2. Download the assets first

These URLs are temporary and expire around **7 January 2027**. Download all of them into the project before writing UI, confirm each file is non-empty, and never reference the URLs at runtime. Do not redraw or substitute any asset. If they have expired, call the Figma MCP `get_design_context` on node `1:2` once to get fresh ones.

Prefix: `https://www.figma.com/api/mcp/asset/aa1e6049-6a09-43ea-88de-bfa616ef70a7/`

| Remote file | Save as | Used in |
|---|---|---|
| `0f4128c11aa65b87.png` | `images/hero-can.png` | Hero can |
| `af165995f4d6aa41.png` | `images/cans-b.jpg` | Hero rating card, benefits right image |
| `5927f9a369d69430.png` | `images/avatar.jpg` | Reviewer photo |
| `5dc5afac2cc6d0d3.png` | `images/cans-tall.jpg` | Benefits large image, product thumbnail 1 |
| `2585f7800736e3a0.png` | `images/cans-a.jpg` | Benefits left image, product thumbnail 2 |
| `4d5885f9c0fe0def.png` | `images/product-stack.png` | Product feature |
| `6606614eca347ab4.png` | `images/thumb-3.jpg` | Product thumbnail 3 |
| `27934ed7d61604d6.png` | `images/promo-cans.png` | Promo banner |
| `36bc67216490e549.svg` | `icons/logo-mark.svg` | Header logo, 33.6 × 32.2 |
| `f72f17f7bcc295c0.svg` | `icons/wishlist-pill.svg` | Header heart including its background, 37.1 × 34.9 |
| `d0f4de673f048fc8.svg` | `icons/bag.svg` | Header cart, 14.2 × 15.8 |
| `ed6c7a2e7e3aea4f.svg` | `icons/lime-small.svg` | Hero lime square, small, with shadow |
| `8a8d94b88b93cfea.svg` | `icons/lime-large.svg` | Hero lime square, large, with shadow |
| `692d1c9ec0abb8cd.svg` | `icons/star.svg` | Rating stars, 20 × 19 |
| `60903cfc533fbe39.svg` | `icons/arrow.svg` | Review arrows, drawn diagonal (see 5.3) |
| `cfdbc129ad37e9dc.svg` | not needed | Avatar mask; use a 50% radius |
| `0fd0569196f479b0.svg` | `icons/wishlist-large.svg` | Product heart including circle, 56.9 × 53.5 |
| `4d7b132c8d2875a6.svg` | `icons/arrow-large.svg` | Subscribe arrow |
| `27d2453be739f93d.svg` | `icons/line-strip.svg` | Quality strip rules |
| `35942249eae791ef.svg` | `icons/line-subscribe.svg` | Subscribe rule |
| `ab7ff5045aa0ec24.svg` | not needed | Promo mask; use `overflow: hidden` |
| `8bb02e0eed9b6875.svg` | `icons/arrow-faq.svg` | FAQ arrows |
| `8dcfbd0c9b9b2f6a.svg` | `icons/line-faq.svg` | FAQ dividers |
| `ed556bb5dd392453.svg` | `icons/line-footer.svg` | Footer rule |
| `d29901e5f34dc2cb.svg` | `icons/facebook.svg` | Footer |
| `0b5531198c14ecf3.svg` | `icons/instagram.svg` | Footer |
| `9018d3f87e664df5.svg` | `icons/linkedin.svg` | Footer |
| `d26bcec853361ef4.svg` | `icons/tiktok.svg` | Footer |
| `d3cdf48fdca34cf2.svg` | `icons/youtube.svg` | Footer |

The five files saved as `.jpg` are JPEGs despite their remote `.png` names. Several images are 2–3 MB, so serve them through the framework image optimiser (or as resized WebP/AVIF) and keep the transparency of `hero-can`, `product-stack` and `promo-cans`.

Instead of the line SVGs you may use a 1px border in `rgba(169,169,169,.8)`; all four are that colour.

## 3. Tokens

```css
--page: #fefefe;
--green: #0f4026;          /* headings, main text */
--green-logo: #0e3f25;     /* logo and nav text */
--sage: #7e9583;           /* benefits panel */
--sage-promo: #809786;     /* promo banner */
--grey-text: #7f7f7f;
--grey-role: #919191;
--nav-pill: #f0f0f0;
--icon-pill: #eeeeee;
--tag-pill: #eff1f3;
--lime: #edffa7;           /* hero block */
--lime-2: #cfffa6;         /* product block */
--yellow: #ffeaa6;
--yellow-2: #feeaa6;       /* rating card block */
--pink: #ffa6d6;           /* benefits block */
--pink-2: #fea5d5;         /* promo block */
--lavender: #a7affe;       /* subscribe block */
```

**Fonts**
- **Clash Display** (variable; weights 200, 400, 500, 600), free from Fontshare: https://www.fontshare.com/fonts/clash-display. Self-host the woff2.
- **Poppins** (400, 500, 600), Google Fonts.
- Below, "CD 600 36" means Clash Display, weight 600, 36px. "Poppins 500 20" follows the same pattern. `ls` is letter-spacing and `lh` is line-height; where `lh` is missing use `normal`.

Check the font loaded correctly by measuring rendered text: "RIDGED" CD 600 24 is about 92px wide; "Subscribe Us" CD 500 96 with ls 0.01em is about 625px wide. If you are far off, a fallback font is showing. Fix that before anything else.

## 4. Layout rules

- Coordinates below are `x, y, width × height` in px from the top-left of the 1440 × 4707 frame. They are for measurement. Build with normal flow, flex and grid; use absolute positioning only for overlapping decoration (accent blocks, outline text, can images).
- Centre a 1440px-wide canvas on wider screens. The main content column is x 90 to 1350 (1260px).
- The page must never scroll horizontally. Decoration that runs past x = 1440 is clipped.
- Accent blocks are plain coloured rounded rectangles placed **behind** the images they touch, unless stated otherwise.

Vertical map: hero 0–676 · review 704–1038 · benefits 1138–1838 · intro 1955–2187 · product 2431–3192 · quality strip 3309–3479 · promo 3557–3996 · subscribe 4074–4211 · footer 4289–4707.

## 5. Sections

### 5.1 Header (90, 24, 1260 × 42), items vertically centred
- **Left:** logo mark, 14px gap, "RIDGED" CD 600 24 `--green-logo`.
- **Centre:** pill at x 453, 499 × 42, radius 50, `--nav-pill`, padding 8px 24px, 32px gaps. Links CD 500 16 `--green-logo`: Home, Shop, Delivery, Boxes, Blog. Text starts at page x 490, 582, 672, 789 and 870.
- **Active link (Home):** 73 × 21 pill, `--page` background, radius 50, `drop-shadow(0 4px 7.15px rgba(0,0,0,.25))`.
- **Right (x 1175):** wishlist pill, 30px gap, then bag icon in a `--icon-pill` pill (padding 10, radius 33), 15px gap, "CART (1)" CD 500 14 black.

### 5.2 Hero, back to front
1. **Outline word** "RIDGED" (208, 254, 966 × 288): CD 600 234, ls 0.06em, transparent fill, 1px `--green` stroke outside the glyphs, opacity 50%. CSS `-webkit-text-stroke` is centred on the edge, so match the thin 1px look. Variable fonts can show overlapping contours when stroked; if so, use a static 600 file or `paint-order: stroke fill` with a `--page` fill. Mark it `aria-hidden`.
2. **Can image:** container (368, -68, 692 × 989) with `overflow: hidden`; the image inside has width 203.27%, height 100%, left -49.78%, top -0.08%, no max-width. The top is cut off by the page edge and the can covers the middle of the outline word.
3. **Fade:** (1, 435, 1440 × 430), `linear-gradient(179.63deg, rgba(254,254,254,0) 1.64%, #fefefe 45.83%)`, over the can so its lower part dissolves into the page.
4. **Lime blocks** at (812, 503): `lime-small.svg` for a 53 × 54 shape and `lime-large.svg` for a 77 × 71 shape at the same origin, large one on top. Shape: `--lime`, radius 10, shadow `3px 6px 14px rgba(0,0,0,.25)`. The SVG files include shadow bleed, so offset them: small is `inset: -14.81% -32.08% -37.04% -20.75%`, large is `inset: -11.27% -22.08% -28.17% -14.29%`.
5. **Tag pill** (550, 146, 349 × 30): `--tag-pill`, radius 50, "Discover Our Exquisite Selections" CD 500 18 `--green`, ls 0.02em, centred.
6. **Heading block** (90, 530, width 407, gap 12): h1 "Healthy Energy-Boosting Drinks" CD 600 36 `--green`, ls 0.03em, on two lines breaking after "Energy-". Below: "Transform Your Daily Routine with Energy Drinks Designed to Promote Long-term Health Benefits" CD 400 16, lh 1.412, `--grey-text`.
7. **Rating card** (1210, 353, 154 wide, centred column, gap 12):
   - `cans-b.jpg`, 125 × 85, radius 10, `object-fit: cover`.
   - Behind it, a `--yellow-2` block at (1298, 380, 69 × 36), square corners, shadow `3px 6px 14px 3px rgba(0,0,0,.25)`.
   - Five stars 20 × 19, gap 4. Then "12,382" CD 400 16 and "Review" CD 500 16, `--green`, ls 0.06em, gap 8.
8. **Scroll button** (1298, 624, 52 × 52): circle, 1.45px border `rgba(15,64,38,.5)`. Inside, a 17 × 26 mouse outline (2.6px `--green` border, fully rounded) with a 1.45 × 5.8 wheel mark 7.25px from its top.

### 5.3 Review (297, 704, 846 wide), two columns, gap 112, bottom-aligned
- **Left (188 wide):** "Top reviews from the United States" CD 500 18, lh 1.412, `--green`. 40px below, two 72 × 72 circle buttons, gap 24, 1px border `rgba(0,0,0,.5)`. The icon is `arrow.svg` (17 × 17.4) rotated 45° to point right; the first button is turned 180° to point left.
- **Right (546 wide):**
  - Quote mark “ in CD 500 128, `--green`, rotated 180° so it sits at the left edge.
  - "On Days When I Need Extra Energy To Get Through My Tasks, This Drink Is My Go-To. It’s Refreshing And Keeps Me Alert Without Making Me Feel Wired" Poppins 500 20, lh 1.24, `--green`. The text starts at y 863.
  - 33px below: 67px round avatar, gap 24, "Gibran Rakabuming" Poppins 500 24 `--green`, gap 4, "Product Designer" Poppins 400 16 `--grey-role`. Avatar image: 69.5px wide, 105.77% of a 98.6px-high box, shifted so the face is centred in the circle.

### 5.4 Benefits panel (20, 1138, 1401 × 700), `--sage`, radius 32
- **Heading** (90, 1213, width 444): "The Best Energy Drink For Your Health." CD 600 36, lh 1.412, white.
- **Large image** (90, 1381, 323 × 374): `cans-tall.jpg`, radius 30, cover. Behind it: `--yellow` block (51, 1405, 95 × 98, radius 15). **In front of it**, overlapping its right edge: `--pink` block (393, 1652, 64 × 53, radius 15).
- **Right column** (830, 1212, 520 wide, gap 30):
  - "Experience the Benefits of the Top Energy Drink for Health ; Combining Superior Energy Boost with Wellness-Enhancing Ingredients for Optimal performance" CD 400 18, lh 1.412, white, box 502 × 71.
  - `cans-a.jpg` and `cans-b.jpg`, each 222 × 250, radius 30, cover, gap 24.
  - "Discover How The Best Energy Drink Can Effectively Support Your Health Goals By Providing A Steady And Reliable Energy Boost Throughout The Entire Day. Enhancing Your Overall Well-Being And Vitality With Carefully selected Ingredients That Promote Long-Term Health Benefits" CD 400 18, lh 1.412, white, box 520 × 143.
  - Outline pill "Learn more" CD 400 12 white, 1px white border, padding 12px 24px, radius 50 (116 × 39).

### 5.5 Intro (90, 1955, 1260 wide), two columns, gap 111
- **Left (306 wide):** "A Brief Introduction To Who We Are" CD 500 32 `--green`.
- **Right (843 wide):** "We produce limited only 2000 units worldwide. However, the ease of service from outlets spread across many countries allows you to get the best service." CD 400 24, lh 1.14, `--grey-text`.
- **Stats**, 48px below, in a 656px box with 10px padding, `justify-content: space-between`: "150K" / "Happy Customer" (133 wide) and "99%" / "the quality of the goods is very good" (184 wide). Numbers CD 500 32 `--green`; labels CD 400 16 `--grey-text`; gap 4.

### 5.6 Product feature (y 2431 to 3192)
- **Outline words** (same style as the hero outline, `aria-hidden`): "RIDGED" CD 600 131 at (943, 2431), clipped by the right page edge; "DRINK" CD 600 139 at (0, 2582). Both ls 0.06em, 50% opacity.
- **Heading** (387, 2451, width 559): "With Its Unique Taste, You Should Definitely Buy It!" CD 500 36, lh 1.412, `--green`, breaking after "You".
- **Text** (730, 2624, width 620): "Embrace The Uncommon Flavor Of This Product: Its Unique Taste offers a one-of-A-Kind Experience That Makes It A Must-Buy For Anyone Looking for Something special." CD 500 18, lh 1.412, `--grey-text`, `text-transform: capitalize`.
- **Image** (197, 2712, 588 × 480): `product-stack.png`, cover. Behind it: `--lime-2` block (285, 2952, 72 × 63, radius 15).
- **Edge accent:** `--yellow` block (1350, 2974, 95 × 81, radius 15), clipped by the right page edge.
- **Buy column** (730, 2800, 361 wide):
  - "Ridged Energy Drink" CD 600 24, ls 0.09em, `--green`, vertically centred in a 49px-high row.
  - 4px below: "$49,98" CD 600 96, lh 1.19, ls 0.01em, `--green`.
  - 16px below: pill "Shop Now" CD 500 18.4 black, 1.53px `#1d1d1d` border, 170 × 52, fully rounded; gap 24.5; `wishlist-large.svg`.
  - 40px below: three thumbnails 92 × 66, radius 6.6, cover, gap 11 (`cans-tall`, `cans-a`, `thumb-3`).

### 5.7 Quality strip (90, 3309, 1260 × 170)
Thin rule at the top and bottom, 40px inner padding. Row with 121px gaps, vertically centred, `text-transform: capitalize`:
- "The best energy drink we have" CD 500 18, lh 1.412, black, 205 wide.
- "guaranteed Quality and taste" same style, 193 wide.
- "rest assured with our commitment to excellence: guaranteed quality and taste that surpasses expectations" Poppins 600 24, lh 1.24, `--green`, 546 wide.

### 5.8 Promo banner (23, 3557, 1394 × 439), `--sage-promo`, radius 24, `overflow: hidden`
Positions are page coordinates. Back to front:
- `--yellow` block (837, 3696, 95 × 81, radius 15) and `--pink-2` block (1229, 3804, 121 × 81, radius 15).
- `promo-cans.png` (683, 3582, 796 × 559), cover, clipped by the banner's bottom and right edges.
- Text (90, 3626, 558 wide, gap 16), white: "(Winter Deal Days)" CD 500 18, ls 0.06em; "Save 20% or more on Energy Drinks" CD 600 36, lh 1.412, 444 wide; "Unlock Savings: Get 20% Or More Off Your Favorite Energy Drinks" CD 400 16, ls 0.06em.
- 32px below: white pill "Shop Now" CD 500 11.7, `#070606`, 134 × 40.

### 5.9 Subscribe (90, 4074)
- "Subscribe Us" CD 500 96, lh 1.19, ls 0.01em, `--green`; gap 72; 100 × 101 circle button with 1.54px border `rgba(0,0,0,.5)` holding `arrow-large.svg` (26 × 27), pointing up-right with no rotation.
- Rule at (96, 4211), 833 wide.
- `--lavender` block (1350, 4113, 95 × 81, radius 15), clipped by the right page edge.

### 5.10 Footer
- **Row** at (90, 4289, 1260 wide), vertically centred:
  - Two link columns, 193 wide each, gap 126. Titles CD 500 18 `--green`; links CD 500 16 `--grey-text`, gap 24, starting 31px under the title. All lh 1.412, ls 0.06em, capitalised.
    - "Help & Information": Pagination, Terms & Conditions, Accessories, Term Of Use
    - "About Us": Help Center, Address Store, Privacy Policy, Craftsandore
  - FAQ at x 931, 419 wide: "Maybe your question have been answered, check this out." CD 500 24, lh 1.412, ls 0.06em, `--green`. 32px below, three rows CD 500 18 `--grey-text` with a right arrow (`arrow-faq.svg`, 13 × 13.4, rotated 45° to point right), 16px spacing and thin dividers between rows: "What is RIDGED Soft ?" (ls 0.06em), "How can I get service from RIDGED Soft ?" (ls 0.03em), "What kind of service will I get" (ls 0.06em).
- **Rule** at (90, 4608), 1260 wide.
- **Bottom bar** (90, 4640, 1260 × 43), `space-between`, vertically centred:
  - Terms, Privacy, Cookies, Legal, Recalls: CD 500 16 `--green`, ls 0.06em, gap 16; every item except Terms has 10px padding.
  - "©2025 Copyright By Sansbro - RIDGED" CD 200 15 `--green`, ls 0.06em.
  - Facebook 30, Instagram 30, LinkedIn 26, TikTok 30, YouTube 34 (px), gap 24, top-aligned. The YouTube glyph sits inside its 34px box at `inset: 16.67% 8.33% 0.77% 8.33%`.

Three typos in the design are already corrected above ("mare", "Accecories", "RIDED"). Keep all other wording as written.

## 6. Behaviour (the design is static, so keep this restrained)

- Links and buttons are real `<a>` / `<button>` elements with hover and visible focus states, and `aria-label` on icon-only ones. Transitions 150–200ms. Respect `prefers-reduced-motion`.
- The scroll button scrolls to the review. Review arrows step through a `reviews` array in `content/site.ts`; only one review is supplied, so do not invent more, and disable the arrows without changing how they look.
- Hearts toggle a pressed state. "Shop Now" increases the cart count. Keep this in local state only.
- Clicking a product thumbnail shows that image in the main slot.
- FAQ rows expand. No answers exist in the design, so use the text "Answer to be added".
- The subscribe arrow reveals an email field with validation. Do not connect it to a service; leave a clear `TODO`.
- No checkout, payments, login, analytics or backend.

## 7. Responsive (not in the design)

The Figma file only covers 1440px. Keep the same style and order, and adapt:
- **1024–1439:** scale spacing and type with `clamp()`; keep the two-column layouts.
- **768–1023:** 40px side margins; stack benefits, intro and product into one column where they get cramped.
- **Under 768:** 20px side margins; nav links move into an accessible menu button; one column; h1 about 30px, price about 64px, "Subscribe Us" about 52px; outline words scaled to the viewport; promo cans sit under the text; tap targets at least 44px.

## 8. Credit

The design is "Ridged" by Rajan Maharjan, licensed CC BY 4.0, which requires credit. Create a `/credits` page with the title, author, link to the Figma Community page, link to https://creativecommons.org/licenses/by/4.0/ and a note that the design was adapted. Link it from `<head>` with `<link rel="license" href="/credits">`, and tell me it needs a visible link before launch.

## 9. Definition of done

1. Run the site and take a full-page screenshot at 1440px wide.
2. Compare it section by section with the coordinates here, and with the Figma render if you have it. Fix anything more than about 4px off, plus wrong line breaks, colours, stacking order or image crops.
3. Check 1024, 768 and 390px: no horizontal scroll, no overlapping text, no cut-off content.
4. No console errors, and lint, type check and production build all pass.
5. No `figma.com` asset URLs left in the source.
6. Report what you built, what still differs from the design and why. Do not claim a match you have not checked.
