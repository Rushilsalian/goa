import React, { useState } from 'react';
import { DESTINATIONS } from '../../data/destinations';
import { DestinationCard } from './DestinationCard';
import { SectionHeading } from '../common/SectionHeading';
import {
  Search,
  Compass,
  Palmtree,
  Shield,
  Sparkles,
  Music,
  Filter
} from 'lucide-react';

export const ExploreView: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<'all' | 'north' | 'south'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDestinations = DESTINATIONS.filter((dest) => {
    const matchesRegion = selectedRegion === 'all' || dest.region === selectedRegion;
    const matchesCategory = selectedCategory === 'all' || dest.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.vibe.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesRegion && matchesCategory && matchesSearch;
  });

  const categories = [
    { id: 'all', label: 'All Sights', icon: Compass },
    { id: 'beach', label: 'Beaches', icon: Palmtree },
    { id: 'fort', label: 'Forts & Ruins', icon: Shield },
    { id: 'heritage', label: 'Heritage', icon: Sparkles },
    { id: 'nightlife', label: 'Nightlife', icon: Music },
  ];

  return (
    <div className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        badge="Destination Showcase"
        title="Explore"
        highlight="North & South Goa"
        subtitle="Discover iconic beaches, cliffside Portuguese bastions, UNESCO churches, and vibrant shacks curated for GOA '26."
      />

      {/* Region Switcher Tabs */}
      <div className="flex items-center justify-center mb-8">
        <div className="inline-flex p-1.5 rounded-full bg-goa-card/90 border border-white/10 shadow-glass">
          <button
            onClick={() => setSelectedRegion('all')}
            className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${selectedRegion === 'all'
                ? 'bg-gradient-to-r from-goa-orange to-amber-500 text-white shadow-glow-orange'
                : 'text-slate-400 hover:text-white'
              }`}
          >
            All Destinations ({DESTINATIONS.length})
          </button>

          <button
            onClick={() => setSelectedRegion('north')}
            className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${selectedRegion === 'north'
                ? 'bg-goa-orange text-white shadow-glow-orange'
                : 'text-slate-400 hover:text-white'
              }`}
          >
            North Goa ({DESTINATIONS.filter((d) => d.region === 'north').length})
          </button>

          <button
            onClick={() => setSelectedRegion('south')}
            className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${selectedRegion === 'south'
                ? 'bg-goa-tealLight text-slate-900 font-extrabold shadow-glow-teal'
                : 'text-slate-400 hover:text-white'
              }`}
          >
            South Goa ({DESTINATIONS.filter((d) => d.region === 'south').length})
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="backdrop-blur-xl bg-goa-card/60 p-4 rounded-3xl border border-white/10 mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all ${isSelected
                    ? 'bg-white/15 text-white border border-white/20'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-goa-orange' : 'text-slate-400'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search beaches, forts, vibes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-2xl bg-white/5 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-goa-orange/50 transition-all"
          />
        </div>
      </div>

      {/* Destinations Grid */}
      {filteredDestinations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredDestinations.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center space-y-3 glass-card rounded-3xl p-8 border border-white/10">
          <Filter className="w-10 h-10 text-slate-500 mx-auto" />
          <h3 className="text-xl font-bold text-white">No locations matched your filter</h3>
          <p className="text-xs text-slate-400">
            Try resetting your search query or switching regions.
          </p>
          <button
            onClick={() => {
              setSelectedRegion('all');
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-white hover:bg-white/15"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};
