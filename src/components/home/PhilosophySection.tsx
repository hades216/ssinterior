import React from 'react';
import { useApp } from '../../context/AppContext';
import { BUSINESS_INFO } from '../../data/interiorData';
import { ArrowRight } from 'lucide-react';

export const PhilosophySection: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <section className="py-16 sm:py-24 bg-white text-[#111111] border-b border-[#E8E2D8]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Large Architectural Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
                alt="SS Interior Luxury Living Room Architecture"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right Column: Minimalist Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-semibold text-[#8C7654] block">
                THE SS INTERIOR CREED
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

            <div className="pt-2 flex items-center gap-4">
              <button
                onClick={() => navigateTo('about')}
                className="px-6 py-3 bg-[#111111] text-white hover:bg-[#8C7654] transition-colors text-xs uppercase tracking-[0.16em] font-medium flex items-center gap-2 cursor-pointer"
              >
                <span>About Us</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => navigateTo('contact')}
                className="px-6 py-3 border border-black text-black hover:bg-black hover:text-white transition-colors text-xs uppercase tracking-[0.16em] font-medium cursor-pointer"
              >
                Direct Lines
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
