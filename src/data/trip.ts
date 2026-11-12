import { TripMeta } from '../types';

export const TRIP_DATA: TripMeta = {
  title: "GOA '26 — The Boys Trip",
  subtitle: "The Ultimate Coastal Road Expedition from Mumbai to Goa",
  departureDate: "12 December 2026",
  returnDate: "17 December 2026",
  startLocation: "Mumbai",
  destination: "Goa (North & South)",
  transport: "Personal Car (SUV)",
  durationDays: 6,
  durationNights: 5,
  tripType: "Boys Trip",
  totalSpots: 6,
  confirmedSpots: 4,
  distanceKm: 590,
  estimatedDriveTime: "10-11 Hours",
  keyRoute: "Mumbai → Pune Expressway → Satara → Kolhapur → Nipani → Amboli Ghat → North Goa",
};

export const TRIP_COUNTDOWN_TARGET = "2026-12-12T05:00:00+05:30";

export interface RouteWaypoint {
  id: string;
  name: string;
  distanceFromStart: string;
  driveTime: string;
  description: string;
  tag: 'origin' | 'highway' | 'pitstop' | 'scenic' | 'destination';
}

export const ROUTE_WAYPOINTS: RouteWaypoint[] = [
  {
    id: "mumbai",
    name: "Mumbai (Starting Point)",
    distanceFromStart: "0 km",
    driveTime: "5:00 AM Departure",
    description: "Roll out before dawn to beat Navi Mumbai morning traffic.",
    tag: "origin",
  },
  {
    id: "expressway",
    name: "Mumbai-Pune Expressway",
    distanceFromStart: "95 km",
    driveTime: "6:30 AM",
    description: "Smooth 6-lane cruise through Khandala & Bhor Ghat.",
    tag: "highway",
  },
  {
    id: "satara",
    name: "Satara / Karad Pitstop",
    distanceFromStart: "240 km",
    driveTime: "9:00 AM",
    description: "Breakfast break for hot Misal Pav, fresh filter coffee, and car fuel top-up.",
    tag: "pitstop",
  },
  {
    id: "kolhapur",
    name: "Kolhapur Bypass",
    distanceFromStart: "380 km",
    driveTime: "12:00 PM",
    description: "Authentic Kolhapuri lunch stop (famous mutton/chicken thali & Tambada/Pandhara rassa).",
    tag: "pitstop",
  },
  {
    id: "amboli",
    name: "Amboli Ghat Pass",
    distanceFromStart: "490 km",
    driveTime: "2:30 PM",
    description: "Misty Western Ghats descent with winding forest curves, waterfall viewpoints and Konkan breeze.",
    tag: "scenic",
  },
  {
    id: "goa",
    name: "North Goa (Candolim/Baga)",
    distanceFromStart: "590 km",
    driveTime: "4:30 PM Arrival",
    description: "Touchdown in paradise! Villa check-in, unpack, and head straight to beach shacks for sunset.",
    tag: "destination",
  },
];

export const TRIP_HIGHLIGHTS = [
  {
    title: "Epic Western Ghats Roadtrip",
    desc: "Cruising 590 km of highway tarmac, mountain passes, and lush coastal valleys with the boys' playlist on blast.",
    icon: "Compass",
    stat: "590 KM Drive",
  },
  {
    title: "North Goa Pulse & Parties",
    desc: "From Tito's Lane & Baga shack vibes to sunset drinks at Vagator and legendary coastal nightlife.",
    icon: "Flame",
    stat: "3 Nights North",
  },
  {
    title: "Historic Forts & Culture",
    desc: "Exploring the iconic Dil Chahta Hai ramparts of Chapora Fort, 17th-century Fort Aguada, and Old Goa basilicas.",
    icon: "Shield",
    stat: "4 Major Landmarks",
  },
  {
    title: "South Goa Serenity & Shacks",
    desc: "Unwinding at Palolem's crescent bay, tranquil Agonda waves, Cabo de Rama cliffs, and beachside BBQ.",
    icon: "Palmtree",
    stat: "2 Nights South",
  },
];

