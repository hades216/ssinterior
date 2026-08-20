import React from 'react';

interface ParallaxBannerProps {
  image: string;
  tag?: string;
  headline?: React.ReactNode;
  quote?: string;
  heightClass?: string;
  overlayOpacity?: string;
  children?: React.ReactNode;
}

export const ParallaxBanner: React.FC<ParallaxBannerProps> = ({
  image,
  tag,
  headline,
  quote,
  heightClass = 'py-20 sm:py-28',
  overlayOpacity = 'bg-black/75',
  children,
}) => {
  return (
    <section
      className={`relative w-full overflow-hidden text-white flex items-center justify-center parallax-window ${heightClass}`}
      style={{
        backgroundImage: `url(${image})`,
      }}
    >
      {/* Dark Luxury Gradient Overlays */}
      <div className={`absolute inset-0 ${overlayOpacity}`} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60" />

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 text-center space-y-4">
        {tag && (
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] font-semibold text-[#DFC7A2] block">
            {tag}
          </span>
        )}

        {headline && (
          <h2 className="font-cormorant text-3xl sm:text-4xl lg:text-5xl text-white font-normal leading-tight">
            {headline}
          </h2>
        )}

        {quote && (
          <p className="font-cormorant text-xl sm:text-2xl lg:text-3xl italic text-[#DFC7A2] leading-relaxed max-w-2xl mx-auto">
            "{quote}"
          </p>
        )}

        {children && <div className="pt-2">{children}</div>}
      </div>
    </section>
  );
};
