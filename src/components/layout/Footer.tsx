import React from 'react';
import { useApp } from '../../context/AppContext';
import { BUSINESS_INFO, SERVICES_DATA } from '../../data/interiorData';
import { PageRoute } from '../../types';
import { BrandLogo } from '../common/BrandLogo';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo, setSelectedServiceForModal, openConsultationModal } = useApp();

  return (
    <footer className="relative bg-[#0D0D0D] text-[#E5DDD0] border-t border-[#262626] overflow-hidden">
      {/* 1. Parallax Architectural Background Layer with Sleek Gradient Scrim */}
      <div
        className="absolute inset-0 w-full h-full parallax-fixed opacity-20 pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80')`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
      />
      {/* Dark Luxury Radial & Linear Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0D0D0D]/95 to-[#050505] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#BCA076]/10 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-16 pb-12">
        {/* Top Pre-Footer Callout Bar */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between pb-12 mb-12 border-b border-white/10 gap-6">
          <div className="space-y-1.5 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="w-6 h-[1.5px] bg-[#BCA076]" />
              <span className="text-[10px] uppercase font-bold tracking-[0.28em] text-[#DFC7A2]">
                ISLAMABAD TURNKEY STUDIO
              </span>
            </div>
            <h3 className="font-cormorant text-2xl sm:text-3xl text-white font-normal">
              Transform your space with <span className="italic text-[#DFC7A2]">Sharif Son’s</span> expertise.
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => openConsultationModal()}
              className="px-6 py-3 bg-[#BCA076] hover:bg-[#D4B584] text-[#111111] font-bold text-xs uppercase tracking-[0.18em] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer"
            >
              <span>Book Studio Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <a
              href={`tel:${BUSINESS_INFO.contact.phoneClean}`}
              className="px-6 py-3 border border-white/30 hover:border-white text-white hover:bg-white hover:text-black font-semibold text-xs uppercase tracking-[0.18em] transition-all duration-300 cursor-pointer"
            >
              Direct: {BUSINESS_INFO.contact.phone}
            </a>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Col 1: Brand & Taglines (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div
              onClick={() => navigateTo('home')}
              className="cursor-pointer inline-block group"
            >
              <BrandLogo variant="light" />
            </div>

            <div className="space-y-1.5 pt-1">
              <p className="text-xs uppercase tracking-[0.22em] font-semibold text-[#DFC7A2]">
                {BUSINESS_INFO.taglines.primary}
              </p>
              <p className="font-cormorant text-xl italic text-[#CCCCCC] font-normal leading-relaxed">
                "{BUSINESS_INFO.taglines.secondary}"
              </p>
            </div>

            <p className="text-xs text-[#888888] font-light leading-relaxed max-w-sm">
              {BUSINESS_INFO.legalName} • Turnkey interior architecture, millwork &amp; fit-out specialists in Islamabad.
            </p>
          </div>

          {/* Col 2: 8 Specialized Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3.5">
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#DFC7A2] block">
              OUR DISCIPLINES
            </span>
            <ul className="space-y-2 text-xs text-[#999999]">
              {SERVICES_DATA.map((srv) => (
                <li key={srv.id}>
                  <button
                    onClick={() => setSelectedServiceForModal(srv)}
                    className="hover:text-white hover:translate-x-1 transition-all duration-200 cursor-pointer text-left font-light flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#BCA076]/40 group-hover:bg-[#BCA076] transition-colors" />
                    <span>{srv.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-3.5">
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#DFC7A2] block">
              NAVIGATION
            </span>
            <ul className="space-y-2.5 text-xs text-[#999999] font-light">
              {(['home', 'about', 'services', 'portfolio', 'contact'] as PageRoute[]).map((page) => (
                <li key={page}>
                  <button
                    onClick={() => navigateTo(page)}
                    className="hover:text-white uppercase tracking-[0.18em] transition-colors cursor-pointer text-left flex items-center gap-1.5 group"
                  >
                    <span className="text-[9px] text-[#BCA076] opacity-60 group-hover:opacity-100">›</span>
                    <span>{page === 'about' ? 'About Us' : page === 'contact' ? 'Contact Us' : page}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Islamabad Offices & Direct Phone (3 cols) */}
          <div className="lg:col-span-3 space-y-3.5">
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#DFC7A2] block">
              DIRECT LINES &amp; STUDIOS
            </span>

            <div className="space-y-3.5 text-xs text-[#AAAAAA]">
              <div className="p-3 bg-white/[0.03] border border-white/10 space-y-2">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#DFC7A2]" />
                  <a
                    href={`tel:${BUSINESS_INFO.contact.phoneClean}`}
                    className="hover:text-white font-medium text-white transition-colors"
                  >
                    {BUSINESS_INFO.contact.phone}
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#DFC7A2]" />
                  <a
                    href={`mailto:${BUSINESS_INFO.contact.email}`}
                    className="hover:text-white transition-colors text-[11.5px]"
                  >
                    {BUSINESS_INFO.contact.email}
                  </a>
                </div>
              </div>

              <div className="space-y-2 text-[11px] text-[#888888]">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#DFC7A2] shrink-0 mt-0.5" />
                  <span>Fazal E Haq Road, Blue Area, Islamabad</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#DFC7A2] shrink-0 mt-0.5" />
                  <span>Islam Ghar Plaza, Pakistan Town, Islamabad</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#666666] gap-4">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.legalName}. All rights reserved.
          </p>

          <p className="text-[11px] text-[#666666] flex items-center gap-2">
            <span>Islamabad, Pakistan</span>
            <span>•</span>
            <span className="text-[#999999]">{BUSINESS_INFO.taglines.primary}</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

