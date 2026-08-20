import React from 'react';
import { useApp } from '../../context/AppContext';
import { SERVICES_DATA } from '../../data/interiorData';

import imgInteriorDesign from '../../assets/images/interior_design_1787243403575.jpg';
import imgWindowBlinds from '../../assets/images/window_blinds_1787243423205.jpg';
import imgFalseCeilings from '../../assets/images/false_ceilings_1787243439105.jpg';
import imgWallPaneling from '../../assets/images/wall_paneling_1787243454400.jpg';
import imgWoodenFlooring from '../../assets/images/wooden_flooring_1787243472002.jpg';
import imgGlassPartitions from '../../assets/images/glass_partitions_1787243489521.jpg';
import imgPaintWork from '../../assets/images/paint_work_1787243505163.jpg';
import imgWaterproofing from '../../assets/images/waterproofing_1787243518923.jpg';

export const FeaturedServices: React.FC = () => {
  const { setSelectedServiceForModal } = useApp();

  // Exact 8 services matching the user's full-bleed grid specification
  const servicesList = [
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

  const handleCardClick = (id: string) => {
    const fullService = SERVICES_DATA.find((s) => s.id === id) || SERVICES_DATA[0];
    setSelectedServiceForModal(fullService);
  };

  return (
    <section className="w-full bg-[#0A0A0A] p-0 m-0 overflow-hidden select-none">
      {/* 4x2 Seamless Edge-to-Edge Photographic Mosaic (Zero small boxes / Full-bleed designer grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 w-full">
        {servicesList.map((service, idx) => (
          <div
            key={service.id}
            id={`service-card-${service.id}`}
            onClick={() => handleCardClick(service.id)}
            className="relative h-[340px] sm:h-[400px] lg:h-[460px] xl:h-[500px] w-full overflow-hidden group cursor-pointer bg-neutral-900"
          >
            {/* Full-Bleed Background Image with Smooth Architectural Zoom */}
            <img
              src={service.image}
              alt={service.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              referrerPolicy="no-referrer"
              loading={idx < 4 ? "eager" : "lazy"}
            />

            {/* Seamless Cinematic Gradient Scrim for Legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-300 group-hover:from-black/90 group-hover:via-black/35" />

            {/* Text Overlay in Bottom-Left Corner */}
            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7 text-white flex flex-col justify-end pointer-events-none z-10">
              <h3 className="font-cormorant text-2xl sm:text-3xl font-normal leading-snug tracking-wide text-white group-hover:text-[#DFC7A2] transition-colors duration-200">
                {service.name}
              </h3>
              {service.sub && (
                <p className="text-[11.5px] sm:text-xs text-[#D8D2C9] font-light mt-1.5 leading-relaxed opacity-90 line-clamp-2">
                  {service.sub}
                </p>
              )}
            </div>

            {/* Subtle interactive hover sheen border */}
            <div className="absolute inset-0 border border-white/0 group-hover:border-white/20 transition-colors pointer-events-none" />
          </div>
        ))}
      </div>
    </section>
  );
};
