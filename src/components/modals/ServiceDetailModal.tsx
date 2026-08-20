import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';

export const ServiceDetailModal: React.FC = () => {
  const {
    selectedServiceForModal,
    setSelectedServiceForModal,
    openConsultationModal
  } = useApp();

  if (!selectedServiceForModal) return null;

  const service = selectedServiceForModal;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      {/* Modal Box */}
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-white border border-[#D5CCC0] shadow-2xl overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-[#E8E2D8] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-[#111111] text-[#DFC7A2] text-[9px] uppercase font-bold tracking-widest">
              DISCIPLINE
            </span>
            <h3 className="font-cormorant text-2xl text-[#111111] font-normal">
              {service.name}
            </h3>
          </div>

          <button
            onClick={() => setSelectedServiceForModal(null)}
            className="p-2 text-[#111111] hover:bg-[#EAE4DB] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Main Service Image Banner */}
          <div className="relative aspect-[16/9] overflow-hidden bg-neutral-900">
            <img
              src={service.image}
              alt={service.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-[#555555] font-light leading-relaxed">
            {service.shortDesc}
          </p>

          {/* Key Inclusions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#F0EBE3]">
            {service.keyFeatures.map((feat, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs text-[#444444]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8C7654] shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>

          {/* Action Row */}
          <div className="pt-4 flex justify-end border-t border-[#E8E2D8]">
            <button
              onClick={() => {
                setSelectedServiceForModal(null);
                openConsultationModal(service.name);
              }}
              className="w-full sm:w-auto px-7 py-3.5 bg-[#111111] hover:bg-[#8C7654] text-white transition-all duration-300 text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Consult On {service.name}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
