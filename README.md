# Kalpana Ladies Tailor — website

A complete, animated one-page site for Kalpana Ladies Tailor, built in a
**multicolour "colour-wheel studio"** theme — magenta, coral, amber, teal and violet over a
warm plum ink. No build step, no frameworks, no internet needed — just open `index.html`.

```
site/
├── index.html          ← all the content lives here
├── css/styles.css      ← theme, layout and every animation
├── js/design.js        ← blouse cards: images, prices, WhatsApp per card
├── js/design-i18n.js   ← extra Hindi/Marathi/Gujarati strings for that page
├── js/cursor.js        ← scissors + pin-cushion cursor (shared by both pages)
├── js/main.js          ← scroll effects, carousel, lightbox, form
├── design.html         ← the blouse builder page (linked from "Start Your Own Piece")
├── js/config.js        ← WhatsApp number + email (EDIT THIS FIRST)
├── js/i18n.js          ← ALL translations (edit text here)
├── js/lang.js          ← the language toggle logic
├── fonts/fonts.css     ← Cormorant Garamond, Jost + Great Vibes (embedded, self-hosted)
└── assets/*.jpg        ← hero, atelier and service photographs
```

---

## 1. How to view it

Double-click `index.html`, or serve the folder (recommended, so images and fonts load
reliably):

```bash
cd site
python3 -m http.server 8000
# then visit http://localhost:8000
```

---

## 2. What to edit (your 5 changes)

| You asked for | Where it is |
| --- | --- |
| **Name + logo → Kalpana Ladies Tailor** | Header logo + footer logo in `index.html` (`class="logo"`). The flower-and-arch mark is inline SVG — replace the `<svg class="logo__mark">` if you have your own logo. |
| **New intro line** | Hero `<h1>`: “Stitched with Soul, *Worn with Grace.*” and the paragraph `class="hero__sub"`. |
| **Multicolour theme** | All colours are CSS variables at the top of `css/styles.css` (`:root`). The rainbow lives in `--c-*` tokens; `--rainbow` builds every gradient strip. Change those and the whole site re-tints. |
| **Animation** | See section 4 below. |
| **Pricing filled in + Contact left empty** | See section 3 below. |

### Changing text quickly
Everything is plain text in `index.html`. Search for the sentence you want to change
(Ctrl/Cmd + F) and type over it. Sections are clearly commented, e.g.
`<!-- ============ SERVICES ============ -->`.

---

## 3. Pricing & Contact

### Pricing  → `<section id="pricing">`
Five cards, one per service, with your starting rates:

| Service | Rate | Card style |
| --- | --- | --- |
| Suits & Blouses | Starting from ₹ 600 | light |
| Bridal Lehenga | Starting from ₹ 1,500 | gradient, highlighted |
| Gowns | Starting from ₹ 1,200 | light |
| Sarees | Starting from ₹ 100 (fall binding only) | light |
| Alterations | Flat ₹ 100 | light |

Each price sits in `<div class="price-amt"><em>Starting from</em> ₹ 600</div>` — edit the
text directly to change a rate. To add a card, duplicate an `<article class="price-card">`
block. To highlight a card like the bridal one, add `price-card--feature` to its class.
The grid shows 5 across on desktop, 3 on tablet, 2 on small screens and 1 on mobile.

### The enquiry form → WhatsApp (free), with email fallback

The form needs **no backend, no API key and no monthly service**. On submit it composes a
tidy message and opens WhatsApp with it pre-filled; the visitor just taps send.

**Set it up (two lines):**

1. Open **`js/config.js`**.
2. Put your WhatsApp number in full international format, digits only:

```js
window.KLT_CONTACT = {
  whatsapp: '919876543210',          // 91 = India, then the 10-digit number
  email:    'hello@yourdomain.com',  // fallback address
  business: 'Kalpana Ladies Tailor'
};
```

That's it. The number is used in three places automatically: the form button, the WhatsApp
icon in the contact panel, and the WhatsApp icon in the footer.

**What the message looks like when it arrives:**

```
*New enquiry — Kalpana Ladies Tailor*

*Name:* Anjali Sharma
*Phone:* 98765 43210
*Email:* anjali@example.com
*Wanted:* Bridal Lehenga
*Preferred date:* 14 Feb 2027
*Budget:* 6000

*Notes:*
Magenta lehenga for my sister's wedding, need it by 10 Feb.
```

Only name and phone are mandatory; empty optional fields are left out of the message.
The message is written in whichever language the visitor has selected.

**If WhatsApp is not available** (desktop without WhatsApp, office network blocking
`wa.me`), the confirmation box offers *“Send the same details by email”*, which opens the
visitor's mail app with the same information pre-filled to the address in `config.js`.

**If the number is left unset**, the form shows a clear warning and offers the email
address instead — it never silently fails.

### The blouse builder page (`design.html`)

“Start Your Own Piece” in **Our Work** now opens a dedicated page with:

1. **A dropdown** — Katori Blouse, Katori Blouse without lining, Princess Cut
   Blouse, Padded Blouse.
2. **Animated cards** — choosing a style cross-fades in three option cards, each with a
   photo, description, starting price, delivery time and a “Book this style” button that
   opens WhatsApp with that exact style and price pre-filled.

To change a price, edit the `price:` number for that card in `js/design.js`
(`STYLES` at the top of the file). Card photos are in `assets/bl-*.jpg`.

### Services section

* **“Most booked”** is highlighted on the **Sarees & Blouses** card (to move it, add
  `class="svc svc--top"` plus a `<span class="svc__tag" data-i18n="price_tag2">` to a
  different card).
* The **Explore** line under each service is now decoration only — it animates on hover
  but is no longer a link.

### Other options
* **Email only:** point `whatsapp` at a dummy value and tell visitors to use the email
  link, or simply change the submit button's `data-i18n="f_send_wa"` text to “Send Enquiry”.
* **Proper email delivery (no mail app):** sign up free at Formspree and replace the
  `openWhatsApp()` call with a `fetch('https://formspree.io/f/YOUR_ID', …)`.

---

## 3b. Language toggle (English · हिन्दी · मराठी · ગુજરાતી)

A globe button sits in the header (next to "Book Appointment"), and there are four
language chips in the mobile menu.

| Language | Code | Fonts used |
| --- | --- | --- |
| English | `en` | Cormorant Garamond + Jost |
| हिन्दी | `hi` | Noto Serif Devanagari + Noto Sans Devanagari |
| मराठी | `mr` | Noto Serif Devanagari + Noto Sans Devanagari |
| ગુજરાતી | `gu` | Noto Serif Gujarati + Noto Sans Gujarati |

**How it works**
* Any element with `data-i18n="key"` gets its text swapped. 153 strings are wired up.
* All translations live in **`js/i18n.js`** — find the key, edit the string.
* Add a new translatable line by giving the element a key, e.g.
  `<p data-i18n="my_key">My text</p>`, then add `my_key: "..."` to each language object.
  Missing keys fall back to the English text automatically.
* The choice is saved in `localStorage` (`klt-lang`) and restored on the next visit.
  On a first visit the browser's language is used if it is one of the four.
* Switching sets `<html lang="…">`, which drives the Indic font stack plus typography
  tweaks (looser line-height, no wide letter-spacing, no uppercase) at the end of
  `css/styles.css`.
* Prices, phone numbers and the studio address stay as typed — they are not translated.

**Fonts:** the Devanagari and Gujarati faces are self-hosted in `fonts/fonts.css`
(weight 400 for body text, 600 for headings), so the site still works offline.

---

## 3c. The colour system

Everything is driven by two groups of variables at the top of `css/styles.css`:

```
--c-rose, --c-magenta, --c-orange, --c-yellow, --c-lime, --c-teal, --c-sky, --c-violet
--rainbow        the spectrum gradient used by buttons, strips, rings and dividers
--forest-*       ink/neutral family (now warm plum) used for text and surfaces
```

Cards, steps and avatars each pick their own colour by position
(`.svc:nth-child(n)`, `.price-card:nth-child(n)`, `.step:nth-child(n)`, `.testi__slide:nth-child(n)`).
Reorder the cards and the colours follow automatically.

To re-theme the whole site to one hue, just change the `--c-*` values.

---

## 4. Animations included

* Landing background: slow drifting bridal-atelier photograph, floating gold particles,
  ambient leaf shapes, grain overlay, pulsing gold ring, and a **rotating “hand-stitched”
  seal**.
* Hero copy fades up in sequence; the arch photo scales in.
* Sticky header that turns from transparent to frosted cream with a colour-shifting logo
  and nav; scroll-progress bar; active-section nav highlighting.
* Scroll reveals (fade, slide, zoom and **curtain-wipe** image masks) with automatic
  stagger inside grids.
* Animated statistics counters (12+ years / 4,800+ outfits / 100% hand-finished).
* Service cards lift on hover, tilt toward the cursor, icons rotate.
* Lookbook grid with hover captions and a **lightbox** on click.
* Process timeline with animated dotted connectors and a spinning conic-glow CTA card.
* Testimonials: auto-playing carousel, arrows, dots, swipe support (1 card mobile,
  3 cards desktop).
* Rainbow gradient text on the hero script line and section accents, a spectrum hero ring,
  a conic colour-wheel seal, gradient top/bottom rules on the ribbon strips and footer.
* Infinite marquee ribbons, mobile slide-in menu, back-to-top button.
* **Enquiry form → WhatsApp** — graceful open-in-new-tab with an email fallback and
  inline field validation.
* **Language toggle** — animated dropdown, keyboard accessible (Enter / arrows / Esc),
  and language chips inside the mobile drawer.
* **Scissors & pin-cushion cursor** — scissors follow the pointer by default (blade tip on
  the hotspot) and swap to a pin cushion with a springy pop whenever you hover something
  clickable. The scissors lean into the direction of travel and snip when you click.
* Full `prefers-reduced-motion` support — all motion is switched off for users who ask
  their device for less animation.

### The scissors / pin-cushion cursor
* Artwork: `assets/cursor-scissors.png` and `assets/cursor-pins.png` (cut out from the
  supplied illustration, with soft drop shadows).
* Behaviour: `js/main.js` → the "scissors & pin-cushion cursor" block. The `HOVER_SEL`
  list decides what swaps in the pin cushion.
* Sizes / offsets: `.cursor-art .sc` and `.cursor-art .pc` in `css/styles.css`.
* Fallback when JavaScript is off: the base64 PNG cursors in `--cur-scissors` / `--cur-pins`
  at the end of `css/styles.css`.
* To disable: delete that JS block and the `SCISSORS & PIN CUSHION CURSOR` CSS block.

Speed tweak: reveal timing lives in `.9s` values inside `css/styles.css` under
`REVEAL ANIMATIONS`, and the carousel auto-play interval is `6000` in `js/main.js`.

---

## 5. Replacing the photographs

Drop your own images into `assets/` and keep the same filenames (`hero.jpg`,
`atelier.jpg`, `service-lehenga.jpg`, …) — nothing else needs to change. Recommended: portrait crops
around 1000 × 1800 px for the hero and 620 × 1100 px for service tiles,
`object-fit: cover` handles the rest.

---

## 6. Browser support

Modern Chrome, Edge, Safari, Firefox (and iOS/Android). Uses native CSS
`clamp()`, grid, `clip-path` and `backdrop-filter`; no polyfills required.
