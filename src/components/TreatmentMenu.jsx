import React, { useState, useMemo } from 'react';
import {
  Clock,
  ArrowUpRight,
  Sparkles,
  Search,
  X,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  TREATMENT_CATEGORIES,
  TREATMENTS,
  formatInr,
  getPlanPrice,
} from '../data/clinicData';

export default function TreatmentMenu({ onSelectTreatment }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [planMode, setPlanMode] = useState('single'); // 'single' | '3-session'
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedProtocolId, setExpandedProtocolId] = useState(null);

  const filteredTreatments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return TREATMENTS.filter((item) => {
      const matchesCat =
        activeCategory === 'All' || item.category === activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.benefit.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.idealFor.some((goal) => goal.toLowerCase().includes(query))
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="treatments" className="py-20 sm:py-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-8">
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

          {/* Pricing Mode Toggle (Single vs 3-Session Plan) */}
          <div className="inline-flex items-center p-1 rounded-full bg-[#F2EDE4] border border-[#1E1E1E]/10 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setPlanMode('single')}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                planMode === 'single'
                  ? 'bg-[#1E1E1E] text-[#FAF8F5] shadow-xs'
                  : 'text-[#5C5852] hover:text-[#1E1E1E]'
              }`}
            >
              Single Session
            </button>
            <button
              type="button"
              onClick={() => setPlanMode('3-session')}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                planMode === '3-session'
                  ? 'bg-[#1E1E1E] text-[#FAF8F5] shadow-xs'
                  : 'text-[#5C5852] hover:text-[#1E1E1E]'
              }`}
            >
              <span>3-Session Plan</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                  planMode === '3-session'
                    ? 'bg-[#C5A47E] text-[#1E1E1E]'
                    : 'bg-[#7A8B76]/15 text-[#5F6F5B]'
                }`}
              >
                Save 15%
              </span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs + Quick Concern Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#1E1E1E]/8">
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

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#5C5852] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search concern or treatment..."
              aria-label="Search treatments or skin concerns"
              className="w-full rounded-full bg-white/85 border border-[#1E1E1E]/12 pl-10 pr-9 py-2.5 text-xs sm:text-[13px] text-[#1E1E1E] placeholder:text-[#5C5852]/65 focus:outline-none focus:border-[#C5A47E]"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C5852] hover:text-[#1E1E1E] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Treatment Cards Grid */}
        {filteredTreatments.length === 0 ? (
          <div className="rounded-2xl bg-white/70 border border-[#1E1E1E]/10 p-10 text-center">
            <p className="font-serif text-2xl text-[#1E1E1E]">
              No treatments match “{searchQuery}”
            </p>
            <p className="mt-2 text-sm text-[#5C5852]">
              Try clearing your filter or take our 30-second Skin Quiz below for a tailored match.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1E1E1E] text-[#FAF8F5] text-xs font-medium cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTreatments.map((treatment) => {
              const displayPrice = getPlanPrice(treatment.price, planMode);
              const isProtocolOpen = expandedProtocolId === treatment.id;

              return (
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

                    {/* Expandable Clinical Protocol & Pre-Care */}
                    <div className="mt-4">
                      <button
                        type="button"
                        aria-expanded={isProtocolOpen}
                        onClick={() =>
                          setExpandedProtocolId((prev) =>
                            prev === treatment.id ? null : treatment.id
                          )
                        }
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#7A8B76] hover:text-[#1E1E1E] transition-colors cursor-pointer"
                      >
                        <span>
                          {isProtocolOpen
                            ? 'Hide Clinical Protocol'
                            : 'View Clinical Protocol'}
                        </span>
                        {isProtocolOpen ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>

                      {isProtocolOpen && (
                        <div className="mt-3 p-3.5 rounded-xl bg-[#FAF8F5] border border-[#1E1E1E]/8 text-xs text-[#5C5852] space-y-1.5 animate-panel-fade">
                          <p>
                            <strong className="text-[#1E1E1E]">Downtime:</strong>{' '}
                            {treatment.downtime}
                          </p>
                          <p>
                            <strong className="text-[#1E1E1E]">Cadence:</strong>{' '}
                            {treatment.cadence}
                          </p>
                          <p>
                            <strong className="text-[#1E1E1E]">Pre-Visit Prep:</strong>{' '}
                            {treatment.preCare}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#1E1E1E]/8">
                    <div className="flex items-center justify-between text-sm mb-5">
                      <div className="inline-flex items-center gap-1.5 text-[#5C5852]">
                        <Clock className="w-4 h-4 text-[#7A8B76]" />
                        <span>{treatment.duration}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[11px] uppercase tracking-[0.12em] text-[#5C5852] block">
                          {planMode === '3-session'
                            ? '3-Session Plan'
                            : 'Starting at'}
                        </span>
                        <span className="font-serif text-2xl font-semibold text-[#1E1E1E]">
                          {formatInr(displayPrice)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectTreatment(treatment.id, planMode)}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-[#1E1E1E]/18 bg-[#FAF8F5] group-hover:bg-[#1E1E1E] group-hover:text-[#FAF8F5] group-hover:border-[#1E1E1E] text-[#1E1E1E] text-[13px] font-medium tracking-[0.03em] transition-colors cursor-pointer"
                    >
                      <span>
                        {planMode === '3-session'
                          ? 'Book 3-Session Plan'
                          : 'Book This Treatment'}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#C5A47E]" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
