import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { 
  Compass, 
  CalendarDays, 
  MapPin, 
  Calculator, 
  CheckSquare, 
  Sparkles,
  Menu,
  X,
  Car
} from 'lucide-react';

interface NavbarProps {
  onOpenRSVP: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenRSVP }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: '/', label: 'Dashboard', icon: Compass },
    { to: '/itinerary', label: 'Itinerary', icon: CalendarDays },
    { to: '/explore', label: 'Explore Goa', icon: MapPin },
    { to: '/budget', label: 'Budget Calculator', icon: Calculator },
    { to: '/essentials', label: 'Trip Essentials', icon: CheckSquare },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass-nav py-3 shadow-glass'
            : 'bg-gradient-to-b from-goa-dark/90 via-goa-dark/60 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-goa-orange to-amber-500 p-0.5 shadow-glow-orange group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-goa-dark rounded-[10px] flex items-center justify-center">
                  <Car className="w-5 h-5 text-goa-orange" />
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-black text-lg sm:text-xl tracking-tight text-white group-hover:text-goa-orange transition-colors">
                    GOA '26
                  </span>
                  <span className="px-1.5 py-0.5 text-[10px] font-black uppercase tracking-wider rounded bg-goa-orange/20 text-goa-orange border border-goa-orange/30">
                    DEC 12-17
                  </span>
                </div>
                <span className="text-[11px] font-medium text-slate-400 tracking-wide">
                  The Boys Trip Expedition
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-md">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                      `flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-goa-orange to-amber-500 text-white shadow-sm'
                          : 'text-slate-300 hover:text-white hover:bg-white/10'
                      }`
                    }
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{link.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            {/* Action CTA & Mobile Trigger */}
            <div className="flex items-center gap-3">
              <button
                onClick={onOpenRSVP}
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase bg-gradient-to-r from-goa-orange via-amber-500 to-goa-orange bg-[length:200%_auto] hover:bg-right transition-all duration-300 text-white shadow-glow-orange active:scale-95"
              >
                <Sparkles className="w-3.5 h-3.5 text-white" />
                <span>Confirm Your Spot</span>
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-30 bg-goa-dark/95 backdrop-blur-xl pt-24 pb-8 px-6 flex flex-col justify-between animate-fadeIn">
          <div className="space-y-3">
            <div className="text-xs font-bold tracking-wider uppercase text-slate-400 mb-2 px-3">
              Trip Navigation
            </div>
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-goa-orange/20 to-amber-500/10 border border-goa-orange/40 text-goa-orange'
                        : 'bg-white/5 border border-white/5 text-slate-200 hover:bg-white/10'
                    }`
                  }
                >
                  <Icon className="w-5 h-5 text-goa-orange" />
                  <span>{link.label}</span>
                </NavLink>
              );
            })}
          </div>

          <div className="pt-6 border-t border-white/10 space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRSVP();
              }}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-bold tracking-wide uppercase bg-gradient-to-r from-goa-orange to-amber-500 text-white shadow-glow-orange active:scale-98"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span>Confirm Your Spot (RSVP)</span>
            </button>
            <p className="text-center text-xs text-slate-400">
              December 12 - 17, 2026 • Mumbai to Goa Road Trip
            </p>
          </div>
        </div>
      )}
    </>
  );
};

