import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PORTFOLIO_DATA, BUSINESS_INFO } from '../data/interiorData';
import { ProjectItem } from '../types';
import { ParallaxHero } from '../components/common/ParallaxHero';
import { ParallaxBanner } from '../components/common/ParallaxBanner';
import { BeforeAfterShowcase } from '../components/home/BeforeAfterShowcase';
import { CheckCircle2, ArrowRight } from 'lucide-react';

import imgInteriorDesign from '../assets/images/interior_design_1787243403575.jpg';
import imgFalseCeilings from '../assets/images/false_ceilings_1787243439105.jpg';
import imgWallPaneling from '../assets/images/wall_paneling_1787243454400.jpg';

export const PortfolioPage: React.FC = () => {
  const { setSelectedProjectForModal, openConsultationModal, navigateTo } = useApp();
  const [activeTabId, setActiveTabId] = useState<string>(PORTFOLIO_DATA[0]?.id || 'f7-modern-villa');

  // Curated 8 projects for the 8-cell mosaic grid matching Services page
  const portfolioGridList: ProjectItem[] = [
    PORTFOLIO_DATA[0], // The Alabaster Villa (F-7)
    PORTFOLIO_DATA[1], // Apex Horizon Executive HQ (Blue Area)
    PORTFOLIO_DATA[2], // Serenity Penthouse (DHA)
    PORTFOLIO_DATA[3], // Diplomatic Enclave Manor (E-7)
    PORTFOLIO_DATA[4], // Velvet & Stone Studio (Pakistan Town)
    PORTFOLIO_DATA[5], // Nordic Haven Duplex (Bahria Town)
    {
      id: "artisan-cafe-lounge",
      title: "Artisan Cafe & Lounge",
      category: "Commercial",
      location: "F-6 Markaz, Islamabad",
      areaSqFt: "3,800 sq.ft.",
      year: "2024",
      servicesUsed: ["Interior Design", "Partitions", "False Ceilings", "Wooden / Vinyl Floor"],
      heroImage: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
      ],
      beforeImage: "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=1200&q=80",
      afterImage: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
      description: "Atmospheric commercial dining space with acoustic ceiling slats, ambient lighting design, and industrial black glass partitions.",
      clientType: "Commercial Hospitality",
      highlights: [
        "Acoustic fluted ceiling fins dampening commercial noise",
        "Slimline black aluminum glass dividers for VIP dining spaces",
        "Commercial heavy-duty vinyl flooring with seamless transitions"
      ],
      scope: ["Hospitality Layout", "Ceiling Acoustics", "Glass Partitions", "LVT Flooring"]
    },
    {
      id: "margalla-manor-e11",
      title: "Contemporary Margalla Manor",
      category: "Residential",
      location: "Sector E-11, Islamabad",
      areaSqFt: "6,800 sq.ft.",
      year: "2023",
      servicesUsed: ["Interior Design", "False Ceilings", "Wall Paneling", "Window Blinds", "Waterproofing Solutions"],
      heroImage: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
      ],
      beforeImage: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
      afterImage: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
      description: "Full turnkey fit-out featuring designer gypsum ceilings with ambient cove profiles, vertical walnut paneling, and weather-sealed motorized roller blinds.",
      clientType: "Luxury Villa",
      highlights: [
        "Designer gypsum ceilings with concealed indirect LED cove channels",
        "Vertical fluted timber feature walls and media consoles",
        "Basement and terrace elastomeric waterproofing protection"
      ],
      scope: ["Turnkey Architecture", "Gypsum Ceilings", "Wall Paneling", "Waterproofing"]
    }
  ];

  const activeProject = portfolioGridList.find((p) => p.id === activeTabId) || portfolioGridList[0];

  return (
    <div className="w-full bg-white text-[#111111] animate-fadeIn">
      {/* 1. Parallax Hero Header */}
      <ParallaxHero
        image="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=80"
        tag="SHARIF SON’S PVT (LTD) • ISLAMABAD PORTFOLIO"
        title={
          <>
            Selected Works. <br />
            <span className="italic text-[#BCA076]">Turnkey Portfolios.</span>
          </>
        }
        subtitle="Curated residences, corporate offices, and flagship commercial spaces across Islamabad."
      />

      {/* 2. Full-Bleed 8-Project Photographic Mosaic (Zero small boxes / Edge-to-edge layout) */}
      <section className="w-full bg-[#0A0A0A] p-0 m-0 overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 w-full">
          {portfolioGridList.map((project, idx) => (
            <div
              key={project.id}
              onClick={() => setSelectedProjectForModal(project)}
              className="relative h-[360px] sm:h-[420px] lg:h-[480px] xl:h-[520px] w-full overflow-hidden group cursor-pointer bg-neutral-900"
            >
              <img
                src={project.heroImage}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                referrerPolicy="no-referrer"
                loading={idx < 4 ? "eager" : "lazy"}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity group-hover:from-black/90" />

              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7 text-white flex flex-col justify-end z-10">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] uppercase font-bold tracking-[0.22em] text-[#DFC7A2]">
                    {project.category}
                  </span>
                  <span className="text-white/40 text-[10px]">•</span>
                  <span className="text-[10px] text-white/70 tracking-wider">
                    {project.location}
                  </span>
                </div>
                <h3 className="font-cormorant text-2xl sm:text-3xl font-normal leading-snug tracking-wide text-white group-hover:text-[#DFC7A2] transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-[11.5px] sm:text-xs text-[#D8D2C9] font-light mt-1.5 leading-relaxed opacity-90 line-clamp-2">
                  {project.description}
                </p>
              </div>

              <div className="absolute inset-0 border border-white/0 group-hover:border-white/20 transition-colors pointer-events-none" />
            </div>
          ))}
        </div>
      </section>

      {/* 3. CSS Parallax Interstitial Banner */}
      <ParallaxBanner
        image={imgFalseCeilings}
        tag="MEASURED ARCHITECTURAL PRECISION"
        quote={BUSINESS_INFO.taglines.secondary}
        heightClass="py-20 sm:py-28"
      />

      {/* 4. Deep-Dive Specification Section (Full width architectural showcase) */}
      <section className="py-20 sm:py-28 bg-[#FAF9F6] border-b border-[#E8E2D8]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          {/* Section Heading */}
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <div className="flex items-center justify-center gap-2">
              <span className="w-6 h-[1.5px] bg-[#8C7654]" />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] font-semibold text-[#8C7654]">
                DETAILED CASE STUDIES
              </span>
              <span className="w-6 h-[1.5px] bg-[#8C7654]" />
            </div>
            <h2 className="font-cormorant text-3xl sm:text-4xl text-[#111111] font-normal">
              Curated Project Breakdown
            </h2>
            <p className="text-xs text-[#777777] font-light">
              Select any project below to inspect architectural scopes, finishes, and executed disciplines.
            </p>
          </div>

          {/* Minimalist Tab Selector */}
          <div className="flex items-center justify-center flex-wrap gap-2.5 mb-12 bg-[#F5F1EA] p-2 border border-[#E8E2D8] max-w-5xl mx-auto">
            {portfolioGridList.map((proj) => {
              const isActive = activeTabId === proj.id;
              return (
                <button
                  key={proj.id}
                  onClick={() => setActiveTabId(proj.id)}
                  className={`px-4 sm:px-5 py-2.5 text-xs uppercase tracking-[0.18em] font-medium transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#111111] text-[#DFC7A2] font-semibold shadow-sm'
                      : 'bg-transparent text-[#666666] hover:text-[#111111] hover:bg-white/80'
                  }`}
                >
                  {proj.title}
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
                  src={activeProject.heroImage}
                  alt={activeProject.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-103"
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
                    {activeProject.category.toUpperCase()} &bull; {activeProject.location}
                  </span>
                </div>
                <h3 className="font-cormorant text-3xl sm:text-4xl text-[#111111] font-normal leading-tight">
                  {activeProject.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[#555555] font-light leading-relaxed">
                {activeProject.description}
              </p>

              {/* Area & Details Bar */}
              <div className="grid grid-cols-2 gap-4 py-3 px-4 bg-[#FAF9F6] border border-[#E8E2D8] text-xs">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#8C7654] font-semibold block">Floor Area</span>
                  <span className="text-[#111111] font-medium">{activeProject.areaSqFt}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#8C7654] font-semibold block">Completed</span>
                  <span className="text-[#111111] font-medium">{activeProject.year}</span>
                </div>
              </div>

              {/* Key Scope Highlights */}
              <div className="space-y-2.5 pt-1 border-t border-[#F0EBE3]">
                {activeProject.highlights.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-[#333333]">
                    <CheckCircle2 className="w-4 h-4 text-[#8C7654] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setSelectedProjectForModal(activeProject)}
                  className="px-7 py-3.5 bg-[#111111] hover:bg-[#8C7654] text-white transition-all duration-300 text-xs uppercase tracking-[0.18em] font-medium cursor-pointer shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
                >
                  View Full Gallery
                </button>
                <button
                  onClick={() => openConsultationModal(activeProject.title)}
                  className="px-7 py-3.5 border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white transition-all duration-300 text-xs uppercase tracking-[0.18em] font-medium cursor-pointer"
                >
                  Inquire For Space
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Before & After Transformation Interactive Section */}
      <BeforeAfterShowcase />

      {/* 6. Bottom Action Banner with CSS Parallax */}
      <ParallaxBanner
        image={imgWallPaneling}
        tag="SHARIF SON’S PVT (LTD) • ISLAMABAD"
        headline="Ready to Transform Your Space?"
        heightClass="py-24 sm:py-32"
      >
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => navigateTo('contact')}
            className="px-8 py-3.5 bg-[#BCA076] hover:bg-[#D4B584] text-[#111111] font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            Contact Studios
          </button>
          <a
            href={`tel:${BUSINESS_INFO.contact.phoneClean}`}
            className="px-8 py-3.5 border border-white/70 text-white hover:bg-white hover:text-[#111111] font-semibold text-xs uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer"
          >
            Direct Call: {BUSINESS_INFO.contact.phone}
          </a>
        </div>
      </ParallaxBanner>
    </div>
  );
};


