import React, { useState, useEffect } from 'react';
import { Calendar, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Treatments', href: '#treatments' },
  { label: 'Results', href: '#results' },
  { label: 'Skin Quiz', href: '#quiz' },
  { label: 'Specialist', href: '#specialist' },
  { label: 'Reviews', href: '#reviews' },
];

export default function Navbar({ onBookClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F5]/92 backdrop-blur-md border-b border-[#1E1E1E]/10 shadow-[0_4px_24px_-16px_rgba(30,30,30,0.18)]'
          : 'bg-[#FAF8F5]/80 backdrop-blur-sm border-b border-[#1E1E1E]/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
        <a href="#" className="flex flex-col group">
          <span className="font-serif text-2xl sm:text-[26px] tracking-[0.14em] font-medium text-[#1E1E1E] leading-none">
            AURELIA
          </span>
          <span className="text-[10px] tracking-[0.26em] uppercase text-[#7A8B76] font-medium mt-1">
            Derm &amp; Aesthetics
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] tracking-[0.06em] uppercase text-[#5C5852] hover:text-[#1E1E1E] transition-colors font-medium"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onBookClick()}
            className="hidden sm:inline-flex items-center gap-2 bg-[#1E1E1E] hover:bg-[#33312E] text-[#FAF8F5] text-[13px] font-medium tracking-[0.04em] px-5 py-2.5 rounded-full transition-colors cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-[#C5A47E]" />
            <span>Book Consultation</span>
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-full border border-[#1E1E1E]/12 text-[#1E1E1E] hover:bg-[#F2EDE4] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-[#1E1E1E]/8 bg-[#FAF8F5] px-5 py-5 space-y-4"
        >
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm tracking-[0.06em] uppercase text-[#1E1E1E] py-1.5 border-b border-[#1E1E1E]/6"
              >
                {item.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookClick();
            }}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#1E1E1E] text-[#FAF8F5] text-sm font-medium px-5 py-3 rounded-full cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#C5A47E]" />
            <span>Book a Consultation</span>
          </button>
        </div>
      )}
    </header>
  );
}
