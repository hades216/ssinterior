/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ContactPage } from './pages/ContactPage';
import { ProjectDetailModal } from './components/modals/ProjectDetailModal';
import { ServiceDetailModal } from './components/modals/ServiceDetailModal';
import { QuickConsultationModal } from './components/modals/QuickConsultationModal';
import { ToastContainer } from './components/common/ToastContainer';
import { BUSINESS_INFO } from './data/interiorData';
import { MessageCircle } from 'lucide-react';

const AppContent: React.FC = () => {
  const { currentPage } = useApp();

  // Scroll to top on page transition
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'services':
        return <ServicesPage />;
      case 'portfolio':
        return <PortfolioPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111111] font-sans flex flex-col selection:bg-[#C5A880] selection:text-white">
      {/* Global Sticky Luxury Header */}
      <Navbar />

      {/* Main Dynamic View with route fade */}
      <main className="flex-1 w-full relative">
        {renderCurrentPage()}
      </main>

      {/* Global Luxury Footer */}
      <Footer />

      {/* Floating Direct WhatsApp Support */}
      <div className="fixed bottom-6 right-6 z-40">
        <a
          id="floating-whatsapp-btn"
          href={`https://wa.me/${BUSINESS_INFO.contact.whatsappClean}?text=Hello%20SS%20Interior%20team,%20I%20would%20like%20to%20inquire%20about%20interior%20services.`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 hover:bg-[#20bd5a] transition-all cursor-pointer"
          aria-label="Direct WhatsApp Chat"
          title="Direct WhatsApp Helpline"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
      </div>

      {/* Global Modals & Lightboxes */}
      <ProjectDetailModal />
      <ServiceDetailModal />
      <QuickConsultationModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
