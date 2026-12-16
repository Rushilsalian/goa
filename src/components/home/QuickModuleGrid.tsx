import React from 'react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../common/SectionHeading';
import { 
  CalendarDays, 
  MapPin, 
  Calculator, 
  CheckSquare, 
  Sparkles,
  ArrowRight,
  Download
} from 'lucide-react';

interface QuickModuleGridProps {
  onOpenRSVP: () => void;
  onDownloadItinerary: () => void;
}

export const QuickModuleGrid: React.FC<QuickModuleGridProps> = ({ onOpenRSVP, onDownloadItinerary }) => {
  const modules = [
    {
      title: "5-Day Detailed Itinerary",
      subtitle: "Day-by-day timeline with train schedule, activities, Google Maps links, and food stops.",
      to: "/itinerary",
      icon: CalendarDays,
      badge: "Full Schedule",
      color: "from-orange-500/20 to-amber-500/20 border-orange-500/30 text-goa-orange",
      image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Explore North & South Goa",
      subtitle: "Curated beaches, historic Portuguese forts, sunset viewpoints, and nightlife districts.",
      to: "/explore",
      icon: MapPin,
      badge: "Curated Guide",
      color: "from-teal-500/20 to-cyan-500/20 border-teal-500/30 text-goa-tealLight",
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Trip Budget Calculator",
      subtitle: "Interactive expense estimator: train, stay, food, parties, water sports, and per-person split.",
      to: "/budget",
      icon: Calculator,
      badge: "Live Split",
      color: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Essentials & Packing Lists",
      subtitle: "Interactive checklists for train travel, documents, packing gear, travel tips, and emergency contacts.",
      to: "/essentials",
      icon: CheckSquare,
      badge: "Preparation",
      color: "from-indigo-500/20 to-purple-500/20 border-indigo-500/30 text-indigo-400",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        badge="Command Center"
        title="Explore The"
        highlight="Trip Planner Modules"
        subtitle="Everything you and the boys need to plan, coordinate, navigate, and execute the perfect Mumbai to Goa expedition."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {modules.map((m) => {
          const Icon = m.icon;
          return (
            <Link
              key={m.title}
              to={m.to}
              className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 relative overflow-hidden group hover:border-goa-orange/40 transition-all flex flex-col justify-between"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${m.color} border flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 px-3 py-1 rounded-full bg-white/5 border border-white/5">
                    {m.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-bold font-display text-white group-hover:text-goa-orange transition-colors">
                  {m.title}
                </h3>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  {m.subtitle}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-xs font-bold tracking-wider uppercase text-goa-orange group-hover:text-amber-400">
                <span>Access Module</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Download Itinerary Button */}
      <div className="mt-8">
        <button
          onClick={onDownloadItinerary}
          className="w-full sm:w-auto mx-auto md:mx-0 px-8 py-4 rounded-2xl font-display font-black text-sm uppercase tracking-wider text-white bg-gradient-to-r from-goa-tealLight to-teal-500 hover:from-teal-500 hover:to-goa-tealLight transition-all duration-300 shadow-glow-teal active:scale-95 flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4 text-white" />
          <span>Download Trip Itinerary (PDF)</span>
        </button>
      </div>

      {/* Prominent RSVP Banner Box */}
      <div className="mt-12 rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-goa-card via-goa-navy to-goa-card border border-goa-orange/30 shadow-glass relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-goa-orange/15 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-goa-orange">
              <Sparkles className="w-4 h-4" />
              <span>Final Call for GOA '26</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black font-display text-white">
              Are You In? Lock In Your Spot With The Boys
            </h3>
            <p className="text-sm text-slate-300">
              All friends welcome — no limit! Submit your RSVP directly to the organizer.
            </p>
          </div>

          <button
            onClick={onOpenRSVP}
            className="shrink-0 px-8 py-4 rounded-2xl font-display font-black text-sm uppercase tracking-wider text-white bg-gradient-to-r from-goa-orange via-amber-500 to-goa-orange bg-[length:200%_auto] hover:bg-right transition-all duration-300 shadow-glow-orange active:scale-95 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-white" />
            <span>Confirm Your Spot</span>
          </button>
        </div>
      </div>
    </section>
  );
};

