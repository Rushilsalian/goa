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
    id: "train",
    name: "Train Tickets (Round Trip)",
    icon: "Train",
    defaultEstimated: 15000,
    defaultActual: 14500,
    description: "Mumbai CSMT ↔ Madgaon round trip for 5 people. Mix of AC Chair Car, AC 3-Tier, and Vande Bharat. Book early for best fares.",
    perPersonBase: true,
  },
  {
    id: "local_transport",
    name: "Local Transport in Goa",
    icon: "Car",
    defaultEstimated: 8000,
    defaultActual: 7500,
    description: "Taxi/rental from Madgaon to North Goa, daily rentals (scooters/cars), airport transfers, South Goa day trip.",
  },
  {
    id: "accommodation",
    name: "Accommodation (4 Nights)",
    icon: "Home",
    defaultEstimated: 36000,
    defaultActual: 35000,
    description: "4 nights in North Goa (hostel/villa mix) for 5 people. ₹700-1,300 per person/night.",
  },
  {
    id: "food",
    name: "Food & Meals",
    icon: "Utensils",
    defaultEstimated: 25000,
    defaultActual: 26000,
    description: "Train snacks, breakfasts, Goan fish thalis, seafood dinners, beach shack meals, casino buffet.",
  },
  {
    id: "drinks",
    name: "Drinks & Refreshments",
    icon: "Beer",
    defaultEstimated: 18000,
    defaultActual: 17000,
    description: "Cold beers, craft cocktails, fresh coconuts, mineral water, soda, energy drinks & beach coolers.",
  },
  {
    id: "parties",
    name: "Parties & Club Entries",
    icon: "Music",
    defaultEstimated: 20000,
    defaultActual: 19000,
    description: "Tito's Lane club covers, casino entry (often includes buffet), HillTop/Shiva Valley if going.",
  },
  {
    id: "activities",
    name: "Water Sports & Sightseeing",
    icon: "Waves",
    defaultEstimated: 12000,
    defaultActual: 11000,
    description: "Baga/Candolim water sports, Palolem kayaking, dolphin trips, fort entry fees, South Goa taxi.",
  },
  {
    id: "miscellaneous",
    name: "Emergency & Miscellaneous",
    icon: "Sparkles",
    defaultEstimated: 6000,
    defaultActual: 5000,
    description: "Tips, beach gear, sunscreen, souvenirs, medicines, contingency buffer.",
  },
];