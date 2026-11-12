import { ChecklistItem, EmergencyContact } from '../types';

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  // --- PACKING ---
  { id: "p1", title: "Quick-dry swim shorts & beach trunks (3-4 pairs)", category: "packing", essential: true, description: "For sea dips, pool sessions, and water sports." },
  { id: "p2", title: "Breathable linen shirts & casual tees", category: "packing", essential: true, description: "Lightweight, airy fabrics for warm tropical afternoons." },
  { id: "p3", title: "Evening club wear / smart casuals", category: "packing", essential: true, description: "Shoes and collared shirts for Tito's Lane and upscale lounges." },
  { id: "p4", title: "UV400 Polarized sunglasses", category: "packing", essential: true, description: "Crucial for intense highway glare and beach reflection." },
  { id: "p5", title: "Waterproof sunblock (SPF 50+ PA++++)", category: "packing", essential: true, description: "Apply liberally before highway stops and beach sessions." },
  { id: "p6", title: "Waterproof flip-flops / slides & beach sandals", category: "packing", essential: true, description: "Durable footwear for wet sand and shacks." },
  { id: "p7", title: "Comfortable driving sneakers", category: "packing", essential: true, description: "Supportive shoes for the 10-hour drive and fort climbs." },
  { id: "p8", title: "Waterproof dry bag or phone pouch", category: "packing", essential: false, description: "For water sports, kayaking, and boat trips." },
  { id: "p9", title: "Fast-charging power banks & multi-port car charger", category: "packing", essential: true, description: "Keep phones charged for GPS navigation and Spotify." },
  { id: "p10", title: "Personal toiletries, oral care & hair wax/gel", category: "packing", essential: false, description: "Pack in sealed travel ziplock pouches." },
  { id: "p11", title: "Bluetooth portable speaker (IPX7 water resistant)", category: "packing", essential: false, description: "For villa pool parties and chill balcony jams." },

  // --- CAR PREPARATION ---
  { id: "c1", title: "Engine oil, brake fluid & coolant level check", category: "car", essential: true, description: "Inspect before a grueling 1,200 km highway and ghat journey." },
  { id: "c2", title: "Tire tread condition, air pressure & spare tire check", category: "car", essential: true, description: "Check all 4 tires + spare stepney; verify wheel alignment." },
  { id: "c3", title: "Car jack, lug wrench & puncture repair kit", category: "car", essential: true, description: "Keep in boot along with tire inflator pump." },
  { id: "c4", title: "FASTag recharge with minimum ₹2,000 balance", category: "car", essential: true, description: "Ensures seamless toll booth clearance on expressway & NH48." },
  { id: "c5", title: "Windshield washer fluid top-up & wiper blade check", category: "car", essential: true, description: "Clear dust and insect hits during high-speed highway cruising." },
  { id: "c6", title: "Aux cable / Bluetooth connectivity & USB-C car adapters", category: "car", essential: false, description: "For road trip tunes and dual mobile charging." },
  { id: "c7", title: "Offline Google Maps downloaded for Mumbai, Kolhapur & Goa", category: "car", essential: true, description: "Cellular signal dips in Amboli / Anmod mountain ghats." },
  { id: "c8", title: "Offline Spotify road trip playlist downloaded", category: "car", essential: false, description: "No buffering during remote highway stretches." },

  // --- DOCUMENTS ---
  { id: "d1", title: "Original Driving License (all active drivers)", category: "documents", essential: true, description: "Physical card + stored on DigiLocker app." },
  { id: "d2", title: "Original Vehicle RC (Registration Certificate)", category: "documents", essential: true, description: "Mandatory check at Goa state border checkposts." },
  { id: "d3", title: "Valid Comprehensive Car Insurance policy printout", category: "documents", essential: true, description: "Check validity date covers the entire trip window." },
  { id: "d4", title: "Valid PUC (Pollution Under Control) certificate", category: "documents", essential: true, description: "Border police actively verify PUC validity." },
  { id: "d5", title: "Government Photo IDs (Aadhaar / Voter ID / Passport) for all boys", category: "documents", essential: true, description: "Required for villa and hotel check-in." },
  { id: "d6", title: "Villa & resort booking confirmation vouchers", category: "documents", essential: true, description: "Downloaded offline PDFs on phone." },

  // --- HEALTH & FIRST AID ---
  { id: "h1", title: "ORS sachets & electrolyte hydration powder", category: "health", essential: true, description: "Beat tropical dehydration and morning-after fatigue." },
  { id: "h2", title: "Motion sickness / vomiting tablets (Avomine / Ondem)", category: "health", essential: true, description: "Take 30 mins before winding Amboli ghat roads." },
  { id: "h3", title: "Pain relief, fever & antacid medication", category: "health", essential: true, description: "Paracetamol, Digene, Gelusil, and Ibuprofen." },
  { id: "h4", title: "Band-aids, antiseptic liquid & burn relief ointment", category: "health", essential: true, description: "For minor coral or rock scrapes at beaches." },
  { id: "h5", title: "Mosquito repellent cream (Odomos)", category: "health", essential: true, description: "Essential for open-air shacks and beachside evenings." },
];

export const TRAVEL_TIPS = [
  {
    title: "Driver Shift Discipline",
    desc: "Rotate drivers every 2.5 to 3 hours or 150 km. Never allow a sleepy driver behind the wheel. The shotgun passenger's sole job is keeping the driver engaged and navigating.",
    category: "Driving",
    icon: "Car",
  },
  {
    title: "Amboli / Anmod Ghat Navigation",
    desc: "Maintain lower gears when descending steep ghat slopes to use engine braking. Avoid sudden overtaking on blind hairpins; honk gently at tight turns.",
    category: "Safety",
    icon: "ShieldAlert",
  },
  {
    title: "Goa Border Checkposts & Alcohol Rules",
    desc: "Do not attempt to transport liquor bottles back to Maharashtra without a valid government excise transit permit. Border checkposts strictly inspect vehicles returning to Mumbai.",
    category: "Legal",
    icon: "AlertOctagon",
  },
  {
    title: "Beach Swimming & Red Flags",
    desc: "Always obey lifeguard flags. A Red Flag strictly means 'Do Not Enter Water'. Never swim in the sea under the influence of alcohol or late at night.",
    category: "Beach",
    icon: "LifeBuoy",
  },
  {
    title: "Cash is King in South Goa",
    desc: "While UPI works widely in North Goa, remote shacks and parking lots in South Goa (Cabo de Rama, butterfly boat operators) occasionally face weak cell networks. Keep ₹3,000-₹5,000 cash handy.",
    category: "Finance",
    icon: "Banknote",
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
    service: "Mumbai-Pune Expressway Highway Police Control",
    phone: "+91 98224 98224",
    description: "Expressway breakdown assistance, towing, and emergency highway patrol.",
    available: "24/7 Patrol",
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
    leg: "Leg 1 — North Goa Base",
    duration: "3 Nights (12 Dec – 15 Dec)",
    vibe: "Lively, Private Pool Villa, Near Beach & Nightclubs",
    location: "Candolim / Calangute, North Goa",
    features: ["Private swimming pool & garden", "Spacious 3 air-conditioned bedrooms", "High-speed Wi-Fi & power backup", "Private car parking space for SUV", "5 min walk to Candolim beach shacks"],
  },
  {
    leg: "Leg 2 — South Goa Base",
    duration: "2 Nights (15 Dec – 17 Dec)",
    vibe: "Peaceful Beachfront Cottages & Palm Grove Sanctuary",
    location: "Palolem Beach, South Goa",
    features: ["Beachfront sea-facing wooden chalets", "Direct sand access steps from your door", "Shaded hammock balconies", "Calm bay swimming zone", "Beachside seafood BBQ grill"],
  },
];

