# Design Brief — Music Library

## Aesthetic Direction
Modern editorial minimalism. Warm indigo with musical sophistication. Album artwork is the hero; cards float on deep backgrounds. Curated collection feeling, not corporate utility.

## Palette (OKLCH)
| Role | Light | Dark | Usage |
|------|-------|------|-------|
| Background | 0.97 L | 0.12 L | Page base, breathing room |
| Card | 1.0 L, +0.005 C | 0.16 L, +0.01 C | Album containers, elevated |
| Primary (Indigo) | 0.45 L, 0.15 C, 265° | 0.65 L, 0.18 C, 265° | Actions, sidebar active |
| Accent (Amber) | 0.65 L, 0.24 C, 43° | 0.7 L, 0.22 C, 43° | Highlights, play buttons |
| Foreground | 0.25 L | 0.95 L | Text, hierarchy |
| Border | 0.9 L | 0.25 L | Dividers, subtle structure |
| Muted | 0.92 L | 0.2 L | Inactive, secondary text |

## Typography
| Tier | Family | Usage |
|------|--------|-------|
| Display | Space Grotesk 700 | Headers, song titles |
| Body | DM Sans 400–600 | Song details, descriptions |
| Mono | Geist Mono 400 | Meta info, timestamps (future) |

## Structural Zones
| Zone | Treatment | Depth |
|------|-----------|-------|
| Sidebar Navigation | `bg-card` + `border-r` subtle | Level 0 |
| Main Content | `bg-background` | Base |
| Song Card | `bg-card` + shadow | Elevated |
| Player Bar | `bg-card` + `border-t` | Fixed bottom |
| Modals | `bg-popover` + overlay | Top layer |

## Component Patterns
- **Song Card**: Album cover (4:3 aspect), title + artist + album overlaid or below, 3-dot edit menu, hover lift
- **Library Grid**: Responsive 2–4 columns (sm/md/lg), 1rem gap, mobile collapse to single column
- **Input Fields**: `bg-input` with `border` and `focus:ring` (indigo), placeholder muted
- **Buttons**: Amber accent for primary actions (Add Song, Save), indigo for secondary navigation
- **Player Interface**: Large album art display (16:9), song info centered, play/pause prominent, progress bar

## Motion & Interactions
- Smooth transitions on hover (0.3s cubic-bezier)
- Card lift on hover (shadow elevation)
- Fade-in for modals
- Snappy button feedback (50ms scale)

## Constraints & Guardrails
- No gradients (album art is the visual hero)
- No animations beyond smooth transitions
- Max 3 text colors in view (foreground, muted-foreground, accent)
- Whitespace: 1rem minimum between card rows
- Audio player always accessible (fixed or persistent)

## Signature Detail
Album artwork prominence: cards showcase cover images with generous padding, slight border radius (8px), and subtle shadow. Music library feel, not generic CRUD.

## Dark Mode
Default theme: dark mode optimized. Indigo primary feels natural in low light. Amber accents pop against dark backgrounds. Cream cards create depth and focal points.
