import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TreatmentMenu from './components/TreatmentMenu';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import SkinQuiz from './components/SkinQuiz';
import DoctorAndReviews from './components/DoctorAndReviews';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';

export default function App() {
  const [bookingState, setBookingState] = useState({
    isOpen: false,
    treatmentId: '',
  });

  const openBooking = (treatmentId = '') => {
    setBookingState({ isOpen: true, treatmentId });
  };

  const closeBooking = () => {
    setBookingState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1E1E1E]">
      <Navbar onBookClick={openBooking} />

      <main className="flex-1">
        <Hero onBookClick={openBooking} />
        <TreatmentMenu onSelectTreatment={openBooking} />
        <BeforeAfterSlider onBookTreatment={openBooking} />
        <SkinQuiz onBookRecommended={openBooking} />
        <DoctorAndReviews onBookClick={openBooking} />
      </main>

      <Footer onBookClick={openBooking} />

      <BookingModal
        isOpen={bookingState.isOpen}
        initialTreatmentId={bookingState.treatmentId}
        onClose={closeBooking}
      />
    </div>
  );
}
