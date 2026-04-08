# Design Brief: AutoRevenue AI

**Purpose**: Multi-stream automated revenue platform combining SaaS, digital products, affiliate content, and pay-per-use AI tools with admin dashboard.

**Visual Direction**: Dark futuristic premium SaaS. Deep navy backgrounds with electric blue and emerald green accents. Evokes automation, trust, and cutting-edge AI. No generic blue defaults — all colors intentional and mood-specific.

## Color Palette

| Token | Light | Dark | Purpose |
|:------|:------|:-----|:--------|
| Background | `0.99 0 0` | `0.14 0 0` | Primary surface |
| Card | `0.96 0 0` | `0.19 0.05 220` | Elevated containers, blue-tinted dark |
| Primary (Electric Blue) | `0.58 0.18 259` | `0.63 0.22 259` | CTAs, active states, hero accents |
| Accent (Emerald) | `0.62 0.18 147` | `0.68 0.20 147` | Success flows, positive indicators |
| Destructive (Red) | `0.55 0.22 25` | `0.65 0.19 22` | Warnings, errors |
| Foreground | `0.15 0 0` | `0.95 0 0` | Text, high contrast |
| Border (Blue-tinted) | `0.88 0.02 220` | `0.25 0.03 220` | Subtle dividers, card edges |

## Typography

- **Display**: General Sans (geometric, modern, futuristic)
- **Body**: DM Sans (neutral, readable, professional)
- **Mono**: JetBrains Mono (code, data, technical elements)

**Scale**: 12 → 14 → 16 → 18 → 20 → 24 → 32 → 48 (px, base 16)

## Structural Zones

| Zone | Surface | Treatment | Purpose |
|:-----|:--------|:----------|:--------|
| Header/Nav | Elevated card | `bg-card` + `border-b border-border` | Navigation, branding |
| Hero (Landing) | Background + Overlay | Gradient accent text, electric blue CTA | First impression, trust |
| Content Grid | Background | `bg-background`, cards on `bg-card` | Revenue stream features |
| Dashboard (Admin) | Layered cards | `bg-card` with `glow-primary`, chart overlays | Real-time data visualization |
| Footer | Muted section | `bg-muted/20` + `border-t border-border` | Legal, links |

## Component Patterns

- **Buttons**: Primary (electric blue, solid), Secondary (dark outline), Ghost (text-only)
- **Cards**: Thin border (`border-border`), dark background (`bg-card`), rounded-sm (`0.5rem`)
- **Input/Textarea**: `bg-input` with `border-border`, `focus:ring focus:ring-primary`
- **Badge**: Colored backgrounds for status (accent for active, destructive for error)
- **Avatar**: Circular, neutral background with initials or image

## Motion & Effects

- **Transition Default**: `transition-smooth` (0.3s cubic-bezier)
- **Glow Effects**: `.glow-primary` and `.glow-accent` for interactive highlights
- **Pulse**: `.pulse-soft` for live data indicators (3s, opacity 1 → 0.7 → 1)
- **Gradient Accent**: Linear gradient from primary to accent (135°) for hero text

## Spacing & Density

- **Padding**: 8px → 12px → 16px → 24px → 32px (spacing scale)
- **Gap**: 16px (default), 24px (section separators), 8px (tight groups)
- **Density**: Compact in dashboard tables, spacious in marketing sections

## Anti-patterns

- No rainbow palettes; no generic blue defaults
- No bouncy animations; smooth, purposeful transitions only
- No full-page gradients; depth via layered cards and borders
- No glowing neon shadows; professional, subtle elevation only

## Signature Detail

Electric blue glow on hover for interactive elements (cards, buttons) — signals "live", "responsive", and "premium automation".
