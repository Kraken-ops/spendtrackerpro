# SpendTrackerPro — Design System

> **Codename:** Lumina Ledger
> **Source:** Stitch MCP · `projects/14144118656043335208`
> **Color Mode:** Dark · **Device:** Desktop
> **Last Synced:** 2026-08-03

---

## Brand & Style

The design system is engineered for a high-performance AI expense tracking SaaS. The brand personality is **precise, intelligent, and unobtrusive**, acting as a sophisticated "silent partner" in financial management.

The aesthetic follows a **Sleek Minimalism** approach with a focus on dark-mode ergonomics. It utilizes deep charcoal foundations to reduce eye strain, punctuated by high-contrast accents that signify action and positive financial health. The style prioritizes clarity through generous whitespace and a "content-first" hierarchy, where UI chrome is minimized to let data and AI insights lead.

---

## Color Palette

### Brand Accent Colors

| Role | Hex | Usage |
|---|---|---|
| **Primary (Electric Indigo)** | `#6366f1` | Primary actions, active states, AI-generated highlights |
| **Secondary (Emerald Green)** | `#10b981` | Positive financial trends, savings, "complete" states |
| **Tertiary (Rose)** | `#f43f5e` | Over-budget alerts, errors, critical deletions |
| **Neutral / Background** | `#121212` | Base canvas layer |

### Full Material-style Token Map

#### Primary

| Token | Hex |
|---|---|
| `primary` | `#c0c1ff` |
| `on-primary` | `#1000a9` |
| `primary-container` | `#8083ff` |
| `on-primary-container` | `#0d0096` |
| `inverse-primary` | `#494bd6` |
| `primary-fixed` | `#e1e0ff` |
| `primary-fixed-dim` | `#c0c1ff` |
| `on-primary-fixed` | `#07006c` |
| `on-primary-fixed-variant` | `#2f2ebe` |

#### Secondary

| Token | Hex |
|---|---|
| `secondary` | `#4edea3` |
| `on-secondary` | `#003824` |
| `secondary-container` | `#00a572` |
| `on-secondary-container` | `#00311f` |
| `secondary-fixed` | `#6ffbbe` |
| `secondary-fixed-dim` | `#4edea3` |
| `on-secondary-fixed` | `#002113` |
| `on-secondary-fixed-variant` | `#005236` |

#### Tertiary

| Token | Hex |
|---|---|
| `tertiary` | `#ffb2b7` |
| `on-tertiary` | `#67001b` |
| `tertiary-container` | `#ff516a` |
| `on-tertiary-container` | `#5b0017` |
| `tertiary-fixed` | `#ffdadb` |
| `tertiary-fixed-dim` | `#ffb2b7` |
| `on-tertiary-fixed` | `#40000d` |
| `on-tertiary-fixed-variant` | `#92002a` |

#### Error

| Token | Hex |
|---|---|
| `error` | `#ffb4ab` |
| `on-error` | `#690005` |
| `error-container` | `#93000a` |
| `on-error-container` | `#ffdad6` |

#### Surface & Background

| Token | Hex |
|---|---|
| `background` | `#131313` |
| `on-background` | `#e5e2e1` |
| `surface` | `#131313` |
| `surface-dim` | `#131313` |
| `surface-bright` | `#393939` |
| `surface-variant` | `#353534` |
| `surface-tint` | `#c0c1ff` |
| `on-surface` | `#e5e2e1` |
| `on-surface-variant` | `#c7c4d7` |
| `inverse-surface` | `#e5e2e1` |
| `inverse-on-surface` | `#313030` |

#### Surface Containers

| Token | Hex |
|---|---|
| `surface-container-lowest` | `#0e0e0e` |
| `surface-container-low` | `#1c1b1b` |
| `surface-container` | `#201f1f` |
| `surface-container-high` | `#2a2a2a` |
| `surface-container-highest` | `#353534` |

#### Outline

| Token | Hex |
|---|---|
| `outline` | `#908fa0` |
| `outline-variant` | `#464554` |

---

## Typography

A dual-font strategy balances technical precision with readability.

| Font | Role | Notes |
|---|---|---|
| **Geist** | Headlines & Labels | Monospaced-influenced apertures for "developer-tool" precision |
| **Inter** | Body text | Maximum legibility for long-form transaction review |

### Type Scale

| Token | Font | Size | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|---|
| `display-lg` | Geist | 48px | 700 (Bold) | 56px | -0.02em |
| `headline-lg` | Geist | 32px | 600 (SemiBold) | 40px | -0.01em |
| `headline-lg-mobile` | Geist | 24px | 600 (SemiBold) | 32px | — |
| `headline-md` | Geist | 24px | 600 (SemiBold) | 32px | — |
| `body-lg` | Inter | 18px | 400 (Regular) | 28px | — |
| `body-md` | Inter | 16px | 400 (Regular) | 24px | — |
| `body-sm` | Inter | 14px | 400 (Regular) | 20px | — |
| `label-md` | Geist | 14px | 500 (Medium) | 20px | 0.02em |
| `label-sm` | Geist | 12px | 500 (Medium) | 16px | 0.05em |

### Usage Guidelines

- All large headings use **negative letter-spacing** to maintain a tight, modern appearance on high-resolution screens.
- Data-heavy labels use **uppercase with slight tracking** to distinguish them from interactive text.

---

## Spacing

Based on an **8px linear scale** governing all margins and padding.

| Token | Value | Usage |
|---|---|---|
| `unit` | 8px | Base rhythm unit |
| `gutter` | 24px | Column gutter width |
| `margin-mobile` | 16px | Page margin on mobile |
| `margin-desktop` | 40px | Page margin on desktop |
| `container-max` | 1440px | Maximum content width |
| `sidebar-width` | 280px | Fixed sidebar width |

---

## Border Radius (Shapes)

Shape language is **"Soft" yet disciplined** — conservative radii maintaining a professional financial tone.

| Token | Value | Use Case |
|---|---|---|
| `sm` | 0.125rem (2px) | Micro elements |
| `DEFAULT` | 0.25rem (4px) | Inputs, buttons |
| `md` | 0.375rem (6px) | Small cards, badges |
| `lg` | 0.5rem (8px) | Cards, modals |
| `xl` | 0.75rem (12px) | Outer containers |
| `full` | 9999px | Pills, avatars |

---

## Elevation & Depth

Depth is achieved through **Tonal Layering** and **Glassmorphism**, not heavy drop shadows.

| Level | Surface | Treatment |
|---|---|---|
| **Level 0 — Base** | `#121212` | The canvas |
| **Level 1 — Cards** | `#1E1E1E` | 1px solid border `#2E2E2E` |
| **Level 2 — Overlays / Top Bar** | `#1E1E1E` @ 80% opacity | `backdrop-filter: blur(12px)` |
| **Modal Shadow** | — | `0 20px 40px rgba(0, 0, 0, 0.4)` |

---

## Layout

12-column fluid grid with a fixed sidebar navigation.

```
┌──────────┬──────────────────────────────────────────┐
│          │                                          │
│ Sidebar  │            Content Area                  │
│  280px   │         max-width: 1440px                │
│  fixed   │         12-col fluid grid                │
│          │         gutter: 24px                     │
│          │                                          │
└──────────┴──────────────────────────────────────────┘
```

- **Sidebar:** Fixed at 280px. Transitions to a hidden drawer on mobile.
- **Content Area:** 1440px max-width to prevent unreadable line lengths on ultra-wide monitors.
- **Whitespace:** 40px+ between major sections to reduce cognitive load on financial charts.

---

## Component Guidelines

### Buttons
- **Primary:** Solid Electric Indigo (`#6366f1`) fill, white text.
- **Secondary:** Ghost style (border only) for low visual weight.

### Sidebar
- Flat design with subtle hover states (darker grey).
- Active links: 2px vertical Electric Indigo line on the left edge.

### Top Bar
- Translucent: 1px bottom border + blurred background.
- Icons: optical-sized to 20px.

### Cards
- Clean containers, **no shadows**.
- Use `headline-md` for card titles.
- 24px internal padding.

### Inputs
- Background darker than card surface (`#161616`) for inset feel.
- Focus state: 1px Electric Indigo border.

### Chips
- Pill-shaped tags for expense categories.
- Low-saturation background tints (e.g., Emerald Green @ 10% opacity) with high-saturation text.

### AI Insight Cards
- Subtle Electric Indigo outer glow:
  ```css
  box-shadow: 0 0 15px rgba(99, 102, 241, 0.1);
  ```
- Differentiates AI-generated suggestions from standard data.

---

## CSS Custom Properties

Ready-to-use CSS variable map for implementation:

```css
:root {
  /* ——— Brand Accents ——— */
  --color-primary-brand:           #6366f1;
  --color-secondary-brand:         #10b981;
  --color-tertiary-brand:          #f43f5e;

  /* ——— Primary ——— */
  --color-primary:                 #c0c1ff;
  --color-on-primary:              #1000a9;
  --color-primary-container:       #8083ff;
  --color-on-primary-container:    #0d0096;
  --color-inverse-primary:         #494bd6;

  /* ——— Secondary ——— */
  --color-secondary:               #4edea3;
  --color-on-secondary:            #003824;
  --color-secondary-container:     #00a572;
  --color-on-secondary-container:  #00311f;

  /* ——— Tertiary ——— */
  --color-tertiary:                #ffb2b7;
  --color-on-tertiary:             #67001b;
  --color-tertiary-container:      #ff516a;
  --color-on-tertiary-container:   #5b0017;

  /* ——— Error ——— */
  --color-error:                   #ffb4ab;
  --color-on-error:                #690005;
  --color-error-container:         #93000a;
  --color-on-error-container:      #ffdad6;

  /* ——— Surface ——— */
  --color-background:              #131313;
  --color-on-background:           #e5e2e1;
  --color-surface:                 #131313;
  --color-surface-dim:             #131313;
  --color-surface-bright:          #393939;
  --color-surface-variant:         #353534;
  --color-surface-tint:            #c0c1ff;
  --color-on-surface:              #e5e2e1;
  --color-on-surface-variant:      #c7c4d7;
  --color-inverse-surface:         #e5e2e1;
  --color-inverse-on-surface:      #313030;

  /* ——— Surface Containers ——— */
  --color-surface-container-lowest:  #0e0e0e;
  --color-surface-container-low:     #1c1b1b;
  --color-surface-container:         #201f1f;
  --color-surface-container-high:    #2a2a2a;
  --color-surface-container-highest: #353534;

  /* ——— Outline ——— */
  --color-outline:                 #908fa0;
  --color-outline-variant:         #464554;

  /* ——— Typography ——— */
  --font-headline:   'Geist', system-ui, sans-serif;
  --font-body:       'Inter', system-ui, sans-serif;
  --font-label:      'Geist', system-ui, sans-serif;

  /* ——— Spacing ——— */
  --space-unit:            8px;
  --space-gutter:          24px;
  --space-margin-mobile:   16px;
  --space-margin-desktop:  40px;
  --space-container-max:   1440px;
  --space-sidebar-width:   280px;

  /* ——— Border Radius ——— */
  --radius-sm:      0.125rem;
  --radius-default: 0.25rem;
  --radius-md:      0.375rem;
  --radius-lg:      0.5rem;
  --radius-xl:      0.75rem;
  --radius-full:    9999px;
}
```

---

> **Note:** This design system was extracted from the **SpendTrackerPro** Stitch project (`projects/14144118656043335208`). Re-run the Stitch MCP sync to pull the latest updates if the design evolves.
