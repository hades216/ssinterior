import React, { useState, useEffect, useRef } from 'react';

interface ParallaxHeroProps {
  image: string;
  tag?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  heightClass?: string;
  align?: 'left' | 'center';
  children?: React.ReactNode;
}

export const ParallaxHero: React.FC<ParallaxHeroProps> = ({
  image,
  tag,
  title,
  subtitle,
  heightClass = 'h-[60vh] min-h-[460px] max-h-[660px]',
  align = 'left',
  children,
}) => {
  const [scrollY, setScrollY] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            // Only update when visible
            if (rect.bottom > 0 && rect.top < window.innerHeight) {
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

  // Parallax translation calculation
  const parallaxOffset = scrollY * 0.35;

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden bg-[#111111] flex items-center ${heightClass}`}
    >
      {/* Parallax Background Image */}
      <div
        className="absolute inset-0 w-full h-[125%] -top-[12%] bg-cover bg-center transition-transform duration-75 ease-out will-change-transform"
        style={{
          backgroundImage: `url(${image})`,
          transform: `translate3d(0, ${parallaxOffset}px, 0) scale(1.05)`,
        }}
      />

      {/* Cinematic Luxury Dark Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 w-full pt-28 sm:pt-32 pb-14">
        <div
          className={`max-w-2xl space-y-3 ${
            align === 'center' ? 'mx-auto text-center' : 'text-left'
          }`}
        >
          {tag && (
            <div className="text-[#DFC7A2] text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-semibold animate-fade-in-up">
              {tag}
            </div>
          )}

          <div className="font-cormorant text-3xl sm:text-5xl lg:text-6xl text-white font-normal leading-[1.1] tracking-tight animate-fade-in-up-delay-1">
            {title}
          </div>

          {subtitle && (
            <p className="text-xs sm:text-sm text-[#D5CCC0] font-light max-w-xl leading-relaxed animate-fade-in-up-delay-2">
              {subtitle}
            </p>
          )}

          {children && <div className="pt-4 animate-fade-in-up-delay-3">{children}</div>}
        </div>
      </div>
    </div>
  );
};
