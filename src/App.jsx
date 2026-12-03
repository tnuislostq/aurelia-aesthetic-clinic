import React, { useState, useEffect } from 'react';
import { CalendarCheck, X } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TreatmentMenu from './components/TreatmentMenu';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import SkinQuiz from './components/SkinQuiz';
import DoctorAndReviews from './components/DoctorAndReviews';
import FaqSection from './components/FaqSection';
import MobileConciergeBar from './components/MobileConciergeBar';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';

const STORAGE_KEY = 'aurelia_upcoming_booking';

function loadSavedBooking() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [bookingState, setBookingState] = useState({
    isOpen: false,
    treatmentId: '',
    planMode: 'single',
    viewingBooking: null,
  });

  const [savedBooking, setSavedBooking] = useState(loadSavedBooking);

  useEffect(() => {
    const sections = document.querySelectorAll('.reveal-section');
    if (!sections.length) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      sections.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openBooking = (treatmentId = '', planMode = 'single') => {
    setBookingState({
      isOpen: true,
      treatmentId,
      planMode,
      viewingBooking: null,
    });
  };

  const openSavedBooking = () => {
    if (!savedBooking) return;
    setBookingState({
      isOpen: true,
      treatmentId: '',
      planMode: 'single',
      viewingBooking: savedBooking,
    });
  };

  const closeBooking = () => {
    setBookingState((prev) => ({
      ...prev,
      isOpen: false,
      viewingBooking: null,
    }));
  };

  const handleBookingConfirmed = (payload) => {
    setSavedBooking(payload);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  };

  const handleClearSavedBooking = () => {
    setSavedBooking(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1E1E1E]">
      {savedBooking && (
        <div className="bg-[#1E1E1E] text-[#FAF8F5] text-xs px-4 py-2.5 border-b border-[#C5A47E]/30 no-print">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <CalendarCheck className="w-3.5 h-3.5 text-[#C5A47E] shrink-0" />
              <span className="truncate">
                Upcoming Visit: <strong>{savedBooking.treatmentName}</strong> ·{' '}
                {savedBooking.date} at {savedBooking.timeSlot} (
                {savedBooking.referenceId})
              </span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={openSavedBooking}
                className="underline underline-offset-4 text-[#C5A47E] hover:text-white font-medium cursor-pointer"
              >
                View Summary
              </button>
              <button
                type="button"
                aria-label="Dismiss saved booking reminder"
                onClick={handleClearSavedBooking}
                className="text-[#FAF8F5]/65 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      <Navbar onBookClick={openBooking} />

      <main className="flex-1">
        <Hero onBookClick={openBooking} />
        <div className="reveal-section">
          <TreatmentMenu onSelectTreatment={openBooking} />
        </div>
        <div className="reveal-section">
          <BeforeAfterSlider onBookTreatment={openBooking} />
        </div>
        <div className="reveal-section">
          <SkinQuiz onBookRecommended={openBooking} />
        </div>
        <div className="reveal-section">
          <DoctorAndReviews onBookClick={openBooking} />
        </div>
        <div className="reveal-section">
          <FaqSection onBookClick={openBooking} />
        </div>
      </main>

      <Footer onBookClick={openBooking} />
      <MobileConciergeBar onBookClick={openBooking} />

      <BookingModal
        isOpen={bookingState.isOpen}
        initialTreatmentId={bookingState.treatmentId}
        initialPlanMode={bookingState.planMode}
        viewingBooking={bookingState.viewingBooking}
        onBookingConfirmed={handleBookingConfirmed}
        onClose={closeBooking}
      />
    </div>
  );
}
