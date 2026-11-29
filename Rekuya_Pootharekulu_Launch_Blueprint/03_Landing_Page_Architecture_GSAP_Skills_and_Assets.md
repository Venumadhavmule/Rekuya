# Landing Page Blueprint, `greensock/gsap-skills` Setup & Business Asset Kit

This guide is your operational companion to the Master Antigravity Prompt (`02_Master_Antigravity_Prompt_Rekuya.md`). It covers:
1. How to install and activate the official **`greensock/gsap-skills`** in Antigravity.
2. Exact **GSAP Motion Choreography** for every section (and why each effect was chosen).
3. **Zero-Flicker / 60fps Engineering Guardrails**.
4. The exact **Business Details, Photography & Asset Checklist** to attach when running Antigravity.

---

## 1. Installing & Using `greensock/gsap-skills` in Antigravity

GreenSock maintains an official AI Agent Skills repository (`https://github.com/greensock/gsap-skills`) that teaches coding agents (including Google Antigravity) modern GSAP 3.13+ best practices, React lifecycle safety, and ScrollTrigger performance patterns.

### Step 1: Install the Skill for Antigravity
Run this command in your project root terminal before running the Master Prompt:

```bash
npx skills add https://github.com/greensock/gsap-skills --agent antigravity
```
*(Alternatively, `npx skills add https://github.com/greensock/gsap-skills` auto-detects Antigravity.)*

### Step 2: Install GSAP Packages in Your Next.js / React Project
> **Important Note:** Following Webflow's acquisition of GSAP, **all GSAP plugins** (including previously Club-only plugins like `SplitText`, `ScrollSmoother`, `MorphSVGPlugin`, `DrawSVGPlugin`, `Flip`, and `CustomEase`) are **100% free for commercial use** via standard npm—no paid token or `.npmrc` setup is required.

```bash
npm install gsap @gsap/react lucide-react
```

### Step 3: Which of the 8 `gsap-skills` Modules Matter Most Here?
When Antigravity has `gsap-skills` installed, it automatically pulls the right skill guidelines:
1. **`gsap-core`**: Enforces transform aliases (`x`, `y`, `scale`, `rotation`) and `autoAlpha` instead of layout-thrashing CSS properties.
2. **`gsap-timeline`**: Enforces a single master timeline with labeled positions (`"act1"`, `"act2"`, etc.) for the 6-act Pootharekulu crafting sequence rather than brittle chained `delay` values.
3. **`gsap-scrolltrigger`**: Enforces `pin: true`, `scrub: 1.1`, `anticipatePin: 1`, `ignoreMobileResize: true`, and `ScrollTrigger.refresh()` after fonts/images settle.
4. **`gsap-plugins`**: Properly registers `ScrollTrigger`, `SplitText`, `Flip`, `ScrollToPlugin`, and `CustomEase` once at app level.
5. **`gsap-react`**: Enforces `@gsap/react`'s `useGSAP({ scope: containerRef })` hook for React 19 / Next.js SSR safety and zero memory leaks on hot reload.
6. **`gsap-performance`**: Enforces `force3D: true`, `gsap.quickTo()` for magnetic hover CTAs, and minimal `will-change` usage.
7. **`gsap-utils`**: Uses `gsap.utils.toArray()` and `gsap.utils.mapRange()` for staggered nut/jaggery particle physics and parallax depth.

### Canonical `lib/gsap.ts` Setup (Reference Pattern)
```ts
"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { CustomEase } from "gsap/CustomEase";

if (typeof window !== "undefined") {
  gsap.registerPlugin(
    ScrollTrigger,
    SplitText,
    Flip,
    ScrollToPlugin,
    CustomEase
  );

  // Prevent mobile browser address-bar resize from causing ScrollTrigger jumps
  ScrollTrigger.config({
    ignoreMobileResize: true,
    autoRefreshEvents: "visibilitychange,DOMContentLoaded,load",
  });

  // Luxury silk ease curve for heritage transitions
  CustomEase.create("silkEase", "M0,0 C0.22,1 0.36,1 1,1");
}

export { gsap, ScrollTrigger, SplitText, Flip, ScrollToPlugin, CustomEase };
```

---

## 2. Section-by-Section Landing Page Map & GSAP Choreography

| Section | Business Purpose | Exact GSAP Plugin & Effect | Ease / Scrub Spec | Mobile & Reduced-Motion Behavior |
| :--- | :--- | :--- | :--- | :--- |
| **0. Header** | Brand anchor + quick cart/WhatsApp access | `ScrollTrigger` class/background morph on `scroll > 40px` | `0.3s power2.out` | Compact bar + Sticky Bottom CTA Bar |
| **1. Hero** | Instant appetite + GI-tag authority + primary click | `SplitText` masked line reveal + subtle hero platter scroll parallax + `gsap.quickTo()` magnetic primary CTA | `power4.out`, `stagger: 0.08` | Magnetic hover disabled on touch (`matchMedia`); instant reveal |
| **2. The Craft Sequence (Signature 2nd Scroll)** | Proves authenticity & hand-craftsmanship; turns viewers into buyers | Single pinned `gsap.timeline` + `ScrollTrigger` (`pin: true`, `scrub: 1.1`, `anticipatePin: 1`) choreographing 6 acts: Heated Kunda -> Batter Wipe -> Sheet Peel -> Ghee & Nut Sprinkle -> 2nd Sheet -> Fold/Roll -> Slide into 1-Slot-Left Branded Box | `scrub: 1.1`, `silkEase`, labeled acts `"kunda"`, `"peel"`, `"fill"`, `"layer"`, `"roll"`, `"box"` | Vertical split stage on mobile (`100svh`); converts to clickable 6-step storyboard if `prefers-reduced-motion: reduce` |
| **3. Trust Bar** | Kills purity & transit fear immediately | `ScrollTrigger.batch()` subtle upward stagger (`y: 24 -> 0`, `autoAlpha: 0 -> 1`) | `0.6s power3.out`, `stagger: 0.1` | 2x2 clean grid |
| **4. 12-Variant Showcase** | Showcases full catalog with flavor-driven emotional color shifts | `Flip` smooth grid reflow when switching category tabs (`All / Heritage / Royal / Fusion`) + CSS variable tinting (`--variant-accent`) | `0.5s power2.inOut` | Horizontal scrollable filter pills + 1-col or 2-col crisp cards |
| **5. Royal 20-Pc Gift Box** | High-AOV upsell & wedding/corporate anchor | Subtle `clipPath` luxury frame reveal + shimmer sweep on CTA | `0.8s silkEase` | Stacked luxury card with 1-tap WhatsApp quote |
| **6. Break-Proof Packaging** | Eliminates #1 online mithai objection (crumbling) | Scroll-triggered 3-layer exploded card stack separating smoothly into 3 protective tiers | `scrub: 0.6` or triggered stagger | Clean numbered vertical stack |
| **7. Artisan Story** | Emotional warmth & fair-trade credibility | Parallax photo frame (`yPercent: -8` to `+8`) + animated number counters (`400+`, `100%`, `0%`, `24h`) | `1.4s power2.out` (once) | Static crisp image + counters |
| **8. Reviews** | Social proof from metro & gifting buyers | `ScrollTrigger.batch()` staggered card entrance | `0.6s power3.out` | Swipeable horizontal carousel on mobile |
| **9. FAQ Accordion** | Resolves shelf-life, Kova freshness, and export questions | Smooth GSAP `height: "auto"` + `autoAlpha` accordion tween | `0.35s power2.inOut` | Touch-friendly full-width rows |
| **10. Final CTA & Footer** | Captures bottom-of-page high-intent buyers | Subtle scale-in reveal + magnetic CTA | `0.7s silkEase` | Full-width thumb-friendly buttons |

---

## 3. Zero-Flicker & 60fps QA Checklist (Run After Antigravity Builds)

1. **No FOUC (Flash of Unstyled Content):** Check that the hero headline and craft layers do not flash visibly for 1 frame before animating in.
2. **No Mobile Pinning Jump:** Test on Chrome DevTools iPhone 14/15 viewport—ensure pinned Section 2 uses `100svh` and `ignoreMobileResize: true`.
3. **No Layout Thrashing:** Open Chrome Performance tab during scroll—confirm zero "Layout Shift" bars and only green Composite layers firing during the 6-act Pootharekulu sequence.
4. **Font-Ready Refresh:** Ensure `document.fonts.ready.then(() => ScrollTrigger.refresh())` runs so `SplitText` never measures fallback system fonts.
5. **Cleanup Verification:** Navigate or hot-reload in dev mode—confirm no duplicate ScrollTrigger pin-spacers appear (guaranteed by `useGSAP()`).

---

## 4. Business Assets & Details to Attach When Running Antigravity

To make the generated site immediately launch-ready (zero placeholders), prepare and attach the following alongside `02_Master_Antigravity_Prompt_Rekuya.md`:

### A. Business & Operations Details (Fill In & Paste at Bottom of Prompt)
* **Final Brand Name:** *(Default in prompt: `REKUYA — House of Atreyapuram`)*
* **WhatsApp Business Number:** `+91-XXXXXXXXXX` (used for instant cart checkout & bulk/wedding/export quotes)
* **Support Email & Instagram Handle:** `hello@yourdomain.com` | `@yourhandle`
* **Dispatch Origin:** `Atreyapuram / Rajahmundry, Andhra Pradesh`
* **Free Shipping Threshold:** e.g., `Free Pan-India Shipping above ₹799` (Flat ₹69 below)
* **FSSAI Registration Number:** *(Add once your Basic/State FSSAI home-business license is issued—mandatory for Indian food D2C)*
* **Payment Gateway Plan:** Razorpay / Cashfree (for Phase 2 backend) + WhatsApp UPI Order confirmation (for Day-1 launch)

### B. Visual & Photography Shot List (What to Shoot in Rajahmundry / Atreyapuram)
When you visit your Rajahmundry & Atreyapuram makers to finalize supply deals, capture these **6 exact shots** on a clean phone/DSLR in natural side-window light (no harsh flash):
1. **Hero Platter Shot:** Your uploaded ornate brass platter image (`image_ad0d41.jpg`) — works great as an immediate visual reference; for production, shoot a high-res version on a dark walnut or warm stone tabletop so it blends seamlessly into the `#18120E` dark hero.
2. **The Inverted Kunda Shot (Vertical + Horizontal):** Close-up of a woman artisan's hands wiping rice batter over the heated clay pot and peeling a glowing translucent *reku* sheet.
3. **Molten Ghee & Dry Fruit Macro:** A brass spoon pouring golden cow ghee over a sheet dusted with jaggery and crushed pistachios/almonds.
4. **Cross-Section Crunch Shot:** One Poothareku gently broken in half showing the flaky layers and rich dry fruit / chocolate / gulkand filling inside.
5. **The Open Branded Box ("1 Slot Left"):** Top-down flat-lay of your actual custom rigid box holding 9 wrapped/unwrapped rolls with 1 open slot—this makes Act 6 of the scroll animation feel hyper-real.
6. **Packaging Proof Shot:** A clean photo of the molded cavity tray + outer cushioned shipper to put in Section 6 (instantly kills breakage fear).

### C. Operational Tip for Your First Rajahmundry Supplier Deal
* Negotiate **two separate SKUs** with your Atreyapuram/Rajahmundry maker:
  1. **Standard Fresh Batch** (for daily D2C orders—packed in your custom branded rigid boxes).
  2. **Export-Grade Moisture-Sealed Batch** (double-sealed food-grade liners + desiccant-safe outer barrier for 25-day international transit to US/UK/UAE).
* Always keep **Kova / Khoya Pootharekulu** tagged as **Express Air Delivery Only (7–10 day shelf life)** so customers in distant pin codes never receive stale milk solids.
