import React, { useState } from 'react';
import { ROUTE_WAYPOINTS, RouteWaypoint } from '../../data/trip';
import { SectionHeading } from '../common/SectionHeading';
import { 
  Navigation, 
  Clock, 
  Train, 
  ExternalLink, 
  ChevronRight, 
  Sparkles 
} from 'lucide-react';

export const RouteMapVisual: React.FC = () => {
  const [activeWaypoint, setActiveWaypoint] = useState<RouteWaypoint>(ROUTE_WAYPOINTS[0]);

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        badge="Konkan Railway Route"
        title="Mumbai to Goa"
        highlight="Scenic Train Journey"
        subtitle="590 km along the legendary Konkan Railway — 92 tunnels, 2,000+ bridges, and breathtaking Arabian Sea vistas. Overnight comfort, dawn arrival in paradise."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Waypoint Timeline / Route Visualizer */}
        <div className="lg:col-span-7 space-y-3">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between text-xs sm:text-sm text-slate-300 mb-4">
            <div className="flex items-center gap-2">
              <Train className="w-4 h-4 text-goa-orange" />
              <span className="font-semibold text-white">Route:</span> Konkan Railway (Mumbai CSMT → Madgaon)
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-goa-tealLight" />
              <span>Est. Journey: ~10-12 Hours</span>
            </div>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l-2 border-goa-border space-y-6">
            {ROUTE_WAYPOINTS.map((wp, index) => {
              const isSelected = activeWaypoint.id === wp.id;
              return (
                <div
                  key={wp.id}
                  onClick={() => setActiveWaypoint(wp)}
                  className={`relative cursor-pointer p-4 sm:p-5 rounded-2xl transition-all duration-300 ${isSelected
                      ? 'bg-goa-card border border-goa-orange/50 shadow-glow-orange translate-x-1'
                      : 'bg-goa-card/60 border border-white/5 hover:border-white/20 hover:bg-goa-card'
                    }`}>
                  {/* Waypoint Dot on Line */}
                  <div
                    className={`absolute -left-[31px] sm:-left-[39px] top-6 w-4 h-4 rounded-full border-2 transition-all ${isSelected
                        ? 'bg-goa-orange border-white shadow-glow-orange scale-125'
                        : 'bg-goa-navy border-slate-500'
                      }`}
                  />

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-white/10 text-goa-tealLight">
                          Stop 0{index + 1}
                        </span>
                        <span className="text-xs font-semibold text-goa-orange">
                          {wp.distanceFromStart} • {wp.driveTime}
                        </span>
                      </div>
                      <h4 className="text-base sm:text-lg font-bold font-display text-white mt-1">
                        {wp.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                        {wp.description}
                      </p>
                    </div>

                    <ChevronRight
                      className={`w-5 h-5 shrink-0 transition-transform ${isSelected ? 'text-goa-orange translate-x-1' : 'text-slate-500'
                        }`} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Waypoint Spotlight & Navigation Card */}
        <div className="lg:col-span-5 sticky top-24">
          <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6 border border-white/10">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-goa-orange/20 text-goa-orange border border-goa-orange/30">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Waypoint Spotlight</span>
              </span>
              <span className="text-xs font-mono text-slate-400">
                {activeWaypoint.distanceFromStart}
              </span>
            </div>

            <div>
              <h3 className="text-2xl font-black font-display text-white">
                {activeWaypoint.name}
              </h3>
              <div className="flex items-center gap-2 mt-1.5 text-xs text-goa-tealLight font-semibold">
                <Clock className="w-3.5 h-3.5" />
                <span>Target Timing: {activeWaypoint.driveTime}</span>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed bg-white/5 p-4 rounded-2xl border border-white/5">
              {activeWaypoint.description}
            </p>

            {/* Railway Highlights for Selected Waypoint */}
            <div className="space-y-2 pt-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Journey Notes:
              </div>
              <ul className="text-xs text-slate-300 space-y-1.5">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-goa-orange" />
                  <span>Konkan Railway: India's most scenic rail route</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-goa-tealLight" />
                  <span>92 tunnels & 2,000+ bridges along the coast</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>Overnight journey = save a day, wake up in Goa</span>
                </li>
              </ul>
            </div>

            {/* Google Maps External Link */}
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(activeWaypoint.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 rounded-2xl text-xs font-bold uppercase tracking-wider text-white bg-white/10 hover:bg-white/15 border border-white/10 transition-colors flex items-center justify-center gap-2 group"
            >
              <Navigation className="w-4 h-4 text-goa-orange group-hover:scale-110 transition-transform" />
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};