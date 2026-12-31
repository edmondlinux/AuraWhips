# Home page motion plan

## What we looked at

| Site | What it does well | What we take from it |
|---|---|---|
| [Spylt](https://tubikstudio.com/blog/spylt-case-study/), caffeinated milk | Every scroll is one beat of a story. GSAP ties headlines and sections to the scroll. Effects are kept light on phones. | One idea per section, motion that follows the hand |
| [More Nutrition](https://www.awwwards.com/more-nutrition-you-deserve-more.html), iced matcha | Tight palette, the product feels tangible, GSAP with Lenis smooth scrolling | The can is the main character; smooth scrolling on desktop |
| [La Revoltosa](https://www.awwwards.com/la-revoltosa-rebooting-a-70-year-old-spanish-soda-brand-for-the-scroll-generation.html), soda | Chapters, huge type behind the bottle. Warns that heavy 3D struggles on phones. | Big outline words that move; no heavy 3D |
| [Zooom](https://contra.com/p/cAoYvc2Y-zooom-kombucha-brand-website), kombucha | Layers at different speeds, 5 to 7 moving layers at most, transform and opacity only | Depth from a few layers; the same performance limits |

## The idea

**The can travels with you.** It leaves the hero, swings past the review and lands in
the empty middle of the green benefits panel. As it leaves, the word RIDGED behind it
is revealed in full. Everything else is quieter so this moment stands out.

## Section by section

| Section | Motion |
|---|---|
| Header | Slides away scrolling down, returns scrolling up |
| Hero | Opening sequence: letters rise, can lifts in, lime block and stars pop. Can and layers lean towards the mouse. |
| Review | Rises in while the can passes on the right |
| Benefits | Panel grows into place, can lands, photos drift inside their frames |
| Intro | Words fill in as you scroll; the numbers count up |
| Product | RIDGED and DRINK slide in opposite directions; the can stack settles upright |
| Quality strip | Lines rise in sequence |
| Promo | Cans swing in and drift faster than the banner |
| Subscribe | Letters rise, the rule draws itself, the round button pulls towards the mouse |
| Phones and tablets | The can leaves over the right edge, passes the review off screen, and lands standing on the green panel |
| 3D can | Loads after the opening, turns once to say hello, then spins and tips with the scroll and leans towards the mouse |
| Buying | A small can flies into the cart, and the count bumps |

## Rules

1. With no scrolling, the page looks exactly like the Figma design.
2. Only `transform` and `opacity` move. The one exception is the fade on the hero can.
3. Phones and tablets get the reveals and light parallax and their own can route. They keep their native scrolling.
4. With "reduce motion" on, or JavaScript off, everything is simply visible.
5. Nothing loops forever, so nothing needs a pause button.
6. Text is never covered long enough to stop someone reading it.

## Where it lives

- `components/HomeMotion.tsx`: all scroll motion. Sections only carry `data-*` markers.
- `lib/flyToCart.ts`: the can that flies to the cart.
- To switch all scroll motion off, remove `<HomeMotion>` from `app/page.tsx` and the
  `[data-intro]` rule from `app/globals.css`.

## The 3D can

- The model is code, in `lib/canScene.ts`. Its outline and lighting were matched to the design's photo.
- The label is one flat image, `public/images/can-label.webp`, exported from `design/can-label.html`. Replace that image to change the can.
- `public/images/can.webp` and `can-small.webp` are stills of the same model. Export them again when the label changes, or the still and the 3D can will not match.
- The still image is used for reduced motion, data saver, no JavaScript and devices without 3D.
