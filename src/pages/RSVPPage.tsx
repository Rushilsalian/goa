import React from 'react';
import { RSVPForm } from '../components/rsvp/RSVPForm';
import { SectionHeading } from '../components/common/SectionHeading';
import { TRIP_DATA } from '../data/trip';
import { Sparkles, Calendar, MapPin, Train, Server, CreditCard, AlertCircle, Info } from 'lucide-react';

export const RSVPPage: React.FC = () => {
  return (
    <div className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <SectionHeading
        badge="Official Member Confirmation"
        title="Are You"
        highlight="In?"
        subtitle="Goa is calling. Confirm your spot for GOA '26."
      />

      <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12 xl:grid-cols-12 gap-8 items-start">
        {/* Left Column: Trip Context */}
        <div className="md:col-span-5 lg:col-span-4 xl:col-span-4 space-y-6">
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
                <Train className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{TRIP_DATA.transport} • {TRIP_DATA.estimatedDriveTime}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 text-[11px] text-slate-300 leading-relaxed">
              <span className="font-semibold text-white">Current Roster:</span> {TRIP_DATA.confirmedSpots} friends RSVP'd so far. All friends welcome — no limit on spots!
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
              <Server className="w-4 h-4 text-goa-tealLight" />
              <span>Submission Routing</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Upon submission, your details are sent securely to our backend API which sends SMTP emails to both the organizer and you (if attending). No client-side credentials exposed.
            </p>
            <div className="p-2.5 rounded-xl bg-goa-dark font-mono text-xs text-goa-tealLight font-semibold text-center border border-white/5">
              POST /api/rsvp → SMTP (Nodemailer)
            </div>
          </div>

          {/* Payment Deadlines Card */}
          {TRIP_DATA.advanceDeadline && TRIP_DATA.confirmationDeadline && (
            <div className="glass-card rounded-3xl p-6 border border-amber-500/30 bg-amber-500/5 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                <CreditCard className="w-4 h-4" />
                <span>Payment & Confirmation</span>
              </div>
              
              {TRIP_DATA.estimatedBudget && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <div className="flex items-center gap-2 text-xs">
                    <CreditCard className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="font-semibold text-emerald-200">Estimated Total Budget:</span>
                    <span className="text-emerald-100 font-mono ml-auto">{TRIP_DATA.estimatedBudget}</span>
                  </div>
                </div>
              )}
              
              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                  <div className="flex items-center gap-2 text-xs">
                    <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="font-semibold text-amber-200">Advance Payment:</span>
                    <span className="text-white font-mono ml-auto">{TRIP_DATA.advanceAmount || '₹3,000 per person'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs mt-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="text-slate-300">Due by <strong className="text-amber-200">{TRIP_DATA.advanceDeadline}</strong></span>
                  </div>
                </div>
                
                <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20">
                  <div className="flex items-center gap-2 text-xs">
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    <span className="font-semibold text-rose-200">RSVP Confirmation:</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs mt-1">
                    <Calendar className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    <span className="text-slate-300">Must confirm <strong className="text-rose-200">before {TRIP_DATA.confirmationDeadline}</strong></span>
                  </div>
                </div>
              </div>
              
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-[11px] text-slate-300 leading-relaxed">
                <Info className="w-3.5 h-3.5 text-goa-tealLight inline-block mr-1" />
                <span>After RSVP, you'll receive payment details (UPI/Bank) via email. Share payment screenshot on WhatsApp group for tracking.</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: RSVP Form */}
        <div className="md:col-span-7 lg:col-span-8 xl:col-span-8">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl max-w-2xl mx-auto md:mx-0">
            <RSVPForm standalone />
          </div>
        </div>
      </div>
    </div>
  );
};

