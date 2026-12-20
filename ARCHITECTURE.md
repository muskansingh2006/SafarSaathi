# SafarSaathi — Architecture Flow & Technical Documentation

This document explains how **SafarSaathi** is structured, how modules communicate, how budgets and concessions are calculated, how external redirects are generated, and how browser persistence works.

---

## 1. High-Level System Architecture

SafarSaathi follows a **modular, zero-build, client-side architecture** built on vanilla HTML5, CSS3, and ES6+ JavaScript. A single source of truth lives in `app.js` and is safely exposed to feature modules through the **`window.SafarSaathiApp`** bridge.

```mermaid
flowchart TB
    subgraph DataLayer["1. Data & URL Layer"]
        DATA["data.js\n(BUDDY_DATA & SAFARSAATHI_DATA)"]
        LINKS["safarsaathi-links.js\n(Airbnb, Maps, Wiki, IndiGo,\nixigo, IRCTC, redBus, Cabs)"]
    end

    subgraph CoreLayer["2. Core State & Calculation Engine"]
        APP["app.js\n(Single State Store, Cost Engine,\nSVG Donut, Filters & Drawers)"]
        BRIDGE["window.SafarSaathiApp\n(Shared Public Bridge)"]
    end

    subgraph FeatureLayer["3. Modular Feature Controllers"]
        FEAT["safarsaathi-features.js\n(Hero Slideshow, 60fps Slider,\nBento Grid, Buddies, Live Dock,\nVisual Itinerary, 3D Flip Card,\nAll-in-One Trip Pass)"]
        PART["safarsaathi-partners.js\n(Find Travel Partner Board,\nPost-Trip Form, Wiki/Maps\nDestination Quick Modal)"]
    end

    subgraph Presentation["4. Presentation & Accessibility Layer"]
        HTML["index.html\n(Semantic DOM, Modals & Drawers)"]
        CSS["styles.css + safarsaathi.css\n(Airbnb Meets Bento Theme,\nAnimations, Hover Glow & Print CSS)"]
        A11Y["body.a11y-senior\n(60+ Large Text & High Contrast)"]
    end

    subgraph BrowserStorage["5. Client Persistence"]
        LS["localStorage\n(Saved Plans, Partner Posts,\nSent Connection Requests)"]
    end

    DATA --> APP
    DATA --> FEAT
    DATA --> PART
    LINKS --> APP
    LINKS --> PART
    APP <--> BRIDGE
    BRIDGE <--> FEAT
    BRIDGE <--> PART
    APP --> HTML
    FEAT --> HTML
    PART --> HTML
    CSS --> HTML
    A11Y --> CSS
    APP <--> LS
    PART <--> LS
```

---

## 2. Script Load Order (Critical)

Inside `index.html`, scripts load sequentially at the end of `<body>` so every global namespace exists before the next module initializes:

```mermaid
flowchart LR
    S1["1. data.js\n(defines BUDDY_DATA\n& SAFARSAATHI_DATA)"] --> S2["2. safarsaathi-links.js\n(defines SafarSaathiLinks)"]
    S2 --> S3["3. app.js\n(boots state, binds core,\nexposes SafarSaathiApp)"]
    S3 --> S4["4. safarsaathi-features.js\n(auto-inits Bento, Dock,\nSlideshow, Slider & Pass)"]
    S4 --> S5["5. safarsaathi-partners.js\n(auto-inits Partner Board\n& Wiki/Maps Quick Modal)"]
```

> **Why this order matters:** Both `safarsaathi-features.js` and `safarsaathi-partners.js` check `if (window.SafarSaathiApp) init();` immediately on load, guaranteeing zero hydration gaps and instant button interactivity on first paint.

---

## 3. State Lifecycle & Re-Render Flow

Every user interaction updates `state` inside `app.js` and triggers a unified render cascade (with a **60fps fast-path** specifically for dragging the Budget Slider so dragging stays silky smooth).

```mermaid
sequenceDiagram
    actor User
    participant UI as DOM Controls (Slider / Chips / Cards)
    participant Feat as safarsaathi-features.js
    participant Core as app.js (State & Cost Engine)
    participant Part as safarsaathi-partners.js

    alt Dragging Budget Slider (60fps Fast-Path)
        User->>UI: Drag #ssBudgetSlider
        UI->>Feat: input event
        Feat->>Feat: updateSliderVisuals() (CSS --slider-pct, Bubble, Vibe Badge)
        Feat->>Core: state.budgetCap = val
        Feat->>Feat: renderLiveDock() (instant progress bar & total)
        Note over Feat,Core: Heavy full-grid renderAll() debounced 130ms
        Feat-->>Core: renderAll() on pause/change
    else Discrete Selection (Destination, Stay, Transport, Buddy, Care)
        User->>UI: Click card / toggle / chip
        UI->>Core: Mutate state object
        Core->>Core: calculateTripCost()
        Core->>Core: Render Profiles, Destinations, Budget Donut,\nStays, Transport, Places, Experiences,\nCare Hub, Itinerary & Trip Drawer
        Core->>Feat: SafarSaathiFeatures.render()
        Core->>Part: SafarSaathiPartners.render()
    end
```

---

## 4. Shared Application State Schema (`state` in `app.js`)

| Field | Type | Default | Purpose |
| :--- | :--- | :--- | :--- |
| `currency` | `'INR' \| 'USD'` | `'INR'` | Dynamic price conversion (`usdRate = 84`) |
| `a11ySenior` | `boolean` | `false` | Toggles `body.a11y-senior` (large font, high contrast, ≥46px targets) |
| `profile` | `string` | `'family'` | Active group (`family`, `kids`, `couple`, `seniors`, `accessible`, `pets`, `friends`) |
| `destScope` | `string` | `'all'` | Location filter (`all`, `domestic`, `international`, `within`, `pets`) |
| `destId` | `string` | `'jaipur'` | Active destination ID (`jaipur`, `udaipur`, `goa`, `kerala`, `pondicherry`, `vietnam`, `munnar`) |
| `budgetCap` | `number` | `35000` | Target budget ceiling in INR |
| `days` | `number` | `4` | Total trip duration (`nights = max(1, days - 1)`) |
| `travelers` | `object` | `{ adults: 2, kids: 1, seniors: 0, accessibleGuests: 0 }` | Traveler headcount driving concessions, rooms & vehicles |
| `foodStyle` | `'budget' \| 'comfort' \| 'premium'` | `'comfort'` | Daily meal cost multiplier (`₹550 / ₹950 / ₹1650`) |
| `selectedStayId` | `string` | `'jai-s2'` | Selected stay inside current destination |
| `selectedTransportId` | `string` | `'jai-t3'` | Selected transport mode inside current destination |
| `selectedPlaceIds` | `string[]` | `['jai-p1','jai-p2','jai-p3']` | Sightseeing stops added to itinerary |
| `selectedExpIds` | `string[]` | `['jai-e1']` | Special experiences (dinner date, kids arena, senior calm, accessible) |
| `customRandomActivities` | `object[]` | `[]` | Activities added via **Surprise Me!** spinner / 3D flip card |
| `selectedBuddyIds` | `string[]` | `[]` | Verified Local Guide, 60+ Care Escort, Kids Chaperone |
| `careNeeds` | `string[]` | `[]` | Active 60+ & accessibility checklist IDs |
| `medicalNotes` | `string` | `''` | Free-text dietary / medical assistance note |
| `includeServices` | `object` | `{ transport, stays, guides, kidsArena, specialDinner }` | Planner bar service & filter flags (incl. `petFriendly`) |
| `includeInsurance` | `boolean` | `true` | Optional `₹299 / traveler` medical comfort insurance |
| `promoCode / promoApplied` | `string / bool` | `'' / false` | Applies 10% demo discount when code is **`BUDDY10`** |

---

## 5. Budget Calculation & Concession Pipeline

Every total across the **Budget Donut**, **Sticky Live Dock**, **Trip Package Drawer**, and **Digital Trip Pass** comes from one single deterministic function: `calculateTripCost(destOverride)`.

```mermaid
flowchart TD
    IN["Inputs: Travelers, Days, Destination,\nStay, Transport, Places, Experiences,\nLocal Buddies, Food Style, Care Needs"] --> ROOMS["Rooms = ceil((adults + seniors + 0.5×kids) / 3)\nVehicles = ceil(totalTravelers / 5)"]

    ROOMS --> STAY["Stay Cost\npricePerNight × nights × rooms"]
    ROOMS --> TR["Transport Cost\nVehicle: price × vehicles\nPerson: price × (adults + seniorFactor + kidFactor)\n(Train 60+ = 0.75×, Bus 60+ = 0.85×, Kid = 0.6×–0.9×)"]
    IN --> FOOD["Food Cost\ndailyBase × days × (adults + 0.85×seniors + 0.6×kids)"]
    IN --> PLC["Places Entry Cost\nsum(fee) × (adults + 0.6×kids + 0.75×seniors)"]
    IN --> EXP["Experiences + Surprise Fun\nCouple: per ceil((adults+seniors)/2)\nKid: per max(1, kids)\nGroup: flat · Random: cost × travelers"]
    IN --> BUD["Local Buddies Cost\nsum(pricePerDay × days)"]

    STAY & TR & FOOD & PLC & EXP & BUD --> SUB["Subtotal"]
    SUB --> BUF["Care Buffer = 4% if 60+ / accessible care active"]
    SUB --> FEE["SafarSaathi Planning Fee = 3.5%"]
    IN --> INS["Travel Insurance = ₹299 × travelers (optional)"]
    SUB & FEE --> PROMO["Promo (BUDDY10) = −10% of (Subtotal + Fee)"]

    SUB & BUF & FEE & INS & PROMO --> TOT["Final Total\nPer-Person = Total / Travelers\nPer-Day = Total / Days"]
```

### Smart Auto-Fit Optimizer (`autoOptimizeBudget()`)
1. Preserves accessibility requirements: if `wheelchair` care or `accessibleGuests > 0` is active, it **only** considers wheelchair-ready stays and `accessible_van` / `train` transport.
2. Picks the lowest-cost suitable stay and transport.
3. Switches `foodStyle` to `'budget'` and applies **`BUDDY10`** automatically.
4. Re-renders the entire dashboard, Donut Chart, and Live Trip Dock immediately.

---

## 6. External Booking & Map Redirect Architecture

`safarsaathi-links.js` centralizes all outbound URL generation using `encodeURIComponent()` and safe new-tab attributes (`target="_blank" rel="noopener noreferrer"`):

```mermaid
flowchart LR
    CARD["SafarSaathi Card"] --> TYPE{Card Type}
    TYPE -->|Destination Photo / Wiki & Map| DEST["Wikipedia Article\n+ Google Maps City Search"]
    TYPE -->|Airbnb Stay| AB["Airbnb Homes Search\n+ Google Maps Location\n+ Kids Park Map"]
    TYPE -->|Hotel / Resort / Heritage| HT["Booking.com + MakeMyTrip\n+ Google Maps Location\n+ Kids Park Map"]
    TYPE -->|Flight| FL["IndiGo (goindigo.in)\n+ ixigo Flights"]
    TYPE -->|Train| TRN["ixigo Trains\n+ IRCTC Official"]
    TYPE -->|Bus| BS["redBus City Route\n+ ixigo Buses"]
    TYPE -->|Cab / SUV| CB["Savaari + Uber + Ola\n+ Google Maps Route"]
    TYPE -->|Accessible Van| AV["Savaari + Google Maps\nWheelchair Rental Search"]
    TYPE -->|Place / Experience| PE["Google Maps Place /\nKids Arena / Dinner Spots"]
```

All clicks also fire a delegated event listener in `app.js` (`a[data-ext-toast]`) displaying a friendly non-blocking confirmation toast (`Opening IndiGo Flights in a new tab...`).

---

## 7. Client-Side Storage (`localStorage`) Schema

| Storage Key | Managed By | Stored Structure |
| :--- | :--- | :--- |
| `buddy_planner_saved_v1` | `app.js` | Array (max 10) of `{ id, label, savedAt, totalInr, snapshot }` for Save/Load Trip Plans & Trip Pass history |
| `safarsaathi_custom_partners_v1` | `safarsaathi-partners.js` | Array of user-posted bachelor/solo split-budget partner cards |
| `safarsaathi_partner_requests_v1` | `safarsaathi-partners.js` | Array of partner card IDs where the user clicked `Connect & Split` |

---

## 8. Accessibility & Responsive Architecture

- **Global `♿ Senior Mode (60+)` Toggle (`body.a11y-senior`):**
  - Increases base font size (`18px`), strengthens border & muted text contrast, thickens `:focus-visible` outlines (`3px solid var(--accent)`), and enforces comfortable tap targets (`min-height: 40–48px`) across buttons, pills, checklists, external links, and the Trip Pass.
- **Automatic Rest Windows:** In the Day-by-Day Visual Itinerary Drawer (`safarsaathi-features.js`), selecting `60+ Seniors`, `Accessible Care`, `slowPace`, or `wheelchair` automatically switches every Afternoon slot to a **Shaded Rest, Lunch & Easy-Pace Window**.
- **Motion Safety:** `@media (prefers-reduced-motion: reduce)` cleanly disables hero Ken Burns drift, bokeh float, sheen sweeps, and scroll-reveal transitions.
- **Print / PDF Output:** `@media print` hides navigation, docks, filters, and buttons, rendering the **SafarSaathi All-in-One Digital Trip Pass** with exact brand colors intact.
- **Breakpoints:**
  - `> 1180px` — Full desktop editorial layout (7-column profile grid, 5-column planner bar, 12-column Bento grid, single-row filter bar).
  - `680px – 1180px` — Tablet responsive grids (2-column planner bar, 2-column Bento/partner/buddy grids, mobile hamburger menu).
  - `< 680px` — Single-column mobile stack with horizontal-scroll icon filters and full-width bottom Live Trip Dock.

---

## 9. CSS Layering Strategy

- **`styles.css`** — Base tokens, reset, header/footer, legacy layout primitives, budget engine donut, planner tabs, drawer, modals, toast, and `@media print`.
- **`safarsaathi.css`** — Loaded **after** `styles.css` to cleanly layer the **SafarSaathi "Airbnb Meets Bento"** identity, Plus Jakarta Sans / DM Sans typography, animated multi-scene hero, bespoke gradient Budget Slider, editorial rectangular planner bar, Bento Grid, Verified Local Buddies, Find Travel Partner cards, external link pill colors, white-bordered final logo, and luminous brightness + pop-up + glowing coral border hover effects.
