import React from 'react';
import { MapPin, Phone, Clock, Calendar } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Footer({ onBookClick }) {
  return (
    <footer className="bg-[#1E1E1E] text-[#FAF8F5] pt-16 pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5">
            <BrandLogo variant="light" />
            <p className="mt-4 text-sm text-[#FAF8F5]/75 leading-relaxed max-w-sm">
              A private sanctuary for evidence-based clinical dermatology, regenerative facials, and subtle US-FDA approved laser aesthetics.
            </p>
            <button
              type="button"
              onClick={() => onBookClick()}
              className="mt-6 inline-flex items-center gap-2 bg-[#FAF8F5] hover:bg-[#F2EDE4] text-[#1E1E1E] text-xs uppercase tracking-[0.14em] font-semibold px-5 py-3 rounded-full transition-colors cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-[#A6845E]" />
              <span>Book Consultation</span>
            </button>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm text-[#FAF8F5]/80">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C5A47E] font-semibold mb-3">
              Flagship Sanctuary
            </p>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#C5A47E] mt-0.5 shrink-0" />
              <span>Level 2, Atelier House, 14th Road, Bandra West, Mumbai 400050</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#C5A47E] shrink-0" />
              <span>Tue – Sun · 10:00 AM – 7:30 PM (By Appointment)</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#C5A47E] shrink-0" />
              <div className="flex flex-wrap items-center gap-x-1.5">
                <a href="tel:+912248903210" className="hover:text-white transition-colors">
                  +91 22 4890 3210
                </a>
                <span>·</span>
                <a
                  href="mailto:concierge@aureliaderm.in"
                  className="hover:text-white transition-colors"
                >
                  concierge@aureliaderm.in
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm text-[#FAF8F5]/75">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C5A47E] font-semibold mb-3">
              Explore
            </p>
            <a href="#treatments" className="block hover:text-white transition-colors">
              Treatment Menu
            </a>
            <a href="#results" className="block hover:text-white transition-colors">
              Clinical Results
            </a>
            <a href="#quiz" className="block hover:text-white transition-colors">
              Find Your Treatment Quiz
            </a>
            <a href="#specialist" className="block hover:text-white transition-colors">
              Dr. Ananya Rao, MD
            </a>
            <a href="#reviews" className="block hover:text-white transition-colors">
              Patient Reviews
            </a>
            <a href="#faq" className="block hover:text-white transition-colors">
              Patient FAQ
            </a>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF8F5]/55">
          <span>© {new Date().getFullYear()} Aurelia Derm &amp; Aesthetics. All rights reserved.</span>
          <span>100% Dermatologist-Led Care · US-FDA Cleared Protocols</span>
        </div>
      </div>
    </footer>
  );
}
