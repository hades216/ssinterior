import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BUSINESS_INFO, SERVICES_DATA } from '../../data/interiorData';
import { X, CheckCircle2 } from 'lucide-react';

export const QuickConsultationModal: React.FC = () => {
  const {
    isConsultationModalOpen,
    setIsConsultationModalOpen,
    consultationInitialService,
    showToast
  } = useApp();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredBranch, setPreferredBranch] = useState(
    'FAZAL E HAQ ROAD, BLUE AREA, ISLAMABAD'
  );
  const [selectedService, setSelectedService] = useState(
    consultationInitialService || 'Interior Design'
  );
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isConsultationModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName || !phone) {
      showToast('Missing Fields', 'Please provide your name and phone number.');
      return;
    }

    setIsSubmitted(true);
    showToast(
      'Consultation Requested',
      'Our team will contact you shortly.'
    );
  };

  const handleClose = () => {
    setIsConsultationModalOpen(false);
    setIsSubmitted(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      {/* Modal Card */}
      <div className="relative w-full max-w-xl max-h-[92vh] bg-white border border-[#D5CCC0] shadow-2xl overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-[#111111] text-white px-6 py-4 border-b border-[#262626] flex items-center justify-between">
          <div>
            <h3 className="font-cormorant text-2xl text-white font-normal">
              Book In-Person Consultation
            </h3>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#BCA076]">
              {BUSINESS_INFO.legalName} • Islamabad
            </p>
          </div>

          <button
            onClick={handleClose}
            className="p-2 text-[#B0A598] hover:text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {isSubmitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-12 h-12 bg-white border border-[#BCA076] mx-auto flex items-center justify-center text-[#BCA076]">
                <CheckCircle2 className="w-6 h-6" />
              </div>

              <div className="space-y-1">
                <h4 className="font-cormorant text-2xl text-[#111111] font-normal">
                  Thank You, {fullName}
                </h4>
                <p className="text-xs text-[#666666] max-w-sm mx-auto leading-relaxed">
                  Your consultation request has been registered. Our Islamabad design team will contact you at {phone}.
                </p>
              </div>

              <div className="pt-3">
                <button
                  onClick={handleClose}
                  className="px-6 py-2.5 border border-black text-black hover:bg-black hover:text-white transition-colors text-xs uppercase tracking-wider font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 text-xs">
              <div className="space-y-1">
                <label className="block text-[10px] uppercase font-semibold tracking-[0.2em] text-[#666666]">
                  YOUR NAME *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full name"
                  className="w-full bg-transparent border-b border-[#D5CCC0] focus:border-[#111111] py-2 text-sm text-[#111111] outline-none transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] uppercase font-semibold tracking-[0.2em] text-[#666666]">
                  PHONE NUMBER *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 300 0000000"
                  className="w-full bg-transparent border-b border-[#D5CCC0] focus:border-[#111111] py-2 text-sm text-[#111111] outline-none transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] uppercase font-semibold tracking-[0.2em] text-[#666666]">
                  SERVICE REQUIRED
                </label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full bg-transparent border-b border-[#D5CCC0] focus:border-[#111111] py-2 text-sm text-[#111111] outline-none cursor-pointer transition-colors"
                >
                  {SERVICES_DATA.map((srv) => (
                    <option key={srv.id} value={srv.name} className="bg-white text-black">
                      {srv.name}
                    </option>
                  ))}
                  <option value="Complete Turnkey Interior Fit-Out" className="bg-white text-black">
                    Complete Turnkey Interior Fit-Out
                  </option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] uppercase font-semibold tracking-[0.2em] text-[#666666]">
                  PREFERRED STUDIO
                </label>
                <select
                  value={preferredBranch}
                  onChange={(e) => setPreferredBranch(e.target.value)}
                  className="w-full bg-transparent border-b border-[#D5CCC0] focus:border-[#111111] py-2 text-sm text-[#111111] outline-none cursor-pointer transition-colors"
                >
                  <option value="FAZAL E HAQ ROAD, BLUE AREA, ISLAMABAD" className="bg-white text-black">
                    Blue Area Studio (Fazal E Haq Road, Islamabad)
                  </option>
                  <option value="ISLAM GHAR PLAZA, PAKISTAN TOWN, ISLAMABAD" className="bg-white text-black">
                    Pakistan Town Studio (Islam Ghar Plaza, Islamabad)
                  </option>
                  <option value="On-Site Survey" className="bg-white text-black">
                    On-Site Property Survey
                  </option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] uppercase font-semibold tracking-[0.2em] text-[#666666]">
                  PROJECT NOTES (OPTIONAL)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Location, area size, timeline"
                  className="w-full bg-transparent border-b border-[#D5CCC0] focus:border-[#111111] py-2 text-sm text-[#111111] outline-none resize-none transition-colors"
                />
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#111111] hover:bg-[#8C7654] text-white transition-all duration-300 text-xs font-bold uppercase tracking-[0.2em] cursor-pointer shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                >
                  Confirm Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
