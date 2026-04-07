# Design Brief — Copie Past-e

**Tone & Aesthetic:** Retro-futuristic 1980s cyberpunk time-travel. Neon glow, sharp geometry, synthwave palette. Unmistakable and memorable.

## Palette (OKLCH)

| Token | OKLCH | Usage |
|-------|-------|-------|
| Background | `0.12 0 0` | Main surface, almost-black |
| Card | `0.18 0 0` | Listing cards, lifted surfaces |
| Foreground | `0.95 0 0` | Primary text, near-white |
| Primary (Electric Blue) | `0.65 0.22 262` | Buttons, highlights, interactive focus |
| Accent (Neon Yellow) | `0.72 0.19 84` | Call-to-action (Import), danger alerts |
| Muted | `0.28 0 0` | Dimmed UI, secondary elements |
| Destructive (Hot Red) | `0.65 0.25 16` | Delete, critical warnings |

## Typography

| Layer | Font | Usage |
|-------|------|-------|
| Display | Space Grotesk | Headings, nav logo, page titles — geometric, futuristic weight |
| Body | General Sans | Main text, descriptions, UI labels — clean, neutral |
| Mono | JetBrains Mono | Timestamps, code snippets, technical info |

## Structural Zones

| Zone | Background | Border | Treatment |
|------|------------|--------|-----------|
| Header/Nav | `bg-card` | `border-b border-primary/60` | Logo in Space Grotesk, Import button `bg-accent glow-yellow` |
| Content | `bg-background` | — | Dashboard timeline with alternating listings |
| Listing Card | `bg-card` | `border-primary/60` | Blue left-side accent strip, hover glow |
| Import Modal | `bg-popover` | `border-primary` | Form with yellow submit button, animation zone |
| Footer | `bg-background` | — | Minimal, muted text |

## Spacing & Density

- **Compact:** Listing cards, tight form inputs (0.5rem padding, minimal gaps)
- **Breathing room:** Top-level sections (2rem margin between timeline entries)
- **Icon scale:** 18–24px for nav; 16px inline
- **Margin scale:** 0.5rem, 1rem, 1.5rem, 2rem (no arbitrary gaps)

## Component Patterns

- **Buttons:** Yellow `bg-accent` with `glow-yellow` on hover/focus; blue `bg-primary` for secondary actions
- **Cards:** `bg-card neon-border-blue` with subtle `glow-blue` on hover (fast transition)
- **Form inputs:** `bg-input border-primary/40` with focus ring in blue
- **Badges:** Accent color with black text; destructive in red
- **Loading state:** Spinning yellow dot with `animate-pulse` and `animate-spin`

## Motion & Animation

- **Transitions:** `transition-smooth` (0.3s ease-out) for all interactive elements
- **Import animations:** Sequential lightning strike (0.6s), clock spin (1.2s), yellow glow pulse (final state)
- **Hover:** Blue glow on cards/buttons; slight scale-up (no bounce)
- **Focus:** Neon blue ring, 2px inset

## Signature Detail

**Neon glow on interactive surfaces** — every button, card, and input has a subtle `glow-blue` or `glow-yellow` aura that activates on hover/focus. Glow intensity increases with prominence. This creates the cyberpunk, time-travel arcade feel.

## Constraints

- Minimal UI — no decorative gradients, no floating shapes, no neumorphism
- No rounded corners except `rounded-sm` (4px) on inputs/buttons
- All colors derived from token palette — no arbitrary hex values
- Dark mode only (no light theme)
- Animations are snappy (0.2s–0.6s range); no long transitions
- Text contrast always AA+ (checked at design time)
