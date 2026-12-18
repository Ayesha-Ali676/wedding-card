---
description: Project rules and design specifications for the Aftab & Saba animated wedding invitation website.
---

# Wedding Invitation Project Rules

## 1. Couple Details
- **Groom:** Mohammad Aftab Iftikhar, son of Mr. Iftikhar
- **Bride:** Saba Shakeel, daughter of Mr. Shakeel

## 2. Events & Timezone
- **Timezone:** `Asia/Karachi` (`UTC+05:00`)
- **Mehndi:** Friday, 25 December 2026
- **Barat:** Saturday, 26 December 2026
- **Walima:** Sunday, 27 December 2026

## 3. Aesthetic & Visual Direction
- **Mood Reference:** Deep burgundy palette, vintage toile background, torn-paper cards, wax seals, envelopes, tassels, and elegant script typography.
- **Originality:** Draw inspiration from the mood, but create a 100% original design.
- **South Asian & Lighting Details:** Layer warm golden wedding lighting and bespoke South Asian motifs — marigold strings (genda phool), glowing lanterns (fanoos), diyas, paisley (kairi), mehndi patterns, and Mughal arches.

## 4. Technical Stack
- **Framework:** React + Vite
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion

## 5. Content & Localization Rules
- **Language:** All website copy must be in **English**.
- **Single Exception:** The **Bismillah** in Arabic (`بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ`), accompanied by its English translation directly below it.
- **Centralized Config (`src/config.js`):** All text, times, venues, map links, itinerary items, dress-code suggestions, audio path/settings, and phone/WhatsApp numbers MUST live in `src/config.js`.
- **Placeholders Only:** Use clear placeholders such as `[VENUE]`, `[TIME]`, `[MAP_LINK]`, `[PHONE]`, `[WHATSAPP_PHONE]`, etc. **Never invent** real or fake times, venues, addresses, map links, or phone numbers.

## 6. Screen Order & Required Features
Every screen fills the viewport (`100dvh`), respects safe areas, and never scrolls sideways:
1. **Envelope Screen:** Interactive burgundy envelope with vintage toile lining, silk tassel, and `A & S` wax seal. On tap: wax seal cracks, flap opens in 3D, card rises, petals burst, and background music starts on the same tap (with a persistent mute/unmute toggle).
2. **Bismillah Screen (Dedicated):** Bismillah in Arabic with its English translation directly below, followed by the blessing line.
3. **Couple & Parents Screen (Dedicated):** Separate full-screen formal reveal of Mohammad Aftab Iftikhar (son of Mr. Iftikhar) and Saba Shakeel (daughter of Mr. Shakeel).
4. **Countdown & December 2026 Calendar:** Live countdown in `Asia/Karachi` (`UTC+05:00`) and a December 2026 calendar highlighting 25, 26, and 27 December.
5. **Mehndi Screen (Full-Screen):** Friday, 25 December 2026 — dedicated full-screen section with `[TIME]`, `[VENUE]`, `[MAP_LINK]`, and dress-code color suggestion.
6. **Barat Screen (Full-Screen):** Saturday, 26 December 2026 — dedicated full-screen section with `[TIME]`, `[VENUE]`, `[MAP_LINK]`, and dress-code color suggestion.
7. **Walima Screen (Full-Screen):** Sunday, 27 December 2026 — dedicated full-screen section with `[TIME]`, `[VENUE]`, `[MAP_LINK]`, and dress-code color suggestion.
8. **Itinerary, Dress-Code Guide & WhatsApp RSVP:** Wedding weekend itinerary, dress-code color palette suggestions per event, WhatsApp RSVP form (targeting `[WHATSAPP_PHONE]` in `src/config.js`), and family contacts (`[PHONE]`).

## 7. Asset & Decoration Rules
- All decorative artwork (toile patterns, torn-paper edges, wax seals, envelope, tassels, petals, marigold garlands, lanterns, diyas, paisley, mehndi flourishes, Mughal arches) must be **original SVG/CSS** or **generated original images**.
- **Never** download images from Pinterest or copy/scrape Canva assets.

## 8. Layout, Viewport & Responsive Rules
- **Mobile-first** design and implementation.
- Every screen/section fills the viewport using `100dvh` (`min-h-[100dvh]`).
- Respect device safe areas (`env(safe-area-inset-top)`, `env(safe-area-inset-bottom)`, `env(safe-area-inset-left)`, `env(safe-area-inset-right)`).
- **Zero horizontal overflow:** The page must never scroll sideways at any viewport width.

## 9. Animation, Audio & Accessibility Rules
- Animate only GPU-composited properties (`transform` and `opacity`) wherever possible (including 3D envelope flap `rotateX`, card rise `translateY`, seal crack, and petal burst).
- Strictly respect `prefers-reduced-motion` (disable or simplify motion animations while preserving full visual clarity and interactivity).
- Start background music only on the user's envelope-open tap, and provide a clear, accessible persistent mute/unmute button.

## 10. Step-by-Step Verification Workflow
- **Do not build everything at once.** Execute **only** the single step requested by the user (Steps 1 through 8, one by one).
- After **each** step:
  1. Run the development server.
  2. Test the live site in the browser across four viewport widths: **`360px`**, **`390px`**, **`768px`**, and **`1440px`**.
  3. Verify layout, safe areas, zero horizontal scroll, animations, and responsiveness.
  4. Present screenshots from those viewports to the user and **wait** for the next step instruction before proceeding.
