# Aremco Barriers — Website Redesign Specification

> **Purpose:** Complete design, architecture, copy, and functional handoff document for Cursor AI to build the modernised **Aremco Barriers** commercial B2B website.
> **Target Version:** Restored clean 6-item navigation version (Home + Dedicated 31-Product Catalogue view, full-bleed UK barrier hero, integrated Meet The Team inside About Us, consistent **"Request a Quote"** wording throughout).

---

## 1. Company Identity & Ground-Truth Facts

- **Brand Name:** Aremco Barriers
- **Parent / Legal Entity:** Network Cable & Pipe Supports Ltd
- **Location:** Cradley Heath, West Midlands, UK
- **Experience:** Over 40 years of UK steel manufacturing
- **Phone:** `01384 566222 (Ext. 2)`
- **Email:** `sales@aremcobarriers.co.uk`
- **Certifications & Standards:**
  - ISO 9001 Certified Quality Management
  - BS EN ISO 1461 Hot-Dip Galvanising
  - Bronze Sustainability 2026
- **Core Audience:** Commercial contractors, civil engineers, facilities management companies, local authorities/councils, retail parks, industrial estates, and warehousing across the UK.
- **Core Value Proposition:** Direct-from-UK-manufacturer heavy-duty vehicle access control and site protection solutions, available supply-only or with nationwide installation.

---

## 2. Visual Aesthetic & Anti-AI-Slop Rules (STRICT)

This must look like an **authentic, agency-grade UK industrial / commercial B2B website** — restrained, authoritative, crisp, and architectural.

### Colour Palette
| Role | Hex | Usage |
| :--- | :--- | :--- |
| Primary Background | `#FFFFFF` | Main page canvas, cards, sticky header |
| Secondary Surface | `#F5F6F8` | Alternating section backgrounds, sidebar, spec tables |
| Primary Dark / Charcoal | `#141619` | Top utility bar, primary headings, footer, button text on yellow |
| Secondary Body Text | `#4B5563` | Body copy, metadata, descriptions |
| Muted Text | `#6B7280` | Labels, SKUs, eyebrows |
| Borders | `#E2E5EA` | 1px crisp architectural hairlines on cards, inputs, dividers |
| Brand Safety Yellow | `#F2B705` | Primary CTAs (`Request a Quote`), active nav underline, small vertical accent bar |
| Safety Yellow Hover | `#DDA604` | Primary button hover state |

### Typography & Geometry
- **Font Family:** `Inter` (Google Fonts: 400, 500, 600, 700, 800).
- **Headings:** Tight letter-spacing (`-0.02em` to `-0.03em`), strong visual hierarchy, clean line-heights.
- **Border Radius:** Strictly architectural and restrained (`2px` to `4px`). No pill-shaped marketing buttons or oversized `24px` rounded cards.
- **Photography:** Real UK commercial barrier/bollard installation photography only.

### STRICT Prohibitions ("No AI Slop")
- **NO** dark-mode SaaS glow, neon gradients, mesh blurs, or glassmorphism cards.
- **NO** pulsing green status dots or fake live-chat bubbles.
- **NO** generic cartoon/CAD vector illustrations in place of real installation photos.
- **NO** "Trade Quote" wording anywhere — **ALWAYS** use **"Request a Quote"**, **"Quote List"**, **"Your Quote List"**, **"Add to Quote"**, and **"Submit Quote Request"**.
- **NO** separate FAQs or Shipping & Delivery Policy top-nav tabs in this version (keep the clean 6-item header nav).

---

## 3. Navigation & Multi-Page Architecture

The site uses clean multi-view/multi-page switching between two primary views:
1. **Home View (`/`)**
2. **Dedicated Full Products Catalogue View (`/products`)**

### Top Utility Bar (`#141619`, full width)
- **Left:** `UK Manufacturer · Cradley Heath, West Midlands · ISO 9001 Certified`
- **Right:** `Tel: 01384 566222 (Ext. 2)` | `sales@aremcobarriers.co.uk`

### Sticky Main Header (`#FFFFFF`, `1px solid #E2E5EA` bottom border)
- **Left (Brand Lockup):**
  - Vertical safety-yellow bar (`4px` wide, `#F2B705`)
  - `AREMCO BARRIERS` (bold uppercase, `#141619`)
  - Sub-label: `EST. 40+ YEARS · UK MANUFACTURER` (small uppercase tracked grey)
- **Center (6 Navigation Items ONLY):**
  1. `Home` (active yellow bottom border when on Home)
  2. `Products` (opens Dedicated Products Catalogue view; active yellow bottom border when on Products)
  3. `Sectors` (scrolls smoothly to `#sectors` on Home)
  4. `Case Studies` (scrolls smoothly to `#case-studies` on Home)
  5. `About Us` (scrolls smoothly to `#about` on Home)
  6. `Contact` (scrolls smoothly to `#contact` on Home)
- **Right (Actions):**
  - `Quote List` button with dark badge count (`0`) — opens the slide-over **Your Quote List** drawer.
  - `Request a Quote` primary button (`#F2B705` background, `#141619` bold text) — navigates/scrolls directly to `#contact` quote form.
- **Mobile:** Responsive hamburger menu containing the exact same 6 links + Quote List + Request a Quote.

---

## 4. Home Page Layout & Section-by-Section Spec

### Section 4.1: Full-Bleed Hero Banner
- **Background:** Full-bleed real-life UK commercial car park height restriction barrier installation photograph (`object-cover`).
- **Scrim:** Left-to-right dark gradient overlay (`linear-gradient(90deg, rgba(20,22,25,0.88) 0%, rgba(20,22,25,0.68) 52%, rgba(20,22,25,0.28) 100%)`) so white copy is ultra-legible while the yellow overhead barrier on the right stays sharp and visible.
- **Content (left-aligned container):**
  - **Eyebrow:** Yellow vertical bar `|` + `OVER 40 YEARS OF BRITISH STEEL MANUFACTURING`
  - **H1:**
    ```text
    Commercial Barriers,
    Bollards & Access Control.
    Built Direct in the UK.
    ```
  - **Subcopy:**
    > Aremco Barriers manufactures heavy-duty height restriction barriers, manual swing gates, security bollards, and Armco crash systems in Cradley Heath, West Midlands—supplied direct to contractors, councils, and commercial sites nationwide.
  - **CTA Row:**
    - Primary button (`#F2B705`): `Request a Quote`
    - Secondary button (`1px solid rgba(255,255,255,0.7)`, white text): `Browse Full Product Range →` (switches to Dedicated Products view)
- **Optional Presentation Helper (bottom-right of hero):**
  - Discreet `Swap Hero Photo` control (with `×` dismiss button for client screenshots) allowing local image file upload or direct image URL swap to preview Aremco's own site photos live.

### Section 4.2: Trust & Accreditation Strip
Clean 4-column horizontal bar on `#F5F6F8` with `1px solid #E2E5EA` borders:
1. **40+ Years UK Manufacturing** — Fabricated in Cradley Heath, West Midlands
2. **ISO 9001 & BS EN ISO 1461** — Certified quality & hot-dip galvanising
3. **Supply Only or Installed** — Nationwide UK delivery & fitting teams
4. **Bespoke Fabrication** — Custom spans, RAL powder coating & site drawings

### Section 4.3: Core Product Highlights (8 Types on Home)
- **Header:** Eyebrow `OUR PRODUCT RANGE` | Heading `Built for Heavy-Duty Commercial & Public Sites` | Right link: `View All 30+ Products & Categories →`
- **4x2 Responsive Grid (8 Cards):**
  1. **Height Restriction Barriers** (Single-leaf, double-leaf & fixed overhead barriers)
  2. **Combination Barriers** (Overhead height restrictor + lower lockable swing gate)
  3. **Manual Swing Gates** (Single & double-leaf commercial access gates up to 14m)
  4. **Removable Bollards** (Square, round & anti-ram lift-out security posts)
  5. **Telescopic & Fixed Bollards** (Retractable, anti-ram static & stainless steel posts)
  6. **Armco Crash Barriers** (3.2m W-beams, RSJ/Z-posts, corners & pedestrian ends)
  7. **Custom Impact Protection** (Hoop barriers, warehouse column guards & wheel guides)
  8. **Cycle Stands & Site Furniture** (Sheffield stands, toast racks & recycled plastic posts)
- **Behaviour:** Clicking any card opens the **Dedicated Products Catalogue Page** pre-filtered to that exact category and scrolls to the top.
- **Bottom CTA:** Full-width/centered button `View All 30+ Products & Categories →`.

### Section 4.4: Sectors We Serve (`#sectors`)
4 structured cards on `#F5F6F8`:
1. **Construction & Civil Contractors** — Fast turnaround on standard stock, CAD drawings, and site-ready bolted or concrete-in foundations.
2. **Facilities Management & Retail Parks** — Height barriers, combination gates, and anti-ram bollards protecting car parks and service yards.
3. **Local Authorities & Public Sector** — Council car parks, parks, schools, and civic precincts compliant with UK public-sector standards.
4. **Industrial & Logistics Estates** — Armco crash barriers, loading bay wheel guides, column protectors, and heavy-duty perimeter gates.

### Section 4.5: 5-Step Supply & Installation Process
Clean numbered 5-step horizontal process strip (`01` to `05`):
- **01. Technical Enquiry** — Share site dimensions, photos, or drawings with our West Midlands team.
- **02. Specification & Quote** — Written quotation with product specs, finish options, and lead times.
- **03. UK Steel Fabrication** — Manufactured in Cradley Heath and hot-dip galvanised to BS EN ISO 1461.
- **04. Nationwide Delivery** — Direct dispatch across mainland UK from our factory yard.
- **05. Optional Installation** — Experienced fitting teams available nationwide for turnkey handover.

### Section 4.6: Case Studies (`#case-studies`)
3 authentic UK installation cards with real commercial photography, client badge, location/sector tag, challenge & delivered solution:
1. **Holiday Inn Express** — *Hospitality & Car Park Control:* Heavy-duty yellow height restriction barrier preventing unauthorised high-sided vehicle entry into guest parking.
2. **Sulzer** — *Industrial & Engineering:* Perimeter Armco crash protection and heavy-duty bollards safeguarding critical industrial workshop infrastructure.
3. **Dudley Council** — *Local Authority & Public Sector:* Galvanised and powder-coated combination height barriers and removable access bollards across council-managed car parks.

### Section 4.7: About Us + Integrated Meet The Team (`#about`)
- **Top Half (2-column split):**
  - Left: Company overview highlighting 40+ years of fabrication in Cradley Heath, West Midlands (`Network Cable & Pipe Supports Ltd`), ISO 9001 quality management, BS EN ISO 1461 galvanising, and Bronze Sustainability 2026.
  - Right: 2x2 Credentials Metric Grid (`40+ Years`, `ISO 9001`, `BS EN ISO 1461`, `West Midlands`) + highlighted **RAF Base Bespoke Fabrication Callout** (custom-engineered heavy-duty security bollards fabricated to strict defence site specifications).
- **Bottom Half — Meet The Team (`#meet-the-team`, separated by a clean `1px solid #E2E5EA` divider inside `#about`):**
  - 3 clean profile cards (crisp initials avatar or real portrait slot, name, title, concise bio):
    1. **Julia Coley** — *Sales & Customer Support* — First point of contact for quotations, site dimensions, RAL colour specifications, and order scheduling.
    2. **Carl Rose** — *Production & Fabrication* — Oversees steel fabrication, welding quality, and bespoke custom metalwork at the Cradley Heath workshop.
    3. **Ian Jukes** — *Technical & Operations* — Advises contractors and local authorities on foundation specs, site access logistics, and nationwide installation.
  - Direct link below team cards: `Send drawings or ask Julia →` (scrolls smoothly to `#contact` quote form).

### Section 4.8: Request a Quote / Contact Section (`#contact`)
2-column layout:
- **Left Column (Direct Contact Card):**
  - Heading: `Request a Quote`
  - Direct Phone: `01384 566222 (Ext. 2)`
  - Email: `sales@aremcobarriers.co.uk`
  - Factory Address: `Cradley Heath, West Midlands, UK`
  - Trading Attribution: `Aremco Barriers is a division of Network Cable & Pipe Supports Ltd`
  - Operating Hours: `Monday – Friday, 08:00 – 17:00`
- **Right Column (Interactive Quote Request Form):**
  - Fields:
    - Full Name (required)
    - Company / Organisation
    - Email Address (required)
    - Telephone Number (required)
    - Site Postcode
    - Service Type toggle/select: `Supply Only` / `Supply & Nationwide Installation`
    - Finish Preference: `Galvanised Only (BS EN ISO 1461)` / `Galvanised & Powder Coated (RAL)` / `Not Sure — Advise Me`
    - Selected Products / Quote Items (auto-populated when transferred from the Quote List drawer or clicked from a product)
    - Project Details, Spans & Dimensions (textarea)
    - Optional File / Site Drawing Upload input (`.pdf, .dwg, .jpg, .png`)
  - Submit Button (`#F2B705`): `Submit Quote Request`
  - Instant UI confirmation state displaying a generated reference number (e.g., `ARM-2026-XXXX`) and summary of submitted items.

---

## 5. Dedicated Products Catalogue Page (`/products` View)

Clicking **Products** in the header, **Browse Full Product Range →**, **View All 30+ Products & Categories →**, or any of the 8 Home highlight cards switches to the standalone **Products Catalogue View** (hiding the Home sections and scrolling to top).

### Layout & Controls
- **Page Header:**
  - Breadcrumb: `Home / All Products` (clicking `Home` returns to Home view)
  - Title: `Complete Product Catalogue`
  - Subtitle: `All 10 product categories and 31 standard & bespoke UK-manufactured steel security systems.`
- **2-Column Layout:**
  - **Left Sticky Sidebar (`260px`):**
    - Category radio/button list showing item counts (`All Products (31)` + all 10 categories from `products-data.json`).
    - Finish Filter (`All Finishes`, `Galvanised`, `Powder Coated`, `Galvanised & Powder Coated`, `Stainless / Recycled`).
    - Direct Help Box: `Need a bespoke span or drawing? Call 01384 566222 (Ext. 2)` + `Request a Quote` button.
  - **Main Grid Area:**
    - Top toolbar: Live keyword search input (`Search barriers, bollards, Armco, SKUs...`), results count (`Showing X of 31 products`), and Sort dropdown (`Default Category Order`, `Name A–Z`, `Name Z–A`).
    - When viewing `All Products` without search, group cards neatly under category section headers.
    - **Product Cards (3-column desktop, 2-column tablet, 1-column mobile):**
      - Category tag + monospace SKU badge
      - Product name & 2-line commercial summary
      - Key metadata line (Finish + Dimensions/Span)
      - Two action buttons:
        - `Full Specs` (outline button -> opens **Technical Specification Modal**)
        - `Add to Quote` (`#F2B705` button -> adds item to **Your Quote List** and updates header badge)

### Technical Specification Modal
- Displays: SKU, Category, Product Title, Description, structured spec table (`Material`, `Finish`, `Fixing Method`, `Standard Dimensions`, `Typical Lead Time`, `Available Options`), quantity selector, finish selector, and `Add to Quote List` CTA.

### Slide-Over Quote List Drawer (`Your Quote List`)
- Accessible from header `Quote List [N]` on both Home and Products views.
- Lists each added product with:
  - Product name & SKU
  - Quantity stepper (`-` / `+`)
  - Per-item Finish selector (`Galvanised`, `Galvanised & Powder Coated`, `Custom RAL`)
  - Remove button
- Bottom drawer controls:
  - `Supply Only` vs `Supply & Installation` checkbox/toggle
  - `Clear List` button
  - Primary CTA (`#F2B705`): `Proceed to Request a Quote` -> closes drawer, switches to Home `#contact` form, and populates the itemised product list into the form automatically.

---

## 6. Footer (`#141619`)

4-column layout with crisp top border:
1. **Aremco Barriers:** Brand lockup, Cradley Heath UK manufacturing statement, `Network Cable & Pipe Supports Ltd` attribution, ISO 9001 & Bronze Sustainability 2026 note.
2. **Navigation:** `Home`, `Products`, `Sectors`, `Case Studies`, `About Us`, `Meet The Team`, `Contact`.
3. **Core Ranges:** Direct filtered links to Height Restriction Barriers, Combination Barriers, Manual Swing Gates, Removable & Telescopic Bollards, Armco Crash Barriers, Custom Impact Protection.
4. **Contact:** `01384 566222 (Ext. 2)`, `sales@aremcobarriers.co.uk`, Cradley Heath, West Midlands, plus `Request a Quote` button.

---

## 7. Data Reference

All 10 categories and 31 products are pre-structured in `products-data.json` included alongside this specification. Import or embed this exact dataset so every SKU, category count, dimension, and option stays consistent.
