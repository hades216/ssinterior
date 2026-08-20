import React from 'react';
import { useApp } from '../../context/AppContext';
import { BUSINESS_INFO } from '../../data/interiorData';
import { ArrowRight, Phone, MapPin } from 'lucide-react';

export const IslamabadShowrooms: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <section className="py-20 sm:py-28 bg-[#FAF9F6] text-[#111111] border-b border-[#E8E2D8]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#E0D8CE] pb-6 mb-12 gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-5 h-[1.5px] bg-[#8C7654]" />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] font-semibold text-[#8C7654]">
                PHYSICAL LOCATIONS
              </span>
            </div>
            <h2 className="font-cormorant text-3xl sm:text-4xl lg:text-5xl text-[#111111] font-normal">
              Islamabad Showrooms
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#666666] font-light max-w-xs leading-relaxed">
            Visit our physical display galleries in Blue Area and Pakistan Town.
          </p>
        </div>

        {/* 2 Large Architectural Showroom Displays */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {BUSINESS_INFO.locations.map((branch) => (
            <div
              key={branch.id}
              className="space-y-4 group"
            >
              {/* Branch Hero Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-900 shadow-sm">
                <img
                  src={branch.image}
                  alt={branch.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <h3 className="font-cormorant text-2xl sm:text-3xl text-white font-normal leading-tight">
                    {branch.name}
                  </h3>
                </div>
              </div>

              {/* Details Line */}
              <div className="space-y-2 pt-1">
                <div className="flex items-start gap-2 text-xs font-semibold uppercase tracking-wider text-[#111111]">
                  <MapPin className="w-4 h-4 text-[#8C7654] shrink-0 mt-0.5" />
                  <span>{branch.address}</span>
                </div>
                <p className="text-xs text-[#777777] font-light pl-6">
                  {branch.landmark}
                </p>

                <div className="pt-3 flex items-center justify-between text-xs border-t border-[#E8E2D8]">
                  <a
                    href={`tel:${BUSINESS_INFO.contact.phoneClean}`}
                    className="font-medium text-black hover:text-[#8C7654] transition-colors flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#8C7654]" />
                    <span>{branch.phone}</span>
                  </a>

                  <button
                    onClick={() => navigateTo('contact')}
                    className="text-[11px] uppercase tracking-wider font-semibold text-[#8C7654] hover:text-black flex items-center gap-1 cursor-pointer"
                  >
                    <span>Visit Studio</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
