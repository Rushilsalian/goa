export type Region = 'north' | 'south';

export type ActivityCategory = 
  | 'drive' 
  | 'food' 
  | 'beach' 
  | 'heritage' 
  | 'nightlife' 
  | 'hotel' 
  | 'leisure';

export interface ItineraryActivity {
  id: string;
  dayNumber: number;
  time: string;
  title: string;
  description: string;
  location: string;
  estimatedDuration: string;
  imageUrl: string;
  googleMapsUrl: string;
  isOptional: boolean;
  category: ActivityCategory;
}

export interface DayPlan {
  dayNumber: number;
  date: string; // e.g., '19 March 2026'
  dayOfWeek: string; // 'Thursday'
  title: string;
  subtitle: string;
  theme: string;
  stayLocation: string;
  routeSummary?: string;
  activities: ItineraryActivity[];
}

export interface Destination {
  id: string;
  name: string;
  region: Region;
  category: 'beach' | 'fort' | 'heritage' | 'nightlife' | 'dining';
  description: string;
  highlights: string[];
  imageUrl: string;
  visitDuration: string;
  bestTime: string;
  vibe: string;
  googleMapsUrl: string;
}

export interface ExpenseCategory {
  id: string;
  name: string;
  icon: string;
  defaultAmount: number;
  description: string;
}

export interface ChecklistItem {
  id: string;
  title: string;
  category: 'packing' | 'car' | 'documents' | 'health';
  description?: string;
  essential: boolean;
}

export interface EmergencyContact {
  id: string;
  service: string;
  phone: string;
  description: string;
  available: string;
  type: 'police' | 'medical' | 'roadside' | 'tourist';
}

export interface TrainOption {
  id: string;
  date: string;
  departureTime: string;
  trainNumber: string;
  trainName: string;
  route: string;
  arrivalTime: string;
  arrivalDate: string;
}

export interface AccommodationOption {
  id: string;
  name: string;
  nearestBeach: string;
  priceRange: string;
  type: string;
  description: string;
}

export interface RSVPFormData {
  fullName: string;
  email: string;
  mobile: string;
  attendance: 'yes' | 'no';
  guestCount?: number;
  message?: string;
}

export interface RSVPSubmission extends RSVPFormData {
  id: string;
  createdAt: string;
  organizerEmailStatus?: 'pending' | 'sent' | 'failed';
  guestEmailStatus?: 'pending' | 'sent' | 'failed' | 'not_applicable';
}

export interface TripMeta {
  title: string;
  subtitle: string;
  departureDate: string;
  returnDate: string;
  startLocation: string;
  destination: string;
  transport: string;
  durationDays: number;
  durationNights: number;
  tripType: string;
  totalSpots: number;
  confirmedSpots: number;
  distanceKm: number;
  estimatedDriveTime: string;
  keyRoute: string;
  advanceDeadline?: string;
  confirmationDeadline?: string;
  advanceAmount?: string;
  estimatedBudget?: string;
}

