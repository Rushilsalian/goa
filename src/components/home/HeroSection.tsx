import React from 'react';
import { Link } from 'react-router-dom';
import { TripCountdown } from '../common/TripCountdown';
import { TRIP_DATA } from '../../data/trip';
import { 
  Sparkles, 
  MapPin, 
  Calendar, 
  Car, 
  Users, 
  ArrowRight,
  Compass,
  Flame,
  AlertCircle,
  CreditCard
} from 'lucide-react';

interface HeroSectionProps {
  onOpenRSVP: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenRSVP }) => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Image with Cinematic Dark Navy Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=2000&q=85"
          alt="Goa Coastal Sunset"
          className="w-full h-full object-cover object-center scale-105 animate-pulse-slow"
        />
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0 bg-goa-dark/70 backdrop-blur-[2px]" />
      </div>

      {/* Decorative Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-goa-orange/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[300px] bg-goa-tealLight/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
        {/* Expedition Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-xs sm:text-sm font-bold tracking-widest uppercase text-white shadow-glass">
          <Flame className="w-4 h-4 text-goa-orange animate-bounce" />
          <span>Mumbai To Goa Konkan Railway Expedition</span>
          <span className="w-1.5 h-1.5 rounded-full bg-goa-orange" />
          <span className="text-goa-tealLight">Mar 18 – 22, 2026</span>
        </div>

        {/* Main Branding Title */}
        <div className="space-y-3">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black font-display tracking-tight text-white uppercase drop-shadow-2xl">
            GOA <span className="text-transparent bg-clip-text bg-gradient-to-r from-goa-orange via-amber-400 to-goa-tealLight">'26</span>
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl font-display font-bold text-slate-200 tracking-wide">
            The Boys Trip
          </p>
          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-slate-300 font-normal leading-relaxed">
            5 Days. 4 Nights. 590 Kilometers of scenic Konkan Railway, coastal tunnels, golden beach sunsets, and unforgettable memories.
          </p>
        </div>

        {/* Live Countdown Clock */}
        <div className="py-2">
          <TripCountdown />
        </div>

        {/* Route & Quick Badges Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-slate-200">
          <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-goa-card/80 border border-white/10 backdrop-blur-md">
            <MapPin className="w-4 h-4 text-goa-orange" />
            <span className="font-semibold">{TRIP_DATA.startLocation} → {TRIP_DATA.destination}</span>
          </div>

          <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-goa-card/80 border border-white/10 backdrop-blur-md">
            <Calendar className="w-4 h-4 text-goa-tealLight" />
            <span>{TRIP_DATA.durationDays} Days / {TRIP_DATA.durationNights} Nights</span>
          </div>

          <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-goa-card/80 border border-white/10 backdrop-blur-md">
            <Car className="w-4 h-4 text-amber-400" />
            <span>{TRIP_DATA.transport} (~590 km)</span>
          </div>

          <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-goa-card/80 border border-white/10 backdrop-blur-md">
            <Users className="w-4 h-4 text-emerald-400" />
            <span className="font-semibold text-emerald-300">{TRIP_DATA.confirmedSpots} Confirmed</span>
            <span className="text-slate-400">({TRIP_DATA.totalSpots - TRIP_DATA.confirmedSpots} Spots Open)</span>
          </div>

          {TRIP_DATA.estimatedBudget && (
            <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-emerald-500/15 border border-emerald-500/30">
              <CreditCard className="w-4 h-4 text-emerald-400" />
              <span>Est. Budget: <strong className="text-emerald-200">{TRIP_DATA.estimatedBudget}</strong></span>
            </div>
          )}
        </div>

        {/* Payment Deadline Alert */}
        {TRIP_DATA.advanceDeadline && TRIP_DATA.confirmationDeadline && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 px-4 py-3 rounded-2xl bg-amber-500/15 border border-amber-500/40 backdrop-blur-md animate-pulse">
            <div className="flex items-center gap-2 text-amber-300">
              <AlertCircle className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">Important Deadlines</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/30">
                <CreditCard className="w-3.5 h-3.5 text-amber-400" />
                <span>Advance: <strong className="text-amber-200">{TRIP_DATA.advanceAmount}</strong> by <strong className="text-white">{TRIP_DATA.advanceDeadline}</strong></span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-500/30">
                <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
                <span>RSVP Confirmation <strong className="text-white">before {TRIP_DATA.confirmationDeadline}</strong></span>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onOpenRSVP}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl text-sm sm:text-base font-display font-black tracking-wider uppercase text-white bg-gradient-to-r from-goa-orange via-amber-500 to-goa-orange bg-[length:200%_auto] hover:bg-right transition-all duration-300 shadow-glow-orange active:scale-95 flex items-center justify-center gap-2.5"
          >
            <Sparkles className="w-5 h-5 text-white" />
            <span>Confirm Your Spot (RSVP)</span>
          </button>

          <Link
            to="/itinerary"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl text-sm sm:text-base font-semibold tracking-wide text-slate-200 bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-md transition-all active:scale-95 flex items-center justify-center gap-2 group"
          >
            <Compass className="w-5 h-5 text-goa-tealLight group-hover:rotate-45 transition-transform" />
            <span>View Full Itinerary</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

