import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { BUSINESS_INFO } from '../../data/interiorData';
import { PageRoute } from '../../types';
import { BrandLogo } from '../common/BrandLogo';
import {
  Phone,
  Menu,
  X,
  ArrowRight,
  Mail,
  MapPin
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { currentPage, navigateTo } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const navLinks: { num: string; label: string; page: PageRoute }[] = [
    { num: '01', label: 'HOME', page: 'home' },
    { num: '02', label: 'ABOUT US', page: 'about' },
    { num: '03', label: 'SERVICES', page: 'services' },
    { num: '04', label: 'PORTFOLIO', page: 'portfolio' },
    { num: '05', label: 'CONTACT', page: 'contact' },
  ];

  const handleNavClick = (page: PageRoute) => {
    navigateTo(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#071526]/90 backdrop-blur-md border-b border-white/15 py-3 shadow-xl'
            : 'bg-gradient-to-b from-black/75 via-black/35 to-transparent border-b border-white/20 py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo - Official 3D SS Emblem & Wordmark */}
          <div
            id="brand-logo-nav"
            onClick={() => handleNavClick('home')}
            className="cursor-pointer group select-none transition-transform duration-200 hover:opacity-95"
          >
            <BrandLogo variant="transparent" layout="horizontal" />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = currentPage === link.page;
              return (
                <button
                  key={link.page}
                  id={`nav-link-${link.page}`}
                  onClick={() => handleNavClick(link.page)}
                  className={`text-[11px] uppercase tracking-[0.22em] transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'border border-white/90 bg-white/15 backdrop-blur-xs px-3 py-1.5 text-white font-bold shadow-xs'
                      : 'text-white/80 hover:text-white font-medium py-1.5 px-2 hover:bg-white/5 rounded-xs'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right Action: Direct Phone Call Button */}
          <div className="hidden lg:flex items-center">
            <a
              id="nav-phone-direct-btn"
              href={`tel:${BUSINESS_INFO.contact.phoneClean}`}
              className="group relative overflow-hidden px-5 py-2.5 bg-black/40 hover:bg-black/70 backdrop-blur-md border border-white/40 hover:border-[#DFC7A2] text-white hover:text-white transition-all duration-300 text-xs uppercase tracking-[0.2em] font-medium flex items-center gap-2.5 shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_6px_25px_rgba(223,199,162,0.3)] hover:-translate-y-0.5 active:translate-y-0"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#DFC7A2] animate-pulse group-hover:scale-125 transition-transform" />
              <Phone className="w-3.5 h-3.5 text-[#DFC7A2] group-hover:rotate-12 transition-transform duration-300" />
              <span className="group-hover:text-[#DFC7A2] transition-colors">{BUSINESS_INFO.contact.phone}</span>
            </a>
          </div>

          {/* Mobile Action Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={`tel:${BUSINESS_INFO.contact.phoneClean}`}
              className="p-2 border border-white/60 bg-black/30 backdrop-blur-xs text-white text-xs flex items-center justify-center hover:bg-white/20 transition-colors"
              aria-label="Direct Phone Line"
            >
              <Phone className="w-4 h-4 text-[#DFC7A2]" />
            </a>
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 text-white bg-black/30 backdrop-blur-xs border border-white/40 hover:bg-white/20 transition-colors cursor-pointer flex items-center justify-center"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Refined Smooth Slide-In Mobile Navigation Drawer & Transparent Overlay */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-visibility duration-300 ${
          isMobileMenuOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible delay-300'
        }`}
      >
        {/* Transparent Frosted Glass Backdrop */}
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className={`absolute inset-0 bg-black/55 backdrop-blur-sm transition-opacity duration-300 ${
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        />

        {/* Slide-In Glassmorphic Drawer */}
        <div
          className={`absolute top-0 right-0 bottom-0 w-full max-w-[330px] sm:max-w-[360px] bg-[#071628]/90 backdrop-blur-2xl border-l border-white/20 text-white shadow-2xl flex flex-col justify-between p-6 sm:p-7 transform transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Top Row: Compact Brand & Close Button */}
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-white/15">
              <div
                onClick={() => handleNavClick('home')}
                className="cursor-pointer select-none"
              >
                <BrandLogo variant="transparent" layout="horizontal" showTagline={false} />
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-white/80 hover:text-white border border-white/30 hover:border-white/60 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Menu List */}
            <nav className="flex flex-col space-y-1.5 pt-6">
              {navLinks.map((link) => {
                const isActive = currentPage === link.page;
                return (
                  <button
                    key={link.page}
                    onClick={() => handleNavClick(link.page)}
                    className={`group flex items-center justify-between px-3.5 py-3 text-left transition-all duration-200 border-l-2 cursor-pointer ${
                      isActive
                        ? 'border-[#DFC7A2] bg-white/15 text-white font-bold backdrop-blur-xs'
                        : 'border-transparent text-white/75 hover:text-white hover:bg-white/5 hover:border-white/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[9px] font-mono tracking-widest text-[#DFC7A2] opacity-80">
                        {link.num}
                      </span>
                      <span className="text-xs uppercase tracking-[0.22em]">
                        {link.label}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isActive
                          ? 'text-[#DFC7A2] translate-x-0'
                          : 'text-white/40 group-hover:text-white group-hover:translate-x-0.5'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Drawer Bottom Actions & Studio Credentials */}
          <div className="pt-6 border-t border-white/15 space-y-3.5">
            {/* Quick Call Button */}
            <a
              href={`tel:${BUSINESS_INFO.contact.phoneClean}`}
              className="w-full py-3 bg-[#DFC7A2] text-[#0A2540] hover:bg-[#F2E0C4] transition-colors font-bold text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call: {BUSINESS_INFO.contact.phone}</span>
            </a>

            {/* Direct Email */}
            <a
              href={`mailto:${BUSINESS_INFO.contact.email}`}
              className="w-full py-2.5 border border-white/25 hover:border-white/60 text-white/90 hover:text-white text-[11px] uppercase tracking-[0.14em] flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#DFC7A2]" />
              <span className="lowercase">{BUSINESS_INFO.contact.email}</span>
            </a>

            {/* Studio Location Note */}
            <div className="pt-1 flex items-start gap-1.5 text-[9.5px] uppercase tracking-wider text-[#A3B2C3] leading-relaxed">
              <MapPin className="w-3 h-3 text-[#DFC7A2] shrink-0 mt-0.5" />
              <span>Blue Area &amp; Pakistan Town Studios, Islamabad</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
