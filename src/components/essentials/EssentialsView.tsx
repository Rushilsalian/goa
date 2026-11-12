import React from 'react';
import { Checklist } from './Checklist';
import { TRAVEL_TIPS, EMERGENCY_CONTACTS, ACCOMMODATION_PLANS } from '../../data/essentials';
import { SectionHeading } from '../common/SectionHeading';
import {
  Car,
  ShieldAlert,
  AlertOctagon,
  LifeBuoy,
  Banknote,
  PhoneCall,
  Home,
  Shield
} from 'lucide-react';

const tipIconMap: Record<string, React.FC<{ className?: string }>> = {
  Car,
  ShieldAlert,
  AlertOctagon,
  LifeBuoy,
  Banknote,
};

export const EssentialsView: React.FC = () => {
  return (
    <div className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      <SectionHeading
        badge="Expedition Readiness"
        title="Trip Essentials &"
        highlight="Preparation Guide"
        subtitle="Packing checklists, vehicle safety inspections, essential border regulations, 24/7 emergency helplines, and villa accommodation plans."
      />

      {/* 1. Interactive Checklist Component */}
      <Checklist />

      {/* 2. Critical Travel Tips & Roadtrip Rules */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-goa-orange" />
          <h3 className="text-2xl font-bold font-display text-white">
            Crucial Travel Rules & Highway Advisory
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRAVEL_TIPS.map((tip) => {
            const Icon = tipIconMap[tip.icon] || Shield;
            return (
              <div
                key={tip.title}
                className="glass-card rounded-3xl p-6 border border-white/10 hover:border-goa-orange/40 transition-all flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-2xl bg-goa-orange/15 text-goa-orange border border-goa-orange/30 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-goa-tealLight bg-white/5 px-2.5 py-1 rounded-full border border-white/5">
                      {tip.category}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold font-display text-white">
                    {tip.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                    {tip.desc}
                  </p>
                </div>

                <div className="pt-2 text-[11px] font-semibold text-amber-300 flex items-center gap-1">
                  <span>★ Mandatory Boys Rule</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Emergency Information Contacts */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PhoneCall className="w-5 h-5 text-rose-400" />
            <h3 className="text-2xl font-bold font-display text-white">
              Emergency & Roadside Helplines
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">Available 24x7</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {EMERGENCY_CONTACTS.map((contact) => (
            <div
              key={contact.id}
              className="glass-card rounded-2xl p-5 border border-white/10 hover:border-rose-400/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                  <span className="font-semibold uppercase tracking-wider text-[10px] text-rose-400">
                    {contact.type}
                  </span>
                  <span className="text-emerald-400 font-medium text-[11px]">
                    {contact.available}
                  </span>
                </div>
                <h4 className="text-base font-bold text-white font-display">
                  {contact.service}
                </h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {contact.description}
                </p>
              </div>

              <div className="pt-4 mt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-sm font-mono font-bold text-white">
                  {contact.phone}
                </span>
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/30 text-rose-300 text-xs font-bold transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Accommodation Planning */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Home className="w-5 h-5 text-goa-tealLight" />
          <h3 className="text-2xl font-bold font-display text-white">
            Accommodation Strategy & Stay Hubs
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ACCOMMODATION_PLANS.map((acc, index) => (
            <div
              key={acc.leg}
              className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 relative overflow-hidden"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase bg-goa-orange/20 text-goa-orange border border-goa-orange/30">
                  {acc.duration}
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  Stay Leg 0{index + 1}
                </span>
              </div>

              <h4 className="text-2xl font-bold font-display text-white">
                {acc.leg}
              </h4>
              <p className="text-xs sm:text-sm text-goa-tealLight font-semibold mt-1">
                📍 {acc.location}
              </p>
              <p className="text-xs text-slate-300 mt-2 italic">
                "{acc.vibe}"
              </p>

              <div className="mt-5 pt-4 border-t border-white/5 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Stay Amenities & Features:
                </span>
                <ul className="text-xs text-slate-300 space-y-1.5">
                  {acc.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-goa-tealLight shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
