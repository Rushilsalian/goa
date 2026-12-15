import React from 'react';
import { TRAIN_OPTIONS_DEPARTURE, TRAIN_OPTIONS_RETURN, TRAIN_NOTE } from '../../data/train';
import { SectionHeading } from '../common/SectionHeading';
import { 
  Train, 
  Clock, 
  MapPin, 
  ArrowRight, 
  Info,
  Calendar
} from 'lucide-react';

interface TrainOptionCardProps {
  option: {
    id: string;
    date: string;
    departureTime: string;
    trainNumber: string;
    trainName: string;
    route: string;
    arrivalTime: string;
    arrivalDate: string;
  };
  isDeparture: boolean;
}

const TrainOptionCard: React.FC<TrainOptionCardProps> = ({ option, isDeparture }) => {
  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const h = parseInt(hours);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const displayHour = h % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <div className="glass-card rounded-3xl p-6 border border-white/10 hover:border-goa-orange/40 transition-all relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-goa-orange/10 rounded-full blur-2xl pointer-events-none -mr-8 -mt-8" />
      
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Train Info */}
        <div className="flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase bg-goa-orange/20 text-goa-orange border border-goa-orange/30">
              <Train className="w-3.5 h-3.5 inline mr-1" /> Train {isDeparture ? 'To Goa' : 'To Mumbai'}
            </span>
            <span className="text-xs font-bold text-slate-300">{option.date}</span>
          </div>

          <h3 className="text-xl font-bold font-display text-white flex items-center gap-2">
            <span className="text-goa-orange">{option.trainNumber}</span> {option.trainName}
          </h3>

          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-goa-tealLight" />
              <span>Depart: <strong className="text-white">{formatTime(option.departureTime)}</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-goa-orange" />
              <span>Route: <strong className="text-white">{option.route}</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>Arrive: <strong className="text-white">{formatTime(option.arrivalTime)}</strong> <span className="text-slate-400">({option.arrivalDate})</span></span>
            </div>
          </div>
        </div>

        {/* Action */}
        <div className="shrink-0">
          <a
            href="https://www.irctc.co.in/nget/train-search"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-goa-orange to-amber-500 hover:from-amber-500 hover:to-goa-orange transition-all shadow-glow-orange group"
          >
            <span>Book on IRCTC</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </div>
  );
};

export const TrainJourneyView: React.FC = () => {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        badge="Konkan Railway Expedition"
        title="Train Journey"
        highlight="Options & Schedule"
        subtitle="Overnight scenic journey along the Konkan coast. Two departure options from Mumbai CSMT, four return options from Madgaon. Book early for confirmed seats."
      />

      {/* Departure Section */}
      <div className="space-y-8 mb-16">
        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-goa-orange/10 to-amber-500/10 border border-goa-orange/30">
          <div className="w-10 h-10 rounded-xl bg-goa-orange/20 border border-goa-30 text-goa-orange flex items-center justify-center">
            <Train className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold font-display text-white">Departure — Mumbai to Goa</h3>
            <p className="text-xs text-slate-400">18 March 2026 (Wednesday Night) → Arrival 19 March 2026 (Thursday Morning)</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TRAIN_OPTIONS_DEPARTURE.map((option) => (
            <TrainOptionCard key={option.id} option={option} isDeparture={true} />
          ))}
        </div>
      </div>

      {/* Return Section */}
      <div className="space-y-8 mb-16">
        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-teal-500/10 to-cyan-500/10 border border-teal-500/30">
          <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/30 text-goa-tealLight flex items-center justify-center">
            <Train className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold font-display text-white">Return — Goa to Mumbai</h3>
            <p className="text-xs text-slate-400">22 March 2026 (Sunday) — Four train options throughout the day</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRAIN_OPTIONS_RETURN.map((option) => (
            <TrainOptionCard key={option.id} option={option} isDeparture={false} />
          ))}
        </div>
      </div>

      {/* Important Note */}
      <div className="p-5 rounded-2xl bg-white/5 border border-amber-500/30 flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
          <Info className="w-5 h-5" />
        </div>
        <div className="text-sm text-slate-300 leading-relaxed">
          <p className="font-semibold text-amber-300 mb-1">Important Note:</p>
          <p>{TRAIN_NOTE}</p>
          <p className="mt-2 text-xs text-slate-400">
            <strong>Booking Tip:</strong> Tatkal opens 1 day before for AC classes. Vande Bharat (22230) requires advance booking — no tatkal quota.
          </p>
        </div>
      </div>
    </section>
  );
};