# 🌴 GOA '26 — The Boys Trip (Frontend Trip Planner)

A premium, responsive, frontend-only travel web application built for the **Mumbai to Goa Coastal Road Expedition (12–17 December 2026)**.

Designed with an aesthetic dark navy/charcoal palette, sunset orange and tropical teal accents, interactive highway roadmap, day-wise itineraries, explore guide, live budget calculator, interactive checklists, and Zod-validated RSVP dispatch via EmailJS.

---

## 🚀 Key Features

### 1. 🧭 Trip Command Dashboard (`/`)
- **Trip Metadata**: 6 Days / 5 Nights, Personal SUV, 590 km scenic road trip.
- **Dynamic Live Countdown**: Real-time counter to departure on 12 December 2026, 05:00 AM IST.
- **Interactive Highway Roadmap**: Visual waypoint timeline (Mumbai → Pune Expressway → Satara → Kolhapur → Amboli Ghat → Candolim).
- **Crew Roster Counter**: 4 confirmed spots / 2 spots open indicator with progress tracker.
- **Quick Module Hub & Prominent RSVP CTA**.

### 2. 📅 Complete 6-Day Itinerary (`/itinerary`)
- **Day-by-Day Detailed Plan**:
  - **Day 1 (12 Dec)**: Pre-dawn departure from Mumbai, expressway ghats, Kolhapuri thali feast, Amboli mist descent, Candolim villa check-in, sunset shack dinner.
  - **Day 2 (13 Dec)**: Fort Aguada bastion & 17th-century lighthouse, Candolim water sports, Goan fish thali, Baga sunset, Tito's Lane nightlife.
  - **Day 3 (14 Dec)**: Anjuna Art Café brunch, rocky beach walk, Chapora Fort (*"Dil Chahta Hai"* wall), Vagator cliff sunset cocktails (Thalassa/Antares), underground electronic music.
  - **Day 4 (15 Dec)**: Shift from North to South Goa, UNESCO World Heritage Basilica of Bom Jesus & Se Cathedral, Fontainhas Latin Quarter, Palolem beachfront chalets check-in, candlelit beach dinner.
  - **Day 5 (16 Dec)**: Morning kayaking & dolphin spotting, peaceful Agonda beach, Cabo de Rama dramatic ocean cliffs, grand farewell BBQ dinner & beach bonfire.
  - **Day 6 (17 Dec)**: Dawn departure from South Goa, Anmod ghat scenic pass, Belgaum & Kolhapur highway stops, Pune expressway sunset, return to Mumbai.
- **Dual Views**: Switch between **Connected Timeline View** and **Card Grid View**.
- **Every Activity Features**: Exact timing, estimated duration, high-resolution imagery, category pills, "Must Do" vs "Optional / Chill" badges, and direct **Google Maps navigation links**.

### 3. 🏖️ Explore North & South Goa (`/explore`)
- **Curated Sightseeing Guide**: Baga Beach, Anjuna Beach, Vagator Beach, Chapora Fort, Fort Aguada, Candolim Beach, Basilica of Bom Jesus, Palolem Beach, Agonda Beach, and Cabo de Rama Fort.
- **Multi-level Filters**: Region toggle (North Goa vs South Goa), Category filter (Beaches, Forts, Heritage, Nightlife), and instant search.
- **Key Details**: Best time to visit, vibe tags, visit durations, highlights bullet points, and Google Maps location links.

### 4. 💰 Interactive Budget Calculator (`/budget`)
- **Real-Time Splitting**: Group size selector (3 to 8+ boys) with instant per-boy calculations.
- **8 Expense Categories**: Fuel, Tolls & FASTag, Accommodation, Food, Drinks & Refreshments, Parties & Nightlife, Water Sports & Activities, Miscellaneous/Emergency.
- **Category-Wise Breakdown**: Visual percentage progress bar and share allocation.
- **Estimated vs. Actual Comparison Mode**: Enter real receipts to see instant surplus/deficit variance.
- **Strictly Frontend**: Powered by pure React state with zero persistent storage.

### 5. 🎒 Trip Essentials & Checklists (`/essentials`)
- **Interactive Checklists**: Gear & Clothes, Car Preparation & Highway readiness, Documents & Border checkposts, Health & First Aid.
- **Progress Tracking**: Real-time completion progress bar ("14 / 28 Ready").
- **Crucial Travel Rules**: Driver rotation discipline, Amboli ghat safety, Goa alcohol transport laws, red flag beach rules.
- **24/7 Emergency Helplines**: Click-to-call numbers for Goa Police (112), Tourist Police, Medical Ambulance (108), Expressway Patrol, and regional hospitals.
- **Accommodation Strategy**: Villa details for Leg 1 (North) and Leg 2 (South).

### 6. 📩 RSVP & Spot Confirmation (`/rsvp` & Modal)
- **Modal + Dedicated Page**: Accessible from anywhere in the application.
- **Zod Schema Validation**: Validates full name, email address, 10-digit mobile number, and attendance status.
- **Celebration Confetti**: Dynamic particle burst on attendance confirmation.
- **Anti-Spam & No Browser Storage**: Submissions are never saved to localStorage/cookies.
- **EmailJS Integration**: Dispatches formatted confirmation payloads directly to `rushilsalian13@gmail.com`.
- **Config Fallback Mode**: If environment variables are not yet set, clearly displays configuration instructions and preview data rather than falsely reporting delivery.

---

## 🛠️ Tech Stack & Constraints

- **Framework**: React 18+ with TypeScript
- **Bundler**: Vite 5
- **Styling**: Tailwind CSS with custom glassmorphism, glowing gradients, and dark navy theme
- **Icons**: Lucide React
- **Routing**: React Router DOM (v6)
- **Forms & Validation**: React Hook Form + Zod (`@hookform/resolvers`)
- **Email Delivery**: `@emailjs/browser`
- **Celebrations**: `canvas-confetti`
- **Architectural Constraint**: Strictly frontend-only. No database, no backend server, no local storage.

---

## 💻 Getting Started Locally

### Prerequisites
- Node.js (v18 or higher recommended)
- npm (v9 or higher)

### Installation & Run

1. Clone or navigate to the repository directory:
   ```bash
   cd D:\Rushil\goa
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the local Vite development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

### Production Build

To verify TypeScript types and generate the optimized production bundle:
```bash
npm run build
```
Built assets will be output to the `dist/` folder.

To preview the production build locally:
```bash
npm run preview
```

---

## 📧 EmailJS Setup Guide

To enable live email delivery to `rushilsalian13@gmail.com`:

1. Create a free account at [EmailJS](https://www.emailjs.com/).
2. Add an **Email Service** (e.g., Gmail or Outlook) and copy your **Service ID**.
3. Create an **Email Template** and set the recipient to `rushilsalian13@gmail.com` with subject `GOA '26 – New Trip Confirmation`.
4. Configure template parameters in EmailJS:
   - `{{participant_name}}` — Participant's full name
   - `{{participant_email}}` — Email address
   - `{{participant_phone}}` — Mobile number
   - `{{attendance_status}}` — Confirmation (Yes / No)
   - `{{optional_message}}` — Message / vibe notes
   - `{{submission_timestamp}}` — Submission date & time
   - `{{trip_title}}` — GOA '26 — The Boys Trip
5. Create a `.env` file in the project root:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id_here
   VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
   VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
   ```
6. Restart your Vite dev server (`npm run dev`).

*(Note: If these environment variables are omitted, the app gracefully operates in Demo Mode, validating inputs and displaying a payload preview without crashing).*

---

## 🌐 Deployment (Vercel & Netlify)

This project is a 100% static single-page application (SPA) with zero backend dependencies, making it instantly deployable on Vercel, Netlify, Cloudflare Pages, or GitHub Pages.

### Vercel Deployment
1. Import the repository into [Vercel](https://vercel.com).
2. Framework Preset: **Vite**.
3. Build Command: `npm run build`.
4. Output Directory: `dist`.
5. Add Environment Variables (optional for EmailJS): `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`.
6. Deploy!

### Netlify Deployment
Create a `_redirects` file in `public/_redirects`:
```
/*    /index.html   200
```
Deploy via Netlify Git integration with build command `npm run build` and publish directory `dist`.

---

## 📁 Project Directory Structure

```
goa/
├── public/                  # Public static assets
├── src/
│   ├── components/
│   │   ├── budget/          # Budget calculator & category sliders
│   │   ├── common/          # Countdown clock, section headings
│   │   ├── essentials/      # Checklists, travel tips & emergency contacts
│   │   ├── explore/         # Destination cards, search & region filters
│   │   ├── home/            # Hero section, highway roadmap, quick modules
│   │   ├── itinerary/       # Day timeline, activity cards, day switcher
│   │   ├── layout/          # Desktop Navbar, mobile BottomNav & Footer
│   │   └── rsvp/            # RSVP modal & form with Zod + EmailJS
│   ├── data/
│   │   ├── budget.ts        # Budget categories & realistic estimates
│   │   ├── destinations.ts  # North & South Goa destination records
│   │   ├── essentials.ts    # Packing lists, car checklist, emergency contacts
│   │   ├── itinerary.ts     # Day 1 - 6 complete day-wise activities
│   │   └── trip.ts          # Base trip metadata, route waypoints, highlights
│   ├── lib/
│   │   ├── emailjs.ts       # EmailJS dispatch handler & validation fallback
│   │   └── utils.ts         # Tailwind merger (cn) & currency formatter (INR)
│   ├── pages/
│   │   ├── HomePage.tsx     # Main trip dashboard
│   │   └── RSVPPage.tsx     # Dedicated RSVP confirmation page
│   ├── types/
│   │   └── index.ts         # TypeScript interfaces for all trip data
│   ├── App.tsx              # React router setup & global layout
│   ├── index.css            # Custom glassmorphism, animations & Tailwind styles
│   ├── main.tsx             # React DOM entry point
│   └── vite-env.d.ts        # Vite environment type declarations
├── .env.example             # Example environment variable template
├── index.html               # Main HTML entry with Google Fonts
├── package.json             # Dependencies and scripts
├── postcss.config.js        # PostCSS configuration
├── Prompt.md                # Specification prompt
├── tailwind.config.js       # Custom colors, fonts & animations
├── tsconfig.json            # TypeScript compiler configuration
└── vite.config.ts           # Vite build configuration
```

---

## 🛡️ License

Created for private trip planning. All photography sourced via Unsplash under the Unsplash License.

