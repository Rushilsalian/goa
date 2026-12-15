import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Train, Heart, Shield, ArrowUpRight } from 'lucide-react';
import { TRIP_DATA } from '../../data/trip';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-goa-navy/60 backdrop-blur-md pt-16 pb-24 lg:pb-16 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/5">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-goa-orange to-amber-500 p-0.5 shadow-glow-orange">
                <div className="w-full h-full bg-goa-dark rounded-[10px] flex items-center justify-center">
                  <Train className="w-5 h-5 text-goa-orange" />
                </div>
              </div>
              <span className="font-display font-black text-2xl tracking-tight text-white">
                GOA '26
              </span>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed">
              {TRIP_DATA.subtitle}. 5 days, 4 nights, scenic Konkan Railway journey, sun-drenched beaches, and unforgettable memories with the boys.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-2 text-xs font-semibold text-slate-300">
              <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">
                📍 {TRIP_DATA.startLocation} → {TRIP_DATA.destination}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">
                🗓️ {TRIP_DATA.departureDate} – {TRIP_DATA.returnDate}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">
                🚂 {TRIP_DATA.transport}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-black tracking-widest uppercase text-white">
              Trip Modules
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-goa-orange transition-colors flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-goa-tealLight" />
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/itinerary" className="hover:text-goa-orange transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-goa-tealLight" />
                  5-Day Itinerary
                </Link>
              </li>
              <li>
                <Link to="/explore" className="hover:text-goa-orange transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-goa-tealLight" />
                  Explore North & South
                </Link>
              </li>
              <li>
                <Link to="/budget" className="hover:text-goa-orange transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-goa-tealLight" />
                  Budget Calculator
                </Link>
              </li>
              <li>
                <Link to="/essentials" className="hover:text-goa-orange transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-goa-tealLight" />
                  Essentials & Checklist
                </Link>
              </li>
            </ul>
          </div>

          {/* Expedition Protocol */}
          <div className="space-y-3">
            <h4 className="text-xs font-black tracking-widest uppercase text-white">
              Boys Trip Creed
            </h4>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-xs text-slate-300 space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-goa-orange">
                <Shield className="w-4 h-4" />
                <span>The Golden Rule</span>
              </div>
              <p className="italic text-slate-400">
                "What happens on the road trip stays on the road trip. No work calls during sunset, no backing out on the ghat drive."
              </p>
              <div className="text-[11px] text-goa-tealLight pt-1 font-semibold">
                Organized with ❤️ for the Boys
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 GOA '26 — The Boys Trip. Frontend Only. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Built with React 18, TypeScript, Tailwind CSS &</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
          </div>
        </div>
      </div>
    </footer>
  );
};