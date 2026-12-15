import React, { useState } from 'react';
import { ITINERARY_DAYS } from '../../data/itinerary';
import { ActivityCard } from './ActivityCard';
import { DayTimeline } from './DayTimeline';
import { SectionHeading } from '../common/SectionHeading';
import { generateItineraryPDF } from '../../lib/pdf';
import {
  LayoutGrid,
  GitCommit,
  Home,
  Car,
  Download
} from 'lucide-react';

export const ItineraryView: React.FC = () => {
  const [selectedDayNumber, setSelectedDayNumber] = useState<number | 'all'>('all');
  const [viewMode, setViewMode] = useState<'timeline' | 'cards'>('timeline');

  const displayedDays = selectedDayNumber === 'all'
    ? ITINERARY_DAYS
    : ITINERARY_DAYS.filter((d) => d.dayNumber === selectedDayNumber);

  const handleDownloadPDF = () => {
    try {
      generateItineraryPDF();
    } catch (error) {
      console.error('PDF generation failed:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  };

  return (
    <div className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        badge="5-Day Train Expedition"
        title="Complete Day-Wise"
        highlight="Goa Itinerary"
        subtitle="Every hour mapped out: scenic Konkan Railway journey, Portuguese ramparts, beach shacks, and vibrant parties across North and South Goa."
      />

      {/* Control Bar: Day Filter + View Switcher + Download */}
      <div className="sticky top-20 z-20 backdrop-blur-xl bg-goa-dark/85 p-3 rounded-3xl border border-white/10 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 shadow-glass">
        {/* Day Selector Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          <button
            onClick={() => setSelectedDayNumber('all')}
            className={`px-4 py-2 rounded-2xl text-xs font-bold tracking-wide uppercase whitespace-nowrap transition-all ${selectedDayNumber === 'all'
                ? 'bg-gradient-to-r from-goa-orange to-amber-500 text-white shadow-glow-orange'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}>
            All 5 Days
          </button>

          {ITINERARY_DAYS.map((day) => (
            <button
              key={day.dayNumber}
              onClick={() => setSelectedDayNumber(day.dayNumber)}
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold tracking-wide whitespace-nowrap transition-all ${selectedDayNumber === day.dayNumber
                  ? 'bg-gradient-to-r from-goa-orange to-amber-500 text-white shadow-glow-orange'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}>
              Day {day.dayNumber}
            </button>
          ))}
        </div>

        {/* View Switcher: Timeline vs Cards & Download Button */}
        <div className="flex items-center gap-2 bg-goa-card/80 p-1.5 rounded-2xl border border-white/10 shrink-0">
          <button
            onClick={() => setViewMode('timeline')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${viewMode === 'timeline'
                ? 'bg-goa-orange text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
              }`}>
            <GitCommit className="w-4 h-4" />
            <span>Timeline</span>
          </button>

          <button
            onClick={() => setViewMode('cards')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${viewMode === 'cards'
                ? 'bg-goa-orange text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
              }`}>
            <LayoutGrid className="w-4 h-4" />
            <span>Cards</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-goa-tealLight to-teal-500 hover:from-teal-500 hover:to-goa-tealLight transition-all shadow-glow-teal"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Days List */}
      <div className="space-y-16">
        {displayedDays.map((day) => (
          <div key={day.dayNumber} className="space-y-6">
            {/* Day Header Banner */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-goa-orange/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase bg-goa-orange text-white shadow-glow-orange">
                      Day 0{day.dayNumber}
                    </span>
                    <span className="text-xs font-bold text-slate-300">
                      {day.dayOfWeek}, {day.date}
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-goa-tealLight/15 text-goa-tealLight border border-goa-tealLight/30">
                      {day.theme}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black font-display text-white">
                    {day.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    {day.subtitle}
                  </p>
                </div>

                <div className="shrink-0 space-y-1.5 text-xs text-slate-300 bg-white/5 p-4 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-2 font-semibold text-white">
                    <Home className="w-3.5 h-3.5 text-goa-orange" />
                    <span>Stay Hub:</span>
                  </div>
                  <div className="text-goa-tealLight">{day.stayLocation}</div>
                  {day.routeSummary && (
                    <div className="text-[11px] text-slate-400 pt-1 flex items-center gap-1">
                      <Car className="w-3 h-3 text-amber-400" />
                      <span>{day.routeSummary}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* View Mode: Timeline or Cards */}
            {viewMode === 'timeline' ? (
              <DayTimeline day={day} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {day.activities.map((activity) => (
                  <ActivityCard key={activity.id} activity={activity} />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};