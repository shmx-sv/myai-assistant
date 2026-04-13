# Design Brief: MyAI

## Tone & Differentiation
Refined futurism: high-tech, trustworthy, premium. Emotional human-centered AI product. Soft glowing accents replace neon chaos. Feels like OpenAI or Notion — sophisticated, not sci-fi.

## Color Palette

| Token | Light OKLCH | Dark OKLCH | Purpose |
|-------|-----------|-----------|---------|
| primary | 0.65 0.12 264 | 0.65 0.12 264 | Electric blue — trust, intelligence |
| secondary | 0.75 0.15 280 | 0.75 0.15 280 | Purple accent — personality |
| accent | 0.7 0.18 300 | 0.7 0.18 300 | Violet highlight — call-to-action |
| background | 0.99 0 0 | 0.09 0 0 | Off-white light / near-black dark |
| foreground | 0.12 0 0 | 0.96 0 0 | Deep charcoal / bright white |
| card | 0.97 0 0 | 0.13 0 0 | Elevated surfaces |
| muted | 0.92 0 0 | 0.18 0 0 | Subtle backgrounds |
| destructive | 0.55 0.22 25 | 0.65 0.19 22 | Error red (warm, not aggressive) |

## Typography

| Role | Font | Usage |
|------|------|-------|
| display | General Sans (400, 600, 700) | Headlines, hero, section titles — geometric, modern |
| body | Inter (400, 500, 600) | Body copy, UI text — refined, readable |
| mono | Geist Mono | Code blocks, technical labels |

**Type Scale:** 12px base (sm), 14px (default), 16px (md), 20px (lg), 24px (xl), 32px (2xl), 48px (3xl).

## Elevation & Depth

**Shadows & Glows:**
- `--glow-sm`: 0 0 12px rgba(102, 140, 255, 0.2) — subtle card enhancement
- `--glow-md`: 0 0 24px rgba(102, 140, 255, 0.35) — hover state
- `--glow-lg`: 0 0 40px rgba(102, 140, 255, 0.5) — hero/featured elements
- `.card-elevated`: border (border/30) + semi-transparent bg (card/50) + backdrop-blur-md

**Gradients:**
- Primary: 135° from electric blue (264°) to violet (300°)
- Accent: 135° from violet to purple

## Structural Zones

| Zone | Treatment | Purpose |
|------|-----------|---------|
| Header | `bg-card/30 backdrop-blur border-b border-border/20` | Navigation, subtle presence |
| Hero | `bg-gradient-primary card-elevated` | Full-viewport hero, animated visuals |
| Features | `grid grid-cols-1 md:grid-cols-3 gap-6 card-elevated glow-sm` | 7 feature cards, hover glow-md |
| Timeline | `card-elevated` | 3-step how-it-works, connected by lines |
| Privacy | `bg-muted/30 border-t border-border/30` | Trust messaging, ethical AI statement |
| Footer | `bg-card/20 border-t border-border/20` | Links, branding, low visual weight |

## Component Patterns

- **Buttons:** `btn-primary` (gradient-primary + hover:glow-md) or `btn-secondary` (border + hover:border-primary/50). Both use transition-smooth.
- **Cards:** `.card-elevated` base + `feature-card` hover (translateY(-4px) + glow-md). Status badges: `.badge-accent` (accent/20) or `.badge-active` (green/30).
- **Input Fields:** `.input-glow` (border-border/30, bg-card/30, backdrop-blur-sm). Focus: border-primary/50, bg-card/50, var(--glow-sm).
- **Message Bubbles:** `.message-bubble` base + `.ai` (gradient bg + primary border) or `.user` (muted bg + border). Animated entrance via stagger utilities.
- **Text Accents:** `text-glow` for key headlines in dark mode. Gradient text via `bg-gradient-primary` + `bg-clip-text text-transparent`.
- **CTA Sections:** `bg-gradient-accent` or `bg-gradient-primary` with foreground text. Button: `btn-primary` inside with `hover:glow-md`.
- **NEW — Stats Counter:** `.stats-counter` (gradient text with count-up animation, displays large glowing numbers). `.stats-value` applies count-up keyframe for 2s entrance.
- **NEW — Waitlist Modal:** `.modal-overlay` (fade-in 0.3s, backdrop-blur), `.modal-content` (scale-in 0.4s cubic-bezier). Input: `.input-glow`. CTA: `btn-primary`.
- **NEW — Onboarding Quiz:** `.quiz-container` (fade-in-up), `.quiz-step` (fade-in 0.4s), `.quiz-option` (card/40 border, rounded-lg, hover → border-primary/40 + glow-sm). `.quiz-option.selected` applies gradient-primary bg, primary border/80, glow-md. `.quiz-result` (scale-in 0.5s, displays personalized AI suggestion).

## Motion & Animation

| Animation | Duration | Easing | Usage |
|-----------|----------|--------|-------|
| fade-in | 0.5s | ease-out | Page load, section reveals |
| fade-in-up | 0.6s | ease-out | Cards, messages, default entrance |
| scale-in | 0.4s | ease-out | Interactive element focus |
| count-up | 2s | ease-out | **NEW: animated stats counter in hero** |
| fade-out | 0.3s | ease-in | Quiz step transitions |
| float | 3s infinite | ease-in-out | Hero illustration, accent elements |
| float-delayed | 4s infinite (1.5s delay) | ease-in-out | Secondary floating elements |
| pulse-glow | 2s infinite | ease-in-out | Glowing effect on featured cards |
| slide-in-right | 0.5s | ease-out | Message bubbles from right (user) |
| slide-in-left | 0.5s | ease-out | Message bubbles from left (AI) |
| transition-smooth | 0.3s | cubic-bezier(0.4, 0, 0.2, 1) | Hover states, interactive |
| **Staggered**: `animate-stagger-1/2/3/4` | 0.6s each | ease-out | List items with 100ms delays |

## Spacing & Rhythm

- **Base unit:** 4px (Tailwind default)
- **Section padding:** `py-16 md:py-24` (64–96px vertical)
- **Horizontal:** `px-4 md:px-8 lg:px-12` (responsive to content width)
- **Card gaps:** `gap-6` (24px) for grid, `gap-4` (16px) for dense layouts
- **Text rhythm:** 1.6 line-height for body, 1.2 for headlines

## Signature Detail

**Layered interactivity: soft borders glow on hover, message bubbles animate in staggered sequences, glowing input fields on focus, gradient buttons with persistent glow.** Creates a tactile, premium feel without harshness — feels alive, responsive, and intentional. Interactive elements compound depth through motion choreography rather than static shadows. **New features include:** animated stats counter in hero (count-up effect with gradient text), waitlist modal triggered from navbar (scale-in entrance with backdrop blur), interactive onboarding quiz with fade-in-up step transitions and selection feedback (gradient highlight on quiz-option select), and personalized result card (scale-in reveal with glow).

## Constraints & Guardrails

- ✅ Dark theme primary (light mode secondary if needed)
- ✅ Blue/purple palette only — no rainbow or accent chaos
- ✅ Soft glows via custom shadows — NO neon, NO harsh borders
- ✅ Glassmorphism (backdrop-blur) on premium cards only
- ✅ Animations orchestrated — fade-in-up for cards, float for illustrations, no bounce
- ❌ NO default Tailwind colors or shadows
- ❌ NO arbitrary color classes — all via tokens
- ❌ NO overly bright text (maintain AA+ contrast)
- ❌ NO scattered animations — intentional choreography

