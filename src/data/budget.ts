export const DEFAULT_GROUP_SIZE = 5;

export interface CategoryEstimate {
  id: string;
  name: string;
  icon: string;
  defaultEstimated: number; // in INR for the entire group
  defaultActual: number;
  description: string;
  perPersonBase?: boolean;
}

export const BUDGET_CATEGORIES: CategoryEstimate[] = [
  {
    id: "fuel",
    name: "Fuel (Petrol/Diesel)",
    icon: "Fuel",
    defaultEstimated: 14000,
    defaultActual: 13500,
    description: "Roundtrip drive ~1,400 km (Mumbai to Goa & local travel) in personal SUV @ ~11-12 km/L.",
  },
  {
    id: "tolls",
    name: "Highway Tolls & FASTag",
    icon: "CreditCard",
    defaultEstimated: 3200,
    defaultActual: 3100,
    description: "Mumbai-Pune Expressway toll, NH 48 tolls, and Goa state border municipality entry cess.",
  },
  {
    id: "accommodation",
    name: "Accommodation (5 Nights)",
    icon: "Home",
    defaultEstimated: 45000,
    defaultActual: 46000,
    description: "3 nights private 3BHK North Goa pool villa + 2 nights South Goa beach chalets for 5 boys.",
  },
  {
    id: "food",
    name: "Food & Meals",
    icon: "Utensils",
    defaultEstimated: 32000,
    defaultActual: 34500,
    description: "Highway breakfasts, authentic Kolhapuri thalis, Goan fish thalis, poee, fresh seafood, and shacks.",
  },
  {
    id: "drinks",
    name: "Drinks & Refreshments",
    icon: "Beer",
    defaultEstimated: 22000,
    defaultActual: 20500,
    description: "Cold beers, craft cocktails, fresh coconuts, mineral water crates, soda, energy drinks & beach coolers.",
  },
  {
    id: "parties",
    name: "Parties & Club Entries",
    icon: "Music",
    defaultEstimated: 25000,
    defaultActual: 24000,
    description: "Tito's Lane club covers, HillTop / Shiva Valley entry passes, table reservations & night events.",
  },
  {
    id: "activities",
    name: "Water Sports & Sightseeing",
    icon: "Waves",
    defaultEstimated: 15000,
    defaultActual: 14000,
    description: "Candolim water sports combo (Jet ski, parasailing, bumper ride), Palolem kayak rentals, fort tickets.",
  },
  {
    id: "miscellaneous",
    name: "Emergency & Miscellaneous",
    icon: "Sparkles",
    defaultEstimated: 8000,
    defaultActual: 6500,
    description: "Car wash after ghat drive, puncture contingency, tips, beach gear, sunscreen and souvenirs.",
  },
];
