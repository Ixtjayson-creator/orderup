---
name: Executive Order Matrix
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#464555'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4d44e3'
  primary: '#3525cd'
  on-primary: '#ffffff'
  primary-container: '#4f46e5'
  on-primary-container: '#dad7ff'
  inverse-primary: '#c3c0ff'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#005338'
  on-tertiary: '#ffffff'
  tertiary-container: '#006e4b'
  on-tertiary-container: '#67f4b7'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3323cc'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '800'
    lineHeight: 48px
    letterSpacing: -0.03em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '800'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 30px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: -0.015em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: 0.01em
  label-numeric:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: -0.02em
  label-caps:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.06em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.25rem
  gutter-desktop: 1.5rem
  margin: 1rem
  margin-tablet: 1.5rem
  margin-desktop: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
  space-2xl: 3rem
---

## Brand & Style

This design system embodies an executive-grade, operational intelligence aesthetic tailored for modern commerce leadership, logistics controllers, and enterprise finance operators. The interface radiates decisive clarity, calm authority, and high-velocity precision.

### Aesthetic Foundation
- **Modern Executive Minimalism meets Tactile SaaS Precision**: The visual direction rejects generic enterprise flatness in favor of subtle layered depth, luminous active accents, and immaculate micro-hierarchy.
- **Architectural Clarity**: The workspace feels spacious yet dense with actionable intelligence. Key performance metrics, order lifecycles, and transaction anomalies are surfaced with immediate visual parsing.
- **Controlled Micro-Interactions**: Interactions are responsive and tactile, employing restrained 150ms transitions, low-displacement lift states, and deliberate focus rings that assure operational control.

## Colors

The palette balances authoritative deep-slate structures with an electric indigo core and high-fidelity operational semantics. Every color fulfills a strict communicative role.

### Hierarchy & Functional Mapping
- **Primary Indigo (`#4F46E5`, `#6366F1`)**: Reserved for decisive primary actions, selected navigation nodes, active table row highlights, and key interactive metrics.
- **Structural Slate (`#0F172A`, `#1E293B`)**: Serves as the executive anchoring tone for main typography, sidebars, dense navigation bars, and strong visual anchors.
- **Semantic Accents**:
  - **Success / Complete (`#10B981`, `#059669`)**: Used exclusively for paid, fulfilled, dispatched states, positive margins, and upward conversion trajectories.
  - **Warning / Action Needed (`#F59E0B`, `#D97706`)**: Denotes pending authorizations, inventory thresholds, backorders, and split-shipment states.
  - **Critical / Danger (`#EF4444`, `#DC2626`)**: Strictly deployed for failed transactions, chargebacks, delayed SLA breaches, and cancellation alerts.
- **Canvas & Containers**:
  - Main background sits on a cool foundation of `#F8FAFC`, accented by structural panel dividers of `#F1F5F9`.
  - Data cards and metric sheets use pure optical white (`#FFFFFF`) with delicate outline borders in `#E2E8F0`.

## Typography

The typographic hierarchy relies on **Plus Jakarta Sans** for display, structural headers, and natural UI language, paired with **JetBrains Mono** for strictly calibrated numerical data, SKUs, order hashes, tracking numbers, and financial tables.

### Typesetting Rules
- **Numerical Alignment**: All ledger entries, currency indicators, quantities, and performance metrics must use `label-numeric` or activate tabular figure styling (`tnum`) to ensure cross-row character alignment.
- **Section Headers & Metric Labels**: Compact metrics use `label-caps` transformed to uppercase with positive letter spacing (`0.06em`) in slate muted (`#64748B`) to establish immediate card structure.
- **Headline Contrast**: Executive display headlines use extra-bold weights (`700` and `800`) paired with negative tracking (`-0.02em` to `-0.03em`) to create a contemporary, authoritative editorial presence without sacrificing horizontal density.

## Layout & Spacing

The layout operates on an uncompromising 8-point structural system, nested inside a fluid, collapsible grid designed for wide multi-monitor operational desks down to responsive field tablets.

### Layout Topology
- **Desktop (1280px+)**: 12-column grid with a fixed collapsible rail sidebar (260px expanded, 72px iconified), dynamic fluid workspace canvas, 24px column gutters, and 32px outer canvas margin.
- **Tablet (768px - 1279px)**: 8-column layout with 20px gutters and 24px margin. Sidebar collapses to a persistent slide-over drawer; secondary data sheets transform into stacked modules.
- **Mobile (<768px)**: 4-column layout with 16px gutters and 16px canvas padding. Tables transition to horizontal swipe cards or card lists, while filter toolbars condense into sticky bottom sheets.

### Spacing Discipline
- **Micro Spacing (`space-xs`, `space-sm`)**: Exclusively reserved for icon-to-label offsets, table cell internal vertical pads, and tag pill perimeters.
- **Module Spacing (`space-md`, `space-lg`)**: Dictates card inner padding (24px horizontal, 20px vertical) and inter-card grid grouping.
- **Section Spacing (`space-xl`, `space-2xl`)**: Dictates vertical rhythm between the global analytics header, filter bar, main order list, and summary audit trails.

## Elevation & Depth

This design system implements **Tonal Airspace**—an elevation model combining delicate border contours, zero-blur tint offsets, and low-opacity diffused ambient light. Heavy dark drop-shadows are strictly prohibited.

### Elevation Hierarchy
1. **Canvas (Level 0)**: Flat base background `#F8FAFC`. Zero elevation, non-interactive.
2. **Surface / Card (Level 1)**: Pure `#FFFFFF` surface enclosed in a 1px contour of `#E2E8F0`. Drop shadow: `0 1px 3px 0 rgba(15, 23, 42, 0.03), 0 1px 2px -1px rgba(15, 23, 42, 0.03)`.
3. **Elevated Card & Hover (Level 2)**: For interactive order cards on hover, pinned summary modules, and active data rows. Border shifts to `#CBD5E1`. Drop shadow: `0 10px 15px -3px rgba(15, 23, 42, 0.04), 0 4px 6px -4px rgba(15, 23, 42, 0.02)`.
4. **Flyout Menus & Filter Dropdowns (Level 3)**: Pure `#FFFFFF` with 1px border of `#E2E8F0`. Drop shadow: `0 20px 25px -5px rgba(15, 23, 42, 0.07), 0 8px 10px -6px rgba(15, 23, 42, 0.03)`.
5. **Modal Overlays & Critical Sliders (Level 4)**: Backdrop tint of `rgba(15, 23, 42, 0.45)` with `backdrop-filter: blur(6px)`. Container shadow: `0 25px 50px -12px rgba(15, 23, 42, 0.20)`.

## Shapes

The geometry strikes a calculated balance between humanistic curves and industrial efficiency, avoiding both severe sharp corners and juvenile hyper-rounded bubbles.

### Geometry Guidelines
- **Data Cards & Surface Modules**: Styled with `rounded-xl` (16px) or `rounded-2xl` (24px) for major dashboard viewports, lending a calm, tailored posture to complex layouts.
- **Buttons, Text Inputs, and Filters**: Fixed at base `rounded` (8px), maintaining clean alignment alongside dense table borders and numeric blocks.
- **Badges, Status Chips, and User Avatars**: Strictly pill-shaped (`rounded-full` / 9999px) to distinctly contrast against rectangular tabular geometry.

## Components

### Buttons
- **Primary Action**: Solid `#4F46E5` background, white label, 8px corner radius. On hover: shifts to `#4338CA` with subtle bottom shadow (`0 2px 4px rgba(79, 70, 229, 0.2)`). Focus: 2px offset ring with `#6366F1`.
- **Secondary Action**: Pure `#FFFFFF` background, 1px contour `#E2E8F0`, slate label `#0F172A`. On hover: `#F8FAFC` background with contour `#CBD5E1`.
- **Tertiary / Destructive**: Subdued transparent background; destructive variant renders with light crimson wash (`#FEF2F2`) and `#DC2626` text.

### Badges & Status Chips
- Pill geometry (`rounded-full`) with a strict vertical padding of 4px and horizontal padding of 10px.
- **Fulfilled / Paid**: Background `#ECFDF5`, text `#065F46`, paired with a solid 6px indicator dot of `#10B981`.
- **Pending / In Review**: Background `#FFFBEB`, text `#92400E`, with a solid 6px indicator dot of `#F59E0B`.
- **Alert / Overdue**: Background `#FEF2F2`, text `#991B1B`, with a solid 6px indicator dot of `#EF4444`.

### Data Tables & Interactive Lists
- **Header**: Sticky positioning, `#F8FAFC` background, `label-caps` typography in `#64748B`, with 1px border-bottom `#E2E8F0`.
- **Rows**: Alternating hover state with `#F8FAFC` transition. Selected rows display an inset 3px vertical accent border of `#4F46E5`.
- **Numeric Cells**: Currency and tracking codes align right using `label-numeric` for immediate optical verification.
- **Customer Identity**: Avatars utilize 32px pill containers with subtle 1px inner shadows, adjacent to high-contrast customer names and secondary email metadata.

### Form Inputs & Search Fields
- 40px height with 8px corner radius, background `#FFFFFF`, border `#E2E8F0`.
- Icon prefixes (e.g., search glass, date picker) rendered in `#94A3B8`.
- Focus state triggers an immediate smooth transition: border `#6366F1` with an ambient glow ring of `0 0 0 3px rgba(99, 102, 241, 0.15)`.

### Cards & Analytical Widgets
- Pure `#FFFFFF` container with 16px radius, enclosed by 1px contour `#E2E8F0`.
- Divided internally into an analytical header (title, contextual metric chip, icon action), an executive total (`display-lg` scale), and a comparative trend sparkline (emerald upward, amber neutral, rose downward).