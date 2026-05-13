
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Pricing from './pages/Pricing';
import Demo from './pages/Demo';
import About from './pages/About';
import Updates from './pages/Updates';
import WhatsNew from './pages/WhatsNew';
import SolutionsPage from './pages/SolutionsPage';
import MarketingExecution from './pages/solutions/MarketingExecution';
import GrowthEnablement from './pages/solutions/GrowthEnablement';
import WhatsAppSolution from './pages/solutions/WhatsAppSolution';
import FunnelsSolution from './pages/solutions/FunnelsSolution';
import Resources from './pages/Resources';
import FAQ from './pages/FAQ';
import { ExpertisePage } from './pages/ExpertisePage';
import { TitleProvider } from './context/TitleContext';
import GlobalTitleBar from './components/GlobalTitleBar';
import Admin from './pages/Admin';
import { ChatBot } from './components/ChatBot';
import { ThemeProvider } from './components/theme-provider';
import { Toaster } from './components/ui/sonner';
import { Toaster as ToasterUI } from './components/ui/toaster';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        // Fallback for elements that might not be rendered yet
        const timeoutId = setTimeout(() => {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
        return () => clearTimeout(timeoutId);
      }
    }
  }, [pathname, hash]);

  return null;
};

const AdminShortcut = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
        navigate('/admin');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  return null;
};

import ComparisonPage from './pages/ComparisonPage';
import UseCasesPage from './pages/UseCasesPage';


const RedirectToExternal: React.FC<{ url: string }> = ({ url }) => {
  useEffect(() => {
    window.location.replace(url);
  }, [url]);
  return null;
};

const AppContent: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <AdminShortcut />
      <Navbar />
      <GlobalTitleBar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/updates" element={<Updates />} />
          <Route path="/whats-new" element={<WhatsNew />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/about" element={<About />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/solutions/marketing-execution" element={<MarketingExecution />} />
        
          <Route path="/solutions/growth-enablement" element={<GrowthEnablement />} />
          <Route path="/solutions/whatsapp-api" element={<WhatsAppSolution />} />
          <Route path="/solutions/ai-funnels" element={<FunnelsSolution />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/comparison" element={<ComparisonPage />} />
          <Route path="/use-cases" element={<UseCasesPage />} />

          <Route path="/expertise" element={<ExpertisePage />} />
          <Route path="/blog" element={<RedirectToExternal url="https://blog.movaai.in" />} />
          <Route path="/blog/:slug" element={<RedirectToExternal url="https://blog.movaai.in" />} />
          <Route path="/faq" element={<FAQ />} />
        </Routes>
      </main>
      <Footer />
      <Toaster />
      <ToasterUI />
      <ChatBot />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <ThemeProvider defaultTheme="light" storageKey="Move-theme">
        <TitleProvider>
          <AppContent />
        </TitleProvider>
      </ThemeProvider>
    </Router>
  );
};

export default App;






