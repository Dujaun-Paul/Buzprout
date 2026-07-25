# Salon Carousel — Design Brief

**Campaign:** What we built for a real Jamaican beauty business  
**Client proof:** The Beauty Refinery JA  
**Brand:** Buzprout (not TBRJA client palette)  
**Format:** Instagram carousel, 6 slides, 1080×1080  
**Last updated:** July 2026

---

## Positioning

This is a **real case study**, not a generic mockup. The carousel shows how Buzprout helped a Jamaican beauty business move bookings, customer records, and deposits out of WhatsApp chaos and into one organized system.

### Say this

- Fewer missed bookings
- Less time chasing messages
- Organized customer records
- Smoother operations for staff and clients
- Online booking, deposits, multi-location support

### Do not say

- Custom software
- SaaS
- CRM platform
- Full-stack development
- Automation architecture

---

## Design system (Buzprout blood)

Source: `src/styles/theme.css`, `src/styles/fonts.css`

| Role | Hex | Usage |
|------|-----|--------|
| Background | `#f7faf8` | Slide base |
| Surface | `#ffffff` | Cards, UI crops |
| Text | `#0b1f2a` | Headlines, body |
| Muted text | `#3d5563` | Support copy, bullets |
| Primary | `#1b7a4a` | Eyebrows, accents, CTA |
| Teal accent | `#2a9d8f` | Secondary highlights |
| Muted fill | `#eef4f1` | Chaos panel, chips |
| Border | `#d8e4de` | Card borders |

**Typography:** Onest (400 body, 600–800 headlines). Letter-spacing on headlines: `-0.03em`. Eyebrows: 12px uppercase, wide tracking.

**Atmosphere:** Soft green radial washes (`rgba(27,122,74,0.04–0.07)`). Generous whitespace. Rounded corners (`0.75rem`–`1rem`). No dark charcoal base, no gold accents, no stock salon hero photos.

**Reject:** The Beauty Refinery client palette (Lora, `#C4A46A`, warm cream `#F3EBE1`).

---

## Slide copy

### Slide 1 — Hook

**Eyebrow:** Case study

**Headline:** Stop managing salon bookings through WhatsApp.

**Support:** Bookings, customer records, and deposits — in one organized system.

**Visual:** Split — chaotic WhatsApp thread metaphor (left) vs. organized bookings table (right). Asset: `assets/hook-bookings-table.png`.

---

### Slide 2 — The problem

**Headline:** The usual setup

**Bullets:**

- Appointments buried in chats
- Customers waiting for replies
- Deposits tracked manually
- Staff checking messages all day
- Double-booking risks

**Footer:** As the business grows, the chaos grows too.

---

### Slide 3 — The solution

**Headline:** Here's what we built

**Items:**

- Online booking
- Customer accounts
- Deposit management
- Staff scheduling
- Appointment reminders
- Multi-location support

**Footer:** Everything stays in one place.

**Visual:** Cropped customer account with profile fields and upcoming booking. Asset: `assets/customer-account.png`.

---

### Slide 4 — Real business, real setup

**Headline:** The Beauty Refinery JA

**Proof points:**

- Kingston & Treasure Beach
- 20+ services
- Multiple beauty professionals
- Online-only booking
- 50% deposit policy

**Footer:** Built for a real Jamaican beauty business.

**Visual:** Cropped booking record showing client, service, staff, location, status, and payment. Asset: `assets/admin-bookings.png`.

---

### Slide 5 — The outcome

**Headline:** Less time chasing messages.

**Subhead:** Customers can:

**Bullets:**

- View services
- Choose a location
- Pick a time
- Create an account
- Pay a deposit
- Receive confirmation

**Footer:** The team spends less time coordinating bookings and more time serving clients.

**Visual:** Cropped booking confirmation with reference, deposit, and WhatsApp handoff. Asset: `assets/booking-confirmed.png`.

---

### Slide 6 — CTA

**Headline:** Want a booking system like this?

**Support:** We'll review your current setup and show you what could be automated.

**CTA:** Message "SALON"

**Footer:** Buzprout wordmark

---

## Instagram caption (paste as-is)

Still managing salon bookings through random WhatsApp messages?

We recently built a booking and customer management system for **The Beauty Refinery JA** with:

• online booking  
• customer accounts  
• deposit management  
• staff scheduling  
• appointment reminders  
• support for both Kingston and Treasure Beach locations  

The goal wasn't "a website."

The goal was **fewer missed bookings, less manual coordination, and a smoother experience for both clients and staff**.

If your salon is growing and WhatsApp is starting to feel overwhelming, message **SALON** and we'll show you what a more organized setup could look like.

---

## Export specs

| File | Slide |
|------|-------|
| `exports/01-hook.png` | Hook |
| `exports/02-problem.png` | Problem |
| `exports/03-solution.png` | Solution |
| `exports/04-proof.png` | Proof |
| `exports/05-outcome.png` | Outcome |
| `exports/06-cta.png` | CTA |

- Dimensions: **1080×1080 px**
- Safe margin: **80 px** from edges
- Format: PNG
- Source files: `slides.html`, `slides.css`

### Export methods

1. **Browser:** Open `slides.html` at 100% zoom. Each `.slide` is exactly 1080×1080. Screenshot or use DevTools capture node.
2. **Script:** Run `node export-slides.mjs` from this folder (requires Playwright; installs on first run).

---

## Visual do / don't

**Do**

- Use real TBRJA UI crops from `assets/` (booking flow, customer account, admin dashboard)
- Keep headlines large and scannable without zoom
- Match Buzprout site hierarchy: eyebrow → headline → short body → footer
- Leave breathing room; one job per slide

**Don't**

- Dominate with stock salon photography
- Use tiny dashboard screenshots
- Add technical diagrams
- Switch to dark mode or gold accents

---

## Assets in this folder

```
docs/marketing/salon-carousel/
├── BRIEF.md          ← this file
├── slides.html       ← preview all 6 slides
├── slides.css        ← Buzprout tokens + layout
├── export-slides.mjs ← optional PNG export script
├── assets/           ← TBRJA screenshots
│   ├── hook-bookings-table.png
│   ├── booking-details.png
│   ├── booking-confirmed.png
│   ├── customer-account.png
│   └── admin-bookings.png
└── exports/          ← ready-to-post PNGs
    ├── 01-hook.png
    ├── 02-problem.png
    ├── 03-solution.png
    ├── 04-proof.png
    ├── 05-outcome.png
    └── 06-cta.png
```
