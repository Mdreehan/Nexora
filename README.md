# NEXORA — Connecting Hearts Through Volunteering

NEXORA is a college engineering web app prototype that connects compassionate volunteers with old-age homes. Coordinators can publish upcoming volunteer sessions, students and community members can discover and join activities, and administrators can oversee all listings and registrations—with zero backend, build step, or frameworks required.

## Features

- **Responsive Dark-Green Design** — Mobile-first layout with a deep forest green palette, mint green action buttons, off-white typography, rounded cards, serif headings (`Fraunces` with Georgia fallback), and sans-serif body text (`Plus Jakarta Sans` with system fallback).
- **Home & Onboarding** — Hero section with original inline SVG illustration, live community stats, About NEXORA section, and a 3-step How It Works guide (*Discover*, *Register*, *Volunteer*).
- **Volunteer Opportunities Directory** — Browse, search, and filter sessions by city and activity type. Each card shows title, home name, city, date, time, description, required volunteers, live available spots, `View Details` modal, and `Register` button.
- **Sample Listings Included**
  1. *Spending Time with Elderly Residents* — Sunrise Old-Age Home, Tumkur (05 Jan 2027, 10 AM–12 PM, 5 required / 3 available)
  2. *Cultural and Recreational Activities* — Ananda Senior Home, Bengaluru (08 Jan 2027, 2–4 PM, 10 required / 9 available)
  3. *Food and Essential Items Donation Drive* — Karuna Elder Care, Tumkur (12 Jan 2027, 9 AM–12 PM, 8 required / 7 available)
  4. *Reading and Storytelling* — Shanti Nilaya Senior Living, Mysuru (16 Jan 2027, 3–5 PM, 6 required / 4 available)
- **Authentication & Activity Management**
  - Volunteer registration with validation (name, email, phone, password min 6 characters, confirm password).
  - Clicking `Register` while logged out redirects to Login with the prompt: *"Log in or register to join an activity."*
  - Joining decreases available spots live, prevents duplicate sign-ups, and disables registration when full.
  - **My Activities** dashboard lets volunteers review joined sessions and cancel spots with confirmation (immediately reopening the spot).
- **Add Your Old-Age Home (Coordinator Form)** — Full coordinator submission form including home address, resident count, activity type dropdown, volunteer tasks, required count, date, start/end times, optional languages, and optional instructions. Submitting adds the session to Opportunities immediately.
- **Admin Dashboard** — View summary metrics, inspect registered volunteers (name, email, phone, join date) for every activity, delete listings with confirmation, or reset demo data.
- **Validation & Security Hygiene**
  - Custom inline validation across all forms.
  - Rejects past dates and end times that are earlier than or equal to start times.
  - Escapes all user-supplied text before rendering into the DOM to prevent XSS.
  - Toast notifications and accessible in-app confirmation modals.

## Project Structure

```text
nexora/
├── index.html   # Semantic layout, views, inline SVG illustration, and modals
├── style.css    # Dark green theme, responsive grid, components, and animations
├── app.js       # Client-side routing, validation, localStorage state, and rendering
└── README.md    # Project overview and usage instructions
```

## How to Run

### Option 1: Open Locally
1. Download or clone this folder.
2. Double-click `index.html` to open it in any modern web browser.
3. All data persists automatically in your browser's `localStorage`.

### Option 2: Deploy to GitHub Pages
1. Push the repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select the `main` branch and `/ (root)` folder, then click **Save**.
4. Open the generated GitHub Pages URL.

## Demo Accounts

These accounts are pre-seeded automatically on first load and shown on the Login page:

| Role | Email | Password |
| :--- | :--- | :--- |
| Admin | `admin@nexora.com` | `admin123` |
| Volunteer | `volunteer@nexora.com` | `volunteer123` |

## Limitations & Prototype Notes

- Because this is a front-end-only college prototype, all accounts, activities, and registrations are stored locally in `localStorage` and are not shared across different browsers or devices.
- Client-side password hashing is included purely to avoid storing raw password strings in `localStorage`; real production authentication requires a secure server backend.

## Future Improvements

- Backend API and database (e.g., Node.js/Express with PostgreSQL or Firebase/Supabase) for real multi-user persistence and authentication.
- Coordinator accounts with approval workflow for newly added old-age homes.
- Email/SMS reminders and calendar (`.ics`) downloads for joined sessions.
- Geolocation / interactive map view to discover nearby homes.
- Volunteer hour tracking and downloadable participation certificates.
- Dark/light theme toggle and accessibility contrast presets.
- Multi-language UI support (English, Kannada, Hindi).
