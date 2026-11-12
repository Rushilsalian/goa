import React from 'react';
import { TRIP_DATA } from '../../data/trip';
import { 
  Calendar, 
  Moon, 
  MapPin, 
  Car, 
  Users, 
  ShieldCheck, 
  Sparkles 
} from 'lucide-react';

interface TripOverviewCardsProps {
  onOpenRSVP: () => void;
}

export const TripOverviewCards: React.FC<TripOverviewCardsProps> = ({ onOpenRSVP }) => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Card 1: Dates & Duration */}
        <div className="glass-card rounded-3xl p-6 border border-white/10 relative overflow-hidden group">
          <div className="w-12 h-12 rounded-2xl bg-goa-orange/20 border border-goa-orange/30 text-goa-orange flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Calendar className="w-6 h-6" />
          </div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Trip Timeline
          </div>
          <div className="text-2xl font-black font-display text-white mt-1">
            6 Days / 5 Nights
          </div>
          <p className="text-xs text-slate-300 mt-2">
            Departing: <strong className="text-white">Sat, 12 Dec 2026</strong><br />
            Returning: <strong className="text-white">Thu, 17 Dec 2026</strong>
          </p>
          <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-1.5 text-xs text-goa-tealLight">
            <Moon className="w-3.5 h-3.5" />
            <span>3 Nights North + 2 Nights South</span>
          </div>
        </div>

        {/* Card 2: Route & Transit */}
        <div className="glass-card rounded-3xl p-6 border border-white/10 relative overflow-hidden group">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Car className="w-6 h-6" />
          </div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Highway Distance
          </div>
          <div className="text-2xl font-black font-display text-white mt-1">
            590 KM Roadtrip
          </div>
          <p className="text-xs text-slate-300 mt-2">
            Mode: <strong className="text-white">Personal SUV</strong><br />
            Route: <span className="text-slate-300">NH 48 + Amboli Ghat</span>
          </p>
          <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-1.5 text-xs text-amber-300">
            <MapPin className="w-3.5 h-3.5" />
            <span>Estimated 10 - 11 hours drive</span>
          </div>
        </div>

        {/* Card 3: The Boys Crew Roster */}
        <div className="glass-card rounded-3xl p-6 border border-white/10 relative overflow-hidden group">
          <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-500/30 text-goa-tealLight flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Users className="w-6 h-6" />
          </div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Confirmed Crew
          </div>
          <div className="text-2xl font-black font-display text-white mt-1">
            {TRIP_DATA.confirmedSpots} / {TRIP_DATA.totalSpots} Spots Taken
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-white/10 h-2 rounded-full mt-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-goa-orange to-goa-tealLight h-full rounded-full transition-all duration-500"
              style={{ width: `${(TRIP_DATA.confirmedSpots / TRIP_DATA.totalSpots) * 100}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-slate-300">
            <span className="text-emerald-400 font-semibold">2 Spots Available</span>
            <button
              onClick={onOpenRSVP}
              className="text-goa-orange hover:text-amber-400 font-bold underline cursor-pointer"
            >
              Claim Spot →
            </button>
          </div>
        </div>

        {/* Card 4: Trip Creed & Status */}
        <div className="glass-card rounded-3xl p-6 border border-white/10 relative overflow-hidden group">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Trip Status
          </div>
          <div className="text-2xl font-black font-display text-white mt-1">
            100% Confirmed
          </div>
          <p className="text-xs text-slate-300 mt-2">
            Villas shortlisted, fuel budget planned, and driving playlist in progress.
          </p>
          <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-1.5 text-xs text-indigo-300 font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Frontend Planner Active</span>
          </div>
        </div>
      </div>
    </section>
  );
};

