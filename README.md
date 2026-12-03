# Aurelia Derm & Aesthetics — Luxury Aesthetic Clinic Website

A 100% frontend **React + Vite + Tailwind CSS** website crafted for high-ticket dermatology and aesthetic clinics with zero backend required.

## Implemented Features

1. **Luxury Minimalist Editorial Design** — Warm ivory (`#FAF8F5`), deep charcoal (`#1E1E1E`), soft sage (`#7A8B76`), and champagne gold (`#C5A47E`) accents paired with **Cormorant Garamond** and **Plus Jakarta Sans**.
2. **Interactive Treatment Menu** — Category filter tabs (`All`, `Facial & Glow`, `Acne & Pigmentation`, `Laser & Anti-Aging`) with duration, starting prices in `₹`, concise benefits, and 1-click booking pre-selection.
3. **Draggable Before & After Comparison Slider** — Synchronized pointer/touch drag handler, CSS `clip-path`, and accessible range slider showcasing clinical outcomes.
4. **3-Step "Find Your Treatment" Skin Quiz** — Pure-frontend selector (`Primary Concern → Skin Type → Downtime Preference`) with instant clinical recommendation and 1-click session booking.
5. **Doctor Credentials & Filtered Verified Reviews** — Lead specialist card (`Dr. Ananya Rao, MD Dermatology`) and Google-style 5-star reviews filterable by treatment category.
6. **Zero-Backend Slide-Over Booking Drawer** — Pre-fills selected treatments, interactive date & time slot pills (`10:30 AM`, `1:00 PM`, `4:30 PM`, `6:00 PM`), `In-Clinic` / `Video Consult` toggle, instant confirmation screen, printable summary, and `.txt` download (plus optional Web3Forms email dispatch via `VITE_WEB3FORMS_KEY`).

## Getting Started

```bash
npm install
npm run dev
```

To enable optional Web3Forms email notifications on booking submission, create a `.env` file with:

```bash
VITE_WEB3FORMS_KEY=your_web3forms_access_key
```
