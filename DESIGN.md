---
name: Chromatic Gambit
colors:
  surface: '#111319'
  surface-dim: '#111319'
  surface-bright: '#373940'
  surface-container-lowest: '#0c0e14'
  surface-container-low: '#191b22'
  surface-container: '#1e1f26'
  surface-container-high: '#282a30'
  surface-container-highest: '#33343b'
  on-surface: '#e2e2eb'
  on-surface-variant: '#e8bcbe'
  inverse-surface: '#e2e2eb'
  inverse-on-surface: '#2e3037'
  outline: '#ae8789'
  outline-variant: '#5e3e41'
  surface-tint: '#ffb2b8'
  primary: '#ffb2b8'
  on-primary: '#67001d'
  primary-container: '#ff506e'
  on-primary-container: '#5b0018'
  inverse-primary: '#be003d'
  secondary: '#ddfcff'
  on-secondary: '#00363a'
  secondary-container: '#00f1fe'
  on-secondary-container: '#006a70'
  tertiary: '#69dba8'
  on-tertiary: '#003825'
  tertiary-container: '#27a475'
  on-tertiary-container: '#00311f'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdadb'
  primary-fixed-dim: '#ffb2b8'
  on-primary-fixed: '#40000f'
  on-primary-fixed-variant: '#91002d'
  secondary-fixed: '#74f5ff'
  secondary-fixed-dim: '#00dbe7'
  on-secondary-fixed: '#002022'
  on-secondary-fixed-variant: '#004f54'
  tertiary-fixed: '#86f8c3'
  tertiary-fixed-dim: '#69dba8'
  on-tertiary-fixed: '#002114'
  on-tertiary-fixed-variant: '#005237'
  background: '#111319'
  on-background: '#e2e2eb'
  surface-variant: '#33343b'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '900'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md-mobile:
    fontFamily: Montserrat
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-padding: 24px
  grid-gutter: 16px
  board-gap: 2px
---

## Brand & Style

This design system establishes a high-octane, competitive atmosphere for a 2v2 chess experience. The brand personality is electric, youthful, and precision-engineered, moving away from the traditional "stuffy" chess aesthetic toward a gaming-centric "e-sports" feel. 

The visual style is a fusion of **Glassmorphism** and **High-Contrast Neon**. By utilizing a deep, neutral foundation, we allow the full-spectrum rainbow palette to serve as functional data-vis and emotional highlights. Surfaces feature frosted transparency, multi-layered background blurs, and vibrant inner glows to create a sense of depth and digital sophistication.

## Colors

The palette is anchored by a "Midnight Obsidian" neutral base, which prevents the spectrum colors from becoming visually overwhelming. 

- **The Spectrum:** Use these seven colors specifically for team identification (Team A: Warm colors, Team B: Cool colors) and board state logic (e.g., Green for valid moves, Red for checks, Violet for special abilities).
- **Surface Logic:** Backgrounds use `#0F1117`. Elevated panels use a semi-transparent version of the neutral color with a `backdrop-filter: blur(20px)`.
- **Accents:** Neon glows should utilize the spectrum colors with a high saturation and 50% opacity spread to simulate light emission.

## Typography

The typography system prioritizes impact and readability under pressure. 

- **Headlines:** Montserrat provides a geometric, bold foundation for scoreboards and player names. Use "Black" (900) weight for large display moments to anchor the high-energy vibe.
- **Body:** Inter handles all system messages and chat functionality, ensuring maximum legibility against complex glass backgrounds.
- **Labels:** JetBrains Mono is used for coordinate systems (A1-H8) and move history logs, reinforcing the technical, "calculated" nature of chess.

## Layout & Spacing

The design system utilizes a **Fluid Grid** for the UI overlay, while the central board remains a **Fixed Aspect Ratio** container.

- **The Chess Board:** Squares should have a 2px gap to allow background "glows" to bleed through the grid, creating a laser-etched appearance.
- **Player Quadrants:** In 2v2 mode, player cards are positioned at the four corners of the viewport on desktop, and stacked in pairs at the top and bottom on mobile.
- **Responsive Behavior:** Below 768px, the Move History log collapses into a bottom-sheet drawer to maximize the board's surface area.

## Elevation & Depth

Hierarchy is established through **Luminous Stacking**:

1.  **Floor (Level 0):** Pure Obsidian `#050505`.
2.  **Board Level (Level 1):** Dark grey glass squares (10% opacity white fill) with 1px internal strokes.
3.  **UI Panels (Level 2):** 20% opacity white fill with `backdrop-filter: blur(12px)`.
4.  **Active/Hover State (Level 3):** Add a 2px "Neon Border" using a spectrum color and an external `box-shadow` of 12px blur with the same color at 30% opacity.

Avoid traditional black shadows; use colored "ambient glows" to suggest light being emitted from the chess pieces and UI elements onto the dark background.

## Shapes

The shape language is "Tech-Modern." While the chess board squares remain sharp or very slightly rounded (2px), all UI containers and player cards use a 0.5rem (8px) radius to feel more approachable and like contemporary hardware.

- **Player Avatars:** Use a "squircle" shape rather than a perfect circle.
- **Buttons:** Use a 1rem (16px) radius for a "pill-lite" look that contrasts with the square nature of the chess board.

## Components

### The Chess Board
Tiles are not solid colors. Use a subtle gradient (top-to-bottom) and a thin 1px inner stroke. Active squares (valid moves) should pulse with a `spectrum-green` outer glow.

### Player Cards
Each card features a high-gloss glass background. Include a prominent "Status Glow" bar at the bottom of the card—this bar changes color through the spectrum based on remaining turn time (Green -> Yellow -> Red).

### Move History Log
Monospaced text on a semi-transparent dark strip. Use the spectrum colors to highlight piece names (e.g., "Knight" in Blue, "Queen" in Violet) to make the log scanable at a glance.

### Action Buttons
Primary actions (Move, Capture) use a full-color gradient fill from the spectrum. Secondary actions (Resign, Draw) use "Ghost" styles with a thin neon-colored border.

### Chips & Indicators
Small, pill-shaped tags used for "Check," "Double Check," or "Partner Turn." These should use high-contrast white text on a spectrum-colored background with a slight blur behind them.