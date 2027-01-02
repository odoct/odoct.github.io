# Clinic WhatsApp Booking Preview System

Reusable, mobile-first 1-page clinic booking previews built for static hosting on GitHub Pages (`odoct.github.io/<clinic-slug>/`).

## Stack
- Pure HTML
- Tailwind CSS via CDN (`@tailwindcss/browser@4`)
- Lightweight vanilla JS with zero build step

## Folder Structure
- `shared/booking.js` : Shared page renderer and 3-tap WhatsApp booking logic
- `shared/presets.js` : Built-in specialty presets (`dental`, `physiotherapy`, `dermatology`)
- `shared/styles.css` : Specialty color themes, tap targets, and focus states
- `template/index.html` : Clean blank template to copy for any new clinic
- `scripts/new-clinic.mjs` : Optional zero-dependency Node generator
- `dr-nivedita-dental/index.html` : Sample Dental clinic preview
- `index.html` : Public Promize X agency landing page
- `hub/index.html` : Internal preview directory hub (auto-updated by `scripts/new-clinic.mjs`)

## Create a New Clinic in Under 2 Minutes

### Option A: Copy the template (no tools required)
1. Copy `template/index.html` to `<clinic-slug>/index.html`.
2. Edit only `window.CLINIC_CONFIG` (name, doctor line, specialty, area, city, Google rating, review count, hours, phone, WhatsApp number, street address, landmark, Maps URL).
3. Push to GitHub. Your page goes live at `https://odoct.github.io/<clinic-slug>/`.

### Option B: Run the generator script
```bash
node scripts/new-clinic.mjs scripts/sample-physio.json
node scripts/new-clinic.mjs scripts/sample-derma.json
```
Pass a custom slug as the second argument if needed:
```bash
node scripts/new-clinic.mjs my-clinic.json dr-sharma-dental
```

## Specialty Themes & Presets
Set `specialty` to one of:
- `"dental"` (deep teal theme, 6 dental treatments)
- `"physiotherapy"` (slate blue theme, 6 physiotherapy treatments)
- `"dermatology"` (mineral sage theme, 6 dermatology treatments)

Omit `treatments` or `slots` in `CLINIC_CONFIG` to inherit the preset automatically, or pass custom arrays to override them.

## WhatsApp Number Formatting
`whatsappNumber` accepts numbers with or without `+`, spaces, or hyphens. The booking engine strips non-digits automatically and adds `91` when a 10-digit Indian mobile number is entered.

## Active Clinic Previews
- `dr-nivedita-dental/index.html` (Dental Clinic, Greater Noida West)
- `a-to-z-physio-noida/index.html` (Physiotherapy Clinic, Noida Sector 50)
- `dr-kaushik-skin-clinic/index.html` (Dermatology / Skin Clinic, Greater Noida West)
- `ruh-al-barsha-dental-dubai/index.html` (Dental Clinic, Al Barsha, Dubai)
- `opal-elite-clinic-dubai/index.html` (Dental Clinic, Downtown Dubai)
- `bliss-dental-noida/index.html` (Dental Clinic, Noida Sector 61)
- `swastik-physio-noida/index.html` (Physiotherapy Clinic, Noida Sector 50)
- `rana-dental-noida/index.html` (Dental Clinic, Noida Sector 22)
- `aam-aesthetic-dubai/index.html` (Dermatology / Aesthetic Clinic, Al Rigga, Deira, Dubai)
- `dr-maged-derma-dubai/index.html` (Dermatology Clinic, Dubai Healthcare City)
- `shifa-skin-noida/index.html` (Dermatology / Skin Clinic, Noida Sector 62)
- `tooth-designers-noida/index.html` (Dental Clinic, Noida Sector 61)
- `ganesh-physio-noida/index.html` (Physiotherapy Clinic, Noida Sector 62)
- `curewell-dental-noida/index.html` (Dental Clinic, Noida Sector 27)
- `dr-wadhwa-skin-noida/index.html` (Dermatology / Skin Clinic, Noida Sector 75)

Source JSON configs live inside `clinics/`. Re-run `node scripts/new-clinic.mjs clinics/<slug>.json` after editing any clinic file.

## Mobile Preview Credit
Mobile Booking Preview built by Promize X
