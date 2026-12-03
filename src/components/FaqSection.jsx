import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/clinicData';

export default function FaqSection({ onBookClick }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="py-20 sm:py-24 bg-[#F2EDE4]/55 border-t border-[#1E1E1E]/8"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#7A8B76] font-semibold mb-3">
            Patient Concierge FAQ
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#1E1E1E] leading-[1.12]">
            Everything to Know Before Your Visit
          </h2>
          <p className="mt-3 text-[#5C5852] text-[15px] sm:text-base">
            Clear, medically transparent answers on comfort, safety across Indian skin tones, and consultation credit.
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-2xl bg-white/85 border border-[#1E1E1E]/10 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-serif text-xl sm:text-[22px] font-medium text-[#1E1E1E] leading-snug">
                    {item.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#1E1E1E] border-[#1E1E1E] text-[#FAF8F5]'
                        : 'border-[#1E1E1E]/15 text-[#1E1E1E]'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-sm sm:text-[15px] text-[#5C5852] leading-relaxed animate-panel-fade">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-[#5C5852]">
            Have a specific skin concern before booking?{' '}
            <button
              type="button"
              onClick={() => onBookClick()}
              className="font-medium text-[#1E1E1E] underline underline-offset-4 decoration-[#C5A47E] hover:text-[#7A8B76] transition-colors cursor-pointer"
            >
              Ask Dr. Rao during a 1-on-1 consultation
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
