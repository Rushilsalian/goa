import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { BottomNav } from './components/layout/BottomNav';
import { Footer } from './components/layout/Footer';
import { RSVPModal } from './components/rsvp/RSVPModal';

// Pages & Views
import { HomePage } from './pages/HomePage';
import { ItineraryView } from './components/itinerary/ItineraryView';
import { ExploreView } from './components/explore/ExploreView';
import { BudgetCalculator } from './components/budget/BudgetCalculator';
import { EssentialsView } from './components/essentials/EssentialsView';
import { RSVPPage } from './pages/RSVPPage';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function App() {
  const [isRSVPModalOpen, setIsRSVPModalOpen] = useState(false);

  const handleOpenRSVP = () => {
    setIsRSVPModalOpen(true);
  };

  const handleCloseRSVP = () => {
    setIsRSVPModalOpen(false);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-goa-dark text-slate-100 selection:bg-goa-orange selection:text-white">
        {/* Desktop & Mobile Header */}
        <Navbar onOpenRSVP={handleOpenRSVP} />

        {/* Main Content Area */}
        <main className="flex-1 pt-16">
          <Routes>
            <Route path="/" element={<HomePage onOpenRSVP={handleOpenRSVP} />} />
            <Route path="/itinerary" element={<ItineraryView />} />
            <Route path="/explore" element={<ExploreView />} />
            <Route path="/budget" element={<BudgetCalculator />} />
            <Route path="/essentials" element={<EssentialsView />} />
            <Route path="/rsvp" element={<RSVPPage />} />
            <Route path="*" element={<HomePage onOpenRSVP={handleOpenRSVP} />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Mobile Floating Bottom Bar */}
        <BottomNav onOpenRSVP={handleOpenRSVP} />

        {/* Global RSVP Modal Triggerable from Anywhere */}
        <RSVPModal isOpen={isRSVPModalOpen} onClose={handleCloseRSVP} />
      </div>
    </BrowserRouter>
  );
}

export default App;
