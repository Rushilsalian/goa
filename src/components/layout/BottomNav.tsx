import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Compass, 
  CalendarDays, 
  MapPin, 
  Calculator, 
  Sparkles 
} from 'lucide-react';

interface BottomNavProps {
  onOpenRSVP: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ onOpenRSVP }) => {
  const links = [
    { to: '/', label: 'Dashboard', icon: Compass },
    { to: '/itinerary', label: 'Itinerary', icon: CalendarDays },
    { to: '/explore', label: 'Explore', icon: MapPin },
    { to: '/budget', label: 'Budget', icon: Calculator },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 glass-bottom-nav px-3 py-2 safe-bottom">
      <div className="grid grid-cols-5 items-center max-w-md mx-auto">
        {links.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center py-1 transition-all ${
                  isActive ? 'text-goa-orange' : 'text-slate-400 hover:text-slate-200'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div
                    className={`p-1.5 rounded-xl transition-all ${
                      isActive ? 'bg-goa-orange/20 text-goa-orange' : ''
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`text-[10px] font-semibold mt-0.5 tracking-tight ${
                    isActive ? 'text-goa-orange font-bold' : 'text-slate-400'
                  }`}>
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}

        {/* Floating RSVP Button */}
        <button
          onClick={onOpenRSVP}
          className="flex flex-col items-center justify-center py-1 text-slate-300 group"
        >
          <div className="w-10 h-10 -mt-5 rounded-full bg-gradient-to-tr from-goa-orange to-amber-400 p-0.5 shadow-glow-orange flex items-center justify-center group-active:scale-90 transition-transform">
            <div className="w-full h-full rounded-full bg-goa-dark flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-goa-orange animate-pulse" />
            </div>
          </div>
          <span className="text-[10px] font-bold text-goa-orange mt-0.5 tracking-tight">
            RSVP
          </span>
        </button>
      </div>
    </nav>
  );
};

