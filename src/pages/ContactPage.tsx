import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BUSINESS_INFO, SERVICES_DATA } from '../data/interiorData';
import { ParallaxHero } from '../components/common/ParallaxHero';
import { ParallaxBanner } from '../components/common/ParallaxBanner';
import { Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { showToast } = useApp();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Interior Design');
  const [projectBrief, setProjectBrief] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      showToast('Missing Information', 'Please provide your full name and contact phone.');
      return;
    }
    setIsSubmitted(true);
    showToast(
      'Enquiry Sent',
      'Thank you! Our Islamabad design team will contact you shortly.'
    );
  };

  return (
    <div className="w-full bg-white text-[#111111] min-h-[calc(100vh-80px)] animate-fadeIn">
      {/* 1. Parallax Hero Banner */}
      <ParallaxHero
        image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=80"
        tag="SHARIF SON’S PVT (LTD) • ISLAMABAD"
        title={
          <>
            Direct Lines. <br />
            <span className="italic text-[#BCA076]">Consultation.</span>
          </>
        }
        subtitle="Visit our Blue Area and Pakistan Town studios or submit your brief online."
      />

      {/* 2. Direct Lines & Brief Form Section (Reference Image 3) */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct Lines + Luxury Living Room Image */}
          <div className="lg:col-span-5 space-y-10">
            {/* Direct Lines Header & Items */}
            <div className="space-y-6">
              <div className="space-y-1">
                <div className="w-8 h-[1.5px] bg-[#9E7D47] mb-2" />
                <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#9E7D47] block">
                  DIRECT LINES
                </span>
              </div>

              <div className="space-y-6 pt-2">
                {/* 1. Phone */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[#8C7654]">
                    <Phone className="w-3.5 h-3.5 stroke-[1.5]" />
                    <span className="text-[10px] uppercase font-bold tracking-[0.2em]">PHONE</span>
                  </div>
                  <div>
                    <a
                      href={`tel:${BUSINESS_INFO.contact.phoneClean}`}
                      className="font-cormorant text-xl sm:text-2xl text-[#111111] hover:text-[#9E7D47] transition-colors block"
                    >
                      {BUSINESS_INFO.contact.phone}
                    </a>
                  </div>
                </div>

                {/* 2. Email */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[#8C7654]">
                    <Mail className="w-3.5 h-3.5 stroke-[1.5]" />
                    <span className="text-[10px] uppercase font-bold tracking-[0.2em]">EMAIL</span>
                  </div>
                  <div>
                    <a
                      href={`mailto:${BUSINESS_INFO.contact.email}`}
                      className="font-cormorant text-lg sm:text-xl text-[#111111] hover:text-[#9E7D47] transition-colors block break-all"
                    >
                      {BUSINESS_INFO.contact.email}
                    </a>
                  </div>
                </div>

                {/* 3. Office 1: Blue Area */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[#8C7654]">
                    <MapPin className="w-3.5 h-3.5 stroke-[1.5]" />
                    <span className="text-[10px] uppercase font-bold tracking-[0.2em]">OFFICE 1</span>
                  </div>
                  <p className="font-cormorant text-lg sm:text-xl text-[#111111] leading-snug">
                    Fazal E Haq Road, Blue Area, Islamabad
                  </p>
                </div>

                {/* 4. Office 2: Pakistan Town */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[#8C7654]">
                    <MapPin className="w-3.5 h-3.5 stroke-[1.5]" />
                    <span className="text-[10px] uppercase font-bold tracking-[0.2em]">OFFICE 2</span>
                  </div>
                  <p className="font-cormorant text-lg sm:text-xl text-[#111111] leading-snug">
                    Islam Ghar Plaza, Pakistan Town, Islamabad
                  </p>
                </div>
              </div>
            </div>

            {/* Showcase Image matching reference */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
                alt="SS Interior Islamabad Luxury Villa Showcase"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right Column: Send us the brief Form Card */}
          <div className="lg:col-span-7 bg-[#F4EFE6] p-8 sm:p-12 lg:p-14">
            <div className="space-y-1 mb-8">
              <span className="text-[11px] uppercase font-semibold tracking-[0.25em] text-[#9E7D47] block">
                PROJECT ENQUIRY
              </span>
              <h1 className="font-cormorant text-3xl sm:text-4xl text-[#111111] font-normal leading-tight">
                Send us the brief
              </h1>
            </div>

            {isSubmitted ? (
              <div className="py-12 text-center space-y-4 animate-fadeIn">
                <div className="w-14 h-14 bg-white border border-[#9E7D47] mx-auto flex items-center justify-center text-[#9E7D47]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="font-cormorant text-2xl text-[#111111]">
                  Thank you, {name}
                </h3>
                <p className="text-xs text-[#666666] max-w-md mx-auto leading-relaxed">
                  Your project enquiry has been registered with SS Interior. Our senior interior designer will get in touch with you at {phone}.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setName('');
                      setPhone('');
                      setProjectBrief('');
                    }}
                    className="px-6 py-3 border border-black text-xs uppercase tracking-wider text-black hover:bg-black hover:text-white transition-colors"
                  >
                    Send Another Brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Row 1: YOUR NAME & PHONE */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase font-semibold tracking-[0.2em] text-[#666666]">
                      YOUR NAME
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full bg-transparent border-b border-[#D5CCC0] focus:border-[#111111] py-2 text-sm text-[#111111] placeholder-[#999999] outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase font-semibold tracking-[0.2em] text-[#666666]">
                      PHONE
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 300 0000000"
                      className="w-full bg-transparent border-b border-[#D5CCC0] focus:border-[#111111] py-2 text-sm text-[#111111] placeholder-[#999999] outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Row 2: SERVICE REQUIRED */}
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-semibold tracking-[0.2em] text-[#666666]">
                    SERVICE REQUIRED
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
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

                {/* Row 3: ABOUT THE PROJECT */}
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-semibold tracking-[0.2em] text-[#666666]">
                    ABOUT THE PROJECT
                  </label>
                  <textarea
                    rows={3}
                    value={projectBrief}
                    onChange={(e) => setProjectBrief(e.target.value)}
                    placeholder="Location, size, timeline and what you have in mind."
                    className="w-full bg-transparent border-b border-[#D5CCC0] focus:border-[#111111] py-2 text-sm text-[#111111] placeholder-[#999999] outline-none resize-none transition-colors"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="bg-[#111111] hover:bg-[#8C7654] text-white font-bold text-xs uppercase tracking-[0.22em] px-9 py-4 transition-all duration-300 cursor-pointer shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                  >
                    SEND ENQUIRY
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>

      {/* 3. Islamabad Showrooms with Parallax Background */}
      <ParallaxBanner
        image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80"
        tag="VISIT OUR STUDIOS"
        headline="Dual Islamabad Showroom Locations"
        heightClass="py-20 sm:py-28"
      >
        <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-3xl mx-auto">
          {BUSINESS_INFO.locations.map((loc) => (
            <div
              key={loc.id}
              className="bg-black/60 backdrop-blur-md border border-white/20 p-6 space-y-2 text-white"
            >
              <div className="flex items-center gap-2 text-[#DFC7A2]">
                <MapPin className="w-4 h-4" />
                <h3 className="font-cormorant text-2xl text-white font-normal">{loc.name}</h3>
              </div>
              <p className="text-xs uppercase tracking-wider text-[#DFC7A2] font-semibold">{loc.address}</p>
              <p className="text-xs text-[#CCCCCC] font-light">{loc.landmark}</p>
              <div className="pt-2">
                <a
                  href={`tel:${BUSINESS_INFO.contact.phoneClean}`}
                  className="text-xs font-semibold text-white hover:text-[#DFC7A2] transition-colors flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{loc.phone}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </ParallaxBanner>
    </div>
  );
};
