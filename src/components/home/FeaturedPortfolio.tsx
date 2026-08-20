import React from 'react';
import { useApp } from '../../context/AppContext';
import { PORTFOLIO_DATA } from '../../data/interiorData';
import { ArrowRight } from 'lucide-react';

export const FeaturedPortfolio: React.FC = () => {
  const { navigateTo, setSelectedProjectForModal } = useApp();

  const curatedProjects = PORTFOLIO_DATA.slice(0, 4);

  return (
    <section className="py-16 sm:py-24 bg-white text-[#111111] border-b border-[#E8E2D8]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#E8E2D8] pb-6 mb-12 gap-4">
          <div className="space-y-1">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-semibold text-[#8C7654] block">
              SELECTED WORKS
            </span>
            <h2 className="font-cormorant text-3xl sm:text-4xl text-[#111111] font-normal">
              Curated Islamabad Residences
            </h2>
          </div>

          <button
            onClick={() => navigateTo('portfolio')}
            className="text-xs uppercase tracking-[0.16em] font-semibold text-[#8C7654] hover:text-black flex items-center gap-1.5 cursor-pointer"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 2-Column Minimalist Image Grid matching Reference 5 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
          {curatedProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProjectForModal(project)}
              className="space-y-3 group cursor-pointer"
            >
              {/* Image Container with Smooth Zoom */}
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-neutral-100">
                <img
                  src={project.heroImage}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Minimal Project Details */}
              <div className="space-y-0.5 pt-1">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-cormorant text-2xl sm:text-3xl text-[#111111] font-normal group-hover:text-[#8C7654] transition-colors leading-tight">
                    {project.title}
                  </h3>
                  <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-semibold text-[#8C7654] shrink-0">
                    {project.clientType || project.category}
                  </span>
                </div>
                <p className="text-xs text-[#777777] font-light">
                  {project.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
