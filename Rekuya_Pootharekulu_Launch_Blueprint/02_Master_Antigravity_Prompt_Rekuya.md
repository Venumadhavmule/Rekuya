# Master Antigravity Execution Prompt — REKUYA (House of Atreyapuram)

> **How to Use This Prompt:**  
> 1. First, install the official GreenSock GSAP AI skills into Antigravity (see `03_Landing_Page_Architecture_GSAP_Skills_and_Assets.md`).  
> 2. Attach your product images (including your brass-platter hero image) and any brand details you want overridden.  
> 3. Copy everything below the divider line and paste it directly into Antigravity.

---

```markdown
# ROLE & OBJECTIVE
You are a Principal Creative Technologist, Award-Winning Luxury E-Commerce Designer (Awwwards Site of the Day caliber), and GSAP Motion Architect.

Build the complete, production-ready, pixel-perfect, zero-glitch landing page and interactive D2C storefront for **REKUYA — House of Atreyapuram**, a luxury artisanal Indian heritage brand delivering GI-tagged Atreyapuram Pootharekulu handcrafted by master women artisans in Atreyapuram & Rajahmundry, Andhra Pradesh, with Pan-India and Worldwide Export shipping.

**Non-Negotiable Quality Bar:**
- **Zero generic AI aesthetics:** No neon purple gradients, no default SaaS grids, no cheap clipart, no cluttered badges. Every pixel must feel like an editorial fusion of **Aesop's restraint, Apple's scroll-choreography, and Royal Andhra Heritage Craft**.
- **Zero flicker, zero layout shift (CLS = 0), locked 60fps:** All motion must be built strictly using **GSAP (`gsap` + `@gsap/react` + `ScrollTrigger` + `SplitText` + `Flip` + `CustomEase`)** following the official `greensock/gsap-skills` best practices (GPU-composited transforms only, `useGSAP()` with scoped refs and automatic cleanup, `gsap.matchMedia()` for responsive + reduced-motion safety, `ScrollTrigger.config({ ignoreMobileResize: true })`).
- **Conversion-Obsessed:** Every scroll moment must build visceral appetite, eliminate breakage/purity anxiety, and funnel effortlessly into high-yield CTAs (Quick Add to Box, Custom Box Builder, Slide-Over Cart Drawer, and Instant WhatsApp Bulk/Wedding/Export Concierge).

---

# TECH STACK & ENGINEERING STANDARDS
- **Framework:** Next.js (App Router) + React + TypeScript + Tailwind CSS (v4 or v3 with clean custom CSS variables).
- **Animation Engine:** `gsap` (latest — all plugins including `ScrollTrigger`, `SplitText`, `Flip`, `CustomEase`, `ScrollToPlugin` are free for commercial use) + `@gsap/react` (`useGSAP`).
- **Icons:** `lucide-react` (thin stroke `1.5px` for luxury restraint).
- **State Management:** Clean React Context for the interactive **Sweet Box Cart Drawer**, variant sweetener toggles (`Bellam` vs `Sugar`), active flavor theme preview, and **Bulk/Export WhatsApp Quote Modal**.
- **Anti-Flicker Rules:**
  1. Register GSAP plugins **once** in a client-side `lib/gsap.ts` module.
  2. Never animate `top`, `left`, `width`, `height`, `margin`, or `padding`. Animate ONLY `x`, `y`, `scale`, `rotation`, `clipPath`, and `autoAlpha` (`opacity` + `visibility`).
  3. Set initial hidden states via CSS (`opacity: 0; visibility: hidden;`) or `gsap.set()` inside `useGSAP()` before paint—never leave elements flashing visible before animating in (zero FOUC).
  4. Call `ScrollTrigger.refresh()` once `document.fonts.ready` resolves and critical hero images load.
  5. Use `100svh` for pinned sections to prevent mobile address-bar jitter.

---

# DESIGN SYSTEM: COLOR, THEME & TYPOGRAPHY

## 1. Core Brand Palette ("Heirloom Parchment & Molten Ghee")
Inspired by translucent rice-paper sheets, warm cow ghee, earthen *Kunda* terracotta, antique brass platters, and royal Godavari crimson/peacock accents:
- **Primary Canvas (Rice Sheet Parchment):** `#FAF6EE` (warm, tactile, never sterile `#FFFFFF`)
- **Elevated Surface (Cream Silk):** `#F3EBDC`
- **Dark Editorial Contrast (Heated Kunda Charcoal-Espresso):** `#18120E` (used for the Hero immersion, Craft Stage, and Footer)
- **Primary Ink (Deep Roasted Jaggery):** `#231710`
- **Muted Ink (Warm Cardamom Taupe):** `#6B584A`
- **Primary Accent (Molten Cow Ghee / Antique Brass):** `#C8922E` (hover: `#A8761F`)
- **Royal Heritage Accent (Atreyapuram Crimson):** `#8B1E24` (sparingly for GI-Tag seals, bestseller pills, and heritage warmth)
- **Secondary Jewel Accent (Godavari Peacock Teal):** `#0F4C5C` (sparingly for export/freshness indicators and contrast pairing)
- **Hairline Borders:** `rgba(35, 23, 16, 0.12)` on light surfaces; `rgba(250, 246, 238, 0.14)` on dark surfaces.
- **Subtle Paper Grain Overlay:** A 3% opacity inline SVG fractal-noise texture over parchment sections to evoke handmade rice sheets.

## 2. Typography (Google Fonts via `next/font/google`)
- **Display / Editorial Serif:** `Cormorant Garamond` (weights 400, 500, 600, italic 400/500) — tight tracking (`-0.02em`), dramatic contrast, regal heritage presence.
- **UI / Body Sans:** `Plus Jakarta Sans` (weights 400, 500, 600, 700) — crisp, modern legibility for pricing, ingredient specs, and buttons.
- **Micro-Labels / Heritage Stamps:** `JetBrains Mono` or uppercase `Plus Jakarta Sans` (`text-[11px] tracking-[0.22em] uppercase`) for GI-Tag coordinates (`16.8358° N, 81.7878° E • ATREYAPURAM`), batch timestamps, and step counters (`STEP 01 / 06`).

## 3. Dynamic 12-Variant Theme System
When the user hovers, selects, or inspects any of the **12 Pootharekulu variants** in the Flavor Showcase, smoothly transition CSS custom properties (`--variant-accent`, `--variant-tint`, `--variant-glow`) over `0.45s power2.out` so the spotlight card, ambient backdrop glow, and flavor badge dynamically reflect that exact variant's sensory identity:
1. **Sugar (Plain / Classic):** `#D49B38` (Ghee Gold) / `#FAF5EC`
2. **Bellam (Jaggery):** `#8C4A1C` (Organic Jaggery) / `#F5E6D3`
3. **Dry Fruit (Mixed Nuts):** `#8B1E24` (Royal Crimson) / `#F7E5E6`
4. **Kaju (Cashew):** `#B87D3B` (Toasted Ochre) / `#F6ECDF`
5. **Badam (Almond):** `#A86A3D` (Roasted Almond) / `#F4E7DC`
6. **Pista (Pistachio):** `#4E6E40` (Iranian Pistachio) / `#E8F0E4`
7. **Elachi & Saffron:** `#D96B27` (Kashmiri Kesar) / `#FDF0E2`
8. **Chocolate:** `#3D2218` (Dark Cacao) / `#ECE3DE`
9. **Oreo:** `#1F1D20` (Midnight Cookie) / `#EAE8EC`
10. **Boost / Horlicks:** `#A63A24` (Malt Terracotta) / `#F8E6E0`
11. **Gulkand (Rose Preserve):** `#9E3B4D` (Damask Rose) / `#F8E7EB`
12. **Kova / Khoya (Milk Solids):** `#B0822E` (Burnished Brass) / `#FBF4DC`

---

# SECTION-BY-SECTION ARCHITECTURE & PIXEL-PERFECT SPECS

## SECTION 0: Floating Glassmorphic Heritage Header
- Sticky top navigation (`h-20`, transitions smoothly on scroll from transparent over dark hero to frosted parchment `bg-[#FAF6EE]/90 backdrop-blur-md border-b`).
- **Left:** `REKUYA` serif wordmark + subtle `ATREYAPURAM • GI TAGGED` micro-subtitle.
- **Center Links:** `The Craft`, `12 Flavors`, `Gift Boxes`, `Our Artisans`, `Bulk & Export`.
- **Right:** Live `Cart Box` button with animated item count badge + `WhatsApp Bulk` pill.

## SECTION 1: Above-the-Fold Sensory Hero (`min-h-[100svh]`, Dark Kunda Canvas `#18120E`)
- **Layout:** Asymmetric editorial split on desktop (55% typography & conversion stack left; 45% dramatic hero visual stage right), cleanly stacked on mobile.
- **Eyebrow Badge:** Pulsing warm-gold dot + `GI-TAGGED CRAFT • MADE TO ORDER IN ATREYAPURAM, AP`.
- **Headline (`Cormorant Garamond`, fluid `clamp(2.8rem, 5.5vw, 5.2rem)`, `leading-[1.03]`):**
  *"The Melt-in-Your-Mouth Heritage of Atreyapuram, **Delivered Fresh.**"* (italic gold accent on *Delivered Fresh.*).
  *Animation:* `SplitText` masked line-by-line reveal on mount (`yPercent: 100` -> `0`, `stagger: 0.08`, `ease: "power4.out"`).
- **Subheadline:** *"Handcrafted paper-thin Jaya rice sheets folded by hand with 100% pure cow ghee, organic jaggery, and roasted dry fruits. Zero preservatives. Zero shortcuts."*
- **High-Yield CTA Cluster:**
  - **Primary CTA:** `Shop Fresh Pootharekulu` (solid molten gold `#C8922E` with subtle magnetic hover via `gsap.quickTo` and tactile shimmer sweep).
  - **Secondary CTA:** `Watch How It's Folded ↓` (smooth scrolls via `ScrollToPlugin` directly into Section 2).
- **Immediate Trust Micro-Line under CTA:** `Dispatched within 24 hrs • Break-proof 3-layer box • Pan-India & Worldwide Shipping`.
- **Right Visual Stage:** High-impact framed showcase of the golden Pootharekulu on the ornate brass platter (using the provided hero image with soft vignette lighting, subtle floating parallax on scroll, and two floating glassmorphic micro-tags: `100% Pure Cow Ghee` & `Zero Breakage Guarantee`).

## SECTION 2: THE SIGNATURE SCROLL-CHOREOGRAPHED CRAFT EXPERIENCE (Pinned `ScrollTrigger` Masterpiece)
**This is the crown jewel of the website.** A pinned `100svh` interactive stage (`bg-[#18120E]` transitioning warmly to `#241912`) scrubbed smoothly (`scrub: 1.1`) across ~500vh of scroll distance, showing the **exact real-world artisanal process of making a Pootharekulu from scratch and placing it into the final open slot of our branded gift box.**

Build a razor-sharp, multi-layered **SVG + CSS 3D + Canvas/Layered Visual Stage** (centered on desktop, upper-half on mobile) paired with synchronized editorial step copy, a vertical golden progress rail (`01` to `06`), and a live ingredient counter. Every element animates strictly via GPU transforms (`x`, `y`, `scale`, `rotateX/Y/Z`, `clipPath`, `autoAlpha`)—ZERO external heavy video lag, ZERO flicker.

**Exact 6-Act Scroll Timeline (Choreographed in One Master `gsap.timeline`):**
- **Act 1 (`0%–16%`) — Heating the Inverted Kunda & Spreading the Batter:**
  - An inverted earthen clay pot (*Kunda*) glows softly with warm ember heat waves underneath.
  - A delicate cotton cloth swipe arcs across the dome (`clipPath` reveal), leaving a silky, translucent white Jaya-rice batter film.
  - *Copy:* `01 / THE INVERTED KUNDA — Soaked Jaya rice batter wiped feather-thin over a wood-heated earthen pot.`
- **Act 2 (`16%–32%`) — Cooking & Peeling the Paper-Thin Sheet (Reku):**
  - The edges curl gently (`scale`/`rotateX` lift) for 5–10 seconds until translucent, then the wafer-thin *reku* sheet lifts cleanly off the pot and settles flat onto a clean brass/marble work surface.
  - *Copy:* `02 / SILK-THIN PEEL — Lifted by fingertips the exact second the edges turn translucent.`
- **Act 3 (`32%–50%`) — Brushing Molten Cow Ghee & Scattering Fillings:**
  - Golden drops and a glossy translucent sheen of **pure melted cow ghee** sweep across the flat sheet (`clipPath` + golden radial shimmer).
  - Crushed **organic bellam (jaggery) powder** and finely chopped **cashews, almonds, and pistachios** cascade onto the sheet in a staggered, weightless particle drop (`stagger: { amount: 0.3, from: "random" }`), settling cleanly inside the sheet bounds.
  - *Copy:* `03 / GHEE, BELLAM & NUTS — Generous pure cow ghee brushed warm, dusted with unrefined jaggery and roasted dry fruits.`
- **Act 4 (`50%–65%`) — Adding the Second Inner Sheet & Double Layering:**
  - A second translucent *reku* sheet glides in from above and rests softly over the filling, followed by a second light kiss of golden ghee and crushed nuts for signature flaky crunch.
  - *Copy:* `04 / DOUBLE-LAYERED RICHNESS — A second paper-thin sheet seals in the aroma and builds the signature melt-in-the-mouth crunch.`
- **Act 5 (`65%–82%`) — The Artisan Fold & Tight Cylinder Roll:**
  - First, the left and right edges tuck inward smoothly (`scaleX` / `rotateY` fold simulation) so zero filling spills out.
  - Then, the layered parcel rolls tightly from bottom to top into a crisp, golden, nut-flecked cylindrical **Poothareku roll** (transitioning cleanly into the finished photorealistic/detailed roll visual).
  - *Copy:* `05 / HAND-FOLDED TO PERFECTION — Tucked at the edges, rolled tight by hand—never cracked, never machine-pressed.`
- **Act 6 (`82%–100%`) — Sliding Into the "1 Slot Left" Branded Gift Box:**
  - The camera zooms smoothly out (`scale: 0.85`) to reveal a **luxury open REKUYA keepsake gift box** resting on parchment, holding **9 neatly cushioned Pootharekulu rolls** with **exactly 1 empty golden slot remaining** (glowing softly).
  - Our freshly rolled Poothareku glides smoothly into that final open slot and locks snugly into place!
  - The embossed gold-foil `REKUYA — ATREYAPURAM` box lid glides partially/elegantly over or displays a crisp stamp seal (`BATCH FRESH • 10/10 COMPLETE`), revealing an immediate high-converting floating CTA: **`Claim This Fresh Box — From ₹349 →`**.

*(Reduced-Motion & Small-Screen Fallback: Via `gsap.matchMedia()`, if `prefers-reduced-motion: reduce`, unpin and render the 6 acts as a clean interactive stepper with clickable tabs `01`–`06`.)*

## SECTION 3: Trust & Authenticity Strip (Parchment `#FAF6EE`)
- Clean 4-column architectural grid separated by hairline vertical dividers (no noisy cartoon icons; crisp thin-line Lucide icons + serif titles):
  1. **GI-Tagged Craft:** Sourced straight from master women artisans of Atreyapuram, Konaseema, AP.
  2. **100% Pure Cow Ghee:** Rich aroma & authentic flavor. Strictly zero palm oil, zero vanaspati.
  3. **Zero Preservatives:** Folded fresh upon your order using Jaya rice, organic jaggery & roasted nuts.
  4. **Zero-Crumble Shield:** 3-layer cushioned tray packaging engineered for Pan-India & worldwide transit.

## SECTION 4: THE 12-FLAVOR INTERACTIVE SHOWCASE ("Our 12 Artisanal Creations")
- **Dynamic Ambient Wrapper:** Subtle radial aura behind the grid smoothly tints to the active/hovered variant's signature color (`--variant-accent`).
- **Category Filter Tabs (Animated with GSAP `Flip` or smooth underline indicator):**
  - `All 12 Varieties`
  - `Heritage Classics` (Sugar, Bellam)
  - `Royal Dry Fruit & Spice` (Dry Fruit, Kaju, Badam, Pista, Elachi & Saffron)
  - `Modern Artisan Fusion` (Chocolate, Oreo, Boost / Horlicks, Gulkand, Kova / Khoya)
- **All 12 Variants Must Be Included & Individually Highlighted:**
  1. Sugar Pootharekulu (Plain / Classic) — ₹329 / 10 Pcs
  2. Bellam Pootharekulu (Jaggery) — ₹349 / 10 Pcs *(Badge: Most Authentic)*
  3. Dry Fruit Pootharekulu — ₹499 / 10 Pcs *(Badge: #1 Bestseller | Toggle: Bellam / Sugar)*
  4. Kaju Pootharekulu — ₹449 / 10 Pcs *(Toggle: Bellam / Sugar)*
  5. Badam Pootharekulu — ₹469 / 10 Pcs *(Toggle: Bellam / Sugar)*
  6. Pista Pootharekulu — ₹529 / 10 Pcs *(Badge: Royal Pick | Toggle: Bellam / Sugar)*
  7. Elachi & Saffron Pootharekulu — ₹549 / 10 Pcs *(Badge: Festive Royal)*
  8. Chocolate Pootharekulu — ₹449 / 10 Pcs *(Badge: Kids & Gen-Z Favorite)*
  9. Oreo Pootharekulu — ₹449 / 10 Pcs *(Badge: Viral Crunch)*
  10. Boost / Horlicks Pootharekulu — ₹429 / 10 Pcs *(Badge: 90s Nostalgia)*
  11. Gulkand Pootharekulu — ₹479 / 10 Pcs *(Badge: Floral Cooling)*
  12. Kova / Khoya Pootharekulu — ₹499 / 10 Pcs *(Badge: Rich Milk Solids • 7–10 Day Freshness)*
- **Each Product Card Features:**
  - Variant-colored top hairline accent & subtle flavor swatch orb.
  - Crisp visual frame with hover zoom (`scale: 1.04`, GPU smooth) and flavor intensity tags (e.g., `Sweetness: Balanced • Crunch: High`).
  - Interactive `Bellam` / `Sugar` base toggle where applicable.
  - Pack size selector (`Pack of 10` | `Box of 20 — Save 10%`).
  - Instant `Add to Box — ₹XXX` button that triggers a tactile micro-bounce and increments the floating Cart Drawer.

## SECTION 5: Signature Gifting Spotlight — "The Royal Assorted Gift Box (20 Pcs)"
- High-contrast dark-gold luxury feature banner (`#18120E` with brass border accents).
- Showcases **The Royal Assorted Gift Box (20 Pcs — ₹899)** featuring Classic Jaggery, Royal Dry Fruit, Sugar Kaju, and Badam Pista (plus option to **"Customize Your 4 Flavors"** right inside the card).
- Highlights: Custom gold-foil name sleeves for weddings, corporate logo branding for Diwali/client gifting, and GST invoicing.
- Dual CTAs: `Order Gift Box — ₹899` + `Request Bulk / Wedding Quote (WhatsApp)`.

## SECTION 6: Break-Proof Packaging & Export Assurance ("Engineered for Delicate Layers")
- Directly crushes the #1 buyer fear (breakage during shipping).
- Interactive 3-layer exploded-view visual (animates smoothly on scroll reveal):
  - **Layer 1:** Individual food-grade butter-paper wrap (locks aroma & moisture out).
  - **Layer 2:** Precision-molded snug cavity tray (zero movement inside the box).
  - **Layer 3:** Rigid heirloom gift box + shock-absorbing corrugated shipper.
- Includes a clear **"20–25 Days Ambient Freshness"** badge + **"Never Refrigerate"** care tip + **"Pan-India (2–4 Days) & Worldwide Export (5–7 Days)"** strip.

## SECTION 7: Heritage & Women Artisans Story ("Centuries of Skill in Every Fold")
- Editorial magazine layout with scroll-linked subtle image parallax.
- Tells the authentic story of Atreyapuram's women artisans, Jaya rice batter, inverted *Kunda* mastery, and direct fair-trade partnerships in Rajahmundry & Atreyapuram (no middlemen, freshly folded to order).
- Animated stat counters (triggered once on scroll via `ScrollTrigger`): `400+` Years of Craft Heritage | `100%` Women-Artisan Handfolded | `0%` Preservatives or Palm Oil | `24 Hr` Farm-to-Box Dispatch.

## SECTION 8: Social Proof & Verified Reviews
- Clean, high-trust 3-column editorial review cards (including verified city tags: Bengaluru, Hyderabad, Mumbai, Dallas):
  - Priya R. (Bengaluru) — Break-proof delivery & unbeatable Dry Fruit Jaggery.
  - Karthik M. (Hyderabad) — 25 boxes for Diwali gifting, rich ghee aroma.
  - Ananya S. (Mumbai) — Gulkand & Chocolate fusion converted the entire office.
- Includes a **4.9 / 5.0 Verified Tasting Rating** summary header.

## SECTION 9: Smart Accordion FAQ & Care Guide
- Smooth GSAP height/opacity accordion answering all real buyer edge cases:
  1. How long do Pootharekulu stay fresh? (20–25 days airtight at room temp; 7–10 days for Kova/Khoya; never refrigerate.)
  2. Will they break during delivery? (3-layer break-proof shield + Zero-Crumble Replacement Guarantee.)
  3. Do you use pure cow ghee or dalda/palm oil? (100% pure desi cow ghee only.)
  4. Do you take bulk orders for weddings, corporate gifting, and international exports? (Yes, with custom sleeves & WhatsApp concierge.)
  5. Can I mix traditional and fusion flavors in one box? (Yes, via our Royal Assorted 20-Pc Box.)

## SECTION 10: Final Conversion Banner & Luxury Footer
- Dramatic closing banner: *"Craving the True Taste of Andhra?"* -> `Order Your Fresh Box Now` + `Chat on WhatsApp for Bulk Orders`.
- Clean footer with quick links, Atreyapuram origin coordinates, FSSAI placeholder, and shipping badges.

---

# INTERACTIVE DRAWERS & CONVERSION TOOLS (MUST BE FULLY FUNCTIONAL)
1. **Slide-Over Sweet Box Cart Drawer:**
   - Shows added variants, selected sweetener (`Bellam`/`Sugar`), quantity steppers (`-` / `+`), free Pan-India shipping progress bar (e.g., Free shipping above ₹799), optional **Personalized Gift Note** textarea, and dual checkout actions: `Proceed to Checkout` + `Order Instantly via WhatsApp` (auto-generates a clean itemized WhatsApp order summary).
2. **Bulk, Wedding & Export Quote Modal:**
   - Lets users pick Occasion (`Wedding Return Gifts`, `Corporate Diwali/Event`, `International Export`, `Family Celebration`), Quantity (`25`, `50`, `100`, `250+ Boxes`), Preferred Flavors, and City/Country -> opens pre-filled WhatsApp message.
3. **Sticky Mobile Bottom Bar (`md:hidden`):**
   - Appears smoothly after scrolling past the hero: displays starting price `Fresh from ₹329` + high-contrast `Shop Flavors` / `View Box (N)` CTA so thumb conversion is effortless.

---

# EXECUTION CHECKLIST BEFORE FINISHING
- Verify zero TypeScript errors and zero console hydration warnings.
- Verify `useGSAP` cleanup runs cleanly on unmount/route change (`revert()` handled automatically).
- Verify the Section 2 Craft ScrollTrigger timeline smoothly progresses through all 6 acts without clipping, overlapping text, or flickering on both 1440px desktop and 390px mobile viewports.
- Verify all 12 Pootharekulu variants are rendered, filterable, theme-reactive, and addable to the Cart Drawer.
```
