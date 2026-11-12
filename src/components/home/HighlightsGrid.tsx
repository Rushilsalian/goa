import React from 'react';
import { TRIP_HIGHLIGHTS } from '../../data/trip';
import { SectionHeading } from '../common/SectionHeading';
import { Compass, Flame, Shield, Palmtree, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const iconMap = {
  Compass,
  Flame,
  Shield,
  Palmtree,
};

export const HighlightsGrid: React.FC = () => {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        badge="Unforgettable Experiences"
        title="GOA '26"
        highlight="Trip Highlights"
        subtitle="Curated exclusively for the boys: thrilling highways, sunset cliff bars, historic fortwalls, and pristine coastal bays."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {TRIP_HIGHLIGHTS.map((item) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap] || Compass;
          return (
            <div
              key={item.title}
              className="glass-card rounded-3xl p-6 border border-white/10 flex flex-col justify-between group hover:border-goa-orange/40 transition-all"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-goa-orange/20 to-amber-500/20 border border-goa-orange/30 text-goa-orange flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="inline-block text-[11px] font-black uppercase tracking-wider text-goa-tealLight bg-white/5 px-2.5 py-1 rounded-full border border-white/5 mb-3">
                  {item.stat}
                </div>
                <h3 className="text-xl font-bold font-display text-white mb-2 group-hover:text-goa-orange transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="pt-6 mt-4 border-t border-white/5 flex items-center text-xs font-semibold text-goa-orange group-hover:text-amber-400">
                <Link to="/itinerary" className="inline-flex items-center gap-1.5">
                  <span>View Itinerary</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

