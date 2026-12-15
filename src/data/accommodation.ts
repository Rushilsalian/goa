import { AccommodationOption } from '../types';

export const ACCOMMODATION_OPTIONS: AccommodationOption[] = [
  {
    id: 'stay-1',
    name: 'goSTOPS Goa Baga',
    nearestBeach: 'Baga',
    priceRange: '₹700–1,000 per person/night',
    type: 'Hostel',
    description: 'Popular backpacker hostel near Baga Beach with vibrant social atmosphere, dormitory and private room options, and easy access to nightlife.',
  },
  {
    id: 'stay-2',
    name: 'Villa Calangute Phase 5',
    nearestBeach: 'Calangute',
    priceRange: '₹1,000–1,300 per person/night',
    type: 'Private villa-style',
    description: 'Spacious private villa accommodation near Calangute Beach offering more privacy and comfort, ideal for groups wanting a home-away-from-home experience.',
  },
  {
    id: 'stay-3',
    name: 'The Hosteller Candolim',
    nearestBeach: 'Candolim and Baga',
    priceRange: '₹800–1,100 per person/night',
    type: 'Hostel',
    description: 'Well-rated hostel chain property between Candolim and Baga beaches, offering clean dorms, private rooms, common areas, and organized activities.',
  },
];

export const ACCOMMODATION_NOTE = 'These are suggested accommodation options based on research. No property is booked or confirmed through this portal. Final booking should be done directly with the property or via booking platforms.';