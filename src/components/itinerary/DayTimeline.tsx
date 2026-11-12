import React from 'react';
import { DayPlan } from '../../types';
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

interface DayTimelineProps {
  day: DayPlan;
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

export const DayTimeline: React.FC<DayTimelineProps> = ({ day }) => {
  return (
    <div className="relative pl-6 sm:pl-10 border-l-2 border-goa-border/80 space-y-8 my-6">
      {day.activities.map((activity) => {
        const Icon = categoryIcons[activity.category] || Compass;

        return (
          <div key={activity.id} className="relative group">
            {/* Timeline Node Dot */}
            <div className="absolute -left-[31px] sm:-left-[47px] top-6 w-4 h-4 rounded-full bg-goa-dark border-2 border-goa-orange shadow-glow-orange group-hover:scale-125 group-hover:bg-goa-orange transition-all" />

            {/* Timeline Item Card */}
            <div className="glass-card rounded-3xl p-5 sm:p-7 border border-white/10 hover:border-goa-orange/40 transition-all flex flex-col md:flex-row gap-6">
              {/* Photo Thumbnail */}
              <div className="w-full md:w-56 h-44 shrink-0 rounded-2xl overflow-hidden relative">
                <img
                  src={activity.imageUrl}
                  alt={activity.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-goa-card/80 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-goa-dark/90 text-goa-tealLight backdrop-blur-md border border-white/10">
                  {activity.estimatedDuration}
                </div>
              </div>

              {/* Activity Details */}
              <div className="flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase bg-goa-orange/20 text-goa-orange border border-goa-orange/30">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{activity.time}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-white/5 text-slate-300">
                        <Icon className="w-3 h-3 text-goa-tealLight" />
                        {activity.category}
                      </span>
                      {activity.isOptional ? (
                        <span className="text-[10px] font-medium text-slate-400 bg-white/5 px-2 py-0.5 rounded">
                          Optional
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold text-goa-orange bg-goa-orange/10 px-2 py-0.5 rounded">
                          Must Do
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold font-display text-white group-hover:text-goa-orange transition-colors">
                    {activity.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-goa-orange shrink-0" />
                    <span>{activity.location}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
                    {activity.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-end">
                  <a
                    href={activity.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-goa-orange hover:text-amber-300 border border-white/10 transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Open in Google Maps Navigation</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

