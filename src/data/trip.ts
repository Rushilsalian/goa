import { TripMeta } from '../types';

export const TRIP_DATA: TripMeta = {
  title: "GOA '26 — The Boys Trip",
  subtitle: "The Ultimate Mumbai to Goa Train Expedition",
  departureDate: "18 March 2026",
  returnDate: "22 March 2026",
  startLocation: "Mumbai",
  destination: "Goa (North & South)",
  transport: "Train (Konkan Railway)",
  durationDays: 5,
  durationNights: 4,
  tripType: "Boys Trip",
  // No limit on RSVPs - all friends welcome
  totalSpots: 999,
  confirmedSpots: 0,
  distanceKm: 590,
  estimatedDriveTime: "~10-12 Hours by Train",
  keyRoute: "Mumbai CSMT → Madgaon (Goa) via Konkan Railway",
  // Payment deadlines
  advanceDeadline: "7 January 2026",
  confirmationDeadline: "6 January 2026",
  advanceAmount: "₹3,000 per person",
  estimatedBudget: "₹10,000–12,000 per person",
};

export const TRIP_COUNTDOWN_TARGET = "2026-03-18T21:54:00+05:30";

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
    name: "Mumbai CSMT (Departure)",
    distanceFromStart: "0 km",
    driveTime: "9:54 PM / 11:02 PM Departure",
    description: "Board your train from Chhatrapati Shivaji Maharaj Terminus. Two train options available.",
    tag: "origin",
  },
  {
    id: "konkan",
    name: "Konkan Railway Journey",
    distanceFromStart: "~590 km",
    driveTime: "Overnight Journey",
    description: "Scenic overnight journey along the Konkan coast through tunnels, bridges, and lush Western Ghats landscapes.",
    tag: "scenic",
  },
  {
    id: "madgaon",
    name: "Madgaon Junction (Arrival)",
    distanceFromStart: "590 km",
    driveTime: "7:30 AM / 9:42 AM Arrival (19 March)",
    description: "Arrive in Goa! Transfer to your chosen accommodation in North Goa.",
    tag: "destination",
  },
];

export const TRIP_HIGHLIGHTS = [
  {
    title: "Scenic Konkan Railway Journey",
    desc: "Overnight train ride through 92 tunnels and over 2,000 bridges along the stunning Konkan coastline.",
    icon: "Train",
    stat: "590 KM Rail",
  },
  {
    title: "North Goa Beaches & Nightlife",
    desc: "Baga, Calangute, Anjuna, Vagator - beach shacks, water sports, Tito's Lane, and legendary club nights.",
    icon: "Flame",
    stat: "3 Nights North",
  },
  {
    title: "Historic Forts & Culture",
    desc: "Chapora Fort (Dil Chahta Hai), Aguada Fort, Old Goa churches, and Panaji's Latin Quarter.",
    icon: "Shield",
    stat: "4 Major Landmarks",
  },
  {
    title: "South Goa Serenity",
    desc: "Cabo de Rama cliffs, tranquil Agonda Beach, and Palolem's crescent bay paradise.",
    icon: "Palmtree",
    stat: "1 Day South Goa",
  },
];