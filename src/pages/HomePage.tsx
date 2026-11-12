import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { TripOverviewCards } from '../components/home/TripOverviewCards';
import { RouteMapVisual } from '../components/home/RouteMapVisual';
import { HighlightsGrid } from '../components/home/HighlightsGrid';
import { QuickModuleGrid } from '../components/home/QuickModuleGrid';

interface HomePageProps {
  onOpenRSVP: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenRSVP }) => {
  return (
    <div className="space-y-4">
      {/* 1. Hero Section with Branding, Live Countdown & RSVP Button */}
      <HeroSection onOpenRSVP={onOpenRSVP} />

      {/* 2. Key Trip Overview Stat Cards */}
      <TripOverviewCards onOpenRSVP={onOpenRSVP} />

      {/* 3. Interactive Mumbai to Goa Route Roadmap */}
      <RouteMapVisual />

      {/* 4. Trip Highlights Grid */}
      <HighlightsGrid />

      {/* 5. Quick Modules Navigation Grid */}
      <QuickModuleGrid onOpenRSVP={onOpenRSVP} />
    </div>
  );
};

