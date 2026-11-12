# GOA '26 — FRONTEND-ONLY TRIP PLANNER

Build a premium, fully responsive React application named **GOA '26 — The Boys Trip**.

## 1. Trip information

- Departure: 12 December 2026
- Return: 17 December 2026
- Starting location: Mumbai
- Destination: Goa
- Transport: Personal car
- Duration: 6 days / 5 nights
- Trip type: Boys trip

## 2. Technical requirements

Use:
- React 18+
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Lucide React
- React Router
- React Hook Form
- Zod

IMPORTANT ARCHITECTURAL CONSTRAINTS:

This is a strictly frontend-only application.

- No backend.
- No Node.js API.
- No Express.
- No Supabase.
- No Firebase.
- No PostgreSQL.
- No database.
- No server-side functions.
- No authentication system.
- No persistent data storage.
- No localStorage or sessionStorage.
- No unnecessary infrastructure.

All trip information must be defined using static TypeScript data files.

Keep the application modular and component-driven.

## 3. Application design

Create a premium travel experience with:
- Modern dark navy / charcoal theme.
- Sunset orange and tropical teal accents.
- Large photographic backgrounds.
- Beautiful destination imagery.
- Rounded cards.
- Subtle animations.
- Clean typography.
- Mobile-first responsive layouts.

Avoid generic admin dashboard aesthetics.

The application should look like a premium travel startup product.

## 4. Pages and modules

### A. Home / Trip Dashboard

Display:
- GOA '26 branding.
- Mumbai to Goa route.
- Departure and return dates.
- Countdown to departure.
- Six-day trip overview.
- Five-night stay indicator.
- Trip highlights.
- Confirmed member count (static/mock value).
- Quick links to all modules.
- Prominent RSVP confirmation button.

### B. Complete itinerary

Create a detailed day-wise itinerary.

Day 1 – 12 December:
Mumbai to North Goa road trip.
Early morning departure, breakfast, fuel stops, lunch, arrival and check-in.

Day 2 – 13 December:
Fort Aguada, Candolim Beach, Baga Beach and nightlife.

Day 3 – 14 December:
Anjuna, Chapora Fort, Vagator sunset and party night.

Day 4 – 15 December:
North Goa to South Goa, Old Goa sightseeing, Basilica of Bom Jesus and South Goa check-in.

Day 5 – 16 December:
Palolem Beach, Agonda Beach, Cabo de Rama Fort and farewell dinner.

Day 6 – 17 December:
Early morning departure from South Goa and return to Mumbai.

For each activity display:
- Time.
- Activity title.
- Description.
- Location.
- Estimated duration.
- Relevant photograph.
- Google Maps navigation link.
- Optional activity indicator.

Include timeline and card views.

### C. Explore Goa

Create separate North Goa and South Goa sections.

For every location display:
- Image.
- Description.
- Location.
- Category.
- Estimated visit duration.
- Google Maps link.

Include:
- Baga Beach.
- Anjuna Beach.
- Vagator Beach.
- Chapora Fort.
- Fort Aguada.
- Candolim Beach.
- Basilica of Bom Jesus.
- Palolem Beach.
- Agonda Beach.
- Cabo de Rama Fort.

### D. Trip Budget Calculator

Create an interactive frontend-only budget calculator.

Categories:
- Fuel.
- Tolls.
- Accommodation.
- Food.
- Drinks.
- Parties.
- Activities.
- Miscellaneous.

Features:
- Editable estimated expenses.
- Editable group size.
- Automatic per-person calculations.
- Total trip budget.
- Category-wise breakdown.
- Estimated versus actual expenses.

Use React state only. No data persistence.

### E. RSVP / Member Confirmation

Create a dedicated confirmation page and modal.

Heading:
"Are You In?"

Subheading:
"Goa is calling. Confirm your spot for GOA '26."

Form fields:
1. Full name (required).
2. Email address (required).
3. Mobile number (required).
4. Attendance confirmation (Yes / No).
5. Optional message.

On submission:
- Validate all fields with Zod.
- Send the submitted details through EmailJS.
- Display a professional success or failure message.
- Prevent duplicate submissions while sending.
- Do not store submitted details in the browser.

Email recipient:
rushilsalian13@gmail.com

Email subject:
GOA '26 – New Trip Confirmation

Email body:
- Participant name.
- Email.
- Mobile number.
- Confirmation status.
- Optional message.
- Submission timestamp.

Use EmailJS with environment variables:
VITE_EMAILJS_SERVICE_ID
VITE_EMAILJS_TEMPLATE_ID
VITE_EMAILJS_PUBLIC_KEY

Never expose SMTP usernames, SMTP passwords or private API keys in frontend code.

Provide a clearly documented EmailJS setup guide and template variable mapping.

If EmailJS is not configured, show a configuration message instead of falsely reporting successful email delivery.

### F. Trip Essentials

Include:
- Packing checklist.
- Car preparation checklist.
- Documents checklist.
- Travel tips.
- Emergency information.
- Accommodation planning.
- Important travel reminders.

Use React state for interactive checklists without persistence.

## 5. Navigation

Desktop:
- Sidebar or premium top navigation.
- Dashboard.
- Itinerary.
- Explore.
- Budget.
- Essentials.
- Confirm your spot.

Mobile:
- Responsive header.
- Bottom navigation.
- Compact cards.
- Touch-friendly controls.
- No horizontal overflow.
- Optimized images.

## 6. Data architecture

Keep all static data in dedicated files:

src/data/
- trip.ts
- itinerary.ts
- destinations.ts
- budget.ts
- essentials.ts

Keep reusable components separate:

src/components/
- TripCountdown
- DayTimeline
- ActivityCard
- DestinationCard
- BudgetSummary
- BudgetCalculator
- RSVPForm
- Checklist
- Navigation
- Footer

Use TypeScript interfaces for all entities.

## 7. Quality requirements

- All navigation must work.
- All buttons must perform meaningful actions.
- Forms must validate correctly.
- Budget calculations must be functional.
- Google Maps links must open correctly.
- EmailJS integration must be implemented but configurable.
- Add loading, success and error states.
- No dead buttons.
- No unnecessary backend dependencies.
- No fake live data presented as real.
- Ensure excellent mobile responsiveness.
- Optimize images and loading performance.
- Include README with setup and deployment instructions.

## 8. Final deliverable

Generate the complete working React frontend.

The application must be ready to run using:

npm install
npm run dev

It should be deployable directly to Vercel or Netlify without a backend.

Prioritize visual quality, usability, functionality and a memorable travel experience.