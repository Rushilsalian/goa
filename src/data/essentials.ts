import { ChecklistItem, EmergencyContact } from '../types';

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  // --- PACKING ---
  { id: "p1", title: "Quick-dry swim shorts & beach trunks (3-4 pairs)", category: "packing", essential: true, description: "For sea dips, pool sessions, and water sports." },
  { id: "p2", title: "Breathable linen shirts & casual tees", category: "packing", essential: true, description: "Lightweight, airy fabrics for warm tropical afternoons." },
  { id: "p3", title: "Evening club wear / smart casuals", category: "packing", essential: true, description: "Shoes and collared shirts for Tito's Lane and upscale lounges." },
  { id: "p4", title: "UV400 Polarized sunglasses", category: "packing", essential: true, description: "Crucial for intense beach reflection and daytime exploring." },
  { id: "p5", title: "Waterproof sunblock (SPF 50+ PA++++)", category: "packing", essential: true, description: "Apply liberally before beach sessions and outdoor activities." },
  { id: "p6", title: "Waterproof flip-flops / slides & beach sandals", category: "packing", essential: true, description: "Durable footwear for wet sand and shacks." },
  { id: "p7", title: "Comfortable walking sneakers", category: "packing", essential: true, description: "Supportive shoes for fort climbs, beach walks, and exploring." },
  { id: "p8", title: "Waterproof dry bag or phone pouch", category: "packing", essential: false, description: "For water sports, kayaking, and boat trips." },
  { id: "p9", title: "Fast-charging power banks & multi-port charger", category: "packing", essential: true, description: "Keep phones charged for photos, navigation, and Spotify." },
  { id: "p10", title: "Personal toiletries, oral care & hair wax/gel", category: "packing", essential: false, description: "Pack in sealed travel ziplock pouches." },
  { id: "p11", title: "Bluetooth portable speaker (IPX7 water resistant)", category: "packing", essential: false, description: "For beach parties and chill balcony jams." },
  { id: "p12", title: "Light jacket / hoodie for train AC", category: "packing", essential: true, description: "Overnight train AC can get chilly. Pack a light layer." },

  // --- TRAIN TRAVEL ---
  { id: "t1", title: "IRCTC tickets booked & printed/e-ticket on phone", category: "documents", essential: true, description: "Book early! Tatkal opens 1 day before for AC classes." },
  { id: "t2", title: "Government Photo ID (Aadhaar/Voter/Passport) for all", category: "documents", essential: true, description: "Required for train travel and accommodation check-in." },
  { id: "t3", title: "Offline entertainment downloaded (movies, music, podcasts)", category: "packing", essential: false, description: "10-12 hour journey - keep yourself entertained." },
  { id: "t4", title: "Neck pillow & eye mask for overnight train", category: "packing", essential: true, description: "Essential for comfortable sleep on the Konkan Railway." },
  { id: "t5", title: "Snacks & water bottles for train journey", category: "packing", essential: true, description: "Pack dry snacks, fruits, and 2L water per person." },
  { id: "t6", title: "Hand sanitizer & wet wipes", category: "packing", essential: true, description: "For train hygiene and before meals." },

  // --- DOCUMENTS ---
  { id: "d1", title: "Accommodation booking confirmations (printed/offline)", category: "documents", essential: true, description: "Downloaded PDFs on phone for check-in." },
  { id: "d2", title: "Emergency contact list (digital + paper backup)", category: "documents", essential: true, description: "Include local Goa contacts and home emergency numbers." },

  // --- HEALTH & FIRST AID ---
  { id: "h1", title: "ORS sachets & electrolyte hydration powder", category: "health", essential: true, description: "Beat tropical dehydration and morning-after fatigue." },
  { id: "h2", title: "Motion sickness tablets (Avomine/Ondem)", category: "health", essential: true, description: "Take 30 mins before winding ghat roads if traveling by road." },
  { id: "h3", title: "Pain relief, fever & antacid medication", category: "health", essential: true, description: "Paracetamol, Digene, Gelusil, and Ibuprofen." },
  { id: "h4", title: "Band-aids, antiseptic liquid & burn relief ointment", category: "health", essential: true, description: "For minor coral or rock scrapes at beaches." },
  { id: "h5", title: "Mosquito repellent cream (Odomos)", category: "health", essential: true, description: "Essential for open-air shacks and beachside evenings." },
];

export const TRAVEL_TIPS = [
  {
    title: "Train Journey Prep",
    desc: "Board at Mumbai CSMT at least 45 mins before departure. Keep ID and ticket accessible. Konkan Kanya (20111) departs 11:02 PM, Mangaluru Express (12133) at 9:54 PM.",
    category: "Train",
    icon: "Train",
  },
  {
    title: "Konkan Railway Experience",
    desc: "The 590 km journey features 92 tunnels and 2,000+ bridges. Best views are right after dawn (7-9 AM) when the train runs along the Arabian Sea coastline.",
    category: "Experience",
    icon: "Eye",
  },
  {
    title: "Goa Border & Transport",
    desc: "Arrive at Madgaon station. Pre-book a taxi/rental to North Goa (45-60 mins). Uber/Ola work but may surge. Have cash for auto-rickshaws as backup.",
    category: "Transport",
    icon: "MapPin",
  },
  {
    title: "Beach Swimming & Red Flags",
    desc: "Always obey lifeguard flags. A Red Flag strictly means 'Do Not Enter Water'. Never swim in the sea under the influence of alcohol or late at night.",
    category: "Beach",
    icon: "LifeBuoy",
  },
  {
    title: "Cash is King in South Goa",
    desc: "While UPI works widely in North Goa, remote shacks and boat operators in South Goa (Cabo de Rama, Palolem kayaking) occasionally face weak cell networks. Keep ₹3,000-₹5,000 cash handy.",
    category: "Finance",
    icon: "Banknote",
  },
  {
    title: "Nightlife Entry Policies",
    desc: "Tito's Lane clubs (Tito's, Mambo's, Cape Town) often have cover charges after 10 PM. Groups of guys may need prior booking or table reservation. Carry valid ID for age verification.",
    category: "Nightlife",
    icon: "ShieldAlert",
  },
];

export const EMERGENCY_CONTACTS: EmergencyContact[] = [
  {
    id: "e1",
    service: "Goa Emergency Response (Police / Fire / Medical)",
    phone: "112",
    description: "Unified 24/7 central emergency response dispatch across all Goa districts.",
    available: "24/7 Toll-Free",
    type: "police",
  },
  {
    id: "e2",
    service: "Goa Tourist Police Helpline",
    phone: "+91 832 242 0922",
    description: "Dedicated assistance for tourists, beach security, and traveler disputes.",
    available: "24/7 Support",
    type: "tourist",
  },
  {
    id: "e3",
    service: "Ambulance / Medical Emergency",
    phone: "108",
    description: "Statewide emergency medical ambulance response service.",
    available: "24/7 Toll-Free",
    type: "medical",
  },
  {
    id: "e4",
    service: "Madgaon Railway Station Enquiry",
    phone: "+91 832 272 2323",
    description: "Train arrival/departure info, platform changes, and station assistance.",
    available: "24/7",
    type: "roadside",
  },
  {
    id: "e5",
    service: "Goa Medical College Hospital (Bambolim)",
    phone: "+91 832 245 8700",
    description: "Premier multi-specialty tertiary government hospital in Goa with trauma center.",
    available: "24/7 Trauma Care",
    type: "medical",
  },
  {
    id: "e6",
    service: "North Goa District Hospital (Mapusa)",
    phone: "+91 832 225 7654",
    description: "Primary government hospital for North Goa, closest to Candolim, Baga & Vagator.",
    available: "24/7 Emergency",
    type: "medical",
  },
];

export const ACCOMMODATION_PLANS = [
  {
    leg: "North Goa Base (4 Nights)",
    duration: "19 March – 22 March 2026",
    vibe: "Lively, Near Beaches & Nightlife",
    location: "Baga / Calangute / Candolim, North Goa",
    features: [
      "3 options: goSTOPS Baga (Hostel), Villa Calangute Phase 5 (Villa), The Hosteller Candolim (Hostel)",
      "Walking distance to Baga/Calangute beaches",
      "Easy access to Tito's Lane, Anjuna, Vagator",
      "Price range: ₹700–1,300 per person/night",
      "Book directly via property or booking platforms",
    ],
  },
];