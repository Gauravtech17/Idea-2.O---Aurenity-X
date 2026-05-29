import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import PersonalBanking from './pages/PersonalBanking';
import Loans from './pages/Loans';
import DigitalBanking from './pages/DigitalBanking';
import About from './pages/About';
import Contact from './pages/Contact';
import Dashboard from './pages/Dashboard';
import Calculators from './pages/Calculators';
import Security from './pages/Security';

// Helper component to scroll to top on navigation
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-bankGray text-darkText selection:bg-unionBlue/10 selection:text-unionBlue">
        <ScrollToTop />
        <Navbar />
        
        {/* Main Content Area */}
        <main className="flex-1 w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/personal-banking" element={<PersonalBanking />} />
            <Route path="/loans" element={<Loans />} />
            <Route path="/digital-banking" element={<DigitalBanking />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/calculators" element={<Calculators />} />
            <Route path="/security" element={<Security />} />
            
            {/* Catch-all redirect to Home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
