import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { PhilosophySection } from '../components/home/PhilosophySection';
import { FeaturedServices } from '../components/home/FeaturedServices';
import { BeforeAfterShowcase } from '../components/home/BeforeAfterShowcase';
import { FeaturedPortfolio } from '../components/home/FeaturedPortfolio';
import { IslamabadShowrooms } from '../components/home/IslamabadShowrooms';
import { ParallaxBanner } from '../components/common/ParallaxBanner';
import { useApp } from '../context/AppContext';
import { BUSINESS_INFO } from '../data/interiorData';

export const HomePage: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <div className="w-full bg-white">
      {/* 1. Full-Screen Parallax Hero */}
      <HeroSection />

      {/* 2. Brand Philosophy & Creed */}
      <PhilosophySection />

      {/* 3. CSS Parallax Interstitial Banner */}
      <ParallaxBanner
        image="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=80"
        tag="SHARIF SON’S PVT (LTD)"
        quote={BUSINESS_INFO.taglines.secondary}
        heightClass="py-24 sm:py-32"
      />

      {/* 4. 8 Specialized In-House Services Photographic Grid */}
      <FeaturedServices />

      {/* 5. Interactive Before & After Transformation Slider */}
      <BeforeAfterShowcase />

      {/* 6. Curated Islamabad Works & Residences Gallery */}
      <FeaturedPortfolio />

      {/* 7. Dual Islamabad Studios (Blue Area & Pakistan Town) */}
      <IslamabadShowrooms />

      {/* 8. Minimalist Bottom Action Banner with CSS Parallax Background */}
      <ParallaxBanner
        image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80"
        tag="ISLAMABAD • TURNKEY EXECUTION"
        headline={BUSINESS_INFO.taglines.primary}
        heightClass="py-24 sm:py-32"
      >
        <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => navigateTo('contact')}
            className="px-8 py-3.5 bg-[#BCA076] text-[#111111] hover:bg-[#D4B584] transition-all font-bold text-xs uppercase tracking-[0.16em] cursor-pointer"
          >
            Consult In-Person
          </button>
          <button
            onClick={() => navigateTo('portfolio')}
            className="px-8 py-3.5 border border-white/60 text-white hover:bg-white hover:text-[#111111] transition-all font-bold text-xs uppercase tracking-[0.16em] cursor-pointer"
          >
            Explore Portfolio
          </button>
        </div>
      </ParallaxBanner>
    </div>
  );
};

