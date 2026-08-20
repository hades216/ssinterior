import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SERVICES_DATA, BUSINESS_INFO } from '../data/interiorData';
import { ParallaxHero } from '../components/common/ParallaxHero';
import { ParallaxBanner } from '../components/common/ParallaxBanner';
import { CheckCircle2 } from 'lucide-react';

import imgInteriorDesign from '../assets/images/interior_design_1787243403575.jpg';
import imgWindowBlinds from '../assets/images/window_blinds_1787243423205.jpg';
import imgFalseCeilings from '../assets/images/false_ceilings_1787243439105.jpg';
import imgWallPaneling from '../assets/images/wall_paneling_1787243454400.jpg';
import imgWoodenFlooring from '../assets/images/wooden_flooring_1787243472002.jpg';
import imgGlassPartitions from '../assets/images/glass_partitions_1787243489521.jpg';
import imgPaintWork from '../assets/images/paint_work_1787243505163.jpg';
import imgWaterproofing from '../assets/images/waterproofing_1787243518923.jpg';

export const ServicesPage: React.FC = () => {
  const { setSelectedServiceForModal, navigateTo } = useApp();
  const [activeTabId, setActiveTabId] = useState<string>('interior-design');

  const activeService = SERVICES_DATA.find((s) => s.id === activeTabId) || SERVICES_DATA[0];

  const servicesGridList = [
    {
      id: "interior-design",
      name: "Interior Design",
      sub: "Bespoke spatial planning and luxury styling.",
      image: imgInteriorDesign,
    },
    {
      id: "window-blinds",
      name: "Window Blinds",
      sub: "Motorized roller, zebra, and wooden louvers.",
      image: imgWindowBlinds,
    },
    {
      id: "false-ceilings",
      name: "False Ceilings",
      sub: "Gypsum and POP ceilings with layered cove lighting.",
      image: imgFalseCeilings,
    },
    {
      id: "wall-paneling",
      name: "Wall Paneling",
      sub: "Acoustic timber slats, fluted wood, and moldings.",
      image: imgWallPaneling,
    },
    {
      id: "wooden-vinyl-floor",
      name: "Wooden / Vinyl Flooring",
      sub: "Waterproof SPC planks and parquet hardwood.",
      image: imgWoodenFlooring,
    },
    {
      id: "partitions",
      name: "Partitions",
      sub: "Acoustic frameless glass and metal room dividers.",
      image: imgGlassPartitions,
    },
    {
      id: "paint-work",
      name: "Paint Work",
      sub: "Venetian plaster, micro-cement, and silk emulsions.",
      image: imgPaintWork,
    },
    {
      id: "waterproofing-solutions",
      name: "Waterproofing Solutions",
      sub: "Advanced roof membranes and moisture barriers.",
      image: imgWaterproofing,
    },
  ];

  return (
    <div className="w-full bg-white text-[#111111] animate-fadeIn">
      {/* 1. Parallax Hero Header */}
      <ParallaxHero
        image={imgInteriorDesign}
        tag="SHARIF SON’S PVT (LTD) • 8 IN-HOUSE DISCIPLINES"
        title={
          <>
            Specialized Craft. <br />
            <span className="italic text-[#BCA076]">Turnkey Solutions.</span>
          </>
        }
        subtitle="From architectural concepts to joinery, ceilings, flooring and waterproofing."
      />

      {/* 2. Full-Bleed 8-Service Photographic Mosaic (Zero small boxes / Edge-to-edge layout) */}
      <section className="w-full bg-[#0A0A0A] p-0 m-0 overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 w-full">
          {servicesGridList.map((service, idx) => (
            <div
              key={service.id}
              onClick={() => {
                const fullService = SERVICES_DATA.find((s) => s.id === service.id) || SERVICES_DATA[0];
                setSelectedServiceForModal(fullService);
              }}
              className="relative h-[360px] sm:h-[420px] lg:h-[480px] xl:h-[520px] w-full overflow-hidden group cursor-pointer bg-neutral-900"
            >
              <img
                src={service.image}
                alt={service.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                referrerPolicy="no-referrer"
                loading={idx < 4 ? "eager" : "lazy"}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity group-hover:from-black/90" />

              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7 text-white flex flex-col justify-end z-10">
                <h3 className="font-cormorant text-2xl sm:text-3xl font-normal leading-snug tracking-wide text-white group-hover:text-[#DFC7A2] transition-colors duration-200">
                  {service.name}
                </h3>
                {service.sub && (
                  <p className="text-[11.5px] sm:text-xs text-[#D8D2C9] font-light mt-1.5 leading-relaxed opacity-90 line-clamp-2">
                    {service.sub}
                  </p>
                )}
              </div>

              <div className="absolute inset-0 border border-white/0 group-hover:border-white/20 transition-colors pointer-events-none" />
            </div>
          ))}
        </div>
      </section>

      {/* 3. CSS Parallax Interstitial Banner */}
      <ParallaxBanner
        image={imgFalseCeilings}
        tag="INTEGRATED CRAFTSMANSHIP"
        quote={BUSINESS_INFO.taglines.secondary}
        heightClass="py-20 sm:py-28"
      />

      {/* 4. Deep-Dive Specification Section (Full width architectural showcase) */}
      <section className="py-20 sm:py-28 bg-[#FAF9F6] border-b border-[#E8E2D8]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          {/* Section Heading */}
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-semibold text-[#8C7654] block">
              DETAILED SPECIFICATIONS
            </span>
            <h2 className="font-cormorant text-3xl sm:text-4xl text-[#111111] font-normal">
              In-House Discipline Breakdown
            </h2>
            <p className="text-xs text-[#777777] font-light">
              Select any discipline below to view technical execution details and project scopes.
            </p>
          </div>

          {/* Minimalist Tab Selector */}
          <div className="flex items-center justify-center flex-wrap gap-2.5 mb-12 bg-[#F5F1EA] p-2 border border-[#E8E2D8] max-w-5xl mx-auto">
            {SERVICES_DATA.map((srv) => {
              const isActive = activeTabId === srv.id;
              return (
                <button
                  key={srv.id}
                  onClick={() => setActiveTabId(srv.id)}
                  className={`px-4 sm:px-5 py-2.5 text-xs uppercase tracking-[0.18em] font-medium transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#111111] text-[#DFC7A2] font-semibold shadow-sm'
                      : 'bg-transparent text-[#666666] hover:text-[#111111] hover:bg-white/80'
                  }`}
                >
                  {srv.name}
                </button>
              );
            })}
          </div>

          {/* Large Architectural Split Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center bg-white border border-[#E0D8CE] p-8 sm:p-12 shadow-sm">
            {/* Image (7 cols) */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-900 shadow-xs">
                <img
                  src={
                    activeService.id === 'interior-design'
                      ? imgInteriorDesign
                      : activeService.id === 'window-blinds'
                      ? imgWindowBlinds
                      : activeService.id === 'false-ceilings'
                      ? imgFalseCeilings
                      : activeService.id === 'wall-paneling'
                      ? imgWallPaneling
                      : activeService.id === 'wooden-vinyl-floor'
                      ? imgWoodenFlooring
                      : activeService.id === 'partitions'
                      ? imgGlassPartitions
                      : activeService.id === 'paint-work'
                      ? imgPaintWork
                      : imgWaterproofing
                  }
                  alt={activeService.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Info (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-[1.5px] bg-[#8C7654]" />
                  <span className="text-[10px] uppercase tracking-[0.28em] font-semibold text-[#8C7654]">
                    TECHNICAL SCOPE
                  </span>
                </div>
                <h3 className="font-cormorant text-3xl sm:text-4xl text-[#111111] font-normal leading-tight">
                  {activeService.name}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[#555555] font-light leading-relaxed">
                {activeService.shortDesc}
              </p>

              {/* Key inclusions */}
              <div className="space-y-2.5 pt-2 border-t border-[#F0EBE3]">
                {activeService.keyFeatures.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-[#333333]">
                    <CheckCircle2 className="w-4 h-4 text-[#8C7654] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setSelectedServiceForModal(activeService)}
                  className="px-7 py-3.5 bg-[#111111] hover:bg-[#8C7654] text-white transition-all duration-300 text-xs uppercase tracking-[0.18em] font-medium cursor-pointer shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
                >
                  View Full Specs
                </button>
                <button
                  onClick={() => navigateTo('contact')}
                  className="px-7 py-3.5 border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white transition-all duration-300 text-xs uppercase tracking-[0.18em] font-medium cursor-pointer"
                >
                  Request Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bottom Action Banner with CSS Parallax */}
      <ParallaxBanner
        image={imgWallPaneling}
        tag="SHARIF SON’S PVT (LTD) • ISLAMABAD"
        headline="Ready to Begin Your Fit-Out?"
        heightClass="py-24 sm:py-28"
      >
        <div className="pt-4">
          <button
            onClick={() => navigateTo('contact')}
            className="px-8 py-3.5 bg-[#BCA076] hover:bg-[#D4B584] text-[#111111] font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            Contact Our Team
          </button>
        </div>
      </ParallaxBanner>
    </div>
  );
};
