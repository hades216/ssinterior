import React from 'react';
import { useApp } from '../context/AppContext';
import { BUSINESS_INFO, CRAFT_METRICS, COMPANY_PROCESS } from '../data/interiorData';
import { ParallaxHero } from '../components/common/ParallaxHero';
import { ParallaxBanner } from '../components/common/ParallaxBanner';
import { Building2, Phone, Mail, ArrowRight } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { openConsultationModal, navigateTo } = useApp();

  // Architectural Materials & Detail Gallery
  const craftMaterials = [
    {
      title: "Fluted Walnut & Timber",
      tag: "JOINERY",
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Cove False Ceilings",
      tag: "LIGHTING",
      image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Waterproof SPC Planks",
      tag: "FLOORING",
      image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Acoustic Glass Partitions",
      tag: "DIVIDERS",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="w-full bg-white text-[#111111] animate-fadeIn">
      {/* 1. Parallax Hero Banner */}
      <ParallaxHero
        image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80"
        tag="SHARIF SON’S PVT (LTD) • ISLAMABAD"
        title={
          <>
            Precision Craft. <br />
            <span className="italic text-[#BCA076]">Turnkey Perfection.</span>
          </>
        }
        subtitle="Islamabad’s trusted interior architecture and turnkey execution studio."
      />

      {/* 2. Minimalist Philosophy Section with Large Image */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Large Architectural Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80"
                alt="SS Interior Craftsmanship"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right Column: Minimalist Text */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-semibold text-[#8C7654] block">
                OUR PHILOSOPHY
              </span>
              <h2 className="font-cormorant text-3xl sm:text-4xl lg:text-5xl font-normal text-[#111111] leading-tight">
                {BUSINESS_INFO.taglines.primary}
              </h2>
            </div>

            <p className="font-cormorant text-xl sm:text-2xl italic text-[#8C7654] leading-relaxed">
              "{BUSINESS_INFO.taglines.secondary}"
            </p>

            <p className="text-xs sm:text-sm text-[#666666] font-light leading-relaxed">
              We eliminate disjointed contractors. From concept sketches to on-site joinery and waterproofing, every discipline is managed in-house by our Islamabad craft team.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => navigateTo('portfolio')}
                className="px-7 py-3.5 bg-[#111111] hover:bg-[#8C7654] text-white transition-all duration-300 text-xs uppercase tracking-[0.18em] font-medium cursor-pointer shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
              >
                View Selected Works
              </button>
              <button
                onClick={() => navigateTo('contact')}
                className="px-7 py-3.5 border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white transition-all duration-300 text-xs uppercase tracking-[0.18em] font-medium cursor-pointer"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CSS Parallax Interstitial Banner */}
      <ParallaxBanner
        image="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=80"
        tag="TURNKEY ASSURANCE"
        quote={BUSINESS_INFO.taglines.secondary}
        heightClass="py-20 sm:py-28"
      />

      {/* 4. Visual Craft & Materials Gallery (4 Images) */}
      <section className="py-16 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="text-center max-w-xl mx-auto mb-10 space-y-1">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#BCA076] font-semibold block">
              MATERIAL STANDARDS
            </span>
            <h2 className="font-cormorant text-3xl sm:text-4xl font-normal">
              In-House Fabrication
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {craftMaterials.map((mat, idx) => (
              <div
                key={idx}
                className="relative aspect-[3/4] overflow-hidden group cursor-pointer bg-neutral-900"
                onClick={() => navigateTo('services')}
              >
                <img
                  src={mat.image}
                  alt={mat.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#DFC7A2] font-semibold block mb-1">
                    {mat.tag}
                  </span>
                  <h3 className="font-cormorant text-xl text-white font-normal group-hover:text-[#DFC7A2] transition-colors">
                    {mat.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Minimalist Numbers */}
      <section className="py-14 bg-white border-b border-[#E8E2D8]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {CRAFT_METRICS.map((m, idx) => (
              <div key={idx} className="space-y-1">
                <span className="font-cormorant text-4xl sm:text-5xl font-normal text-[#111111] block">
                  {m.value}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#8C7654] block">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 4-Phase Turnkey Process (Minimalist) */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 border-b border-[#E8E2D8]">
        <div className="text-center max-w-xl mx-auto mb-12 space-y-1">
          <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#8C7654] block">
            HOW WE WORK
          </span>
          <h2 className="font-cormorant text-3xl sm:text-4xl text-[#111111] font-normal">
            Turnkey Delivery Process
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPANY_PROCESS.map((p) => (
            <div
              key={p.step}
              className="p-6 border border-[#E8E2D8] bg-[#FAF9F6] space-y-2 hover:border-black transition-colors"
            >
              <span className="font-cormorant text-3xl text-[#8C7654] block">
                {p.step}
              </span>
              <h3 className="font-cormorant text-xl text-[#111111] font-medium">
                {p.title}
              </h3>
              <p className="text-xs text-[#666666] font-light leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Dual Islamabad Studios (Images + Direct Lines) */}
      <section className="py-16 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-1">
            <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#8C7654] block">
              ISLAMABAD SHOWROOMS
            </span>
            <h2 className="font-cormorant text-3xl sm:text-4xl text-[#111111] font-normal">
              Visit Our Studios
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {BUSINESS_INFO.locations.map((loc) => (
              <div
                key={loc.id}
                className="bg-white border border-[#E8E2D8] overflow-hidden group space-y-4 pb-6"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900">
                  <img
                    src={loc.image}
                    alt={loc.name}
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 text-white">
                    <span className="font-cormorant text-xl text-white">
                      {loc.name}
                    </span>
                  </div>
                </div>

                <div className="px-6 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#111111]">
                    {loc.address}
                  </p>
                  <p className="text-xs text-[#777777]">
                    {loc.landmark}
                  </p>
                  <div className="pt-2 flex items-center justify-between text-xs">
                    <a
                      href={`tel:${BUSINESS_INFO.contact.phoneClean}`}
                      className="text-black font-semibold hover:text-[#8C7654] transition-colors"
                    >
                      {loc.phone}
                    </a>
                    <button
                      onClick={() => navigateTo('contact')}
                      className="text-[11px] uppercase tracking-wider font-semibold text-[#8C7654] hover:text-black flex items-center gap-1 cursor-pointer"
                    >
                      <span>Location</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

