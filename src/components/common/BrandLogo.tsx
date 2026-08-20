import React, { useState } from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark' | 'transparent';
  layout?: 'horizontal' | 'stacked';
  className?: string;
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);
  const isLight = variant === 'light';
  const isTransparent = variant === 'transparent';

  // Text color based on header mode
  const titleColor = isTransparent || isLight ? 'text-white' : 'text-[#082142]';
  const subColor = isTransparent || isLight ? 'text-white/75' : 'text-[#5D6D7E]';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Brand Monogram Emblem */}
      <div className="shrink-0">
        {!imgError ? (
          <img
            src="/logo.png"
            onError={(e) => {
              const target = e.currentTarget;
              if (target.src.endsWith('/logo.png')) {
                target.src = '/logoss.png';
              } else {
                setImgError(true);
              }
            }}
            alt="SHARIF SON’S"
            className="h-10 sm:h-11 w-auto max-w-[48px] object-contain drop-shadow-xs"
          />
        ) : (
          <img
            src="/logo.svg"
            alt="SHARIF SON’S"
            className="h-10 sm:h-11 w-auto max-w-[48px] object-contain drop-shadow-xs"
          />
        )}
      </div>

      {/* Brand Title & Legal Name matching Reference Header */}
      <div className="flex flex-col justify-center text-left">
        <span className={`font-serif font-bold text-base sm:text-lg tracking-wide leading-tight ${titleColor}`}>
          SS Interior
        </span>
        <span className={`text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.22em] font-semibold leading-tight mt-0.5 ${subColor}`}>
          SHARIF SON’S PVT (LTD)
        </span>
      </div>
    </div>
  );
};
