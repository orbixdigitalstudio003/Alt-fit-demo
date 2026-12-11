# Kolkata Gym ₹10,000 Website Template (Demo-First Agency Kit)

This folder is a **general, reusable gym website template** built around `21st.dev` dark UI patterns, **Primary / Secondary / Complementary 3-color palettes**, **3 curated eye-catching font pairings**, and **toggleable animations**.

## Files Included
- [`index.html`](index.html) — Full 1-page layout (Hero + Digital Club Pass, About Us, 3-Step Trial Journey, Bento Programs Grid, Coaches, Membership Plans, Reviews + Instagram Banner, FAQ Accordion, WhatsApp Trial Form, Location & Timings, Footer, Floating WhatsApp Button).
- [`selector.html`](selector.html) + [`selector.js`](selector.js) — **Client Style Picker** you can send directly to a gym owner so they can choose their **3-Color Palette**, **Font Style**, and **Animation Feel**, see a live Desktop/Mobile preview of their own gym website, and WhatsApp their exact choices back to you.
- [`styles.css`](styles.css) — Responsive styles with 4 three-color themes, 3 font presets, and 3 animation modes.
- [`config.js`](config.js) — Single client configuration file (`demoMode`, `agencyName`, `agencyWhatsappNumber`, `theme`, `fontPreset`, `animations`, `showExactPrices`, `heroImageUrl`, plans, coaches, reviews, FAQs).
- [`gyms-data.js`](gyms-data.js) — Pre-loaded data for all **25 Kolkata gyms** from `kolkata_gyms_no_website.csv`.
- [`app.js`](app.js) — Dynamic hydration, Demo Builder bar, scroll reveals, 3D pass tilt, bento spotlight hover, FAQ accordion, and WhatsApp lead builder.

---

## How to Send the Style Picker to a Client
1. Open `config.js` and add your own WhatsApp number in `agencyWhatsappNumber` (e.g., `"919830012345"`) and `agencyName`.
2. Host the `template/` folder for free (e.g., Netlify Drop / Vercel / Cloudflare Pages).
3. Send the client their personalized Style Picker link:
   `https://your-site.netlify.app/selector.html?gym=warrior-fit-shyambazar`
4. The gym owner picks their colors, font, and animations while watching the live preview update, then clicks **"Send My Style Choices on WhatsApp"**—sending you their exact selections in one tap.

---

## 1. 3-Color Palettes (Primary + Secondary + Complementary)
Each preset defines `--primary`, `--secondary`, and `--complementary` across hero gradients, ambient orbs, buttons, eyebrows, and cards:
- **`obsidian-gold`**: Primary `#D4AF37` (Brushed Gold) • Secondary `#F6E3A1` (Champagne) • Complementary `#6366F1` (Electric Indigo)
- **`carbon-amber`**: Primary `#F59E0B` (Volt Amber) • Secondary `#FB7185` (Sunset Coral) • Complementary `#22D3EE` (Ice Cyan)
- **`slate-emerald`**: Primary `#10B981` (Studio Emerald) • Secondary `#5EEAD4` (Mint Aqua) • Complementary `#FBBF24` (Warm Gold)
- **`iron-crimson`**: Primary `#EF4444` (Iron Crimson) • Secondary `#F97316` (Molten Orange) • Complementary `#38BDF8` (Steel Ice Blue)

## 2. Eye-Catching Font Pairings (`fontPreset` in `config.js`)
- **`kinetic`** *(default)*: `Syne` display + `Instrument Serif` italic accent + `Plus Jakarta Sans` body
- **`brutal-sport`**: `Bebas Neue` bold uppercase poster headlines + `DM Sans` body
- **`editorial-club`**: `Outfit` display + `Cormorant Garamond` italic accent + `Manrope` body

## 3. Optional Animations (`animations` in `config.js`)
- **`"rich"`** *(default)*: Staggered blur-fade scroll reveals, floating & 3D mouse-tilted Hero Club Pass, button light sheen, pulsing ambient orbs, bento spotlight, and marquee.
- **`"subtle"`**: Gentle scroll fades and marquee only.
- **`"off"`**: Completely static site (no motion). Respects `prefers-reduced-motion` automatically.

---

## How to Deliver to a Paying Client (₹10,000)
1. Copy the `template/` folder into a client folder (e.g., `deliverables/altfit-behala/`).
2. In `config.js`, set `demoMode: false` and `showExactPrices: true`.
3. Pick the buyer's preferred `theme`, `fontPreset`, and `animations` (`"rich"`, `"subtle"`, or `"off"`).
4. Add their real `heroImageUrl`, membership prices, coach names, and Google reviews, then deploy free on Netlify Drop, Vercel, or Cloudflare Pages.
