import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { HERO_SLIDES } from '../../data/interiorData';
import { ArrowRight, Sparkles } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { navigateTo } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  // Automatic slideshow cycle
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(interval);
  }, []);

  // Parallax scroll listener
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (heroRef.current) {
            const rect = heroRef.current.getBoundingClientRect();
            if (rect.bottom > 0) {
              setScrollY(window.scrollY);
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const parallaxOffset = scrollY * 0.35;

  return (
    <section
      ref={heroRef}
      className="relative w-full h-[88vh] min-h-[580px] max-h-[900px] overflow-hidden bg-[#111111] flex items-center"
    >
      {/* Background Images with Parallax & Cinematic Zoom */}
      {HERO_SLIDES.map((item, index) => {
        const isActive = index === currentSlide;
        return (
          <div
            key={item.id}
            className={`absolute inset-0 w-full h-[120%] -top-[10%] transition-opacity duration-1000 ease-in-out will-change-transform ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
            style={{
              transform: `translate3d(0, ${parallaxOffset}px, 0)`,
            }}
          >
            <div
              className={`w-full h-full bg-cover bg-center transition-transform duration-[7500ms] ease-out ${
                isActive ? 'scale-105' : 'scale-100'
              }`}
              style={{ backgroundImage: `url(${item.image})` }}
            />

            {/* Subtle Luxury Gradient Overlays for High Legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
          </div>
        );
      })}

      {/* Hero Content Box (Left-Aligned per Reference Design) */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 w-full pt-28 sm:pt-32 lg:pt-36 pb-16">
        <div key={currentSlide} className="max-w-2xl space-y-4">
          {/* Eyebrow Label */}
          <div className="flex items-center gap-2.5 animate-fade-in-up">
            <span className="w-6 h-[1.5px] bg-[#BCA076]" />
            <span className="text-[#DFC7A2] text-[11px] uppercase tracking-[0.28em] font-semibold">
              SHARIF SON’S PVT (LTD) &nbsp;•&nbsp; ISLAMABAD
            </span>
          </div>

          {/* Main Heading Text with Subtle Synchronized Fade-in-up */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl text-white font-cormorant font-normal leading-[1.08] tracking-tight animate-fade-in-up-delay-1">
            Designing Spaces, <br />
            <span className="italic text-[#DFC7A2] font-normal">Defining Lifestyles</span>
          </h1>

          {/* Subtext Paragraph */}
          <p className="text-sm sm:text-base text-[#D8CFBF] font-light max-w-xl leading-relaxed pt-1 animate-fade-in-up-delay-2">
            Interior design and turnkey execution for homes, offices and retail spaces — delivered with quality, trust and commitment.
          </p>

          {/* Call-to-Action Buttons */}
          <div className="pt-6 flex flex-wrap items-center gap-4 animate-fade-in-up-delay-3">
            <button
              id="hero-explore-work-btn"
              onClick={() => navigateTo('portfolio')}
              className="group relative overflow-hidden px-8 py-4 bg-gradient-to-r from-[#DFC7A2] via-[#EADBCA] to-[#C9AB80] hover:from-[#EADBCA] hover:to-[#DFC7A2] text-[#0F0F0F] font-bold text-xs uppercase tracking-[0.24em] flex items-center gap-3 cursor-pointer shadow-[0_10px_30px_rgba(223,199,162,0.35)] hover:shadow-[0_14px_38px_rgba(223,199,162,0.55)] hover:-translate-y-1 active:translate-y-0 transition-all duration-300 border border-[#FFF6E9]/40"
            >
              {/* Subtle metallic sweep shimmer effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 ease-out pointer-events-none" />
              
              <span className="relative z-10 font-bold drop-shadow-xs">EXPLORE OUR WORK</span>
              <div className="relative z-10 w-5 h-5 rounded-full bg-[#111111]/10 flex items-center justify-center group-hover:bg-[#111111] group-hover:text-white transition-colors duration-300">
                <ArrowRight className="w-3 h-3 text-[#111111] group-hover:text-white transition-transform duration-300 group-hover:translate-x-0.5" />
              </div>
            </button>

            <button
              id="hero-contact-us-btn"
              onClick={() => navigateTo('contact')}
              className="group relative overflow-hidden px-8 py-4 bg-black/45 hover:bg-black/70 backdrop-blur-md border border-white/40 hover:border-[#DFC7A2] text-white hover:text-[#DFC7A2] font-semibold text-xs uppercase tracking-[0.24em] cursor-pointer shadow-[0_8px_25px_rgba(0,0,0,0.35)] hover:shadow-[0_10px_30px_rgba(223,199,162,0.25)] hover:-translate-y-1 active:translate-y-0 transition-all duration-300 flex items-center gap-2.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#DFC7A2]/60 group-hover:bg-[#DFC7A2] transition-colors" />
              <span>CONTACT US</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Center Slide Line Indicators */}
      <div className="absolute bottom-8 inset-x-0 z-30 flex items-center justify-center gap-3">
        {HERO_SLIDES.slice(0, 3).map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-[2.5px] transition-all duration-300 cursor-pointer ${
              idx === currentSlide ? 'w-14 bg-[#DFC7A2]' : 'w-10 bg-white/30 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
};
