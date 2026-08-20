import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, ArrowRight } from 'lucide-react';

export const ProjectDetailModal: React.FC = () => {
  const {
    selectedProjectForModal,
    setSelectedProjectForModal,
    openConsultationModal
  } = useApp();

  const [activeImageIdx, setActiveImageIdx] = useState(0);

  if (!selectedProjectForModal) return null;

  const project = selectedProjectForModal;
  const allImages = [project.heroImage, ...(project.gallery || [])];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      {/* Modal Card */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white border border-[#D5CCC0] shadow-2xl overflow-y-auto flex flex-col">
        {/* Modal Header */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-[#E8E2D8] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-[#111111] text-[#DFC7A2] text-[9px] uppercase font-bold tracking-widest">
              {project.category}
            </span>
            <h3 className="font-cormorant text-2xl text-[#111111] font-normal">
              {project.title}
            </h3>
          </div>

          <button
            onClick={() => setSelectedProjectForModal(null)}
            className="p-2 text-[#111111] hover:bg-[#EAE4DB] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Main Gallery Showcase */}
          <div className="space-y-2">
            <div className="relative aspect-[16/9] overflow-hidden bg-[#111111]">
              <img
                src={allImages[activeImageIdx]}
                alt={project.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Thumbnail selector if multiple */}
            {allImages.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative w-20 h-14 overflow-hidden shrink-0 border transition-all cursor-pointer ${
                      idx === activeImageIdx
                        ? 'border-[#BCA076] opacity-100'
                        : 'border-transparent opacity-50 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Project Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Left Col: Description & Services */}
            <div className="md:col-span-8 space-y-4">
              <p className="text-xs sm:text-sm text-[#555555] font-light leading-relaxed">
                {project.description}
              </p>

              {/* Services Used */}
              <div className="space-y-2 pt-2 border-t border-[#F0EBE3]">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#8C7654] block">
                  SERVICES EXECUTED
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.servicesUsed.map((srv, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 bg-[#FAF9F6] text-[#444444] text-[11px] font-medium border border-[#E8E2D8]"
                    >
                      {srv}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Col: Minimal Specs Card */}
            <div className="md:col-span-4 bg-[#FAF9F6] p-5 border border-[#E0D8CE] space-y-3">
              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-[#888888] block">LOCATION</span>
                  <span className="font-medium text-[#111111]">{project.location}</span>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-[#888888] block">COVERED AREA</span>
                  <span className="font-medium text-[#111111]">{project.areaSqFt}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#E8E2D8]">
                <button
                  onClick={() => {
                    setSelectedProjectForModal(null);
                    openConsultationModal(project.servicesUsed[0]);
                  }}
                  className="w-full py-3 bg-[#111111] hover:bg-[#8C7654] text-white transition-all duration-300 text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>Inquire for Space</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
