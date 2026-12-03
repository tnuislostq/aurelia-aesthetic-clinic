import React from 'react';
import { ArrowRight, ShieldCheck, Sparkles, Award } from 'lucide-react';

export default function Hero({ onBookClick }) {
  return (
    <section className="relative overflow-hidden bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-16 lg:py-20">
        <div className="relative rounded-[28px] overflow-hidden border border-[#1E1E1E]/10 bg-[#F2EDE4] min-h-[540px] lg:min-h-[620px] flex items-center">
          {/* Full-width calming editorial image */}
          <img
            src="/images/hero-clinic.jpg"
            alt="Sunlit luxury aesthetic dermatology suite at Aurelia Derm & Aesthetics"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Warm ivory editorial scrim for crisp contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5]/95 via-[#FAF8F5]/82 to-[#FAF8F5]/20 sm:via-[#FAF8F5]/75 sm:to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#FAF8F5]/70 via-transparent to-transparent sm:hidden"
          />

          <div className="relative z-10 max-w-2xl px-6 py-12 sm:px-12 lg:px-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F5]/90 border border-[#C5A47E]/40 text-[11px] uppercase tracking-[0.2em] text-[#5C5852] font-medium mb-6 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A47E]" />
              <span>Private Dermatology &amp; Medical Aesthetics</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[58px] font-medium text-[#1E1E1E] leading-[1.06] tracking-[-0.015em]">
              Evidence-Based Skin &amp; Aesthetic Care Tailored to You
            </h1>

            <p className="mt-5 text-base sm:text-[17px] text-[#5C5852] leading-relaxed max-w-xl">
              Unhurried medical consultations, subtle artistry, and US-FDA approved protocols designed to restore luminous skin health—never an artificial look.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onBookClick()}
                className="inline-flex items-center gap-2.5 bg-[#1E1E1E] hover:bg-[#312F2C] text-[#FAF8F5] text-sm font-medium tracking-[0.03em] px-7 py-4 rounded-full shadow-[0_12px_30px_-10px_rgba(30,30,30,0.45)] transition-all cursor-pointer"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4 text-[#C5A47E]" />
              </button>

              <a
                href="#quiz"
                className="inline-flex items-center gap-2 bg-[#FAF8F5]/90 hover:bg-[#FAF8F5] text-[#1E1E1E] border border-[#1E1E1E]/18 text-sm font-medium px-6 py-4 rounded-full transition-colors backdrop-blur-sm"
              >
                <span>Take 30-Sec Skin Quiz</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="mt-10 pt-6 border-t border-[#1E1E1E]/12 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs xl:text-[13px] font-medium text-[#1E1E1E]/85">
              <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <Award className="w-4 h-4 text-[#7A8B76] shrink-0" />
                <span>10,000+ Happy Patients</span>
              </div>
              <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <ShieldCheck className="w-4 h-4 text-[#7A8B76] shrink-0" />
                <span>Board-Certified Dermatologists</span>
              </div>
              <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <Sparkles className="w-4 h-4 text-[#C5A47E] shrink-0" />
                <span>US-FDA Approved Tech</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
