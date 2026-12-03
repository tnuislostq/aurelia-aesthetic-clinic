import React, { useState, useMemo } from 'react';
import { Award, ShieldCheck, Star, Quote } from 'lucide-react';
import {
  DOCTOR_PROFILE,
  PATIENT_REVIEWS,
  TREATMENT_CATEGORIES,
} from '../data/clinicData';

export default function DoctorAndReviews({ onBookClick }) {
  const [reviewFilter, setReviewFilter] = useState('All');

  const filteredReviews = useMemo(() => {
    if (reviewFilter === 'All') return PATIENT_REVIEWS;
    return PATIENT_REVIEWS.filter((rev) => rev.category === reviewFilter);
  }, [reviewFilter]);

  return (
    <>
      {/* Specialist / Lead Doctor Credentials Section */}
      <section id="specialist" className="py-20 sm:py-24 bg-[#F2EDE4]/45 border-t border-[#1E1E1E]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="rounded-[28px] bg-white/85 border border-[#1E1E1E]/10 overflow-hidden shadow-[0_20px_50px_-30px_rgba(30,30,30,0.18)] grid grid-cols-1 lg:grid-cols-12">
            {/* Doctor Portrait */}
            <div className="lg:col-span-5 relative min-h-[380px] sm:min-h-[460px] bg-[#EDE6DA]">
              <img
                src="/images/doctor-portrait.jpg"
                alt="Dr. Ananya Rao, MD Dermatology — Founder and Medical Director at Aurelia Derm"
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-[#FAF8F5]/92 backdrop-blur-md border border-[#C5A47E]/40 px-5 py-3.5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#7A8B76] font-semibold">
                  {DOCTOR_PROFILE.role}
                </p>
                <p className="font-serif text-xl font-medium text-[#1E1E1E] mt-0.5">
                  {DOCTOR_PROFILE.name}
                </p>
              </div>
            </div>

            {/* Credentials & Personal Philosophy */}
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-14 flex flex-col justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#7A8B76] font-semibold mb-3">
                  Medical Leadership
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1E1E] leading-[1.14]">
                  Led by Board-Certified Dermatological Expertise
                </h2>
                <p className="mt-2.5 text-sm font-medium text-[#A6845E] tracking-wide">
                  {DOCTOR_PROFILE.credentials}
                </p>

                {/* Philosophy Quote */}
                <blockquote className="mt-7 relative pl-5 border-l-2 border-[#C5A47E] text-[#1E1E1E]/85 text-[15.5px] sm:text-base leading-relaxed italic">
                  “{DOCTOR_PROFILE.philosophy}”
                </blockquote>

                {/* Certifications Grid */}
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {DOCTOR_PROFILE.certifications.map((cert) => (
                    <div
                      key={cert}
                      className="flex items-start gap-2.5 rounded-xl bg-[#FAF8F5] border border-[#1E1E1E]/8 p-3.5"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#7A8B76] mt-0.5 shrink-0" />
                      <span className="text-[13.5px] text-[#1E1E1E]/90 leading-snug">
                        {cert}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-9 pt-6 border-t border-[#1E1E1E]/10 flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 text-xs text-[#5C5852]">
                  <Award className="w-4 h-4 text-[#C5A47E]" />
                  <span>Direct doctor-led consultations — never delegated to sales staff</span>
                </div>
                <button
                  type="button"
                  onClick={() => onBookClick()}
                  className="bg-[#1E1E1E] hover:bg-[#312F2C] text-[#FAF8F5] text-[13px] font-medium px-6 py-3 rounded-full transition-colors cursor-pointer"
                >
                  Consult with Dr. Rao
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Google-Style Patient Reviews Section */}
      <section id="reviews" className="py-20 sm:py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 mb-3">
                <div className="flex items-center gap-0.5 text-[#C5A47E]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C5A47E]" />
                  ))}
                </div>
                <span className="text-xs uppercase tracking-[0.18em] text-[#5C5852] font-semibold">
                  4.9 / 5.0 Verified Google Rating (640+ Reviews)
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#1E1E1E] leading-[1.12]">
                Trusted by Discerning Patients
              </h2>
            </div>

            {/* Filter Reviews by Treatment Type */}
            <div
              role="tablist"
              aria-label="Filter patient reviews by treatment type"
              className="flex flex-wrap lg:flex-nowrap items-center gap-2 shrink-0"
            >
              {TREATMENT_CATEGORIES.map((category) => {
                const isActive = reviewFilter === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setReviewFilter(category)}
                    className={`px-3.5 py-2 rounded-full text-[13px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#7A8B76] text-[#FAF8F5]'
                        : 'bg-[#F2EDE4]/70 text-[#5C5852] hover:bg-[#F2EDE4] hover:text-[#1E1E1E] border border-[#1E1E1E]/8'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReviews.map((review) => (
              <article
                key={review.id}
                className="animate-panel-fade flex flex-col justify-between rounded-2xl bg-white/80 border border-[#1E1E1E]/10 p-6 sm:p-7 shadow-[0_10px_30px_-22px_rgba(30,30,30,0.16)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-0.5 text-[#C5A47E]">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-[#C5A47E]" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#5C5852] bg-[#FAF8F5] border border-[#1E1E1E]/8 px-2.5 py-1 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7A8B76]" />
                      Verified Google Review
                    </span>
                  </div>

                  <Quote className="w-5 h-5 text-[#C5A47E]/60 mb-2" />
                  <p className="text-[14.5px] text-[#1E1E1E]/88 leading-relaxed">
                    {review.quote}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#1E1E1E]/8 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#F2EDE4] border border-[#C5A47E]/40 flex items-center justify-center text-xs font-semibold text-[#1E1E1E]">
                      {review.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1E1E1E] leading-none">
                        {review.patient}
                      </p>
                      <p className="text-[11.5px] text-[#7A8B76] font-medium mt-1">
                        {review.treatmentName}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] text-[#5C5852]">{review.date}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
