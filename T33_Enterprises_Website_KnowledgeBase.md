# T33 ENTERPRISES LLP — COMPLETE WEBSITE DESIGN & DEVELOPMENT KNOWLEDGE BASE
### Version 1.0 | Full-Stack AI Build Prompt & Reference Architecture

---

> **PURPOSE OF THIS DOCUMENT**
> This is a 360° knowledge base intended to be fed directly to an AI developer, senior engineer, or creative team. It contains every design token, animation spec, component blueprint, API integration logic, copy guideline, and technical requirement needed to build the T33 Enterprises LLP website from zero to production — without any ambiguity.

---

## TABLE OF CONTENTS

1. Project Overview & Brand Identity
2. Tech Stack — Full Architecture
3. Design System (Tokens, Typography, Color, Spacing)
4. Animation & Motion System (GSAP + CSS)
5. Page Architecture & Component Blueprints
6. Content Structure & Copywriting Guidelines
7. Contact Form Logic — Email & Telegram Integration
8. Backend / API Layer
9. CMS Schema (Sanity.io)
10. SEO & Performance Requirements
11. Deployment & DevOps
12. File & Folder Structure
13. Environment Variables Reference
14. Complete Code Snippets & Implementation Examples

---

## SECTION 1 — PROJECT OVERVIEW & BRAND IDENTITY

### 1.1 Entity Details
```
Company Name  : T33 Enterprises LLP
Industry      : High-End Industrial Trade, Furniture, Interior Wholesale
Location      : Flat No. 101, Plot No. 113, 10 By Ista Homes, Jubilee Hills, Hyderabad — 500033
Phone         : [TO BE FILLED]
Email         : [TO BE FILLED]
Website Goal  : Lead generation + Portfolio showcase + Partner catalog
```

### 1.2 Dual Reference Sites
| Attribute         | italprogramplus.it (Structure) | da-studios.com (Aesthetic) |
|-------------------|--------------------------------|---------------------------|
| Navigation        | Category-based, deep menus     | Clean, sparse, 5-item max |
| Portfolio         | Filterable grid, rich metadata | Fullscreen card reveals   |
| Contact           | Standard inquiry form          | Minimalist floating labels|
| Motion            | Static / basic transitions     | Staggered reveals, parallax|
| Typography        | Functional                     | Editorial, oversized      |
| Brand Positioning | Industrial catalog             | Boutique architecture     |

### 1.3 Synthesized Brand Personality
- **Adjectives**: Refined. Precise. Authoritative. Minimalist. Aspirational.
- **Design Metaphor**: "A Milanese design showroom in digital form."
- **Tone of Voice**: Confident, sparse copy. Every word earns its place. No filler content.
- **Logo Usage**: Wordmark-first. The "T33" mark should use the accent color. Never use drop shadows on the logo.

---

## SECTION 2 — TECH STACK — FULL ARCHITECTURE

### 2.1 Primary Stack (Recommended — Full Custom)

```
Framework        : Next.js 14 (App Router, React Server Components)
Language         : TypeScript (strict mode)
Styling          : Tailwind CSS v3.4 + CSS Custom Properties
Animation        : GSAP 3.12 + ScrollTrigger Plugin + Lenis (smooth scroll)
3D / WebGL       : Three.js (optional hero element) or Spline
CMS              : Sanity.io v3 (Studio embedded at /studio)
Database         : Sanity hosted (no separate DB needed)
Image Handling   : Next/Image + Cloudinary (for partner/product images)
Form Handling    : React Hook Form + Zod validation
Email Service    : Nodemailer via SMTP (Gmail/SendGrid/Resend)
Telegram         : Telegram Bot API (HTTP POST to bot)
Fonts            : Google Fonts / Fontshare (self-hosted for performance)
Maps             : Mapbox GL JS (dark custom style)
Icons            : Lucide React (minimal set)
Deployment       : Vercel (preferred) or Netlify
Analytics        : Vercel Analytics + Google Analytics 4
```

### 2.2 Alternative Stack (Low-Code / Rapid Build)
```
Builder          : Webflow
CMS              : Webflow CMS (Collections)
Animations       : Webflow Interactions + GSAP via custom code embed
Forms            : Webflow Forms → Zapier → Email + Telegram
Maps             : Mapbox embed
```
> ⚠️ **Recommendation**: Use the Next.js stack for full control over animations, SEO, and custom integrations. Webflow is faster to launch but limits animation fidelity.

### 2.3 Architecture Diagram

```
[Browser]
    │
    ├── Next.js App (Vercel Edge)
    │       ├── /app/page.tsx           → Home
    │       ├── /app/about/page.tsx     → About Us
    │       ├── /app/partners/page.tsx  → Strategic Partners
    │       ├── /app/portfolio/page.tsx → Portfolio / Projects
    │       ├── /app/news/page.tsx      → News / Insights
    │       ├── /app/contact/page.tsx   → Contact
    │       └── /app/api/
    │               ├── /contact/route.ts  → Email + Telegram trigger
    │               └── /revalidate/route.ts → Sanity webhook
    │
    ├── Sanity Studio (/studio)
    │       ├── Partners schema
    │       ├── Projects schema
    │       ├── News schema
    │       └── Site Settings schema
    │
    └── External Services
            ├── SMTP/Resend (Email delivery)
            ├── Telegram Bot API
            ├── Cloudinary (Media CDN)
            └── Mapbox (Map tile)
```

---

## SECTION 3 — DESIGN SYSTEM

### 3.1 Color Palette
```css
:root {
  /* Base Monochrome */
  --color-black         : #0A0A0A;  /* Near-black. Use for body bg */
  --color-void          : #111111;  /* Card backgrounds */
  --color-charcoal      : #1C1C1C;  /* Section dividers */
  --color-iron          : #2E2E2E;  /* Borders, inactive states */
  --color-ash           : #5A5A5A;  /* Muted text, placeholders */
  --color-silver        : #A8A8A8;  /* Secondary body text */
  --color-smoke         : #E0E0E0;  /* Body text on dark bg */
  --color-white         : #F5F5F0;  /* Headings, pure white elements */

  /* Accent — Metallic Warm Gold */
  --color-accent        : #C9A96E;  /* Primary CTA, hover underlines, logo accent */
  --color-accent-dark   : #A07A42;  /* Pressed states */
  --color-accent-glow   : rgba(201,169,110,0.15); /* Glow/halo effects */

  /* Utility */
  --color-error         : #E05C5C;
  --color-success       : #5CE0A0;
  --color-overlay       : rgba(10,10,10,0.72); /* Image overlays */
}
```

### 3.2 Typography System
```css
/* Font Loading — Add to <head> or use next/font */
/* Option A: Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300&family=DM+Sans:wght@300;400;500&display=swap');

/* Option B: Fontshare (Higher quality, self-hosted) */
/* Clash Display + Satoshi */

:root {
  /* Display / Hero — Serif with editorial elegance */
  --font-display  : 'Cormorant Garamond', 'Playfair Display', serif;
  /* Body / UI — Geometric sans for clarity */
  --font-body     : 'DM Sans', 'Satoshi', sans-serif;
  /* Mono — For labels, tags, numbers */
  --font-mono     : 'JetBrains Mono', 'Fira Code', monospace;
}

/* Type Scale (fluid using clamp) */
:root {
  --text-hero     : clamp(3.5rem, 8vw, 9rem);     /* 56–144px */
  --text-h1       : clamp(2.5rem, 5vw, 6rem);      /* 40–96px */
  --text-h2       : clamp(1.875rem, 3.5vw, 3.5rem);/* 30–56px */
  --text-h3       : clamp(1.25rem, 2vw, 2rem);     /* 20–32px */
  --text-h4       : clamp(1rem, 1.5vw, 1.375rem);  /* 16–22px */
  --text-body     : clamp(0.9375rem, 1vw, 1.0625rem); /* 15–17px */
  --text-small    : 0.8125rem;                      /* 13px */
  --text-label    : 0.6875rem;                      /* 11px — ALL CAPS usage */
}

/* Letter Spacing */
:root {
  --tracking-tight  : -0.03em;  /* Hero headings */
  --tracking-normal : -0.01em;  /* Subheadings */
  --tracking-wide   : 0.12em;   /* Labels, buttons */
  --tracking-wider  : 0.25em;   /* Section eyebrows */
}

/* Line Heights */
:root {
  --leading-tight   : 1.05;   /* Hero text */
  --leading-snug    : 1.2;    /* Headings */
  --leading-normal  : 1.6;    /* Body paragraphs */
  --leading-relaxed : 1.8;    /* Long-form content */
}
```

### 3.3 Spacing System (8px base grid)
```css
:root {
  --space-1  : 0.5rem;    /* 8px */
  --space-2  : 1rem;      /* 16px */
  --space-3  : 1.5rem;    /* 24px */
  --space-4  : 2rem;      /* 32px */
  --space-5  : 3rem;      /* 48px */
  --space-6  : 4rem;      /* 64px */
  --space-7  : 6rem;      /* 96px */
  --space-8  : 8rem;      /* 128px */
  --space-9  : 12rem;     /* 192px */
  --space-10 : 16rem;     /* 256px */

  /* Section Padding */
  --section-padding-y : clamp(5rem, 10vw, 12rem);
  --section-padding-x : clamp(1.5rem, 6vw, 8rem);

  /* Container */
  --container-max   : 1440px;
  --container-inner : 1200px;
}
```

### 3.4 Border, Radius, Shadow
```css
:root {
  /* Borders */
  --border-thin   : 1px solid rgba(255,255,255,0.08);
  --border-accent : 1px solid var(--color-accent);
  --border-hover  : 1px solid rgba(201,169,110,0.4);

  /* Radius */
  --radius-sm  : 2px;
  --radius-md  : 6px;
  --radius-lg  : 12px;
  --radius-xl  : 20px;
  --radius-pill: 999px;

  /* Shadows */
  --shadow-card     : 0 4px 32px rgba(0,0,0,0.5);
  --shadow-elevated : 0 8px 64px rgba(0,0,0,0.7);
  --shadow-glow     : 0 0 40px var(--color-accent-glow);
  --shadow-text     : 0 2px 24px rgba(0,0,0,0.8);
}
```

### 3.5 Custom Cursor (DA Studios Signature)
```css
/* Global cursor styles */
*, *::before, *::after {
  cursor: none;
}

#cursor-dot {
  width: 6px;
  height: 6px;
  background: var(--color-accent);
  border-radius: 50%;
  position: fixed;
  top: 0; left: 0;
  pointer-events: none;
  z-index: 9999;
  transition: transform 0.1s ease;
}

#cursor-ring {
  width: 36px;
  height: 36px;
  border: 1px solid var(--color-accent);
  border-radius: 50%;
  position: fixed;
  top: 0; left: 0;
  pointer-events: none;
  z-index: 9998;
  transition: transform 0.4s cubic-bezier(0.16,1,0.3,1),
              width 0.3s ease, height 0.3s ease,
              background 0.3s ease;
}

/* Hover states on interactive elements */
a:hover ~ #cursor-ring,
button:hover ~ #cursor-ring,
[data-cursor="expand"]:hover ~ #cursor-ring {
  width: 72px;
  height: 72px;
  background: var(--color-accent-glow);
  border-color: var(--color-accent);
}
```

### 3.6 Glassmorphism & Surface Styles
```css
/* For navbar, overlaid cards */
.glass-surface {
  background: rgba(17, 17, 17, 0.75);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: var(--border-thin);
}

/* Grain Texture Overlay — adds luxury feel */
.grain-overlay::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
  pointer-events: none;
  opacity: 0.4;
  mix-blend-mode: overlay;
}
```

---

## SECTION 4 — ANIMATION & MOTION SYSTEM

### 4.1 Motion Principles
1. **Purposeful** — Every animation communicates meaning (reveal, load, transition).
2. **Weighted** — Elements feel physical. Heavy things ease in slow, light things snap.
3. **Staggered** — Groups animate in sequence with 80–120ms delays between children.
4. **Restrained** — Max 3 concurrent animations. No simultaneous chaos.
5. **Performant** — Only `transform` and `opacity`. Never animate `height`, `width`, or `color` in GSAP unless using will-change.

### 4.2 Easing Presets
```javascript
// gsap-config.js — Import this everywhere
export const ease = {
  out      : "power3.out",
  inOut    : "power2.inOut",
  snap     : "expo.out",           // Ultra-snappy for UI feedback
  elastic  : "elastic.out(1, 0.5)",// Playful bounces (use sparingly)
  smooth   : "sine.inOut",         // Gentle continuous loops
  cinematic: "cubic-bezier(0.76, 0, 0.24, 1)", // For image reveals
}

export const duration = {
  instant  : 0.15,
  fast     : 0.3,
  normal   : 0.6,
  slow     : 1.0,
  cinematic: 1.4,
  hero     : 2.0,
}
```

### 4.3 Lenis Smooth Scroll Setup
```javascript
// lib/lenis.js
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initLenis() {
  const lenis = new Lenis({
    lerp: 0.08,            // Lower = smoother (silkier feel)
    wheelMultiplier: 0.9,
    infinite: false,
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  return lenis;
}
```

### 4.4 Page Load Animation Sequence
```javascript
// animations/pageLoad.js
// Fires on every page entry. Uses a master GSAP timeline.

export function playPageLoad() {
  const tl = gsap.timeline({ defaults: { ease: ease.out } });

  // 1. Curtain wipe — full-screen overlay slides up
  tl.to('.page-curtain', {
    yPercent: -100,
    duration: duration.cinematic,
    ease: "expo.inOut"
  });

  // 2. Navbar items fade in from top
  tl.from('.nav-item', {
    y: -20,
    opacity: 0,
    stagger: 0.05,
    duration: duration.fast,
  }, "-=0.6");

  // 3. Hero text — character-by-character split
  tl.from('.hero-char', {
    y: '110%',
    opacity: 0,
    stagger: 0.018,
    duration: duration.slow,
    ease: ease.snap,
  }, "-=0.8");

  // 4. Hero subtext and CTA
  tl.from(['.hero-sub', '.hero-cta'], {
    y: 30,
    opacity: 0,
    stagger: 0.1,
    duration: duration.normal,
  }, "-=0.4");

  return tl;
}
```

### 4.5 Scroll-Triggered Animations
```javascript
// animations/scrollAnimations.js

export function initScrollAnimations() {

  // ---- TEXT REVEAL (Slide up from mask) ----
  gsap.utils.toArray('.reveal-text').forEach(el => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        end: 'top 50%',
        toggleActions: 'play none none reverse',
      },
      y: 60,
      opacity: 0,
      duration: duration.slow,
      ease: ease.out,
    });
  });

  // ---- IMAGE REVEAL (Clip-path wipe) ----
  gsap.utils.toArray('.reveal-image').forEach(el => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        toggleActions: 'play none none none',
      },
      clipPath: 'inset(100% 0% 0% 0%)',
      duration: duration.cinematic,
      ease: ease.cinematic,
    });
  });

  // ---- CARD GRID STAGGER ----
  gsap.utils.toArray('.card-grid').forEach(grid => {
    const cards = grid.querySelectorAll('.card-item');
    gsap.from(cards, {
      scrollTrigger: {
        trigger: grid,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      y: 80,
      opacity: 0,
      stagger: 0.1,
      duration: duration.slow,
      ease: ease.out,
    });
  });

  // ---- PARALLAX HERO IMAGE ----
  gsap.utils.toArray('[data-parallax]').forEach(el => {
    const speed = el.dataset.parallax || 0.3;
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
      y: () => el.offsetHeight * speed * -1,
      ease: 'none',
    });
  });

  // ---- HORIZONTAL SCROLL MARQUEE (Partners strip) ----
  // CSS-only approach — add class .marquee-track
  // JS only for pause-on-hover

  // ---- NUMBER COUNTER ANIMATION ----
  gsap.utils.toArray('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    gsap.from({ val: 0 }, {
      scrollTrigger: { trigger: el, start: 'top 80%' },
      val: target,
      duration: 1.8,
      ease: ease.out,
      onUpdate: function() {
        el.textContent = Math.round(this.targets()[0].val).toLocaleString();
      }
    });
  });

  // ---- LINE DRAW (SVG horizontal rules) ----
  gsap.utils.toArray('.line-draw').forEach(el => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 90%' },
      scaleX: 0,
      transformOrigin: 'left center',
      duration: duration.cinematic,
      ease: ease.out,
    });
  });
}
```

### 4.6 Hover Micro-Interactions (CSS)
```css
/* === PROJECT CARD HOVER === */
.project-card {
  overflow: hidden;
  position: relative;
}

.project-card__image {
  transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.project-card:hover .project-card__image {
  transform: scale(1.06);
}

.project-card__overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%);
  opacity: 0;
  transition: opacity 0.5s ease;
}

.project-card:hover .project-card__overlay {
  opacity: 1;
}

.project-card__meta {
  transform: translateY(16px);
  opacity: 0;
  transition: transform 0.5s ease 0.1s, opacity 0.5s ease 0.1s;
}

.project-card:hover .project-card__meta {
  transform: translateY(0);
  opacity: 1;
}

/* === BUTTON MAGNETIC HOVER (requires JS) === */
/* Add data-magnetic to any button */

/* === NAV LINK UNDERLINE GROW === */
.nav-link {
  position: relative;
  text-decoration: none;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -2px; left: 0;
  width: 0; height: 1px;
  background: var(--color-accent);
  transition: width 0.4s cubic-bezier(0.76, 0, 0.24, 1);
}

.nav-link:hover::after,
.nav-link.active::after {
  width: 100%;
}

/* === PARTNER LOGO HOVER (grayscale → color) === */
.partner-logo {
  filter: grayscale(100%) brightness(0.6);
  transition: filter 0.4s ease, transform 0.4s ease;
}

.partner-logo:hover {
  filter: grayscale(0%) brightness(1);
  transform: scale(1.05);
}

/* === MAGNETIC BUTTON === */
.btn-magnetic {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s ease;
}
```

### 4.7 Magnetic Button (JS)
```javascript
// Attach to all [data-magnetic] elements
export function initMagneticButtons() {
  document.querySelectorAll('[data-magnetic]').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, {
        x: x * 0.35,
        y: y * 0.35,
        duration: 0.4,
        ease: ease.out,
      });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: ease.elastic });
    });
  });
}
```

### 4.8 Page Transition (Next.js — View Transitions API + GSAP)
```javascript
// middleware/pageTransition.js
// On route change: overlay animates in (fast), page switches, overlay out

export function onRouteChangeStart() {
  const tl = gsap.timeline();
  tl.to('.page-curtain', { yPercent: 0, duration: 0.5, ease: "expo.in" });
}

export function onRouteChangeComplete() {
  const tl = gsap.timeline();
  tl.to('.page-curtain', { yPercent: -100, duration: 0.7, ease: "expo.inOut", delay: 0.1 });
  // Re-run scroll animations for new page
  tl.call(initScrollAnimations, [], "-=0.3");
}

// PageCurtain component (always rendered in _layout.tsx)
// <div className="page-curtain fixed inset-0 bg-[var(--color-black)] z-[9000] pointer-events-none" />
```

### 4.9 Text Split Animation (Character-level)
```javascript
// utils/splitText.js
// Use GSAP SplitText plugin OR custom implementation

export function splitToChars(selector) {
  document.querySelectorAll(selector).forEach(el => {
    const text = el.textContent;
    el.innerHTML = text
      .split('')
      .map(char => char === ' '
        ? `<span class="hero-char" style="display:inline-block">&nbsp;</span>`
        : `<span class="hero-char" style="display:inline-block;overflow:hidden"><span style="display:block">${char}</span></span>`
      ).join('');
  });
}

// Then animate:
// gsap.from('.hero-char span', { y: '110%', stagger: 0.02, duration: 0.8, ease: ease.snap });
```

---

## SECTION 5 — PAGE ARCHITECTURE & COMPONENT BLUEPRINTS

### 5.1 Global Layout
```
<html>
  <body>
    <div id="cursor-dot" />
    <div id="cursor-ring" />
    <div class="page-curtain" />        ← Route transition overlay
    <Navbar />
    <main>
      {children}
    </main>
    <Footer />
  </body>
</html>
```

---

### 5.2 NAVBAR

**Behavior:**
- Transparent on hero section → `glass-surface` with border after 80px scroll
- Logo left, Nav links center (desktop), Hamburger right (mobile)
- On scroll down: slides up (hidden). On scroll up: slides down (visible).
- Mobile: Full-screen overlay with staggered link entries

```
Component: <Navbar />
Structure:
  <nav class="navbar fixed top-0 w-full z-[100] transition-all duration-500">
    <div class="navbar__logo">T33 Enterprises LLP</div>
    <ul class="navbar__links">
      <li class="nav-item"><a href="/" class="nav-link">Home</a></li>
      <li class="nav-item"><a href="/about" class="nav-link">About</a></li>
      <li class="nav-item"><a href="/partners" class="nav-link">Partners</a></li>
      <li class="nav-item"><a href="/portfolio" class="nav-link">Portfolio</a></li>
      <li class="nav-item"><a href="/news" class="nav-link">Insights</a></li>
    </ul>
    <a href="/contact" class="nav-cta btn-magnetic" data-magnetic>Enquire</a>
    <button class="hamburger" aria-label="Menu">
  </nav>

Navbar CTA Button Style:
  - Border: 1px solid var(--color-accent)
  - Text: var(--color-accent), var(--font-body), 11px, LETTER-SPACING 0.2em
  - Background on hover: var(--color-accent), text → var(--color-black)
  - Transition: 0.3s ease
  - Padding: 10px 24px
```

---

### 5.3 HOME PAGE

#### Hero Section
```
Type         : Full-viewport (100dvh)
Background   : Cinematic video loop OR high-res still image
              → Video source: autoplay, muted, loop, playsInline
              → Image format: WebP, min 3840×2160px
Overlay      : Linear gradient — bottom-to-top, 70% black coverage

Content:
  [EYEBROW TEXT]   ← 11px monospace, tracking 0.3em, gold, ALL CAPS
  "Hyderabad's Pinnacle of Industrial Trade"

  [HERO HEADING]   ← Cormorant Garamond, fluid 8vw, white, tracking-tight
  "Where Architecture
   Meets Excellence."

  [SUBLINE]        ← DM Sans 16px, silver, max-width 480px
  "T33 Enterprises LLP connects discerning architects, designers, and 
   developers with the world's finest material and furniture brands."

  [DUAL CTAs]
  → Primary: "Explore Portfolio" (gold border button)
  → Secondary: "Our Partners" (text link with arrow →)

[SCROLL INDICATOR]
  → Animated vertical line + "Scroll" text, pulses infinitely
  → Position: bottom-center
  → Disappears after first scroll
```

#### Stats Bar
```
Layout: 4-column grid, full-width, dark background, gold top-border-line
Stats:
  - "12+" | "Years of Excellence"
  - "200+" | "Projects Delivered"
  - "30+" | "Global Partner Brands"
  - "500+" | "Satisfied Clients"

Each number: data-count attribute for counter animation
Font: Cormorant Garamond display, 72px → DM Sans label 11px CAPS
```

#### Philosophy Section
```
Layout: 2-column asymmetric grid (60% text | 40% image)
Heading: "A Legacy of Refined Commerce"
Body: 2 paragraphs. Formal, aspirational tone.

Image: High-contrast architectural photograph
  → Reveal animation: clip-path wipe from bottom
  → Subtle parallax on scroll (data-parallax="0.2")

Quote Block (optional):
  → Cormorant italic, 32px, gold, centered
  → "We curate the extraordinary for those who demand nothing less."
```

#### Featured Categories / Partner Preview
```
Layout: 3-column masonry grid on desktop, 1-column on mobile
Each Cell:
  - Full-bleed image (aspect-ratio 3/4 portrait)
  - Category label bottom-left (inside overlay)
  - Hover: image scale 1.06, overlay appears, arrow icon shows
  - data-cursor="expand" → ring expands to 72px

Categories:
  1. "Luxury Furniture" → /partners?cat=furniture
  2. "Surface Materials" → /partners?cat=materials
  3. "Lighting & Ambience" → /partners?cat=lighting
  4. "Architectural Hardware" → /partners?cat=hardware
  [Optional 5th: "Outdoor & Landscape"]
```

#### Strategic Partners Marquee
```
Layout: Horizontal auto-scroll loop (infinite marquee)
Content: 8–12 partner logos (SVG preferred, PNG fallback)
Speed: 35s per full loop, pause on hover
CSS:
  .marquee-track {
    display: flex;
    gap: 80px;
    animation: marquee-scroll 35s linear infinite;
    width: max-content;
  }
  @keyframes marquee-scroll {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
Section header: "Trusted Worldwide. Chosen for Excellence."
```

#### Featured Project / Portfolio Preview
```
Layout: Full-width image, offset text overlay (DA Studios style)
One featured project:
  - Background image (full bleed)
  - Centered overlay card (glass-surface)
    → Project name (h2)
    → Location + Year
    → 2-line description
    → CTA: "View Project →"
Followed by: 3-column project grid (most recent 3 entries from CMS)
```

#### News / Insights Preview
```
Layout: Horizontal scroll row of 3 cards (no scrollbar, overflow visible)
Each card:
  - Date (mono, small)
  - Tag/category (gold, caps)
  - Title (h4, serif)
  - 2-line excerpt
  - "Read more →"
CTA at end: "All Insights →"
```

#### Contact Teaser (Pre-Footer CTA)
```
Layout: Full-width, black bg, center-aligned
Heading (Cormorant, huge): "Let's Build Something Remarkable."
Subtext: "Reach our team in Hyderabad for partnerships, inquiries, and project consultations."
CTA Button (large, magnetic, gold): "Start a Conversation"
```

---

### 5.4 ABOUT PAGE

```
Sections (in order):
1. Page Hero — Split layout (text left | image right, no full-bleed)
   Heading: "Built on Trust. Driven by Excellence."
   Subtext: Company founding story, 2–3 sentences.

2. Our Story — Long-form editorial text with a large serif pull-quote mid-way.

3. The T33 Difference — 4-item icon grid
   Icons: Lucide React (Package, Globe, ShieldCheck, Handshake)
   Each: Icon (gold) + Heading + 2-line descriptor

4. Our Presence — Map embed section
   → Mapbox with custom dark style (mapbox://styles/mapbox/dark-v11)
   → Single marker at Jubilee Hills, custom gold marker icon
   → Address displayed in sidebar: formatted in grid-list style

5. Leadership / Team (optional) — Photo cards, minimal bios

6. Contact Teaser (same as homepage)
```

---

### 5.5 STRATEGIC PARTNERS PAGE

```
Filter Bar:
  → Pills/tabs: All | Furniture | Materials | Lighting | Hardware | Outdoor
  → Filter logic: client-side JS filtering by data-category attribute
  → Animated: non-matching cards fade out + scale down 0.95, matching ones fade in

Grid Layout:
  → 4-column desktop, 2-column tablet, 1-column mobile
  → Each card: NO border, large whitespace, full-bleed image top
  → Card structure:
      <div class="partner-card" data-category="furniture">
        <div class="partner-card__image">
          <img src="..." alt="Brand Name" />
          <div class="partner-card__badge">Official Partner</div>
        </div>
        <div class="partner-card__body">
          <h3>Brand Name</h3>
          <p class="partner-card__origin">Milano, Italy</p>
          <p class="partner-card__desc">2–3 line descriptor from CMS</p>
          <a href="..." class="partner-card__link">View Collection →</a>
        </div>
      </div>

Filter Animation JS:
  cards.forEach(card => {
    if (filter === 'all' || card.dataset.category === filter) {
      gsap.to(card, { opacity: 1, scale: 1, duration: 0.4 });
    } else {
      gsap.to(card, { opacity: 0.2, scale: 0.96, duration: 0.4 });
    }
  });
```

---

### 5.6 PORTFOLIO PAGE

```
Layout: Masonry grid — 2 wide / 1 narrow columns alternating (CSS Grid)
Hero: Page title only, large serif, left-aligned. No image hero.

Project Card (expanded):
  - Aspect ratio: 4/3 landscape
  - On hover: Overlay with project name, type, year slides up
  - Click: Opens full-screen lightbox OR routes to /portfolio/[slug]

Individual Project Page:
  - Hero image (full bleed, 80vh)
  - Project metadata sidebar (sticky on desktop):
    → Client type
    → Location
    → Year
    → Scope / Categories
    → Partners used
  - Image gallery (masonry layout, 2-column)
  - Related Projects (3 cards)
```

---

### 5.7 CONTACT PAGE

```
Layout: 2-column split
  LEFT HALF:
    - Heading: "Begin the Conversation"
    - Subtext: 2 lines
    - Contact details (grid-list):
        📍 Address
        📞 Phone
        ✉️ Email
        🕐 Hours: Mon–Sat, 10:00–18:00 IST
    - Social links (if applicable)

  RIGHT HALF:
    - Inquiry Form (see Section 7 for full logic)

BELOW: Full-width Mapbox dark map (400px height)
```

---

### 5.8 FOOTER

```
Layout: 4-column grid + bottom bar

Col 1: T33 Logo + 2-line brand tagline

Col 2: Navigation
  → Home, About, Partners, Portfolio, Insights, Contact

Col 3: Contact Info (grid-list format)
  → Address: 10 By Ista Homes, Flat No. 101,
             Plot No. 113, Jubilee Hills,
             Hyderabad — 500033
  → Email: [email]
  → Phone: [phone]

Col 4: Partner highlights OR Newsletter signup (optional)
  → "Stay ahead of design trends"
  → Email input + Subscribe CTA

Bottom Bar:
  → Left: © 2025 T33 Enterprises LLP. All rights reserved.
  → Right: Privacy Policy | Terms of Use

Decorative: A thin gold (1px) horizontal line above bottom bar.
```

---

## SECTION 6 — CONTENT STRUCTURE & COPYWRITING GUIDELINES

### 6.1 Voice & Tone Rules
| Correct ✅ | Incorrect ❌ |
|---|---|
| "Curated collections for the discerning." | "We sell furniture and materials." |
| "Decades of expertise. One address." | "We have a lot of experience." |
| "Partner with brands that lead." | "We work with many good brands." |
| "Jubilee Hills. By appointment." | "Visit us anytime at our office." |

### 6.2 Section Eyebrow Text Pattern
Every major section starts with a small label above the heading:
```
[01 — OUR STORY]      ← DM Sans, 10px, ALL CAPS, tracking 0.3em, gold
[02 — OUR PARTNERS]
[03 — THE PORTFOLIO]
[04 — INSIGHTS]
[05 — CONTACT]
```

### 6.3 Meta Copy (SEO)
```
Homepage title   : T33 Enterprises LLP | Luxury Trade & Design Partners — Hyderabad
Homepage desc    : Discover world-class furniture, materials, and architectural brands 
                   through T33 Enterprises LLP, Hyderabad's premier high-end trade partner.
Partners title   : Strategic Partners | T33 Enterprises LLP
Portfolio title  : Projects & Portfolio | T33 Enterprises LLP
Contact title    : Contact Us | T33 Enterprises LLP — Jubilee Hills, Hyderabad
```

---

## SECTION 7 — CONTACT FORM LOGIC (EMAIL + TELEGRAM)

### 7.1 Form Design (Frontend)
```jsx
// components/ContactForm.tsx
// Uses React Hook Form + Zod

const fields = [
  { name: 'name',    label: 'Full Name',        type: 'text',  required: true },
  { name: 'email',   label: 'Email Address',     type: 'email', required: true },
  { name: 'phone',   label: 'Phone Number',      type: 'tel',   required: false },
  { name: 'company', label: 'Company / Project', type: 'text',  required: false },
  { name: 'category',label: 'Area of Interest',  type: 'select',
    options: ['Furniture', 'Materials', 'Lighting', 'Hardware', 'Partnership', 'Other']
  },
  { name: 'message', label: 'Your Message',      type: 'textarea', rows: 5, required: true },
]
```

**Floating Label CSS (DA Studios style):**
```css
.form-field {
  position: relative;
  margin-bottom: 2rem;
}

.form-input {
  width: 100%;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--color-iron);
  padding: 1rem 0 0.5rem;
  color: var(--color-white);
  font-family: var(--font-body);
  font-size: 1rem;
  transition: border-color 0.3s ease;
  outline: none;
}

.form-input:focus {
  border-bottom-color: var(--color-accent);
}

.form-label {
  position: absolute;
  top: 1rem;
  left: 0;
  font-size: 0.875rem;
  color: var(--color-ash);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: none;
  font-family: var(--font-body);
}

.form-input:focus + .form-label,
.form-input:not(:placeholder-shown) + .form-label {
  top: -0.5rem;
  font-size: 0.6875rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-accent);
}

.form-submit-btn {
  width: 100%;
  padding: 1.25rem;
  background: var(--color-accent);
  color: var(--color-black);
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  border: none;
  cursor: none;
  transition: background 0.3s ease, transform 0.2s ease;
}

.form-submit-btn:hover {
  background: var(--color-white);
}

.form-submit-btn:active {
  transform: scale(0.98);
}
```

### 7.2 Zod Validation Schema
```typescript
// lib/contactSchema.ts
import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  company: z.string().optional(),
  category: z.enum(['Furniture', 'Materials', 'Lighting', 'Hardware', 'Partnership', 'Other']),
  message: z.string().min(10, 'Message must be at least 10 characters').max(1000),
});

export type ContactFormData = z.infer<typeof contactSchema>;
```

### 7.3 API Route — Email + Telegram (Next.js App Router)
```typescript
// app/api/contact/route.ts
import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { contactSchema } from '@/lib/contactSchema';

// ============================================================
// CONFIGURATION — Load from environment variables
// ============================================================
const EMAIL_CONFIG = {
  host     : process.env.SMTP_HOST!,         // e.g., smtp.gmail.com
  port     : Number(process.env.SMTP_PORT),  // 587 for TLS
  secure   : false,                          // true for 465
  auth: {
    user   : process.env.SMTP_USER!,         // your@gmail.com
    pass   : process.env.SMTP_PASS!,         // App password (not account password)
  }
};

const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL!; // where to receive enquiries
const FROM_EMAIL         = process.env.FROM_EMAIL!;         // noreply@t33enterprises.com

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN!;
const TELEGRAM_CHAT_ID   = process.env.TELEGRAM_CHAT_ID!;

// ============================================================
// SEND EMAIL FUNCTION
// ============================================================
async function sendEmail(data: any) {
  const transporter = nodemailer.createTransporter(EMAIL_CONFIG);

  // Email to admin/team
  const adminMailOptions = {
    from   : `"T33 Website" <${FROM_EMAIL}>`,
    to     : NOTIFICATION_EMAIL,
    subject: `🏢 New Enquiry from ${data.name} — ${data.category}`,
    html   : `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'DM Sans', Arial, sans-serif; background: #0A0A0A; color: #E0E0E0; padding: 40px; }
          .container { max-width: 600px; margin: auto; border: 1px solid #2E2E2E; }
          .header { background: #1C1C1C; padding: 30px; border-bottom: 2px solid #C9A96E; }
          .header h1 { color: #C9A96E; font-size: 24px; margin: 0; letter-spacing: 0.1em; }
          .body { padding: 30px; }
          .field { margin-bottom: 20px; }
          .field-label { font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: #5A5A5A; margin-bottom: 6px; }
          .field-value { font-size: 16px; color: #F5F5F0; }
          .message-box { background: #1C1C1C; padding: 20px; border-left: 3px solid #C9A96E; margin-top: 10px; }
          .footer { padding: 20px 30px; background: #111; font-size: 11px; color: #5A5A5A; text-align: center; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>T33 ENTERPRISES LLP</h1>
            <p style="color:#A8A8A8;margin:8px 0 0;font-size:13px;">New Website Enquiry Received</p>
          </div>
          <div class="body">
            <div class="field"><div class="field-label">Full Name</div><div class="field-value">${data.name}</div></div>
            <div class="field"><div class="field-label">Email</div><div class="field-value">${data.email}</div></div>
            <div class="field"><div class="field-label">Phone</div><div class="field-value">${data.phone || 'Not provided'}</div></div>
            <div class="field"><div class="field-label">Company / Project</div><div class="field-value">${data.company || 'Not provided'}</div></div>
            <div class="field"><div class="field-label">Area of Interest</div><div class="field-value">${data.category}</div></div>
            <div class="field">
              <div class="field-label">Message</div>
              <div class="message-box">${data.message}</div>
            </div>
          </div>
          <div class="footer">
            This enquiry was submitted via the T33 Enterprises LLP website contact form.<br/>
            ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
          </div>
        </div>
      </body>
      </html>
    `
  };

  // Auto-reply to enquirer
  const autoReplyOptions = {
    from   : `"T33 Enterprises LLP" <${FROM_EMAIL}>`,
    to     : data.email,
    subject: `We've Received Your Enquiry — T33 Enterprises LLP`,
    html   : `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; background: #0A0A0A; color: #E0E0E0; padding: 40px; }
          .container { max-width: 600px; margin: auto; }
          .header { background: #1C1C1C; padding: 30px; border-bottom: 2px solid #C9A96E; }
          .body { padding: 30px; background: #111; }
          p { line-height: 1.8; }
          .footer { padding: 20px 30px; font-size: 11px; color: #5A5A5A; text-align: center; border-top: 1px solid #2E2E2E; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="color:#C9A96E;letter-spacing:0.1em;font-size:22px;margin:0">T33 ENTERPRISES LLP</h1>
          </div>
          <div class="body">
            <p>Dear ${data.name},</p>
            <p>Thank you for reaching out to us. We have received your enquiry and our team will review it shortly.</p>
            <p>You can expect a response from us within <strong style="color:#C9A96E">1–2 business days</strong>.</p>
            <p>For urgent matters, please contact us directly at our Jubilee Hills office.</p>
            <p style="margin-top:30px">Warm regards,<br/><strong>T33 Enterprises LLP Team</strong><br/><span style="color:#5A5A5A;font-size:13px">Jubilee Hills, Hyderabad</span></p>
          </div>
          <div class="footer">
            T33 Enterprises LLP | Flat No. 101, Plot No. 113, 10 By Ista Homes, Jubilee Hills, Hyderabad — 500033
          </div>
        </div>
      </body>
      </html>
    `
  };

  await transporter.sendMail(adminMailOptions);
  await transporter.sendMail(autoReplyOptions);
}

// ============================================================
// SEND TELEGRAM FUNCTION
// ============================================================
async function sendTelegram(data: any) {
  const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  const message = `
🏢 *NEW ENQUIRY — T33 ENTERPRISES LLP*
━━━━━━━━━━━━━━━━━━━━━━━

👤 *Name:* ${data.name}
📧 *Email:* ${data.email}
📱 *Phone:* ${data.phone || 'Not provided'}
🏢 *Company:* ${data.company || 'Not provided'}
📂 *Category:* ${data.category}

💬 *Message:*
_${data.message}_

━━━━━━━━━━━━━━━━━━━━━━━
🕐 ${timestamp} IST
🌐 Submitted via t33enterprises.com
  `.trim();

  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

  const response = await fetch(url, {
    method : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body   : JSON.stringify({
      chat_id               : TELEGRAM_CHAT_ID,
      text                  : message,
      parse_mode            : 'Markdown',
      disable_web_page_preview: true,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Telegram API error: ${err}`);
  }
}

// ============================================================
// MAIN API HANDLER
// ============================================================
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Validate with Zod
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // 2. Rate limiting (basic — use Upstash Redis for production)
    // TODO: Add rate limit check here

    // 3. Send email and Telegram in parallel
    const results = await Promise.allSettled([
      sendEmail(data),
      sendTelegram(data),
    ]);

    const emailResult    = results[0];
    const telegramResult = results[1];

    // Log failures without blocking success response
    if (emailResult.status === 'rejected') {
      console.error('Email failed:', emailResult.reason);
    }
    if (telegramResult.status === 'rejected') {
      console.error('Telegram failed:', telegramResult.reason);
    }

    // Return success if at least one channel worked
    if (emailResult.status === 'fulfilled' || telegramResult.status === 'fulfilled') {
      return NextResponse.json({ success: true, message: 'Enquiry submitted successfully.' });
    }

    return NextResponse.json({ error: 'All notification channels failed.' }, { status: 500 });

  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
```

### 7.4 Telegram Bot Setup Guide
```
1. Open Telegram → Search for @BotFather
2. Send /newbot
3. Follow prompts → Bot created → COPY the API Token
4. Add bot to a Group OR use it in DMs
5. To get Chat ID (DM method):
   a. Send any message to your bot
   b. Visit: https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates
   c. Find "chat":{"id": XXXXXXX} — that's your TELEGRAM_CHAT_ID
6. For a Group:
   a. Add bot to group → give admin rights
   b. Send a message in group
   c. getUpdates will show negative chat_id (e.g., -100XXXXXXXXX)
   d. Use that as TELEGRAM_CHAT_ID
```

### 7.5 Rate Limiting (Production)
```typescript
// Use Upstash Redis + @upstash/ratelimit
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(3, "1 h"), // 3 submissions per IP per hour
});

// In the API handler:
const ip = req.ip ?? '127.0.0.1';
const { success } = await ratelimit.limit(ip);
if (!success) {
  return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });
}
```

### 7.6 Frontend Form State & UX
```typescript
// components/ContactForm.tsx
type FormState = 'idle' | 'loading' | 'success' | 'error';

// Submit handler:
const onSubmit = async (data: ContactFormData) => {
  setFormState('loading');
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      setFormState('success');
      reset(); // react-hook-form reset
      // Animate success state: checkmark SVG draws in, form fades out
    } else {
      setFormState('error');
    }
  } catch {
    setFormState('error');
  }
};

// Button label states:
// idle    → "Send Enquiry"
// loading → animated dot spinner
// success → "✓ Received — We'll be in touch"  (green)
// error   → "Something went wrong. Try again." (red)
```

---

## SECTION 8 — BACKEND / API LAYER

### 8.1 API Routes Summary
```
POST /api/contact          → Contact form submission (Email + Telegram)
GET  /api/partners         → Fetch all partners from Sanity
GET  /api/portfolio        → Fetch portfolio projects from Sanity
GET  /api/news             → Fetch news/insights from Sanity
POST /api/revalidate       → Webhook from Sanity → ISR revalidation
```

### 8.2 ISR (Incremental Static Regeneration)
```typescript
// For portfolio and partners pages — fresh content, fast load
export const revalidate = 3600; // Revalidate every hour

// Sanity webhook → /api/revalidate → triggers on-demand revalidation
// In Sanity: Settings → API → Webhooks → POST to https://yoursite.com/api/revalidate
```

---

## SECTION 9 — CMS SCHEMA (SANITY.IO)

### 9.1 Partner Schema
```javascript
// schemas/partner.js
export default {
  name: 'partner',
  title: 'Strategic Partner',
  type: 'document',
  fields: [
    { name: 'name',        title: 'Brand Name',       type: 'string'  },
    { name: 'slug',        title: 'Slug',             type: 'slug',   options: { source: 'name' } },
    { name: 'logo',        title: 'Logo (SVG/PNG)',   type: 'image'   },
    { name: 'heroImage',   title: 'Hero Image',       type: 'image'   },
    { name: 'category',    title: 'Category',         type: 'string',
      options: { list: ['Furniture','Materials','Lighting','Hardware','Outdoor'] } },
    { name: 'origin',      title: 'Country of Origin',type: 'string'  },
    { name: 'description', title: 'Short Description',type: 'text', rows: 3 },
    { name: 'longDesc',    title: 'Full Description', type: 'array',
      of: [{ type: 'block' }] },
    { name: 'website',     title: 'Official Website', type: 'url'     },
    { name: 'featured',    title: 'Featured on Home', type: 'boolean' },
    { name: 'order',       title: 'Display Order',    type: 'number'  },
  ],
  preview: {
    select: { title: 'name', subtitle: 'category', media: 'logo' }
  }
}
```

### 9.2 Project / Portfolio Schema
```javascript
// schemas/project.js
export default {
  name: 'project',
  title: 'Portfolio Project',
  type: 'document',
  fields: [
    { name: 'title',       title: 'Project Title',    type: 'string'  },
    { name: 'slug',        title: 'Slug',             type: 'slug',   options: { source: 'title' } },
    { name: 'heroImage',   title: 'Hero Image',       type: 'image'   },
    { name: 'gallery',     title: 'Image Gallery',    type: 'array',  of: [{ type: 'image' }] },
    { name: 'clientType',  title: 'Client Type',      type: 'string',
      options: { list: ['Residential','Commercial','Hospitality','Retail'] } },
    { name: 'location',    title: 'Location',         type: 'string'  },
    { name: 'year',        title: 'Year',             type: 'number'  },
    { name: 'scope',       title: 'Scope / Services', type: 'array',  of: [{ type: 'string' }] },
    { name: 'partners',    title: 'Partners Featured', type: 'array',
      of: [{ type: 'reference', to: [{ type: 'partner' }] }] },
    { name: 'description', title: 'Project Description', type: 'array', of: [{ type: 'block' }] },
    { name: 'featured',    title: 'Featured Project', type: 'boolean' },
    { name: 'publishedAt', title: 'Published At',     type: 'datetime' },
  ]
}
```

### 9.3 News / Insights Schema
```javascript
// schemas/news.js
export default {
  name: 'news',
  title: 'News & Insights',
  type: 'document',
  fields: [
    { name: 'title',       title: 'Article Title',    type: 'string'  },
    { name: 'slug',        title: 'Slug',             type: 'slug',   options: { source: 'title' } },
    { name: 'category',    title: 'Category',         type: 'string',
      options: { list: ['Industry News','Design Trends','Partner Updates','Company News'] } },
    { name: 'coverImage',  title: 'Cover Image',      type: 'image'   },
    { name: 'excerpt',     title: 'Short Excerpt',    type: 'text', rows: 2 },
    { name: 'body',        title: 'Article Body',     type: 'array',  of: [{ type: 'block' }, { type: 'image' }] },
    { name: 'author',      title: 'Author Name',      type: 'string'  },
    { name: 'publishedAt', title: 'Published At',     type: 'datetime' },
  ]
}
```

### 9.4 Site Settings Schema
```javascript
// schemas/siteSettings.js
export default {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    { name: 'heroVideo',     title: 'Hero Video URL', type: 'url' },
    { name: 'heroImage',     title: 'Hero Fallback Image', type: 'image' },
    { name: 'statsBar',      title: 'Stats Bar Items', type: 'array',
      of: [{ type: 'object', fields: [
        { name: 'number', type: 'string' }, { name: 'label', type: 'string' }
      ]}]
    },
    { name: 'phone',         title: 'Phone Number',   type: 'string' },
    { name: 'email',         title: 'Contact Email',  type: 'string' },
    { name: 'socialLinks',   title: 'Social Links',   type: 'array',
      of: [{ type: 'object', fields: [
        { name: 'platform', type: 'string' }, { name: 'url', type: 'url' }
      ]}]
    },
  ]
}
```

---

## SECTION 10 — SEO & PERFORMANCE

### 10.1 Next.js Metadata
```typescript
// app/layout.tsx
export const metadata: Metadata = {
  metadataBase: new URL('https://t33enterprises.com'),
  title: {
    default: 'T33 Enterprises LLP | Luxury Trade & Design Partners — Hyderabad',
    template: '%s | T33 Enterprises LLP'
  },
  description: 'T33 Enterprises LLP — Hyderabad\'s premier high-end industrial trade and design partner. Specializing in luxury furniture, surfaces, lighting, and architectural materials.',
  keywords: ['luxury furniture Hyderabad', 'interior trade partner India', 'architectural materials Jubilee Hills', 'Italian furniture Hyderabad', 'T33 Enterprises'],
  openGraph: {
    type   : 'website',
    locale : 'en_IN',
    url    : 'https://t33enterprises.com',
    siteName: 'T33 Enterprises LLP',
    images : [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card : 'summary_large_image',
    site : '@t33enterprises',
  },
  robots: {
    index : true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large' }
  }
};
```

### 10.2 Performance Targets
```
LCP  (Largest Contentful Paint) : < 1.2s
FID  (First Input Delay)        : < 50ms
CLS  (Cumulative Layout Shift)  : < 0.05
INP  (Interaction to Next Paint): < 100ms
TTFB (Time to First Byte)       : < 200ms
PageSpeed Score (Mobile)        : > 90
PageSpeed Score (Desktop)       : > 98
```

### 10.3 Performance Checklist
- [ ] All images: Next/Image with width, height, priority on LCP image
- [ ] Hero video: `preload="none"` or poster image shown first
- [ ] Fonts: `display=swap`, preconnect to Google Fonts
- [ ] GSAP: Loaded only on client-side (`'use client'`, dynamic import)
- [ ] Lenis: Dynamic import with `{ ssr: false }`
- [ ] Unused CSS: Tailwind purge enabled
- [ ] Icon set: Import only used icons from lucide-react
- [ ] Third-party scripts: Deferred (Mapbox loads only on contact/about page)
- [ ] Critical CSS: Inline above-the-fold styles
- [ ] ISR: All dynamic pages cached with `revalidate`

### 10.4 Structured Data (JSON-LD)
```json
// Inject in <head> via Next.js Script tag
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "T33 Enterprises LLP",
  "image": "https://t33enterprises.com/og-image.jpg",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Flat No. 101, Plot No. 113, 10 By Ista Homes",
    "addressLocality": "Jubilee Hills",
    "addressRegion": "Telangana",
    "postalCode": "500033",
    "addressCountry": "IN"
  },
  "url": "https://t33enterprises.com",
  "priceRange": "₹₹₹₹",
  "openingHours": "Mo-Sa 10:00-18:00"
}
```

---

## SECTION 11 — DEPLOYMENT & DEVOPS

### 11.1 Vercel Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# In project root
vercel

# Set environment variables via Vercel Dashboard or CLI:
vercel env add SMTP_HOST
vercel env add SMTP_PORT
vercel env add SMTP_USER
vercel env add SMTP_PASS
vercel env add NOTIFICATION_EMAIL
vercel env add FROM_EMAIL
vercel env add TELEGRAM_BOT_TOKEN
vercel env add TELEGRAM_CHAT_ID
vercel env add NEXT_PUBLIC_SANITY_PROJECT_ID
vercel env add NEXT_PUBLIC_SANITY_DATASET
vercel env add SANITY_API_TOKEN
vercel env add NEXT_PUBLIC_MAPBOX_TOKEN
```

### 11.2 Custom Domain Setup
```
1. Vercel → Project → Domains → Add "t33enterprises.com"
2. At domain registrar → Add A Record: 76.76.21.21 (Vercel IP)
3. Add CNAME: www → cname.vercel-dns.com
4. SSL: Auto-provisioned by Vercel (Let's Encrypt)
5. Redirect: www → non-www (or vice versa) via Vercel settings
```

---

## SECTION 12 — FILE & FOLDER STRUCTURE

```
t33-enterprises/
├── app/
│   ├── layout.tsx                  ← Root layout (Navbar, Footer, Cursor, Curtain)
│   ├── page.tsx                    ← Home
│   ├── about/page.tsx
│   ├── partners/page.tsx
│   ├── partners/[slug]/page.tsx
│   ├── portfolio/page.tsx
│   ├── portfolio/[slug]/page.tsx
│   ├── news/page.tsx
│   ├── news/[slug]/page.tsx
│   ├── contact/page.tsx
│   └── api/
│       ├── contact/route.ts        ← Email + Telegram handler
│       └── revalidate/route.ts     ← Sanity ISR webhook
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── PageCurtain.tsx
│   │   └── CustomCursor.tsx
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── StatsBar.tsx
│   │   ├── PhilosophySection.tsx
│   │   ├── CategoryGrid.tsx
│   │   ├── PartnerMarquee.tsx
│   │   ├── FeaturedProject.tsx
│   │   ├── NewsPreview.tsx
│   │   └── ContactTeaser.tsx
│   ├── partners/
│   │   ├── PartnerGrid.tsx
│   │   ├── PartnerCard.tsx
│   │   └── FilterBar.tsx
│   ├── portfolio/
│   │   ├── ProjectGrid.tsx
│   │   ├── ProjectCard.tsx
│   │   └── Lightbox.tsx
│   ├── contact/
│   │   ├── ContactForm.tsx
│   │   └── MapEmbed.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── SectionEyebrow.tsx
│       ├── RevealText.tsx
│       ├── AnimatedLine.tsx
│       └── LoadingSpinner.tsx
│
├── lib/
│   ├── sanity.ts                   ← Sanity client config
│   ├── sanityQueries.ts            ← GROQ queries
│   ├── contactSchema.ts            ← Zod schema
│   ├── lenis.ts                    ← Smooth scroll init
│   └── utils.ts
│
├── animations/
│   ├── pageLoad.ts
│   ├── scrollAnimations.ts
│   ├── cursor.ts
│   └── magnetic.ts
│
├── schemas/                        ← Sanity CMS schemas
│   ├── partner.js
│   ├── project.js
│   ├── news.js
│   └── siteSettings.js
│
├── styles/
│   ├── globals.css                 ← CSS variables + base styles
│   ├── typography.css
│   ├── animations.css
│   └── forms.css
│
├── public/
│   ├── fonts/                      ← Self-hosted fonts
│   ├── images/
│   │   ├── hero/
│   │   ├── partners/
│   │   └── og-image.jpg
│   └── videos/
│       └── hero-loop.mp4
│
├── sanity.config.ts
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── .env.local                      ← Never commit to git
└── package.json
```

---

## SECTION 13 — ENVIRONMENT VARIABLES REFERENCE

```env
# .env.local — NEVER commit this file

# ===== SMTP (Email) =====
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@gmail.com
SMTP_PASS=your_app_password_here    # Google App Password (not account password)
NOTIFICATION_EMAIL=team@t33enterprises.com
FROM_EMAIL=noreply@t33enterprises.com

# ===== TELEGRAM =====
TELEGRAM_BOT_TOKEN=7XXXXXXXXX:AAAXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
TELEGRAM_CHAT_ID=-100XXXXXXXXXX   # Negative for groups, positive for DMs

# ===== SANITY CMS =====
NEXT_PUBLIC_SANITY_PROJECT_ID=xxxxxxxxx
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=skXXXXXXXXXXXXXXXXXXXXXX
SANITY_WEBHOOK_SECRET=your_webhook_secret

# ===== MAPBOX =====
NEXT_PUBLIC_MAPBOX_TOKEN=pk.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX

# ===== UPSTASH (Rate Limiting — optional) =====
UPSTASH_REDIS_REST_URL=https://XXXXXXX.upstash.io
UPSTASH_REDIS_REST_TOKEN=XXXXXXXXXXXXXXXXXXXXXX

# ===== ANALYTICS =====
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Gmail App Password Setup
```
1. Google Account → Security → 2-Step Verification (must be ON)
2. Security → App Passwords → Create
3. Select: Mail → Windows Computer (or Other → name it "T33 Website")
4. Google generates 16-char password → use as SMTP_PASS
5. IMPORTANT: This is different from your Google account password
```

---

## SECTION 14 — COMPLETE CODE SNIPPETS

### 14.1 Next.js Config
```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['cdn.sanity.io', 'res.cloudinary.com'],
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizeCss: true,
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
```

### 14.2 Tailwind Config
```javascript
// tailwind.config.js
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        black     : '#0A0A0A',
        void      : '#111111',
        charcoal  : '#1C1C1C',
        iron      : '#2E2E2E',
        ash       : '#5A5A5A',
        silver    : '#A8A8A8',
        smoke     : '#E0E0E0',
        'off-white': '#F5F5F0',
        accent    : '#C9A96E',
        'accent-dark': '#A07A42',
      },
      fontFamily: {
        display : ['"Cormorant Garamond"', 'serif'],
        body    : ['"DM Sans"', 'sans-serif'],
        mono    : ['"JetBrains Mono"', 'monospace'],
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'cinematic': 'cubic-bezier(0.76, 0, 0.24, 1)',
      },
    },
  },
  plugins: [],
};
```

### 14.3 Sanity Client
```typescript
// lib/sanity.ts
import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const sanityClient = createClient({
  projectId : process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset   : process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2024-01-01',
  useCdn    : true,
});

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: any) {
  return builder.image(source);
}
```

### 14.4 GROQ Queries
```typescript
// lib/sanityQueries.ts

export const ALL_PARTNERS_QUERY = `
  *[_type == "partner"] | order(order asc) {
    _id, name, slug, logo, heroImage, category, origin, description, featured, website
  }
`;

export const FEATURED_PROJECTS_QUERY = `
  *[_type == "project" && featured == true] | order(publishedAt desc) [0...3] {
    _id, title, slug, heroImage, clientType, location, year
  }
`;

export const ALL_PROJECTS_QUERY = `
  *[_type == "project"] | order(publishedAt desc) {
    _id, title, slug, heroImage, clientType, location, year, scope
  }
`;

export const PROJECT_BY_SLUG = `
  *[_type == "project" && slug.current == $slug][0] {
    ...,
    partners[]->{ name, logo, slug }
  }
`;

export const LATEST_NEWS_QUERY = `
  *[_type == "news"] | order(publishedAt desc) [0...3] {
    _id, title, slug, category, coverImage, excerpt, publishedAt
  }
`;

export const SITE_SETTINGS_QUERY = `
  *[_type == "siteSettings"][0]
`;
```

### 14.5 Custom Cursor Component
```tsx
// components/layout/CustomCursor.tsx
'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot  = dotRef.current!;
    const ring = ringRef.current!;

    const moveCursor = (e: MouseEvent) => {
      gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.1, ease: 'power3.out' });
      gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.4, ease: 'power3.out' });
    };

    const expandCursor = () => {
      gsap.to(ring, { width: 72, height: 72, background: 'rgba(201,169,110,0.15)', duration: 0.3 });
    };

    const shrinkCursor = () => {
      gsap.to(ring, { width: 36, height: 36, background: 'transparent', duration: 0.3 });
    };

    window.addEventListener('mousemove', moveCursor);

    document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', expandCursor);
      el.addEventListener('mouseleave', shrinkCursor);
    });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} id="cursor-dot"
        style={{ position: 'fixed', width: 6, height: 6, borderRadius: '50%',
                 background: '#C9A96E', pointerEvents: 'none', zIndex: 9999,
                 transform: 'translate(-50%, -50%)' }} />
      <div ref={ringRef} id="cursor-ring"
        style={{ position: 'fixed', width: 36, height: 36, borderRadius: '50%',
                 border: '1px solid #C9A96E', pointerEvents: 'none', zIndex: 9998,
                 transform: 'translate(-50%, -50%)', transition: 'width 0.3s, height 0.3s' }} />
    </>
  );
}
```

### 14.6 SectionEyebrow Component
```tsx
// components/ui/SectionEyebrow.tsx
interface Props {
  number: string;
  label: string;
}

export default function SectionEyebrow({ number, label }: Props) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <div className="w-8 h-px bg-accent" />
      <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase">
        {number} — {label}
      </span>
    </div>
  );
}
```

### 14.7 Button Component
```tsx
// components/ui/Button.tsx
interface ButtonProps {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  magnetic?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit';
}

export default function Button({
  variant = 'primary', size = 'md', magnetic = false,
  children, onClick, href, type = 'button'
}: ButtonProps) {
  const base = "inline-flex items-center justify-center font-body font-medium tracking-[0.2em] uppercase transition-all duration-300 cursor-none";
  const sizes = { sm: 'px-5 py-2.5 text-[10px]', md: 'px-7 py-3.5 text-[11px]', lg: 'px-10 py-5 text-[12px]' };
  const variants = {
    primary : 'bg-accent text-black hover:bg-off-white',
    outline : 'border border-accent text-accent hover:bg-accent hover:text-black',
    ghost   : 'text-accent hover:text-white',
  };

  const className = `${base} ${sizes[size]} ${variants[variant]}`;

  if (href) return <a href={href} className={className} data-magnetic={magnetic || undefined}>{children}</a>;
  return <button type={type} className={className} onClick={onClick} data-magnetic={magnetic || undefined}>{children}</button>;
}
```

---

## SECTION 15 — LAUNCH CHECKLIST

### Pre-Launch
- [ ] All placeholder content replaced with real T33 copy
- [ ] Hero video / image sourced and optimized
- [ ] Partner logos collected (SVG preferred)
- [ ] All pages populated in Sanity CMS
- [ ] Contact form tested → Email received ✓ → Telegram message received ✓
- [ ] Auto-reply email looks correct
- [ ] Map centered on correct Jubilee Hills location
- [ ] Custom domain configured and SSL active
- [ ] All environment variables set in Vercel
- [ ] Google Analytics 4 tracking confirmed
- [ ] sitemap.xml generated (`next-sitemap` package)
- [ ] robots.txt configured
- [ ] OG image created (1200×630px)
- [ ] Favicon set (32x32, 180x180 apple-touch)
- [ ] 404 page designed and implemented

### Post-Launch
- [ ] Submit sitemap to Google Search Console
- [ ] PageSpeed Insights score verified (>90 mobile)
- [ ] Accessibility audit (axe DevTools)
- [ ] Cross-browser test: Chrome, Safari, Firefox, Edge
- [ ] Mobile test: iOS Safari, Android Chrome
- [ ] Uptime monitoring: UptimeRobot or Better Uptime (free tier)

---

## SECTION 16 — RECOMMENDED NPM PACKAGES

```json
{
  "dependencies": {
    "next"                     : "^14.2.0",
    "react"                    : "^18.3.0",
    "react-dom"                : "^18.3.0",
    "typescript"               : "^5.4.0",
    "tailwindcss"              : "^3.4.0",
    "@tailwindcss/typography"  : "^0.5.0",
    "gsap"                     : "^3.12.0",
    "@studio-freight/lenis"    : "^1.0.42",
    "@sanity/client"           : "^6.15.0",
    "@sanity/image-url"        : "^1.0.0",
    "next-sanity"              : "^9.0.0",
    "react-hook-form"          : "^7.51.0",
    "zod"                      : "^3.23.0",
    "@hookform/resolvers"      : "^3.3.0",
    "nodemailer"               : "^6.9.0",
    "lucide-react"             : "^0.383.0",
    "mapbox-gl"                : "^3.4.0",
    "@upstash/ratelimit"       : "^1.2.0",
    "@upstash/redis"           : "^1.31.0",
    "next-sitemap"             : "^4.2.0",
    "framer-motion"            : "^11.0.0"
  },
  "devDependencies": {
    "@types/node"              : "^20.0.0",
    "@types/react"             : "^18.0.0",
    "@types/nodemailer"        : "^6.4.0",
    "eslint"                   : "^8.0.0",
    "eslint-config-next"       : "^14.0.0",
    "postcss"                  : "^8.0.0",
    "autoprefixer"             : "^10.0.0"
  }
}
```

---

*END OF KNOWLEDGE BASE*

---
**Document Version**: 1.0  
**Prepared for**: T33 Enterprises LLP Website Build  
**Covers**: Design System · Animation System · All Page Blueprints · Contact Form (Email + Telegram) · CMS Schema · SEO · Deployment · Full Code Snippets  
**Ready for**: AI-assisted build (v0, Cursor, Copilot) or Senior Developer handoff
