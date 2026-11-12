import React from 'react';
import { RSVPForm } from '../components/rsvp/RSVPForm';
import { SectionHeading } from '../components/common/SectionHeading';
import { TRIP_DATA } from '../data/trip';
import { Sparkles, Calendar, MapPin, Car, Shield } from 'lucide-react';

export const RSVPPage: React.FC = () => {
  return (
    <div className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <SectionHeading
        badge="Official Member Confirmation"
        title="Are You"
        highlight="In?"
        subtitle="Goa is calling. Confirm your spot for GOA '26."
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Column: Trip Context */}
        <div className="md:col-span-5 space-y-6">
          <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-goa-orange/20 text-goa-orange border border-goa-orange/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Trip Brief</span>
            </div>

            <h3 className="text-xl font-bold font-display text-white">
              {TRIP_DATA.title}
            </h3>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-goa-tealLight shrink-0" />
                <span>{TRIP_DATA.departureDate} – {TRIP_DATA.returnDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-goa-orange shrink-0" />
                <span>{TRIP_DATA.startLocation} → {TRIP_DATA.destination}</span>
              </div>
              <div className="flex items-center gap-2">
                <Car className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{TRIP_DATA.transport} • {TRIP_DATA.estimatedDriveTime}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 text-[11px] text-slate-300 leading-relaxed">
              <span className="font-semibold text-white">Current Roster:</span> 4 of 6 spots confirmed. 2 spots left for the boys. Confirming early helps finalize villa and chalet bookings!
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
              <Shield className="w-4 h-4 text-goa-orange" />
              <span>Submission Routing</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Upon submission, your details will be formatted and securely transmitted via EmailJS to organizer email:
            </p>
            <div className="p-2.5 rounded-xl bg-goa-dark font-mono text-xs text-goa-tealLight font-semibold text-center border border-white/5">
              rushilsalian13@gmail.com
            </div>
          </div>
        </div>

        {/* Right Column: RSVP Form */}
        <div className="md:col-span-7">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl">
            <RSVPForm standalone />
          </div>
        </div>
      </div>
    </div>
  );
};

