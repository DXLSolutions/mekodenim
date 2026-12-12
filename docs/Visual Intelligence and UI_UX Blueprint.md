# Visual Intelligence & Website UI/UX Blueprint: Meko Denim Mills (MDM)

**Document Version:** 1.0  
**Date:** 10 December 2026  
**Target Brand:** Meko Denim Mills (Pvt.) Limited (`mekodenim.com` | `@mekodenimmills`)  
**Prepared For:** AI Website Development Agent  
**Evidence Protocol:** Strictly distinguishes between **Observed Visual Facts [V]**, **Strategic Assumptions [A]**, and **Design Recommendations [R]**. No unverified data, prices, or unavailable image assets are fabricated.

---

## 1. Visual Executive Summary

### Core Strategic & Visual Shift

Meko Denim Mills (MDM) is a vertically integrated B2B textile manufacturer in Karachi (part of the Mekotex Group, est. 1979) producing denim fabric, denim garments, and knitwear **[V]**. Therefore, this blueprint replaces a standard B2C retail e-commerce store with a **B2B Technical Catalog & Sample/Quote Request (RFQ) Experience [R]**.

- **Observed Input State:** No direct visual screenshots of the website, product catalog, or Instagram feed were attached to the prompt payload. However, verified visual tokens inspected from the live WordPress/Elementor codebase and documented in the _Business Strategy and Brand DNA_ report provide the exact foundational brand palette (`#022636`), typeface (`Jost`), logo specifications (`MDM` geometric mark), and UI patterns **[V]**.
- **Visual Philosophy ("Indigo Engineering"):** Move away from generic corporate stock imagery and unsubstantiated superlatives toward an **editorial, material-led, technical aesthetic** **[R]**. Large-scale macro photography of indigo weaves, twills, and knit structures sits beside crisp, tabular technical specification sheets and verifiable compliance certificates.
- **Primary Conversion Goal:** Guide international sourcing managers, compliance leads, and domestic garment makers from spec discovery to adding articles into a persistent **Request List (RFQ/Swatch Drawer)** without friction or public retail pricing **[R]**.

---

## 2. Brand Visual Identity

### Observed Visual Elements [V]

The following elements were verified via direct code/asset inspection in the strategic handoff document:

- **Primary Brand Color:** Deep Ink Navy `#022636` **[V]**
- **Background & Surface Neutrals:** Pure White `#FFFFFF`, Warm Unbleached Off-White `rgb(246, 245, 237)` (`#F6F5ED`), and Light Cool Grey (approx. `#F4F4F4`) **[V]**
- **Non-Brand Theme Artifacts (Exclude):** Bright Pink `rgb(204, 51, 102)` (`#CC3366`) and WordPress Elementor Green `#61CE70` appear in the underlying CSS as default theme artifacts **[A]**. These must be purged completely **[R]**.
- **Typography:** `Jost` (geometric sans-serif) is used for body and headings, paired with a heavier display sans-serif in the existing hero slide **[V]**.
- **Logo Characteristics:** Fine-line geometric "MDM" wordmark paired with a dotted faceted emblem and small uppercase "MEKO DENIM MILLS" sub-text. Available in dark navy and reversed white variants (`/wp-content/uploads/2025/02/logo-1.png` and `/wp-content/uploads/2025/01/MDM-logo-white-1.png`) **[V]**. Vector SVG files must be requested from the owner before final production **[R]**.
- **Graphic Elements & Iconography:** Existing homepage uses potrace-vectorized, simple line-style graphics **[V]**.
- **Button Style:** Pill-shaped outline buttons with right-pointing arrows and uppercase labels **[V]**.
- **Photography Style (Current):** Mix of indigo yarn macro close-ups, factory floor shots, garments on models, and generic stock-style sustainability imagery (e.g., globes/eco-graphics) **[V]**.

### Visual Consistency Audit

The core brand mark, deep indigo-navy `#022636`, and `Jost` typeface establish a solid, authoritative foundation **[V]**. However, consistency breaks down due to Elementor theme defaults, low-resolution raster logos, placeholder team photos, and jarring transitions between authentic factory photography and generic stock eco-clipart **[V]**.

---

## 3. Brand Personality

### Brand Archetype: _The Experienced Mill Engineer_

- **Core Traits Supported by Visuals & Strategy:**
  - **Technical & Precise:** Grounded in spinning, weaving, dyeing, and finishing operations **[V]**, reflected through geometric typography (`Jost`) and faceted line-art logo geometry **[V]**.
  - **Modern & Industrial:** Represented by deep ink navy (`#022636`) and clean white space **[V]**, avoiding dated, overly ornate corporate motifs.
  - **Material & Authentic:** Anchored by raw cotton, unbleached surfaces (`#F6F5ED`), and deep indigo yarns **[V]**.
  - **Calm & Measured:** Confident without hype or greenwashing **[R]**.
- **What MDM Is NOT:** Playful, streetwear-hype, luxury retail, or futuristic tech-startup **[R]**.
- **Preservation Strategy:** Retain the exact `#022636` navy, `MDM` faceted geometric mark, pill-shaped button geometry, and `Jost` font family so existing B2B buyers recognize the company immediately, while elevating layout precision, tabular data clarity, and macro textile photography **[R]**.

---

## 4. Existing Website Design Audit

Based on the live inspection documented in the strategic inputs **[V]**:

| Area                    | Observed State [V]                                                                                                                                                                                               | Evaluation & Action Plan [R]                                                                                                                                                                                                                |
| :---------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Header & Navigation** | WordPress/Elementor header with dark/white logo variants. Knitwear is buried or repeated in sub-lists.                                                                                                           | **Redesign:** Build a clean, sticky top bar with equal top-level pathways for **Denim** and **Knitwear**, plus **Capabilities**, **Sustainability**, **Certifications**, **About**, **Contact**, and a persistent **Request List** counter. |
| **Homepage Hero**       | Uses indigo yarn imagery, tagline _"Innovating Textiles with Technology"_, and _"Contact With Us"_ CTA.                                                                                                          | **Refine & Retain:** Retain the authentic indigo yarn visual direction and tagline; update primary CTAs to task-specific actions: **Explore Catalog** and **Request a Sample**.                                                             |
| **Product Sections**    | Only a teaser section ("Product Specialization") with no technical specs. Knitwear lists repeat items ("Leggings" and "Fiber Blends" duplicate "Sweaters").                                                      | **Redesign:** Replace static teasers with a structured, filterable catalog preview displaying real article codes, weight (oz/GSM), composition, and stretch %. Fix duplicate knitwear taxonomy.                                             |
| **Trust & About Pages** | **Critical Flaw:** Live About page contains placeholder cards (_"John Doe, Web Developer"_). Certifications page lists superseded standards (ISO 9001:2008, ISO 14001:2004) without certificate numbers or PDFs. | **Immediate Removal & Redesign:** Purge all placeholder content. Build a dedicated **Certification Verification Hub** displaying exact certificate numbers, issuing bodies, scope, expiry dates, and downloadable PDFs.                     |
| **Contact & Footer**    | Contact form only has Name, Email, Message, and a typo (_"Submt Now"_). Footer includes dead `#` links and a Twitter icon with no verified account.                                                              | **Redesign:** Replace with a structured B2B inquiry flow, verified Karachi SITE address, PKT business hours, WhatsApp direct trigger, and clean footer navigation with zero dead links.                                                     |
| **Responsiveness**      | Mobile layout, speed, and accessibility were **not tested** in source reports.                                                                                                                                   | **Build Mobile-First:** Design specifically for buyers opening shared catalog links via WhatsApp on smartphones.                                                                                                                            |

---

## 5. Product Photography Analysis

### Observed State & Limitations [V]

- No raw product image files were provided in this prompt.
- Live site inspection notes a mix of authentic indigo yarn/factory shots and unattributed/stock imagery **[V]**.
- **Strict Rule:** Do not invent product photos or claim access to unverified image assets. All layouts must handle missing imagery gracefully or require an owner-commissioned studio shoot prior to catalog launch **[R]**.

### Studio & Gallery Requirements for the New Website [R]

To replace stock visuals with verifiable mill craft, the development agent must build image containers optimized for four specific asset types:

1.  **Macro Weave / Knit Swatch (Primary Card Image — `4:5` Aspect Ratio):** High-resolution, raking-light close-up showing twill lines (3x1 RHT, LHT, broken twill), slub character, or knit pique/jersey loop structure.
2.  **Flat Swatch Front & Back (`4:5` Aspect Ratio):** Consistent, color-calibrated daylight studio lighting (`5500K`) on a neutral `#F4F4F4` background showing warp face and weft/back construction.
3.  **Wash & Finish Comparison (`16:9` or `4:5` Aspect Ratio):** Side-by-side panels demonstrating raw/rigid state vs. enzyme, stone, or laser wash outcomes.
4.  **Garment Silhouette & Construction (`4:5` Aspect Ratio):** Clean, unstyled front/back shots of 5-pocket jeans, jackets, chinos, and knitwear on invisible mannequins or neutral studio backdrops, highlighting stitch density and hardware.

---

## 6. Instagram Visual Analysis

### Observed Facts [V]

- **Handle:** `@mekodenimmills` (~340 followers, 226 following) **[V]**.
- **Bio:** _"Engineering tomorrow's denim"_ **[V]**.
- **Visual Access Limit:** Individual posts, Reels, grid aesthetics, and promotional graphics were **not accessible** in the research reports **[V]**. No fabricated assumptions are made about current feed layouts.

### Translating Social Identity into the Web Experience [R]

- **Headline Integration:** Adopt the Instagram bio _"Engineering tomorrow's denim"_ as the flagship section headline for the **Denim Fabric & Garments** landing hub **[R]**.
- **Social-to-Web Bridge:** Create an optional, curated **"From the Mill Floor"** visual strip on the About/Capabilities page designed to house vertical (`9:16` or `4:5`) process clips (looms running, indigo rope dyeing, laser finishing) that link directly to corresponding catalog article pages **[R]**.

---

## 7. Competitor Design Benchmark

Based on the competitor intelligence in the strategic inputs (covering Soorty, Artistic Milliners, Artistic Fabric Mills, Artistic Denim Mills, and Kassim Denim) **[V/A]**:

| Design Dimension            | Industry Leader Pattern [V/A]                                                                    | MDM Strategic Opportunity [R]                                                                                                                                             |
| :-------------------------- | :----------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Scale & Positioning**     | Giants tout massive capacity (50M–66M meters/year) and broad corporate sustainability campaigns. | **Do not compete on volume.** Position MDM as agile, vertically integrated, and backed by Mekotex Group heritage (est. 1979) with rapid 1-business-day sampling response. |
| **Catalog Access**          | Many mills gate full technical specs behind account logins, PDF downloads, or sales emails.      | **Open-Spec Transparency:** Display weight, composition, stretch, weave, width, and shrinkage openly on public product pages without login walls.                         |
| **Cross-Category Sourcing** | Denim and knitwear are often siloed or treated as secondary divisions.                           | **Unified Request List:** Allow a sourcing manager to add denim fabric swatches, finished jeans, and knit T-shirts into a single RFQ/Sample drawer.                       |
| **Mobile Experience**       | Heavy desktop-centric corporate portals with bulky PDF catalogs.                                 | **WhatsApp-Ready Mobile UX:** Fast-loading mobile cards, instant shareable article URLs, and a sticky bottom bar for swatch requests and direct WhatsApp contact.         |

---

## 8. New Website Design Concept

### Concept Name: **"Indigo Engineering"** [R]

- **Overall Visual Direction:** Architectural precision meets tactile textile craft. Crisp structural hairlines (`1px solid #E2E6E9`), generous breathing room, and clinical technical data tables frame rich, full-bleed macro photography of raw cotton, deep indigo yarn, and finished garments.
- **Design Philosophy:** _"Replace adjectives with evidence."_ Every visual component exists to answer a B2B buyer's exact technical or compliance question within seconds.
- **Layout System:** 12-column responsive CSS Grid on desktop (`max-width: 1360px`), 8-column on tablet, 4-column on mobile, built on a strict `8px` spatial increment scale.
- **Button & Radius Language:** Preserve the brand's signature **full pill radius (`9999px`)** for primary/secondary action buttons to maintain continuity with existing brand equity, paired with **crisp, minimal radius (`4px` to `6px`)** for technical cards, spec tables, and input fields to reinforce engineering precision.
- **Interaction & Motion Principles:**
  - Subtle, purposeful micro-interactions (`200ms–300ms cubic-bezier(0.22, 1, 0.36, 1)`).
  - Smooth `1.04x` scale zoom on fabric macro imagery on hover so buyers can inspect weave texture.
  - Slide-over drawer for the **Request List** without page reloads.
  - **Strict Prohibition:** No animated number counters (especially given unverified capacity figures), no bouncing/typewriter hero text, and full support for `prefers-reduced-motion`.

---

## 9. Color Palette

All color roles below preserve MDM's verified core palette while introducing structured surface and text tokens that pass WCAG 2.1 AA contrast standards **[R]**.

| Token Name                    | HEX / Value | Status                                    | Usage & Contrast Guidance                                                                                                                                                      |
| :---------------------------- | :---------- | :---------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--color-brand-primary`       | `#022636`   | **Existing [V]**                          | Deep Ink Navy. Primary brand anchors, primary CTA fills, dark headers, footer background, active filter states. (`15.6:1` contrast on `#FFFFFF`).                              |
| `--color-brand-primary-hover` | `#053B54`   | **Proposed [R]**                          | Hover/focus state for `#022636` buttons and interactive elements.                                                                                                              |
| `--color-surface-canvas`      | `#FFFFFF`   | **Existing [V]**                          | Primary page background, spec sheet backgrounds, modal surfaces.                                                                                                               |
| `--color-surface-warm`        | `#F6F5ED`   | **Existing [V]**                          | Unbleached Cotton Off-White. Alternating editorial sections, heritage timeline, sustainability proof blocks.                                                                   |
| `--color-surface-cool`        | `#F4F4F4`   | **Existing Family [V]**                   | Raw Studio Grey. Product card image backdrops, filter sidebars, table header striping.                                                                                         |
| `--color-indigo-mid`          | `#2F5470`   | **Proposed [R]**                          | Mid-Indigo Slate. Secondary headings, active category tabs, technical icons, metadata badges. (`7.8:1` contrast on `#FFFFFF`).                                                 |
| `--color-indigo-wash`         | `#A9BCCB`   | **Proposed [R]**                          | Light Chambray Tint. Subtle decorative dividers, tag backgrounds, progress indicators (never used for small body text).                                                        |
| `--color-accent-stitch`       | `#A9622B`   | **Proposed [R]** _(Needs Owner Approval)_ | Tobacco Topstitch Copper. Used **strictly** for high-priority status indicators (e.g., Request List badge count, "Verified Certificate" indicator) at `< 3%` of viewport area. |
| `--color-text-primary`        | `#111111`   | **Near Existing [V]**                     | Primary body copy, technical specification values, article titles. (`18.8:1` contrast on `#FFFFFF`).                                                                           |
| `--color-text-secondary`      | `#4A5560`   | **Proposed [R]**                          | Spec labels, breadcrumb paths, helper text, card metadata. (`7.5:1` contrast on `#FFFFFF`).                                                                                    |
| `--color-border-hairline`     | `#DCE1E5`   | **Proposed [R]**                          | `1px` structural grid lines, spec table borders, card outlines.                                                                                                                |
| `--color-semantic-success`    | `#1E6B4B`   | **Proposed [R]**                          | Valid/Active certificate status badge, form submission confirmation.                                                                                                           |

---

## 10. Typography System

### Font Stack [V / R]

- **Primary Family (Headings & UI):** `'Jost', -apple-system, BlinkMacSystemFont, sans-serif` **[V]**
- **Technical / Spec Data Family:** `'JetBrains Mono', monospace` (or `Jost` with `font-variant-numeric: tabular-nums`) for article codes (e.g., `MDM-DN-104`), weights (`11.5 oz`, `240 GSM`), widths, and certificate numbers **[R]**.

### Type Scale & Hierarchy (Desktop -> Mobile) [R]

| Role                      | Element     | Desktop Size        | Mobile Size          | Weight           | Line Height | Letter Spacing | Case                  |
| :------------------------ | :---------- | :------------------ | :------------------- | :--------------- | :---------- | :------------- | :-------------------- |
| **Display Hero**          | `H1`        | `52px` (`3.25rem`)  | `34px` (`2.125rem`)  | `600` (SemiBold) | `1.12`      | `-0.02em`      | Sentence              |
| **Page Title**            | `H1`        | `40px` (`2.5rem`)   | `28px` (`1.75rem`)   | `600` (SemiBold) | `1.18`      | `-0.015em`     | Sentence              |
| **Section Heading**       | `H2`        | `32px` (`2.0rem`)   | `24px` (`1.5rem`)    | `500` (Medium)   | `1.25`      | `-0.01em`      | Sentence              |
| **Card / Block Title**    | `H3`        | `20px` (`1.25rem`)  | `18px` (`1.125rem`)  | `500` (Medium)   | `1.35`      | `0`            | Sentence              |
| **Eyebrow / Kicker**      | `span`      | `12px` (`0.75rem`)  | `11px` (`0.6875rem`) | `600` (SemiBold) | `1.4`       | `+0.10em`      | `UPPERCASE`           |
| **Lead Body**             | `p.lead`    | `18px` (`1.125rem`) | `16px` (`1.0rem`)    | `400` (Regular)  | `1.6`       | `0`            | Sentence              |
| **Standard Body**         | `p`         | `16px` (`1.0rem`)   | `15px` (`0.9375rem`) | `400` (Regular)  | `1.6`       | `0`            | Sentence              |
| **Technical Spec / Code** | `td / code` | `14px` (`0.875rem`) | `13px` (`0.8125rem`) | `500` (Medium)   | `1.45`      | `+0.02em`      | `UPPERCASE` / Numeric |
| **Button Label**          | `button`    | `14px` (`0.875rem`) | `14px` (`0.875rem`)  | `600` (SemiBold) | `1.0`       | `+0.06em`      | `UPPERCASE`           |

---

## 11. Design System

### Design Tokens (CSS Custom Properties) [R]

```css
:root {
  /* Color Tokens */
  --bg-primary: #ffffff;
  --bg-warm: #f6f5ed;
  --bg-cool: #f4f4f4;
  --brand-navy: #022636;
  --brand-navy-hover: #053b54;
  --brand-indigo: #2f5470;
  --brand-wash: #a9bccb;
  --accent-stitch: #a9622b;
  --text-main: #111111;
  --text-muted: #4a5560;
  --border-subtle: #dce1e5;
  --status-verified: #1e6b4b;

  /* Typography Tokens */
  --font-sans: "Jost", sans-serif;
  --font-mono: "JetBrains Mono", monospace;

  /* Spacing Scale (8px Base) */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  --space-24: 96px;

  /* Section Vertical Padding */
  --section-py-desktop: 96px;
  --section-py-mobile: 56px;

  /* Border Radius Scale */
  --radius-none: 0px;
  --radius-sm: 4px; /* Inputs, badges, spec table containers */
  --radius-md: 6px; /* Product cards, certification cards */
  --radius-pill: 9999px; /* Primary & secondary buttons, filter chips */

  /* Shadows (Minimal Elevation) */
  --shadow-card-hover: 0 8px 24px rgba(2, 38, 54, 0.06);
  --shadow-drawer: -12px 0 32px rgba(2, 38, 54, 0.12);

  /* Breakpoints */
  --bp-mobile: 480px;
  --bp-tablet: 768px;
  --bp-desktop: 1024px;
  --bp-wide: 1360px;
}
```

---

## 12. Homepage Blueprint

Build the homepage in the exact 9-section vertical sequence below **[R]**:

1.  **Top Utility & Main Header (`sticky`, `72px` height):**
    - **Top Micro-Bar (`32px`, `#022636` bg, `#FFFFFF` text):** Left: _"Mekotex Group Heritage Since 1979 • Karachi, Pakistan"_. Right: Direct links to `Certifications` and `WhatsApp / +92 301 5439817` **[V]**.
    - **Main Nav Bar (`#FFFFFF` bg, `1px solid #DCE1E5` bottom border):** Left: `MDM` Dark Navy Logo. Center Nav Links: `Denim` (dropdown: Denim Fabric, Denim Garments), `Knitwear` (dropdown: T-Shirts, Polos, Sweaters & Fleece, Leggings), `Capabilities`, `Sustainability`, `Certifications`, `About`. Right: Search Icon (opens article code/keyword search bar), **Request List Pill Button** (`#022636` fill, displays live item count badge e.g., `Request List (0)`).
2.  **Hero Section (Split 55% Content / 45% Visual, `#F6F5ED` background):**
    - **Eyebrow:** `VERTICALLY INTEGRATED TEXTILE MANUFACTURING`
    - **Headline (`H1`):** _"Denim and knitwear, made in Karachi."_ **[R]**
    - **Sub-headline:** _"An integrated manufacturer in the Mekotex Group, a textile group established in 1979—delivering traceable denim fabric, finished jeans, and knit garments with verifiable specs."_ **[R]**
    - **Primary CTA:** Filled Pill (`#022636`) — `Explore the Catalog ->`
    - **Secondary CTA:** Outline Pill (`1.5px solid #022636`) — `Request a Sample`
    - **Hero Imagery:** High-resolution macro photography of deep indigo rope-dyed warp yarn or raw 3x1 twill weave (`4:5` aspect ratio container, `radius-md`).
3.  **Dual Category Routing Split (`#FFFFFF` background):**
    - Two equal-width (`50% / 50%`) architectural cards side-by-side so Knitwear has equal visual authority with Denim **[R]**:
    - **Card A — Denim Division:** Headline: _"Engineering tomorrow's denim"_ (from Instagram bio **[V]**). Subtext: Basic, Stretch, Coated, Dobby, Satin & Jacquard fabrics + 5-pocket garments. Link: `Browse Denim ->`.
    - **Card B — Knitwear Division:** Headline: _"Cut-to-pack knitwear"_ **[R]**. Subtext: Jersey, Pique, Rib & Interlock T-shirts, polos, sweatshirts, and active knitwear. Link: `Browse Knitwear ->`.
4.  **Integrated Production Chain (`#F4F4F4` background):**
    - Horizontal 5-step connected pipeline diagram with authentic facility photography (no stock icons): `01. Spinning` -> `02. Weaving & Knitting` -> `03. Dyeing & Processing` -> `04. Stitching` -> `05. Washing & Finishing` **[V]**. Each card shows a concise, factual capability statement without unverified capacity numbers **[R]**.
5.  **Featured Technical Articles (`#FFFFFF` background):**
    - 4-column grid of curated catalog items (e.g., 2 Denim Fabrics, 1 Denim Garment, 1 Knitwear item).
    - _Implementation Note:_ Populate only with owner-approved articles and specs. Each card displays macro swatch image, Article Code, Weight (`oz/yd²` or `GSM`), Composition, Stretch %, and `+ Add to Request List` button **[R]**.
6.  **Verified Compliance & Certifications Strip (`#022636` Dark Ink Navy background, `#FFFFFF` text):**
    - Replaces unverified logo walls with structured proof cards **[R]**. Displays verified certification badges alongside **Certificate Number, Scope, and Valid Expiry Date** (populated strictly from owner-verified documents; hide any unverified badges) **[R]**. CTA: `Inspect All Certificates ->`.
7.  **Measured Sustainability Practices (`#F6F5ED` background):**
    - Editorial 2-column layout highlighting water recovery, renewable energy, and responsible fiber sourcing. Must display measurement year/methodology once owner-confirmed, clearly separating _"In Operation"_ from _"In Progress"_ **[R]**.
8.  **How Sampling & Sourcing Works (`#FFFFFF` background):**
    - 3-step horizontal process strip for B2B confidence: `1. Select Articles & Swatches` -> `2. Submit Spec or Custom Brief` -> `3. Sample Dispatch & 1-Business-Day Quote Response` **[R]**.
9.  **Latest Insights & Closing Inquiry Banner + Footer:**
    - 3-card grid preserving existing SEO articles (_GOTS Certification_, _Sustainable Denim Manufacturing_) **[V]**, followed by a full-width navy CTA block (`#022636`) and clean 4-column footer with verified SITE Karachi address, `<info@mekodenim.com>`, `+92 301 5439817`, Mon–Fri 9 AM–6 PM PKT hours, and zero dead links **[V/R]**.

---

## 13. Collection / Catalog Page Blueprint

- **Page Header:** Category title (e.g., `Denim Fabric Catalog`), 2-sentence factual overview, and total active article count.
- **Layout Grid:** `280px` sticky left filter sidebar on desktop + `3-column` responsive product grid (`1fr 1fr 1fr`, `24px` gap).
- **Filter Groups (Collapsible Accordions):**
  1.  **Division / Category:** Denim Fabric, Denim Garments, Knitwear
  2.  **Construction / Weave:** 3x1 RHT, LHT, Broken Twill, Satin, Dobby, Jacquard, Single Jersey, Pique, Fleece
  3.  **Weight Range:** Light (`< 9 oz` / `< 180 GSM`), Mid (`9–12 oz` / `180–260 GSM`), Heavy (`> 12 oz` / `> 260 GSM`)
  4.  **Stretch & Recovery:** Rigid (0%), Comfort Stretch (1–2%), Super Stretch (3%+)
  5.  **Composition:** 100% Cotton, Cotton/Elastane, Organic Cotton, Recycled Cotton/Poly
  6.  **Verified Certifications:** Filterable only by owner-confirmed certificates
- **Top Utility Bar:** Instant search input (`Search by article code, weave, or fiber...`), active filter pills with `Clear All`, and Sort dropdown (`Featured`, `Weight: Low to High`, `Weight: High to Low`, `Newest Developments`).
- **Empty Search State:** If zero filters match, display: _"No exact match in our public catalog. Our R&D mill develops custom weaves and washes to spec."_ with a direct `Submit Custom Development Brief` button **[R]**.

---

## 14. Product Detail Page (PDP) Blueprint

- **Breadcrumbs:** `Catalog / Denim Fabric / [Article Code]`
- **Above-the-Fold Split (`50%` Gallery / `50%` Specification & Action Panel):**
  - **Left — Technical Image Gallery:** Main `4:5` viewport with hover/tap magnifier loupe (`2.5x` zoom for yarn/twill inspection) + vertical or horizontal thumbnail strip (Macro Weave, Flat Front, Flat Back, Wash/Garment Application).
  - **Right — Spec & Action Header:**
    - **Article Code Badge (Monospace):** e.g., `ARTICLE: MDM-DN-XXXX` + Division Pill.
    - **Product Title (`H1`):** Clear descriptive title (e.g., _11.5 oz Indigo Comfort-Stretch 3x1 Right-Hand Twill_).
    - **At-a-Glance 5-Spec Grid (`2x3` bordered summary box):** Composition | Weight (`oz/yd²` or `GSM`) | Construction/Weave | Stretch % | Width / Finish. _(Rule: Hide any field where data is missing; never render "TBC" or "0")_ **[R]**.
    - **Variant / Wash Selector (if applicable):** Swatch thumbnails for available shades (e.g., _Pure Indigo_, _Sulfur Bottom_, _Rinse Wash_).
    - **Primary Conversion Block:**
      - **Primary Button (Full Width Pill, `#022636`):** `+ Add to Request List (Swatch / Quote)`
      - **Secondary Row (2 Equal Outline Pills):** `Download Spec Sheet (PDF)` (shown only when PDF exists) | `Ask via WhatsApp`
    - **Service Assurance Micro-Copy:** _"Swatch dispatch & technical costing replies within 1 business day (Mon–Fri, PKT)."_ **[C/R]**
- **Below-the-Fold Structured Sections:**
  1.  **Complete Technical Specification Table:** Two-column striped table (`#FFFFFF` / `#F4F4F4`) detailing Yarn Count (Warp/Weft), Weave/Knit Structure, Weight, Cuttable Width, Shrinkage (Warp/Weft %), Stretch %, Growth %, Dyeing Method, and Finishing Treatments.
  2.  **Applicable Verified Certifications:** Displays only certificates verified to cover this specific article/facility, with certificate number and scope **[R]**.
  3.  **Suggested End Uses & Capabilities:** Tags indicating suitability (e.g., _5-Pocket Jeans, Workwear Jackets, Heavy Overshirts_) and compatible MDM wash/finishing capabilities.
  4.  **Related Articles & Cross-Division Pairing:** 3-card row showing similar weight/construction fabrics or coordinating knit/garment options.

---

## 15. Additional Page Blueprints

1.  **Request List Drawer & Submission Page (Replaces Retail Cart & Checkout) [R]:**
    - **Slide-Over Drawer:** Accessible from every page via the top-right header pill. Lists selected articles with thumbnail, article code, weight, **Request Mode Selector per item** (`Physical Swatch`, `Bulk Fabric/Garment Quote`, or `Custom Development`), optional quantity/yardage note, and `Remove` icon.
    - **Submission Form (Single-Step, No Account Required):**
      - _Required Fields:_ Full Name, Company / Brand Name, Work Email, Country, Request Type (`Swatch Kit`, `Bulk Quote`, `Custom Development`).
      - _Optional Fields:_ Phone / WhatsApp Number, Estimated Volume, Target Delivery Window, Tech Pack / Reference File Upload (`.pdf, .jpg, .png`), Project Notes.
      - _Confirmation Screen:_ Displays unique Reference ID (e.g., `MDM-RFQ-2026-084`), itemized summary of requested articles, and expected response timeline (`within 1 business day`).
2.  **Capabilities & Finishing Page:** Visual showcase of Spinning, Weaving, Dyeing (Reactive, Pigment, Disperse), Printing, Laundry Washes (Acid, Enzyme, Bleach, Stone, Laser/Ozone), and Embroidery **[V]**. Includes before/after wash comparison cards.
3.  **Certifications Verification Hub:** Filterable grid of verified compliance standards (e.g., GOTS, GRS, OEKO-TEX, ISO — _only after owner confirms current editions and numbers_). Each card shows Issuing Body, Certificate ID, Facility Scope, Expiry Date, and `Verify / Download PDF` link **[R]**.
4.  **Sustainability Page:** Fact-based reporting layout presenting water recycling, energy generation, and fiber traceability with explicit reporting years and audit boundaries **[R]**.
5.  **About Us Page:** Mekotex Group timeline (`1979` group founding -> `2021` Meko Denim Mills incorporation **[V]**), vertical integration overview, and verified leadership profiles (strictly removing all placeholder "John Doe" cards **[V/R]**).
6.  **Contact Page:** Direct route cards (`International Sourcing`, `Domestic Pakistan Fabric Sales`, `Compliance & Audits`), SITE Karachi physical address (`F-131 & 152, Hub River Road, SITE, Karachi` **[V]**), interactive map, clickable email (`info@mekodenim.com`), phone/WhatsApp (`+92 301 5439817`), and PKT operating hours (`Mon–Fri, 9:00 AM – 6:00 PM UTC+5`).
7.  **FAQ & Sampling/Delivery Policy Page (Replaces Retail Shipping & Returns):** Clean accordion covering sample dispatch couriers, swatch policies, custom development timelines, Incoterms (FOB Karachi, CIF, Ex-Mill), and quality inspection standards (populated strictly with owner-approved terms **[R]**).

---

## 16. Responsive Design Strategy

- **Testing Note:** Mobile responsiveness of the legacy WordPress site was **not tested** in input documents **[V]**. The new build must be engineered mobile-first for buyers reviewing shared catalog links via WhatsApp on smartphones **[R]**.
- **Breakpoints & Grid Scaling:**
  - **Mobile (`< 768px`):** 4-column grid, `16px` outer margins, `16px` gutter. Single-column product cards (`1fr`) or compact 2-column grid (`1fr 1fr` with `12px` gap) for rapid visual scanning.
  - **Tablet (`768px – 1023px`):** 8-column grid, `24px` margins, 2-column product grid, slide-over filter drawer.
  - **Desktop (`>= 1024px`):** 12-column grid, `32px` margins (`max-width: 1360px`), persistent `280px` filter sidebar + 3-column product grid.
- **Mobile Navigation & Sticky Conversion Bar:**
  - Top header collapses to `60px` height with `MDM` logo, Search trigger, Request List badge, and Full-Screen Menu drawer.
  - **PDP Mobile Sticky Bottom Bar (`64px` height, `#FFFFFF` bg, top shadow):** Houses a `44px+` height `+ Request Swatch / Quote` pill button (`70%` width) and direct `WhatsApp` icon button (`25%` width) for one-thumb B2B conversion **[R]**.
- **Touch Targets & Tables:** All buttons, filter checkboxes, and accordion headers must maintain a minimum `44px × 44px` touch area. Technical spec tables on mobile stack cleanly into `Label / Value` key-value rows without horizontal viewport overflow.

---

## 17. Conversion-Focused UX Recommendations

1.  **Zero-Friction Request List (Multi-Article RFQ):**
    - _UX Pattern:_ Persistent slide-over drawer allowing buyers to bundle 3–5 fabric swatches and a garment reference into one inquiry without creating an account.
    - _Buyer Benefit:_ Mirrors how sourcing managers actually build seasonal development boards, increasing inquiry depth per session **[R]**.
2.  **Per-Article Spec PDF Generator / Download:**
    - _UX Pattern:_ One-click clean specification sheet download formatted with MDM branding, article code, macro swatch, and full technical table.
    - _Buyer Benefit:_ Enables sourcing leads to forward internal spec sheets to designers and merchandising directors offline **[R]**.
3.  **Inline Certificate Verification:**
    - _UX Pattern:_ Clicking any compliance badge on a PDP opens a quick-view verification modal displaying the exact certificate number, holder name (`Meko Denim Mills (Pvt.) Limited`), scope, and expiry date.
    - _Buyer Benefit:_ Eliminates audit anxiety and prevents compliance teams from disqualifying MDM due to unsubstantiated logos **[R]**.
4.  **Shareable Deep-Linked URLs (WhatsApp / Email Ready):**
    - _UX Pattern:_ Every filter combination and product variant updates the URL query string cleanly with open-graph preview metadata (article code, weight, composition, macro photo).
    - _Buyer Benefit:_ Crucial for domestic Pakistani buyers and regional agents sharing exact fabric options over WhatsApp **[R]**.

---

## 18. Component Specifications

### 1. Catalog Product Card (`<ArticleCard />`)

- **Container:** `#FFFFFF` background, `1px solid #DCE1E5` border, `6px` border-radius, overflow hidden. Hover: border shifts to `#022636`, subtle `--shadow-card-hover`.
- **Image Slot (`4:5` Aspect Ratio):** `#F4F4F4` backdrop, macro weave/garment image (`object-fit: cover`), `1.04x` smooth zoom on hover. Top-left overlay badge (`4px` radius, `#022636` bg, `#FFFFFF` monospace `11px` text): Article Code (e.g., `MDM-DN-102`).
- **Body (`16px` padding):**
  - **Title (`H3`, `18px`, `Jost` Medium):** 2-line clamp max.
  - **3-Point Spec Strip (`13px`, `#4A5560`, separated by `1px` vertical dividers):** `[Weight: 11.5 oz]` | `[98% CO / 2% EA]` | `[3x1 RHT]`.
  - **Action Footer (`12px` top margin):** Full-width pill button (`38px` height, `1px solid #022636`, `#022636` text -> fills `#022636` with `#FFFFFF` text on hover or when added): `+ Add to Request List` / `✓ In Request List`.

### 2. Button Variants

- **Primary Pill:** `background: #022636`, `color: #FFFFFF`, `border-radius: 9999px`, `padding: 12px 28px`, `font-size: 14px`, `font-weight: 600`, `letter-spacing: 0.06em`, `text-transform: uppercase`. Hover: `background: #053B54`.
- **Secondary Outline Pill:** `background: transparent`, `color: #022636`, `border: 1.5px solid #022636`, `border-radius: 9999px`, `padding: 11px 26px`. Hover: `background: #022636`, `color: #FFFFFF`.
- **Ghost Text Link:** `color: #022636`, `font-weight: 600`, underline offset `4px` on hover with animated `4px` right arrow shift.

### 3. Form Controls

- **Inputs & Selects:** `height: 46px`, `background: #FFFFFF`, `border: 1px solid #DCE1E5`, `border-radius: 4px`, `padding: 0 14px`, `font-size: 15px`, `color: #111111`. Focus: `border-color: #022636`, `outline: 2px solid rgba(2, 38, 54, 0.15)`. Labels positioned permanently above inputs (`13px`, `font-weight: 500`, `#111111`).

---

## 19. Visual Assets Required (Pre-Launch Checklist)

Before the development agent deploys the production site, the business owner must supply the following missing assets **[R]**:

1.  **Brand Vectors:** Clean `.svg` vector files for the `MDM` geometric mark + wordmark in Dark Ink Navy (`#022636`) and Pure White (`#FFFFFF`).
2.  **Catalog Product Photography (20–30 Launch Articles):** Minimum 2 calibrated photos per article (1 macro weave/knit close-up + 1 flat swatch or garment view) with confirmed usage rights.
3.  **Facility & Process Photography:** Authentic, high-resolution horizontal (`16:9` / `3:2`) photographs of spinning, weaving/knitting, dyeing, stitching, and washing operations in Karachi (with operator consent).
4.  **Verified Certificate Files:** Current PDF copies and exact registration numbers/expiry dates for all active certifications (replacing superseded ISO 9001:2008 / 14001:2004 references).
5.  **Reconciled Fact Sheet:** Owner sign-off on spinning/weaving/stitching capacities, external yarn availability, MOQs, sample lead times, and the `#A9622B` copper stitch accent color.

---

## 20. Final Design Instructions for Website Generation Agent

1.  **Build a B2B Catalog & RFQ Platform, NOT a Retail Store:** Implement the `Request List` drawer and multi-article sample/quote submission flow. Do **not** generate prices, currency symbols, discount codes, star ratings, customer reviews, or payment checkouts.
2.  **Enforce Strict Data Integrity:** Render fields dynamically. If a specification (e.g., shrinkage, stretch %, MOQ, or spec PDF) is missing from the article data object, **hide that row/button completely**. Never render `"TBC"`, `"N/A"`, `"0"`, or Lorem Ipsum.
3.  **Purge Legacy Errors:** Ensure zero references to `"John Doe"`, `"Submt Now"`, superseded ISO standards, or Elementor pink/green colors appear in the codebase.
4.  **Maintain Visual Restraint:** Let macro textile photography and `#F6F5ED` warm cotton surfaces provide texture while keeping the UI chrome clinical, grid-aligned, and anchored in `#022636` navy and `Jost` typography.
5.  **Verify Accessibility & Mobile Touch Targets:** Ensure every interactive control meets `44px` minimum touch sizing, all text meets WCAG AA contrast (`>= 4.5:1`), and the mobile sticky bottom bar provides instant access to both the Request List and direct WhatsApp contact.
