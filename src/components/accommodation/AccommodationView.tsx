import React from 'react';
import { ACCOMMODATION_OPTIONS, ACCOMMODATION_NOTE } from '../../data/accommodation';
import { SectionHeading } from '../common/SectionHeading';
import { 
  Home, 
  MapPin, 
  Tag, 
  Star,
  Info,
  Waves
} from 'lucide-react';

interface AccommodationCardProps {
  option: {
    id: string;
    name: string;
    nearestBeach: string;
    priceRange: string;
    type: string;
    description: string;
  };
}

const AccommodationCard: React.FC<AccommodationCardProps> = ({ option }) => {
  const getTypeColor = (type: string) => {
    if (type.toLowerCase().includes('hostel')) return 'from-blue-500/20 to-cyan-500/20 border-blue-500/30 text-blue-400';
    if (type.toLowerCase().includes('villa')) return 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400';
    return 'from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-400';
  };

  const getTypeIcon = (type: string) => {
    if (type.toLowerCase().includes('hostel')) return Home;
    if (type.toLowerCase().includes('villa')) return Star;
    return Home;
  };

  const TypeIcon = getTypeIcon(option.type);
  const typeColor = getTypeColor(option.type);

  return (
    <div className="glass-card rounded-3xl p-6 border border-white/10 hover:border-goa-orange/40 transition-all relative overflow-hidden group flex flex-col">
      <div className="absolute top-0 right-0 w-40 h-40 bg-goa-orange/5 rounded-full blur-3xl pointer-events-none -mr-12 -mt-12" />
      
      <div className="relative z-10 flex flex-col h-full">
        {/* Header with Type Badge */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-gradient-to-r ${typeColor} border flex items-center gap-1`}>
              <TypeIcon className="w-3.5 h-3.5" />
              <span>{option.type}</span>
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-goa-orange/20 group-hover:border-goa-orange/30 transition-all">
            <Waves className="w-5 h-5 text-goa-tealLight" />
          </div>
        </div>

        {/* Property Name */}
        <h3 className="text-xl font-bold font-display text-white mb-3 group-hover:text-goa-orange transition-colors">
          {option.name}
        </h3>

        {/* Details */}
        <div className="space-y-3 mb-4 flex-1">
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <MapPin className="w-4 h-4 text-goa-orange shrink-0" />
            <span>
              <strong className="text-white">Nearest Beach:</strong> {option.nearestBeach}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <Tag className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong className="text-white">Approx. Price:</strong> {option.priceRange}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-slate-400 leading-relaxed mb-4 flex-1">
          {option.description}
        </p>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-white/5 flex flex-col gap-2">
          <a
            href={`https://www.google.com/search?q=${encodeURIComponent(option.name + ' Goa booking')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-goa-orange to-amber-500 hover:from-amber-500 hover:to-goa-orange transition-all shadow-glow-orange text-center group"
          >
            <span className="flex items-center justify-center gap-2">Check Availability & Book</span>
          </a>
          <a
            href={`https://www.google.com/maps/search/${encodeURIComponent(option.name + ' Goa')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-goa-tealLight bg-white/5 border border-white/10 hover:bg-white/10 hover:border-goa-tealLight/30 transition-all text-center"
          >
            <span className="flex items-center justify-center gap-2">
              <MapPin className="w-3.5 h-3.5" />
              View on Maps
            </span>
          </a>
        </div>
      </div>
    </div>
  );
};

export const AccommodationView: React.FC = () => {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        badge="Stay Options in North Goa"
        title="Accommodation"
        highlight="Comparison"
        subtitle="Three handpicked options near Baga, Calangute & Candolim. Compare vibes, prices, and proximity to beaches. No property is pre-booked — choose what fits your crew."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {ACCOMMODATION_OPTIONS.map((option) => (
          <AccommodationCard key={option.id} option={option} />
        ))}
      </div>

      {/* Comparison Table */}
      <div className="overflow-x-auto mb-12">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left py-3 px-4 font-bold text-slate-300 uppercase tracking-wider text-xs">Property</th>
              <th className="text-left py-3 px-4 font-bold text-slate-300 uppercase tracking-wider text-xs">Type</th>
              <th className="text-left py-3 px-4 font-bold text-slate-300 uppercase tracking-wider text-xs">Beach</th>
              <th className="text-left py-3 px-4 font-bold text-slate-300 uppercase tracking-wider text-xs">Price (per person/night)</th>
              <th className="text-left py-3 px-4 font-bold text-slate-300 uppercase tracking-wider text-xs">Vibe</th>
            </tr>
          </thead>
          <tbody>
            {ACCOMMODATION_OPTIONS.map((option, index) => (
              <tr key={option.id} className={`border-b border-white/5 ${index % 2 === 0 ? 'bg-white/5' : ''}`}>
                <td className="py-4 px-4 font-semibold text-white">{option.name}</td>
                <td className="py-4 px-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r ${getTypeColor(option.type)} border`}>
                    {option.type}
                  </span>
                </td>
                <td className="py-4 px-4 text-goa-tealLight">{option.nearestBeach}</td>
                <td className="py-4 px-4 text-amber-300 font-mono">{option.priceRange}</td>
                <td className="py-4 px-4 text-slate-300">
                  {option.type.toLowerCase().includes('hostel') ? 'Social, budget-friendly, group activities' : 'Private, spacious, home-like comfort'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Important Note */}
      <div className="p-5 rounded-2xl bg-white/5 border border-amber-500/30 flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
          <Info className="w-5 h-5" />
        </div>
        <div className="text-sm text-slate-300 leading-relaxed">
          <p className="font-semibold text-amber-300 mb-1">Important Note:</p>
          <p>{ACCOMMODATION_NOTE}</p>
          <p className="mt-2 text-xs text-slate-400">
            <strong>Recommendation:</strong> Book early for March dates — North Goa hostels and villas fill up fast for long weekends. 
            Consider splitting the group across two nearby properties if one is fully booked.
          </p>
        </div>
      </div>
    </section>
  );
};

const getTypeColor = (type: string) => {
  if (type.toLowerCase().includes('hostel')) return 'from-blue-500/20 to-cyan-500/20 border-blue-500/30 text-blue-400';
  if (type.toLowerCase().includes('villa')) return 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400';
  return 'from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-400';
};