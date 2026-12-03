import React, { useState, useMemo } from 'react';
import { Clock, ArrowUpRight, Sparkles } from 'lucide-react';
import { TREATMENT_CATEGORIES, TREATMENTS } from '../data/clinicData';

export default function TreatmentMenu({ onSelectTreatment }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredTreatments = useMemo(() => {
    if (activeCategory === 'All') return TREATMENTS;
    return TREATMENTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="treatments" className="py-20 sm:py-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#7A8B76] font-semibold mb-3">
              Curated Clinical Menu
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#1E1E1E] leading-[1.12]">
              Targeted Protocols, Transparent Pricing
            </h2>
            <p className="mt-3 text-[#5C5852] text-[15px] sm:text-base leading-relaxed">
              Every session begins with a dermatologist skin assessment and is performed using calibrated medical-grade devices.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter treatments by category"
            className="flex flex-wrap items-center gap-2"
          >
            {TREATMENT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2.5 rounded-full text-[13px] font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#1E1E1E] text-[#FAF8F5] shadow-sm'
                      : 'bg-[#F2EDE4]/70 text-[#5C5852] hover:bg-[#F2EDE4] hover:text-[#1E1E1E] border border-[#1E1E1E]/8'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Treatment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTreatments.map((treatment) => (
            <article
              key={treatment.id}
              className="editorial-card animate-panel-fade group flex flex-col justify-between rounded-2xl bg-white/75 border border-[#1E1E1E]/10 hover:border-[#C5A47E]/60 p-7 shadow-[0_10px_30px_-20px_rgba(30,30,30,0.12)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#7A8B76] font-semibold">
                    {treatment.category}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF8F5] border border-[#C5A47E]/35 text-[11px] font-medium text-[#5C5852] whitespace-nowrap shrink-0">
                    <Sparkles className="w-3 h-3 text-[#C5A47E]" />
                    {treatment.badge}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-[26px] font-medium text-[#1E1E1E] leading-snug">
                  {treatment.name}
                </h3>

                <p className="mt-3 text-[14.5px] text-[#5C5852] leading-relaxed">
                  {treatment.benefit}
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-[#1E1E1E]/8">
                <div className="flex items-center justify-between text-sm mb-5">
                  <div className="inline-flex items-center gap-1.5 text-[#5C5852]">
                    <Clock className="w-4 h-4 text-[#7A8B76]" />
                    <span>{treatment.duration}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] uppercase tracking-[0.12em] text-[#5C5852] block">
                      Starting at
                    </span>
                    <span className="font-serif text-2xl font-semibold text-[#1E1E1E]">
                      {treatment.priceFormatted}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTreatment(treatment.id)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-[#1E1E1E]/18 bg-[#FAF8F5] group-hover:bg-[#1E1E1E] group-hover:text-[#FAF8F5] group-hover:border-[#1E1E1E] text-[#1E1E1E] text-[13px] font-medium tracking-[0.03em] transition-colors cursor-pointer"
                >
                  <span>Book This Treatment</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C5A47E]" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
