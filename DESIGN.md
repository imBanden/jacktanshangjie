# Design System: The Digital Architect

## 1. Overview & Creative North Star

### Creative North Star: "Architectural Precision"
This design system is not a template; it is a structural manifesto. Inspired by the raw, unapologetic honesty of Brutalist architecture and the meticulous clarity of high-end editorial design, this system adopts the persona of **The Digital Architect**. 

We move beyond the "standard web" by treating the browser as a physical site. The layout is defined by high-contrast intersections, extreme whitespace (`spacing-24`), and a refusal of decorative clutter. We break the monotony of the standard grid through intentional asymmetry—where images are raw and un-stylized, and typography is scaled to "massive" proportions to create a sense of monumental scale. This is a system for experiences that demand to be read as much as they are used.

---

## 2. Colors

The palette is rooted in a monochromatic foundation to emphasize form and structure, punctuated by high-impact industrial accents.

### The Foundation
- **Primary (`#2700b5`) & Primary Container (`#3b15eb`):** Our "Electric Blue." Use this sparingly for high-impact focal points, active states, or as a massive background block to disrupt the monochromatic flow.
- **Surface (`#faf9f9`):** An off-white, gallery-style background that provides more warmth and depth than a pure `#FFFFFF`.
- **On-Surface (`#1a1c1c`):** Our deep charcoal black, used for maximum legibility and structural "ink" density.

### The "No-Line" Rule
Prohibit the use of standard 1px decorative borders for sectioning. Boundaries must be defined by:
1. **Background Shifts:** Moving from `surface` to `surface-container-low` (`#f4f3f3`) to denote a new functional area.
2. **Hard Grid Intersections:** Using the `outline` (`#777588`) only when it serves as a structural "beam" in an architectural sense.

### Surface Hierarchy & Nesting
Treat the UI as stacked sheets of architectural vellum.
- **Base:** `surface`
- **Primary Content Area:** `surface-container-lowest` (`#ffffff`) to create a subtle "pop" from the off-white background.
- **Nested Controls:** `surface-container-high` (`#e9e8e8`) for utility bars or sidebars.

### The "Glass & Gradient" Rule
To elevate the "Digital Architect" persona, floating elements (like navigation or tooltips) should utilize **Glassmorphism**. Use `surface` at 80% opacity with a `20px` backdrop-blur. For main CTAs, apply a subtle linear gradient from `primary` to `primary_container` to give the button a "lit from within" quality.

---

## 3. Typography

Typography is our primary design element. It is the architecture itself.

- **Display (Inter, Bold):** Scaled at `display-lg` (3.5rem). Use this for hero statements. These should feel uncomfortably large, pushing the boundaries of the container.
- **Headline (Inter, Semi-Bold):** Used for section titles. These should be tight, high-contrast, and often all-caps to mimic architectural blueprints.
- **Body (Inter, Regular):** Set at `body-lg` (1rem). We prioritize line height and tracking to ensure the text feels "curated."
- **Label (Space Grotesk, Medium):** Used for technical metadata. The monospaced feel of Space Grotesk reinforces the "Architect" persona.

**Editorial Intent:** Mix scales aggressively. A massive `display-lg` headline should sit directly adjacent to a tiny `label-sm` technical note to create a "Big/Small" dynamic that feels intentional and bespoke.

---

## 4. Elevation & Depth

We reject drop shadows. Depth is achieved through **Tonal Layering** and **Structural Shadowing**.

- **The Layering Principle:** Place a `surface-container-lowest` card on a `surface-container-low` background. This creates a "soft lift" that feels architectural rather than digital.
- **Ambient Shadows:** For floating modals, use a shadow with a `60px` blur and 4% opacity, tinted with the `primary` color (`#2700b5`). This mimics natural light passing through a tinted lens.
- **The "Ghost Border":** If a boundary is required for accessibility, use the `outline-variant` token at **15% opacity**. It should be felt, not seen.
- **Raw Framing:** Images should never have rounded corners (`DEFAULT: 0px`). They should be treated as raw objects placed on the grid, occasionally overlapping containers to break the "boxed-in" feel.

---

## 5. Components

### Buttons
- **Primary:** Rectangle, `0px` radius. `primary` background with `on-primary` text. Use a subtle gradient transition on hover.
- **Secondary:** `surface` background with a `Ghost Border` (`outline-variant` @ 20%). 
- **Tertiary:** Pure text in `primary`, underlined with a 2px stroke.

### Input Fields
- **Styling:** Underline-only or fully enclosed in a `Ghost Border`. 
- **Active State:** The border transitions to a 2px `primary` stroke. Labels use `label-md` (Space Grotesk) and sit above the field like a blueprint annotation.

### Cards & Lists
- **Rule:** Forbid divider lines.
- **Separation:** Use `spacing-12` (4rem) of vertical whitespace to separate list items, or alternate background tints between `surface` and `surface-container-low`.

### The "Architectural Grid" Component
A unique component for this system: A background grid of subtle `outline-variant` lines (at 10% opacity) that appears only on large screens, reinforcing the "Digital Architect" theme.

---

## 6. Do's and Don'ts

### Do:
- **Use "Extreme" Whitespace:** If you think there is enough space, add `spacing-8` more.
- **Embrace Asymmetry:** Align text to the left and images to the far right, leaving a "void" in the center.
- **Keep Corners Sharp:** All components must use `0px` border-radius. Curves represent softness; we represent structure.

### Don't:
- **Don't use 100% Opaque Borders:** This creates a "cheap" or "bootstrap" look. Keep boundaries tonal.
- **Don't use standard Drop Shadows:** Standard `0, 4, 10, black` shadows are strictly forbidden.
- **Don't "Center-Align" everything:** Center alignment is for templates. Asymmetric, left-aligned compositions feel bespoke and editorial.
- **Don't Stylize Images:** No filters, no rounded corners, no shadows on images. Let the content be raw.