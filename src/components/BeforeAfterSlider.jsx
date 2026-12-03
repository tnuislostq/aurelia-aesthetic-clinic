import React, { useState, useRef, useCallback } from 'react';
import { MoveHorizontal, CheckCircle2, ArrowRight } from 'lucide-react';

export default function BeforeAfterSlider({ onBookTreatment }) {
  const [sliderPosition, setSliderPosition] = useState(52);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPosition(Math.min(96, Math.max(4, Math.round(pct * 10) / 10)));
  }, []);

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <section id="results" className="py-20 sm:py-24 bg-[#F2EDE4]/55 border-y border-[#1E1E1E]/8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Interactive Comparison Slider */}
          <div className="lg:col-span-7">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative aspect-[4/3] w-full rounded-[24px] overflow-hidden border border-[#1E1E1E]/12 shadow-[0_24px_60px_-24px_rgba(30,30,30,0.28)] select-none touch-none cursor-ew-resize bg-[#EDE6DA]"
            >
              {/* After Layer (base) */}
              <img
                src="/images/skin-after.jpg"
                alt="After 4 sessions of Laser Toning and HydraFacial MD showing clear, balanced radiant skin"
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />

              {/* Before Layer (clipped horizontally via clip-path) */}
              <img
                src="/images/skin-before.jpg"
                alt="Before treatment showing uneven cheek tone, visible pores, and post-acne marks"
                draggable={false}
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />

              {/* Labels */}
              <span className="pointer-events-none z-20 absolute top-4 left-4 px-3 py-1 rounded-full bg-[#1E1E1E]/80 backdrop-blur-sm text-[#FAF8F5] text-[11px] uppercase tracking-[0.16em] font-medium">
                Before
              </span>
              <span className="pointer-events-none z-20 absolute top-4 right-4 px-3 py-1 rounded-full bg-[#FAF8F5]/95 backdrop-blur-sm text-[#1E1E1E] border border-[#C5A47E]/45 text-[11px] uppercase tracking-[0.16em] font-medium">
                After · 8 Weeks
              </span>

              {/* Accessible synchronized range input (peer for handle focus ring) */}
              <input
                type="range"
                min={4}
                max={96}
                value={sliderPosition}
                aria-label="Compare before and after skin results"
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="sr-only peer"
              />

              {/* Vertical Divider & Tactile Handle */}
              <div
                aria-hidden="true"
                style={{ left: `${sliderPosition}%` }}
                className="pointer-events-none z-10 absolute top-0 bottom-0 -translate-x-1/2 w-[2px] bg-[#FAF8F5] shadow-[0_0_12px_rgba(0,0,0,0.35)] peer-focus-visible:[&>div]:ring-4 peer-focus-visible:[&>div]:ring-[#C5A47E]/55"
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FAF8F5] border-2 border-[#C5A47E] shadow-lg flex items-center justify-center text-[#1E1E1E] transition-shadow">
                  <MoveHorizontal className="w-4 h-4 text-[#1E1E1E]" />
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#5C5852]">
              <span>Drag the handle left or right to inspect skin texture &amp; tone clarity</span>
              <div className="flex items-center gap-2 shrink-0 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => setSliderPosition(15)}
                  className="underline underline-offset-4 hover:text-[#1E1E1E] cursor-pointer"
                >
                  View After
                </button>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => setSliderPosition(85)}
                  className="underline underline-offset-4 hover:text-[#1E1E1E] cursor-pointer"
                >
                  View Before
                </button>
              </div>
            </div>
          </div>

          {/* Clinical Case Summary */}
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#7A8B76] font-semibold mb-3">
              Verified Clinical Outcomes
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1E1E] leading-[1.14]">
              Visible Clarity Without Compromising Your Skin Barrier
            </h2>
            <p className="mt-4 text-[#5C5852] text-[15px] leading-relaxed">
              Unretouched standardized clinical lighting comparison. This patient completed a structured 8-week protocol combining gentle pigment laser toning with barrier-replenishing HydraFacial sessions.
            </p>

            <div className="mt-7 space-y-3.5">
              {[
                'Protocol: 4 × Q-Switched Laser Toning + 2 × HydraFacial MD',
                'Target Concerns: Post-inflammatory pigmentation & enlarged pores',
                'Downtime Experienced: Zero social downtime between visits',
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#7A8B76] mt-0.5 shrink-0" />
                  <span className="text-sm text-[#1E1E1E]/90">{point}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#1E1E1E]/10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onBookTreatment('laser-toning')}
                className="inline-flex items-center gap-2 bg-[#1E1E1E] hover:bg-[#312F2C] text-[#FAF8F5] text-sm font-medium px-6 py-3.5 rounded-full transition-colors cursor-pointer"
              >
                <span>Book Laser Toning</span>
                <ArrowRight className="w-4 h-4 text-[#C5A47E]" />
              </button>
              <span className="text-xs text-[#5C5852]">
                Includes complimentary VISIA skin analysis
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
