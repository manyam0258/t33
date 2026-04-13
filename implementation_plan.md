# T33 Enterprises LLP — Website Build Plan (Static)

## Goal
Build a premium, dark-themed luxury static website for T33 Enterprises LLP. No CMS, no external API integrations. All content hardcoded. CMS and services to be added later.

## Simplified Tech Stack
- **Framework**: Next.js 14 (App Router, TypeScript)
- **Styling**: Tailwind CSS v3.4 + CSS Custom Properties
- **Animation**: GSAP 3.12 + ScrollTrigger + Lenis smooth scroll
- **Forms**: React Hook Form + Zod (UI only, mailto fallback)
- **Icons**: Lucide React
- **Fonts**: Cormorant Garamond + DM Sans + JetBrains Mono

## Removed from scope (for later)
- ~~Sanity CMS~~ → hardcoded data
- ~~Mapbox~~ → static map image/Google Maps embed
- ~~Nodemailer/SMTP~~ → mailto link
- ~~Telegram Bot~~ → later
- ~~Upstash rate limiting~~ → later
- ~~Sanity schemas~~ → later

## Build Order
1. Scaffold Next.js + install deps + configure Tailwind
2. Design system (globals.css, tokens, animations.css)
3. Layout components (Navbar, Footer, Cursor, Curtain)
4. Home page (8 sections)
5. About page
6. Partners page (static data, client-side filtering)
7. Portfolio page (static data)
8. Contact page (form UI)
9. News/Insights page (static data)
10. Polish, responsive, verification
