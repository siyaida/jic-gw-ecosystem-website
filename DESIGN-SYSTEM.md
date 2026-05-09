# JIC × GW Ecosystem — Design System v2.0

## Philosophy

NASA/McKinsey-level cyberpunk-institutional polish. Every pixel conveys precision, every animation communicates operational readiness. The aesthetic bridges Saudi institutional gravitas with cutting-edge digital-native confidence.

---

## Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--bg` | `#020204` | Page background — near-black with blue undertone |
| `--surface` | `#0a0a0f` | Card backgrounds |
| `--elevated` | `#111118` | Elevated surfaces, terminal headers |
| `--cyan` | `#00f0ff` | Primary accent — CTAs, highlights, active states |
| `--cyan-dim` | `rgba(0,240,255,0.15)` | Subtle cyan backgrounds, glows |
| `--cyan-glow` | `rgba(0,240,255,0.4)` | Hover glow intensity |
| `--gold` | `#C9A227` | Secondary accent — premium elements, important metrics |
| `--gold-dim` | `rgba(201,162,39,0.2)` | Subtle gold backgrounds |
| `--orange` | `#ff6b35` | Warnings, attention-grabbing elements |
| `--success` | `#00ff88` | Positive states, shipped badges, live indicators |
| `--danger` | `#ff4444` | Errors, critical alerts |
| `--text` | `#e8e8e8` | Primary text |
| `--text-muted` | `#8899a6` | Secondary text, labels |
| `--border` | `#1a1a2e` | Default borders |
| `--border-glow` | `rgba(0,240,255,0.3)` | Hover/active border color |

---

## Typography

| Role | Font | Weights | Usage |
|------|------|---------|-------|
| Body | Inter | 400, 500, 600, 700, 800 | All body text, UI labels |
| Mono | JetBrains Mono | 400, 500, 600, 700 | Code, data, badges, numbers |

### Scale
- Hero H1: `clamp(2rem, 5vw, 3.5rem)` — weight 800
- Section H2: `clamp(1.5rem, 3vw, 2.25rem)` — weight 700
- Card H3: `1.1rem–1.25rem` — weight 700
- Body: `0.875rem–1rem` — weight 400
- Mono data: `0.65rem–1.75rem` — weight 700

---

## Spacing & Layout

- Max content width: `1400px`
- Section padding: `5rem 2rem` (desktop), `3rem 1rem` (mobile)
- Card padding: `1.5rem`
- Card border-radius: `16px`
- Grid gap: `1rem` (default), `1.5rem` (large)

---

## Animation Principles

### Easing
- **Primary:** `cubic-bezier(0.22, 1, 0.36, 1)` — "expo out" feel, snappy start, elegant settle
- **Used for:** reveals, hovers, transitions, bar charts, gauges, tabs

### Durations
- Micro-interactions: `0.2s–0.3s`
- Reveals: `0.6s–0.7s`
- Complex animations: `1.2s–1.8s`

### Patterns
- **Stagger:** Up to 1.0s delay across sibling elements (`reveal-delay-1` through `reveal-delay-10`)
- **Pulse:** Orb breathing, badge breathing — `3s–8s` cycles
- **Glitch:** Random 0.3s disruption every 8–15s on key headings
- **Holographic:** Sprint card borders shift gradient position continuously

---

## Component Library

### Cards
- `.card` — standard surface card with hover lift + cyan border glow
- `.card-glow` — gradient border glow on hover
- `.glass-card` — frosted glass effect with backdrop-filter
- `.sprint-card` — holographic border animation on hover
- `.interactive-glow` — cyan glow on hover/focus

### Badges
- `.badge-shipped` — green, mission accomplished
- `.badge-active` — cyan, in progress
- `.badge-warning` — orange, attention needed
- `.badge-breathe` — subtle pulse animation

### Terminal
- Dark background (`#0d0d12`)
- Three-dot header (danger, orange, success)
- Syntax highlighting: `.cmd` (cyan), `.str` (success), `.comment` (gray), `.kw` (orange), `.num` (gold), `.fn` (cyan)
- Scanline sweep animation
- Blinking cursor element

### Data Visualization
- `.bar-chart` — flex-based bars with gradient fill, animated height on scroll
- `.gauge` — SVG circle with `stroke-dashoffset` animation
- `.funnel` — stacked horizontal bars with step glow activation

### Navigation
- `.nav-glass` — fixed, blurred, bordered
- Animated underline on hover/active (width expands from center)
- Mobile drawer with focus trap

---

## Effects System

| Effect | Class | Description |
|--------|-------|-------------|
| Perspective Grid | `.perspective-grid` | Dual-layer CSS 3D grid with reverse animation |
| Scanlines | `.scanlines` | 4px repeating horizontal line overlay |
| Vignette | `.vignette` | Radial edge darkening |
| Noise | `.noise-overlay` | SVG fractal noise at 2.5% opacity |
| Glitch | `.glitch` | Pseudo-element text displacement |
| CRT Flicker | `.crt-flicker` | Subtle opacity jitter |

---

## Responsive Breakpoints

| Breakpoint | Behavior |
|------------|----------|
| `≤768px` | Mobile nav, stacked layouts, 2-col stats, hidden timeline line |
| `>768px` | Desktop nav, multi-column grids, full timeline |

### RTL Support
All layouts support Arabic RTL via `html[dir="rtl"]` selectors:
- Flex directions reversed
- Table headers right-aligned
- Scroll-to-top button mirrored
- Search icon position adjusted

---

## Accessibility

- Skip links for keyboard navigation
- ARIA roles on all interactive components
- Focus-visible outlines on all focusable elements
- Reduced motion media query support
- Semantic HTML5 landmarks
- Color contrast ratios meet WCAG AA

---

## File Structure

```
jic-gw-ecosystem-website/
├── index.html           # Home / Overview
├── sprints.html         # 12 Sprints detail
├── stack.html           # Tech Stack
├── content.html         # Content Library (tabs + accordion)
├── dashboard.html       # Analytics Dashboard
├── 404.html             # Terminal-style error page
├── css/
│   └── style.css        # Design system + all styles
├── js/
│   └── main.js          # All interactivity
├── DESIGN-SYSTEM.md     # This file
└── ENHANCEMENT-LOG.md   # Change history
```
