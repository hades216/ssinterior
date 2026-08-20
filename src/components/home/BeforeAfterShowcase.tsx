import React, { useState, useRef, useCallback } from 'react';
import { PORTFOLIO_DATA } from '../../data/interiorData';
import { MoveHorizontal } from 'lucide-react';

export const BeforeAfterShowcase: React.FC = () => {
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const projectsWithBeforeAfter = PORTFOLIO_DATA.filter(
    (p) => p.beforeImage && p.afterImage
  );
  const project = projectsWithBeforeAfter[activeProjectIdx] || projectsWithBeforeAfter[0];

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseDown = () => {
    isDraggingRef.current = true;
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDraggingRef.current) {
      handleMove(e.clientX);
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-[#111111] text-white border-b border-[#262626]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#333333] pb-6 mb-8 gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-5 h-[1.5px] bg-[#BCA076]" />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] font-semibold text-[#DFC7A2]">
                EXECUTION REALITY
              </span>
            </div>
            <h2 className="font-cormorant text-3xl sm:text-4xl lg:text-5xl text-white font-normal">
              Before &amp; After Transformations
            </h2>
          </div>

          {/* Project Selector Pills */}
          <div className="flex flex-wrap items-center gap-2 bg-[#1A1A1A] p-1.5 border border-white/10">
            {projectsWithBeforeAfter.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveProjectIdx(idx);
                  setSliderPosition(50);
                }}
                className={`px-4 py-2 text-xs uppercase tracking-[0.18em] font-medium transition-all duration-300 cursor-pointer ${
                  idx === activeProjectIdx
                    ? 'bg-[#BCA076] text-[#111111] font-bold shadow-md'
                    : 'text-[#AAAAAA] hover:text-white hover:bg-white/10'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Before/After Split Container */}
        <div className="max-w-5xl mx-auto">
          <div
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-neutral-900 select-none cursor-ew-resize group"
          >
            {/* AFTER Image (Full background) */}
            <img
              src={project.afterImage}
              alt={`${project.title} Completed Fitout`}
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />

            {/* AFTER Label */}
            <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-black/85 backdrop-blur-xs text-white text-[10px] uppercase font-bold tracking-[0.2em] border border-white/20">
              AFTER FITOUT
            </div>

            {/* BEFORE Image (Clipped overlay) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={project.beforeImage}
                alt={`${project.title} Raw Structure Before`}
                className="absolute inset-0 w-full h-full object-cover max-w-none"
                style={{
                  width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%',
                }}
                referrerPolicy="no-referrer"
              />

              {/* BEFORE Label */}
              <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-black/85 backdrop-blur-xs text-white text-[10px] uppercase font-bold tracking-[0.2em] border border-white/20">
                BEFORE RAW
              </div>
            </div>

            {/* Draggable Divider Line */}
            <div
              className="absolute top-0 bottom-0 w-[2px] bg-white shadow-2xl z-20 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#BCA076] text-[#111111] flex items-center justify-center shadow-lg">
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>

            {/* Bottom Minimalist Caption */}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 sm:p-6 z-10 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-semibold text-[#DFC7A2] tracking-widest block">
                  {project.location}
                </span>
                <h3 className="font-cormorant text-xl font-normal text-white">
                  {project.title}
                </h3>
              </div>
              <span className="text-[11px] text-[#888888] font-light hidden sm:block">
                Drag divider horizontally
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
