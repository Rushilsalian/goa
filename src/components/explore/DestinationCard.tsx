import React from 'react';
import { Destination } from '../../types';
import {
  Clock,
  Sparkles,
  Navigation,
  ExternalLink,
  Shield,
  Palmtree,
  Music,
  Utensils
} from 'lucide-react';

interface DestinationCardProps {
  destination: Destination;
}

const categoryIcons = {
  beach: Palmtree,
  fort: Shield,
  heritage: Sparkles,
  nightlife: Music,
  dining: Utensils,
};

export const DestinationCard: React.FC<DestinationCardProps> = ({ destination }) => {
  const Icon = categoryIcons[destination.category] || Sparkles;

  return (
    <div className="glass-card rounded-3xl border border-white/10 overflow-hidden flex flex-col justify-between group hover:border-goa-orange/40 transition-all">
      {/* Destination Image & Badges */}
      <div className="relative h-56 sm:h-64 w-full overflow-hidden">
        <img
          src={destination.imageUrl}
          alt={destination.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-goa-card via-goa-card/30 to-transparent" />

        {/* Region & Category Pills */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider backdrop-blur-md shadow-sm ${destination.region === 'north'
              ? 'bg-goa-orange text-white shadow-glow-orange'
              : 'bg-goa-tealLight text-slate-900 font-extrabold'
            }`}>
            {destination.region === 'north' ? 'North Goa' : 'South Goa'}
          </span>

          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-goa-dark/80 text-slate-200 border border-white/15 backdrop-blur-md">
            <Icon className="w-3 h-3 text-amber-400" />
            <span>{destination.category}</span>
          </span>
        </div>

        {/* Vibe Tag at bottom */}
        <div className="absolute bottom-3 left-4 right-4">
          <span className="inline-block px-3 py-1 rounded-xl text-xs font-semibold bg-goa-card/90 text-goa-tealLight backdrop-blur-md border border-white/10">
            ✨ {destination.vibe}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-2xl font-bold font-display text-white group-hover:text-goa-orange transition-colors">
            {destination.name}
          </h3>

          <div className="flex items-center gap-4 text-xs text-slate-400 mt-2">
            <div className="flex items-center gap-1 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-goa-orange" />
              <span>Est. {destination.visitDuration}</span>
            </div>
            <div className="flex items-center gap-1 text-slate-400">
              <span>Best: {destination.bestTime}</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
            {destination.description}
          </p>

          {/* Highlights */}
          <div className="mt-4 pt-3 border-t border-white/5 space-y-1.5">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
              Key Highlights:
            </span>
            <div className="grid grid-cols-2 gap-1 text-[11px] text-slate-300">
              {destination.highlights.map((hl) => (
                <div key={hl} className="flex items-center gap-1.5 line-clamp-1">
                  <span className="w-1 h-1 rounded-full bg-goa-orange shrink-0" />
                  <span className="truncate">{hl}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Maps Navigation Button */}
        <div className="pt-4 border-t border-white/5">
          <a
            href={destination.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex items-center justify-center gap-2 group/btn"
          >
            <Navigation className="w-3.5 h-3.5 text-goa-orange group-hover/btn:scale-110 transition-transform" />
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>
        </div>
      </div>
    </div>
  );
};
