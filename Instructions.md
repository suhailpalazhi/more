# Suhail Palazhi — Portfolio Project Brief
> For use with Claude Code or Antigravity. Read this entire file before writing a single line of code.

---

## 0. Critical Overrides — Read First

These override anything else in this document:

1. **NO EMOJIS ANYWHERE.** Not in the Did You Know cards, not in the status block, not in the nav, not anywhere in the HTML output. Replace all emoji with geometric symbols, text abbreviations, or nothing. The site is cinematic and sharp — emojis destroy that. Never use emojis or anything like that which downgrades the site; instead, use only production-quality or production-grade pictures downloaded and put inside an assets folder.
2. **NORMAL SYSTEM CURSOR.** Do not touch the cursor. No `cursor: none`. No custom dot or ring. No JavaScript cursor logic. Use the browser default `cursor: default` everywhere. Do not implement section 5.2 from any older version of this brief.
3. **3D IS BETTER.** Where there is a choice between a flat element and a three-dimensional or depth-enhanced one, choose 3D. Prefer Three.js geometry, CSS 3D transforms, perspective effects, and depth layering wherever they improve the visual.
4. **THE BRIEF IS THE LAW.** Do not invent sections, colors, fonts, or interactions not described here.

---

## 1. What We're Building

A personal portfolio website for **Suhail Palazhi** — a 19-year-old AI & Automation Engineer and generalist from Areekode, Malappuram, Kerala, India.

This is not a generic developer portfolio. The goal is to present the complete person — someone with deep technical skills AND a wide range of other abilities — in a way that is cinematic, professional, and memorable.

**Hosting:** Vercel (Next.js deployment)
**Framework:** Next.js 16 (App Router), Tailwind CSS 4.0, Framer Motion, React Three Fiber.
**Output:** Server-side rendered React components
**Design:** Architectural blueprint aesthetic inspired by Stripe Press and Oryzo.

---

## 2. File Structure

```
/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── ...
├── components/
│   ├── effects/
│   ├── layout/
│   ├── sections/
│   └── ui/
├── lib/
│   └── design-tokens.ts
├── public/
└── PORTFOLIO_BRIEF.md
```

---

## 3. Design System

### Colors
```css
--bg:      #0a0a0a   /* near-black background */
--fg:      #f0ede6   /* warm off-white text */
--accent:  #0047ab   /* blue — architectural blueprint */
--muted:   #3a3a3a   /* dark borders */
--mid:     #777777   /* secondary text */
--surface: #111111   /* slightly lifted surface */
--border:  rgba(240,237,230,0.08)
--grid:    rgba(0,71,171,0.15)  /* blueprint grid */
```

Every hex value in the codebase must come from these tokens. No hardcoded colors outside design-tokens.ts.

### Typography
- **Inter** — all body text, UI labels, descriptions
- **IBM Plex Mono** (300/400/500/600) — monospace details, tags, eyebrow labels, status text

### Visual Rules
- **Sharp edges.** `border-radius: 0` everywhere. No rounded corners.
- **No emojis.** None. Not one.
- **Blueprint grid overlay:** Fixed background grid pattern for architectural feel.
- **Sections separated** by thin borders.
- **Section label style:** `// LABEL TEXT` — IBM Plex Mono, accent color, uppercase, letter-spacing.
- **Normal system cursor** — no custom cursor, no JS cursor tracking, no `cursor: none`.
- **Measurement Labels:** Small absolute-positioned spans showing height/width in mono font.

### Aesthetic
Inspired by: Stripe Press, Oryzo, architectural blueprints.
Feeling: **Dark. Technical. Architectural. Premium.**
Professional who presents themselves as capable, interesting, and precise.

---

## 4. Personal Information

| Field | Value |
|-------|-------|
| Name | Suhail Palazhi |
| Age | 19 (born September 6, 2006) |
| Location | Areekode, Malappuram, Kerala, India |
| Languages | Malayalam (native), English (fluent) |
| Education | BCA @ Jamia Nadwiyya, 2024–2028 |
| Previous training | Junior Software Dev (VHSE), KELTRON Advanced Python |
| Email | mhdsuhailplayi@gmail.com |
| Instagram | https://www.instagram.com/suhail_plzh/ |
| Upwork | https://www.upwork.com/freelancers/~019c1cbd1209d28cb5 |
| Freelancer | https://www.freelancer.com/u/SuhailPalazhi0 |
| GitHub | https://github.com/suhailpalazhi |
| LinkedIn | https://www.linkedin.com/in/muhammed-suhail-p-b81500347/ |
| X (Twitter) | https://x.com/suhail_palayi |
| Hashnode | https://hashnode.com/@suhail-palazhi |

---

## 5. Sections — Full Spec

### 5.1 Hero
- `min-height: 100vh`, flex column, justify-center, padding 0 6rem on desktop
- Particle field background (Three.js via React Three Fiber)
- Blueprint grid overlay fixed
- Eyebrow: "AI & Automation Engineer" — IBM Plex Mono, accent, uppercase
- Name: Inter light, `clamp(3rem, 8vw, 8rem)`, tracking-tight
  - "SUHAIL" — `var(--fg)`
  - "PALAZHI" — `var(--accent)`
  - Line mask reveal animation with Framer Motion
- Description: max-width 32rem, text-lg, fg/80
- CTAs: BlueprintButton components, "View Work" primary, "Download CV" secondary

**Hero description — exact text:**
> I figure things out. Whether it's building a voice-controlled AI, automating hours of manual data entry, or picking up a new skill in a week to ship a project — I don't care about buzzwords. I care about building things that actually work.

### 5.2 About
Two-column grid `grid-cols-1 md:grid-cols-2`, gap-16, items-start.

**Left column:**
- Label: `// About me`
- H2: "19. From Areekode. Dangerous." — Inter, clamp(2.5rem, 3vw, 4.5rem)
- Two paragraphs (exact text below)
- Status block: border thin, surface bg, rows with mono font
- Interest chips: small bordered tags, hover accent

**Exact about text:**

Paragraph 1:
> I started at 16 — logo design, video editing, thumbnail work — just to see if I could get paid for something I built. Turns out I could. That was the only confirmation I needed.

Paragraph 2:
> Since then I've gone through vocational training in Junior Software Development, industry training at KELTRON, a BCA at Jamia Nadwiyya, and somewhere in between — taught LaTeX to my seniors, scripted YouTube content, wired ethernet cables, and built Python systems that replaced hours of manual work. I don't specialise. I follow where the value is and figure the rest out on the way.

**Status block rows (no emojis — use these symbols):**
```
> Currently building: AI agents & automation systems
~ Education: BCA @ Jamia Nadwiyya (2024–2028)
+ Platforms: Freelancer · Upwork · Direct
* Response time: Usually within 24 hours
```

**Interest chips:** AI Prototyping, Automation, Web Scraping, Design, Teaching, Content Creation, Bodybuilding, Photography, Problem Solving

**Right column:**
- Photo placeholder or monogram
- Stats grid: 2x2, thin borders, hover effects
  - 3+ Years active
  - 20+ Projects shipped
  - 5* Client rating
  - INF Problems solved

### 5.3 Timeline
- Label + H2: "The Road / So Far." — "So Far." in accent
- Vertical line with gradient
- Timeline items with staggered reveals

**Events:**
- 2022 — Early Hustle: First Freelance Gigs
- 2022–2024 — Finding Code: Junior Software Development (VHSE)
- Late 2023 — Industry: Advanced Training at KELTRON
- 2024–Present — Scaling: BCA & Global Clients
- 2025–Future — Intelligent Systems

### 5.4 Skills
- Label + H2: "What I / bring."
- Skills with progress bars, tags, levels
- Hover effects with padding shift

### 5.5 Projects
- Label + H2: "What I've / built."
- Project cards or accordion

### 5.6 Blog
- Label + H2: "The / Blog."
- Blog post cards

### 5.7 Contact
- H2: "Got a / project? / Let's talk."
- Contact links with arrows

### 5.8 Footer
- Border top, padding, copyright and location

---

## 6. Three.js Background

Using @react-three/fiber and @react-three/drei.

Particle field with depth, mouse parallax, architectural feel.

---

## 7. Coding Rules

- **Atomic Components:** Keep components small and specialized.
- **Caveman Efficiency:** Files under 100 lines.
- **Architect Style:** Use for UI components.
- **No Yapping:** Code first, brief explanation second.
- **Framer Motion:** Custom cubic-bezier curves, no ease-in-out.

---

## 8. SEO & Meta Tags

```tsx
export const metadata: Metadata = {
  title: "Suhail Palazhi — AI & Automation Engineer",
  description: "19-year-old AI & Automation Engineer from Kerala. Python, web scraping, data analytics, AI agents, and a lot more.",
  openGraph: {
    title: "Suhail Palazhi | Portfolio",
    description: "AI Engineer. Generalist. Builder. From Areekode, Kerala.",
  },
  twitter: {
    card: "summary_large_image",
  },
};
```

---

## 9. High-End Polish

- Blueprint grid overlay
- Measurement labels on containers
- Noise textures on dark backgrounds
- Custom cubic-bezier transitions