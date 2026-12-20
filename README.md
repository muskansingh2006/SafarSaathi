<div align="center">
  <img src="assets/safarsaathi-logo-final.png" alt="SafarSaathi Logo" width="140" />

  <h1>SafarSaathi</h1>
  <p><strong>Your All-in-One Buddy Planner</strong></p>
  <p><em>"Every Budget. Every Generation. All in One Place. — You Select, You Pay, We Provide."</em></p>

  <p>
    <a href="https://muskansingh2006.github.io/SafarSaathi/">Live Demo (GitHub Pages)</a> ·
    <a href="ARCHITECTURE.md">Architecture Flow</a> ·
    <a href="GUIDE.md">Step-by-Step Guide</a>
  </p>

  <p>
    <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" />
    <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1B4332?style=flat-square&logo=css3&logoColor=white" />
    <img alt="Vanilla JavaScript" src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black" />
    <img alt="Zero Build Step" src="https://img.shields.io/badge/Build-Zero%20Dependencies-E07A5F?style=flat-square" />
    <img alt="Accessible" src="https://img.shields.io/badge/60%2B%20%26%20Accessible-WCAG%20Minded-2D6A4F?style=flat-square" />
  </p>
</div>

---

## What is SafarSaathi?

**SafarSaathi** is a modern, responsive, **zero-dependency** travel & tourism planning web application built with an **"Airbnb Meets Bento" Editorial** layout. It solves real-world trip planning pain points in a single unified experience:

- Choosing **budget-friendly destinations** matched to your exact travel group (**Family**, **Kids**, **Couple**, **60+ Seniors**, **Wheelchair / Disabled Travelers**, **Pet-Friendly**, **Friends / Solo**).
- Managing **real-time trip budgets** with transparent group concessions and one-click **Auto-Fit Budget** optimization.
- Comparing **Airbnbs to Luxury Heritage Hotels** and **Trains, Buses, Flights, Cabs & Wheelchair-Accessible Ramp Vans** with **250+ direct external redirects** (Airbnb, Booking.com, MakeMyTrip, Google Maps, Kids Parks, IndiGo, ixigo, IRCTC, redBus, Savaari, Uber, Ola, Wikipedia).
- Organizing **special occasions** (romantic candlelight dinner dates, kids arenas, 60+ calm experiences, and spontaneous random activities).
- Enabling **bachelors & solo travelers** to cut trip costs by up to **50%** via the **Find Travel Partner** split-budget community board.
- Prioritizing **dignified, accessible travel** for **60+ senior citizens & disabled travelers** with a global **Senior & Accessible Mode (`Aa+` / high contrast)**, destination hospital briefs, and automatic afternoon rest windows.

---

## Key Features

| Module | What It Does |
| :--- | :--- |
| **Vibrant Animated Multi-Scene Hero** | Cross-fading 4-scene Ken Burns slideshow (*Multi-Gen Family*, *Kerala Backwaters*, *Munnar Tea Hills*, *Udaipur Lakefront*), golden/coral/teal ambient glow orbs, scene dots, and subtle cursor parallax. |
| **Clean Rectangular Floating Planner Bar** | Airbnb-style frosted search bar with `Where to?`, `Who's Traveling?` (incl. `Pet-Friendly`), 60fps tactile **Budget Slider** (`₹15K–₹1L+` with floating live bubble & vibe badges), inline accessibility toggles, and coral `Build My Trip` CTA. |
| **Icon Filter Bar & Asymmetric Bento Grid** | 8 rounded filter pills (`All Curated`, `60+ Verified Care`, `Wheelchair-Ready`, `Kids Arena`, `Romantic Date Night`, `Airbnb & Hotels`, `Accessible Transport`, `🎲 Surprise Me Activity`) filtering 5 photo-backed Bento cards. |
| **Find Travel Partner (`#partners`)** | Solo/bachelor split-budget board showing estimated solo vs. split cost, savings %, ID-verified badges, filters (`Split ≤ ₹10,000`, `Solo Female Friendly`, city filters), `Connect & Split` requests, and a `+ Post My Trip` form persisted in `localStorage`. |
| **Multi-Gen Location Finder (`#destinations`)** | 7-card profile matcher (incl. **Pet-Friendly** with paw icon) ranking **7 destinations** (*Jaipur*, *Udaipur*, *South Goa*, *Kerala Backwaters*, *Pondicherry*, *Munnar Tea Hills*, *Da Nang & Hoi An*). Clicking any photo opens a **Quick Info Modal** with **Wikipedia** and **Google Maps** links. |
| **Smart Budget Optimizer (`#budget`)** | Dynamic traveler counters (`Adults`, `Kids`, `60+ Seniors`, `Accessible Care`), trip days, dining style, animated **SVG Donut Chart**, per-traveler/per-day breakdown, concessions counter, and **`⚡ Auto-Fit to My Budget`** (preserves wheelchair/accessible selections!). |
| **Stays, Transport, Guide & Experiences (`#planner`)** | Filterable Airbnbs/Hotels/Resorts/Heritage stays, 5 transport modes, accessibility-tagged sightseeing stops, Dinner Date & Kids Arena spotlights, and **252 real external booking & map redirect links**. |
| **Verified Local Buddies (`#buddies`)** | Add a *Certified Local Sightseeing Guide*, *60+ Senior Care Escort*, or *Kids Arena Chaperone / Babysitter* straight into your trip budget. |
| **60+ & Accessible Care Hub (`#care-hub`)** | Destination-specific accessibility brief, nearest hospital, pacing tips, 8-point care checklist synced to the Dock & Trip Pass, and a one-click *Wheelchair & 60+ Best Combo* preset. |
| **Surprise Me! 3D Flip-Card Spinner** | Filterable animated flip-card random activity generator (`Wheelchair`, `60+ Friendly`, `Kids-Friendly`, `Romantic`) with one-click `+ Add to My Trip`. |
| **Collapsible Live Trip Dock** | Bottom-right floating widget starting cleanly collapsed (`SafarSaathi Live Dock • ₹XX,XXX`) and expanding with progress bar, mini care checklist, medical/dietary note field, `⚡ Auto-Fit Budget`, `View Day-by-Day Plan`, and `Proceed to One-Click Payment`. |
| **Visual Day-by-Day Drawer & Digital Trip Pass** | Morning / Afternoon *(auto rest window for 60+/wheelchair)* / Evening timeline drawer, plus a printable **SafarSaathi All-in-One Trip Pass** modal with itemized breakdown, promo code **`BUDDY10`** (10% demo off), and Booking Ref ID (`SS-YYYY-XXXX`). |
| **Global Controls** | **`₹ INR` / `$ USD`** currency switcher, **`♿ Senior Mode (60+)`** (larger text, high contrast, bigger hit targets), demo **Sign In**, and `localStorage` saved trip plans. |

> **Demo Note:** Checkout / Digital Trip Pass, Sign In, and Find Travel Partner postings are interactive client-side demos stored locally in your browser (`localStorage`). No real card charges or backend database writes happen.

---

## Project Structure

```text
all-in-one-buddy-planner/
├── index.html                 # Main semantic markup, modals, drawers & Live Trip Dock
├── styles.css                 # Core layout, responsive grids, print styles & base a11y
├── safarsaathi.css            # "Airbnb Meets Bento" design system, animations, slider,
│                              #   vibrant hero, hover glow, partner cards & external pills
├── data.js                    # Curated destinations, stays, transport, places,
│                              #   experiences, Bento cards, buddies, surprise & partner pools
├── safarsaathi-links.js       # URL builder for Airbnb, Booking.com, MakeMyTrip, Google Maps,
│                              #   Kids Parks, Wikipedia, IndiGo, ixigo, IRCTC, redBus, Cab apps
├── app.js                     # Core state, cost engine, SVG donut, filtering, drawers & bridge
├── safarsaathi-features.js    # Hero slideshow, 60fps slider, Bento grid, Local Buddies,
│                              #   Live Dock, Day-by-Day Drawer, 3D Flip Card & Trip Pass
├── safarsaathi-partners.js    # Find Travel Partner board, post-trip form & Wiki/Maps quick modal
├── assets/                    # Local high-res travel photography & white-bordered final logo
├── README.md                  # Project overview & quick start (this file)
├── ARCHITECTURE.md            # Technical architecture, Mermaid flowcharts & data schemas
└── GUIDE.md                   # Complete step-by-step user & developer guide
```

---

## Design System

| Token | Value | Usage |
| :--- | :--- | :--- |
| Warm Sand (Canvas) | `#FAF8F5` | Primary page background |
| Crisp White | `#FFFFFF` | Cards, planner bar, drawers & logo boundary |
| Soft Ivory | `#F3EFEA` | Subtle tags, tinted surfaces & soft chips |
| Deep Forest Green | `#1B4332` | Primary brand color, headings, badges & dock header |
| Sunset Terracotta Coral | `#E07A5F` | Primary CTAs, hover glow borders & highlights |
| Headings Font | `Plus Jakarta Sans` | Bold modern editorial display headings |
| Body Font | `DM Sans` | Clean high-legibility UI copy |

---

## Quick Start (Run Locally)

Because SafarSaathi uses **zero build tools or npm packages**, you can run it in seconds:

### Option 1: Python Static Server (Recommended)
```bash
git clone https://github.com/muskansingh2006/SafarSaathi.git
cd SafarSaathi
python3 -m http.server 8765
```
Open **`http://localhost:8765`** in your browser.

### Option 2: VS Code Live Server
1. Open the cloned folder in VS Code.
2. Right-click `index.html` → **Open with Live Server**.

### Option 3: Direct Open
Double-click `index.html` to open directly in any modern browser.

---

## Deploy Free to GitHub Pages

1. Push your code to branch **`main`** on GitHub.
2. Go to **Repository → Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch** → Branch **`main`**, folder **`/ (root)`** → **Save**.
4. Visit your live URL after ~1–2 minutes:
   **`https://muskansingh2006.github.io/SafarSaathi/`**

---

## Documentation

- **[ARCHITECTURE.md](ARCHITECTURE.md)** — Module dependency diagram, end-to-end state & cost calculation pipeline, external link routing diagram, `localStorage` keys, and accessibility architecture.
- **[GUIDE.md](GUIDE.md)** — Step-by-step walkthrough for both **end users** (every button & screen) and **developers** (adding destinations, stays, buddies, travel partners, booking links, and pushing updates to GitHub).

---

## Future Roadmap

- [ ] Departure city → destination selector to prefill exact **IndiGo / ixigo / redBus** routes with dates.
- [ ] Backend API & authentication (e.g., Supabase / Firebase) for real-time **Find Travel Partner** chat & ID verification.
- [ ] Real payment gateway integration (Razorpay / Stripe) behind the Digital Trip Pass checkout.
- [ ] Progressive Web App (PWA) offline itinerary caching.
- [ ] More destinations (*Manali*, *Rishikesh*, *Coorg*, *Shimla*, *Bali*).

---

<p align="center">Built with care for every budget and every generation — <strong>SafarSaathi</strong>.</p>
