# T33 Enterprises LLP — Website Build Walkthrough

## What Was Built

A premium, dark-themed luxury website for T33 Enterprises LLP with **6 pages**, **full design system**, **GSAP animations**, and **custom cursor**.

## Tech Stack Used
- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4** with custom design tokens
- **GSAP 3.12** + ScrollTrigger (scroll-triggered animations)
- **Lucide React** icons
- **React Hook Form** (contact form UI)

---

## Pages Built

### 1. Home Page (`/`)
8 complete sections with GSAP animations:
- **Hero** — Full-viewport with cinematic image, animated text, dual CTAs, scroll indicator
- **Stats Bar** — Animated counters (12+ Years, 200+ Projects, 30+ Partners, 500+ Clients)
- **Philosophy** — 2-col layout with parallax image and pull quote
- **Categories** — 4-column grid with hover overlays (Furniture, Materials, Lighting, Hardware)
- **Partner Marquee** — Infinite horizontal scroll of partner names
- **Featured Project** — Glass-morphism overlay card on featured project image
- **News Preview** — 3-column article cards
- **Contact Teaser** — Full-width CTA section

![Home Page Hero](C:\Users\admin\.gemini\antigravity\brain\905a1056-ec0c-498c-bcda-273176f6f96d\screenshot_hero.png)

---

### 2. Partners Page (`/partners`)
- Client-side category filter bar (All / Furniture / Materials / Lighting / Hardware / Outdoor)
- 4-column responsive grid of partner cards
- "Official Partner" badge, origin, description

![Partners Page](C:\Users\admin\.gemini\antigravity\brain\905a1056-ec0c-498c-bcda-273176f6f96d\screenshot_partners.png)

---

### 3. Portfolio Page (`/portfolio`)
- Masonry-style grid with alternating wide/standard aspect ratios
- Project cards with hover overlays showing metadata and scope tags
- 6 static projects with realistic content

![Portfolio Page](C:\Users\admin\.gemini\antigravity\brain\905a1056-ec0c-498c-bcda-273176f6f96d\screenshot_portfolio.png)

---

### 4. Contact Page (`/contact`)
- 2-column layout: Contact info + Form
- Floating label inputs (DA Studios style)
- Form state management (idle → loading → success)
- Dark Google Maps embed

![Contact Page](C:\Users\admin\.gemini\antigravity\brain\905a1056-ec0c-498c-bcda-273176f6f96d\screenshot_contact.png)

---

### 5. About Page (`/about`)
- Split hero with image
- Editorial story section with blockquote
- T33 Difference 4-icon grid
- Presence/Map section with contact details

### 6. Insights Page (`/insights`)
- Featured article hero
- 3-column article grid with metadata

---

## Design System Implemented
- **Colors**: Full monochrome palette (black → white) + warm gold accent (#C9A96E)
- **Typography**: Cormorant Garamond (display) + DM Sans (body) + JetBrains Mono (labels)
- **Animations**: Scroll-triggered reveals, parallax, counter animations, card staggers, marquee
- **Custom Cursor**: Dot + ring following mouse, expanding on interactive elements
- **Glassmorphism**: Navbar and overlay cards with blur/saturation backdrop filter
- **Grain Texture**: SVG noise overlay for luxury feel

## Verification
- ✅ `npm run build` — All 6 pages compiled and generated as static content
- ✅ Visual verification — All pages render correctly with images, animations, and interactive elements
- ✅ Responsive layout — grid layouts adapt from 1-col (mobile) to 4-col (desktop)
- ✅ Navigation — Navbar with scroll behavior, active state highlighting, mobile menu

## Ready for Later Integration
- Sanity CMS (schemas in knowledge base, ready to implement)
- Email/Telegram form submission API
- Mapbox (currently using Google Maps embed)
- Analytics (GA4)
