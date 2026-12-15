import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { TripOverviewCards } from '../components/home/TripOverviewCards';
import { RouteMapVisual } from '../components/home/RouteMapVisual';
import { HighlightsGrid } from '../components/home/HighlightsGrid';
import { QuickModuleGrid } from '../components/home/QuickModuleGrid';
import { TrainJourneyView } from '../components/train/TrainJourneyView';
import { AccommodationView } from '../components/accommodation/AccommodationView';
import { generateItineraryPDF } from '../lib/pdf';

interface HomePageProps {
  onOpenRSVP: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenRSVP }) => {
  const handleDownloadItinerary = () => {
    try {
      generateItineraryPDF();
    } catch (error) {
      console.error('PDF generation failed:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  };

  return (
    <div className="space-y-4">
      {/* 1. Hero Section with Branding, Live Countdown & RSVP Button */}
      <HeroSection onOpenRSVP={onOpenRSVP} />

      {/* 2. Key Trip Overview Stat Cards */}
      <TripOverviewCards onOpenRSVP={onOpenRSVP} />

      {/* 3. Train Journey Options */}
      <TrainJourneyView />

      {/* 4. Accommodation Comparison */}
      <AccommodationView />

      {/* 5. Interactive Mumbai to Goa Route Roadmap */}
      <RouteMapVisual />

      {/* 6. Trip Highlights Grid */}
      <HighlightsGrid />

      {/* 7. Quick Modules Navigation Grid */}
      <QuickModuleGrid onOpenRSVP={onOpenRSVP} onDownloadItinerary={handleDownloadItinerary} />
    </div>
  );
};

