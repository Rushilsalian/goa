import React from 'react';
import { ItineraryActivity } from '../../types';
import { 
  Clock, 
  MapPin, 
  Navigation, 
  ExternalLink,
  Car,
  Utensils,
  Palmtree,
  Shield,
  Music,
  Home,
  Compass
} from 'lucide-react';

interface ActivityCardProps {
  activity: ItineraryActivity;
}

const categoryIcons = {
  drive: Car,
  food: Utensils,
  beach: Palmtree,
  heritage: Shield,
  nightlife: Music,
  hotel: Home,
  leisure: Compass,
};

export const ActivityCard: React.FC<ActivityCardProps> = ({ activity }) => {
  const Icon = categoryIcons[activity.category] || Compass;

  return (
    <div className="glass-card rounded-3xl border border-white/10 overflow-hidden flex flex-col justify-between group hover:border-goa-orange/40 transition-all">
      {/* Photo Header */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden">
        <img
          src={activity.imageUrl}
          alt={activity.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-goa-card via-goa-card/30 to-transparent" />

        {/* Time Badge */}
        <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase bg-goa-dark/85 backdrop-blur-md border border-white/15 text-white shadow-md">
          <Clock className="w-3.5 h-3.5 text-goa-orange" />
          <span>{activity.time}</span>
        </div>

        {/* Optional / Essential Badge */}
        <div className="absolute top-4 right-4">
          {activity.isOptional ? (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/15 backdrop-blur-md text-slate-200 border border-white/10">
              Optional / Chill
            </span>
          ) : (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-goa-orange/90 backdrop-blur-md text-white shadow-glow-orange">
              Essential
            </span>
          )}
        </div>

        {/* Category Pill at bottom of image */}
        <div className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider bg-goa-card/90 text-goa-tealLight border border-white/10 backdrop-blur-md">
          <Icon className="w-3.5 h-3.5" />
          <span>{activity.category}</span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-xl font-bold font-display text-white group-hover:text-goa-orange transition-colors">
            {activity.title}
          </h3>

          <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1.5">
            <MapPin className="w-3.5 h-3.5 text-goa-orange shrink-0" />
            <span className="line-clamp-1">{activity.location}</span>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
            {activity.description}
          </p>
        </div>

        {/* Footer with Duration & Maps Link */}
        <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-1 text-slate-400">
            <span className="text-[11px] font-semibold">Duration:</span>
            <span className="text-white font-medium">{activity.estimatedDuration}</span>
          </div>

          <a
            href={activity.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-goa-orange hover:text-amber-300 border border-white/5 transition-colors font-semibold"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Maps</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>
        </div>
      </div>
    </div>
  );
};

