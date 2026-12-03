import React, { useState, useEffect } from 'react';
import {
  X,
  Calendar,
  Clock,
  CheckCircle2,
  Printer,
  Download,
  MapPin,
  Video,
  Sparkles,
} from 'lucide-react';
import { TREATMENTS, TIME_SLOTS } from '../data/clinicData';

function toLocalIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getTomorrowIso() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return toLocalIsoDate(d);
}

function getTodayIso() {
  return toLocalIsoDate(new Date());
}

function isValidPhoneOrEmail(input) {
  const trimmed = input.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailPattern.test(trimmed)) return true;

  // Reject mixed letters in phone numbers and require 7 to 15 digits
  if (/[a-zA-Z]/.test(trimmed)) return false;
  const digitsOnly = trimmed.replace(/\D/g, '');
  return digitsOnly.length >= 7 && digitsOnly.length <= 15;
}

export default function BookingModal({ isOpen, initialTreatmentId, onClose }) {
  const [treatmentId, setTreatmentId] = useState(initialTreatmentId || 'consultation');
  const [date, setDate] = useState(getTomorrowIso);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [consultType, setConsultType] = useState('In-Clinic');
  const [patientName, setPatientName] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setTreatmentId(initialTreatmentId || 'consultation');
      setError('');
      if (confirmedBooking) {
        setConfirmedBooking(null);
        setDate(getTomorrowIso());
        setTimeSlot(TIME_SLOTS[0]);
        setConsultType('In-Clinic');
        setPatientName('');
        setContact('');
        setNotes('');
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialTreatmentId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedTreatmentObj = TREATMENTS.find((t) => t.id === treatmentId);
  const selectedTreatmentLabel = selectedTreatmentObj
    ? `${selectedTreatmentObj.name} (${selectedTreatmentObj.duration} · ${selectedTreatmentObj.priceFormatted})`
    : 'Comprehensive Dermatology Consultation (30 mins · ₹1,500)';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!patientName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!isValidPhoneOrEmail(contact)) {
      setError('Please enter a valid 7–15 digit phone number or email address.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    const referenceId = `AUR-${Math.floor(100000 + Math.random() * 900000)}`;
    const payload = {
      referenceId,
      treatmentName: selectedTreatmentObj
        ? selectedTreatmentObj.name
        : 'Comprehensive Dermatology Consultation',
      duration: selectedTreatmentObj ? selectedTreatmentObj.duration : '30 mins',
      price: selectedTreatmentObj ? selectedTreatmentObj.priceFormatted : '₹1,500',
      date,
      timeSlot,
      consultType,
      patientName: patientName.trim(),
      contact: contact.trim(),
      notes: notes.trim(),
      bookedAt: new Date().toLocaleString(),
    };

    // Optional zero-backend Web3Forms email dispatch when VITE_WEB3FORMS_KEY is configured
    const web3Key = import.meta.env.VITE_WEB3FORMS_KEY;
    if (web3Key) {
      try {
        await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `New Aurelia Consultation Request — ${payload.patientName}`,
            ...payload,
          }),
        });
      } catch {
        // Gracefully continue with instant local confirmation if offline
      }
    }

    setIsSubmitting(false);
    setConfirmedBooking(payload);
  };

  const handleDownloadSummary = () => {
    if (!confirmedBooking) return;
    const summaryText = [
      'AURELIA DERM & AESTHETICS — APPOINTMENT CONFIRMATION',
      '======================================================',
      `Booking Reference : ${confirmedBooking.referenceId}`,
      `Patient Name      : ${confirmedBooking.patientName}`,
      `Contact           : ${confirmedBooking.contact}`,
      `Treatment         : ${confirmedBooking.treatmentName}`,
      `Session Duration  : ${confirmedBooking.duration}`,
      `Starting Fee      : ${confirmedBooking.price}`,
      `Preferred Date    : ${confirmedBooking.date}`,
      `Time Slot         : ${confirmedBooking.timeSlot}`,
      `Consultation Mode : ${confirmedBooking.consultType}`,
      confirmedBooking.notes ? `Patient Notes     : ${confirmedBooking.notes}` : null,
      '',
      confirmedBooking.consultType === 'Video Consult'
        ? 'Video Consultation: A private encrypted HD session link will be sent 30 mins prior.'
        : 'Clinic Address: Aurelia Derm & Aesthetics, 14th Road, Bandra West, Mumbai 400050',
      'Lead Specialist: Dr. Ananya Rao (MD Dermatology)',
    ]
      .filter(Boolean)
      .join('\n');

    const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Aurelia-Booking-${confirmedBooking.referenceId}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1E1E1E]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-in relative w-full max-w-xl bg-[#FAF8F5] h-full overflow-y-auto shadow-2xl border-l border-[#1E1E1E]/12 flex flex-col">
        {/* Drawer Header */}
        <div className="sticky top-0 z-10 bg-[#FAF8F5]/95 backdrop-blur-md px-6 sm:px-8 py-5 border-b border-[#1E1E1E]/10 flex items-center justify-between no-print">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#7A8B76] font-semibold">
              Private Concierge Booking
            </p>
            <h2
              id="booking-drawer-title"
              className="font-serif text-2xl sm:text-[28px] font-medium text-[#1E1E1E] leading-tight"
            >
              {confirmedBooking ? 'Appointment Reserved' : 'Reserve Your Consultation'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking drawer"
            className="p-2 rounded-full border border-[#1E1E1E]/12 text-[#1E1E1E] hover:bg-[#F2EDE4] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 px-6 sm:px-8 py-7">
          {!confirmedBooking ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Treatment Selector */}
              <div>
                <label
                  htmlFor="booking-treatment"
                  className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] font-semibold mb-2"
                >
                  Select Treatment or Consultation
                </label>
                <select
                  id="booking-treatment"
                  value={treatmentId}
                  onChange={(e) => setTreatmentId(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#1E1E1E]/15 px-4 py-3 text-sm text-[#1E1E1E] focus:outline-none focus:border-[#C5A47E] focus:ring-1 focus:ring-[#C5A47E]"
                >
                  <option value="consultation">
                    Comprehensive Dermatology Consultation (30 mins · ₹1,500)
                  </option>
                  {TREATMENTS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.duration} · {t.priceFormatted})
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-[#7A8B76] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A47E]" />
                  <span>{selectedTreatmentLabel}</span>
                </p>
              </div>

              {/* Consultation Type Toggle */}
              <div>
                <span className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] font-semibold mb-2">
                  Consultation Type
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'In-Clinic', icon: MapPin, sub: 'Bandra West Suite' },
                    { value: 'Video Consult', icon: Video, sub: 'Private HD Link' },
                  ].map((mode) => {
                    const Icon = mode.icon;
                    const active = consultType === mode.value;
                    return (
                      <button
                        key={mode.value}
                        type="button"
                        onClick={() => setConsultType(mode.value)}
                        className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-[#1E1E1E] text-[#FAF8F5] border-[#1E1E1E]'
                            : 'bg-white text-[#1E1E1E] border-[#1E1E1E]/12 hover:border-[#C5A47E]'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            active ? 'text-[#C5A47E]' : 'text-[#7A8B76]'
                          }`}
                        />
                        <div>
                          <span className="block text-sm font-medium leading-none">
                            {mode.value}
                          </span>
                          <span
                            className={`block text-[11px] mt-1 ${
                              active ? 'text-[#FAF8F5]/75' : 'text-[#5C5852]'
                            }`}
                          >
                            {mode.sub}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preferred Date */}
              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] font-semibold mb-2"
                >
                  Preferred Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#7A8B76] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="booking-date"
                    type="date"
                    min={getTodayIso()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="w-full rounded-xl bg-white border border-[#1E1E1E]/15 pl-11 pr-4 py-3 text-sm text-[#1E1E1E] focus:outline-none focus:border-[#C5A47E] focus:ring-1 focus:ring-[#C5A47E]"
                  />
                </div>
              </div>

              {/* Preferred Time Slot Pills */}
              <div>
                <span className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] font-semibold mb-2">
                  Preferred Time Slot
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {TIME_SLOTS.map((slot) => {
                    const active = timeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#7A8B76] text-[#FAF8F5] border-[#7A8B76] shadow-xs'
                            : 'bg-white text-[#1E1E1E] border-[#1E1E1E]/14 hover:border-[#C5A47E]'
                        }`}
                      >
                        <Clock className="w-3 h-3" />
                        <span>{slot}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Patient Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] font-semibold mb-2"
                  >
                    Patient Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    placeholder="e.g., Rhea Sharma"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    required
                    className="w-full rounded-xl bg-white border border-[#1E1E1E]/15 px-4 py-3 text-sm text-[#1E1E1E] placeholder:text-[#5C5852]/50 focus:outline-none focus:border-[#C5A47E] focus:ring-1 focus:ring-[#C5A47E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-contact"
                    className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] font-semibold mb-2"
                  >
                    Phone or Email *
                  </label>
                  <input
                    id="booking-contact"
                    type="text"
                    placeholder="+91 98XXX XXXXX or email"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    required
                    className="w-full rounded-xl bg-white border border-[#1E1E1E]/15 px-4 py-3 text-sm text-[#1E1E1E] placeholder:text-[#5C5852]/50 focus:outline-none focus:border-[#C5A47E] focus:ring-1 focus:ring-[#C5A47E]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] font-semibold mb-2"
                >
                  Skin Notes (Optional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  placeholder="Upcoming event date, active skincare prescriptions, or sensitivities..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#1E1E1E]/15 px-4 py-2.5 text-sm text-[#1E1E1E] placeholder:text-[#5C5852]/50 focus:outline-none focus:border-[#C5A47E] focus:ring-1 focus:ring-[#C5A47E]"
                />
              </div>

              {error && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
                  {error}
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#1E1E1E] hover:bg-[#312F2C] disabled:opacity-60 text-[#FAF8F5] text-sm font-medium py-4 px-6 rounded-full shadow-md transition-all cursor-pointer"
                >
                  {isSubmitting ? 'Confirming Reservation...' : 'Confirm Appointment Request'}
                </button>
                <p className="mt-3 text-center text-[11.5px] text-[#5C5852]">
                  Zero prepayment required. Reschedule anytime up to 12 hours prior.
                </p>
              </div>
            </form>
          ) : (
            /* Polished Confirmation Screen */
            <div className="animate-panel-fade space-y-6">
              <div
                id="printable-booking-summary"
                className="rounded-2xl bg-white border border-[#C5A47E]/45 p-6 sm:p-8 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#1E1E1E]/10">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-[#7A8B76]/15 text-[#5F6F5B] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#7A8B76] font-semibold">
                        Confirmed Request
                      </span>
                      <h3 className="font-serif text-2xl font-medium text-[#1E1E1E]">
                        We Look Forward to Welcoming You
                      </h3>
                    </div>
                  </div>
                </div>

                <dl className="mt-6 space-y-3.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5C5852]">Reference ID</dt>
                    <dd className="font-semibold text-[#1E1E1E] tracking-wide">
                      {confirmedBooking.referenceId}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5C5852]">Treatment</dt>
                    <dd className="font-medium text-[#1E1E1E] text-right">
                      {confirmedBooking.treatmentName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5C5852]">Duration &amp; Fee</dt>
                    <dd className="font-medium text-[#1E1E1E]">
                      {confirmedBooking.duration} · {confirmedBooking.price}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5C5852]">Date &amp; Time</dt>
                    <dd className="font-medium text-[#1E1E1E]">
                      {confirmedBooking.date} at {confirmedBooking.timeSlot}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5C5852]">Format</dt>
                    <dd className="font-medium text-[#1E1E1E]">
                      {confirmedBooking.consultType}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5C5852]">Patient</dt>
                    <dd className="font-medium text-[#1E1E1E] text-right">
                      {confirmedBooking.patientName} ({confirmedBooking.contact})
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 pt-5 border-t border-[#1E1E1E]/8 text-xs text-[#5C5852] leading-relaxed">
                  {confirmedBooking.consultType === 'Video Consult' ? (
                    <>
                      <strong className="text-[#1E1E1E]">Video Consultation:</strong> Your private encrypted HD consultation link with Dr. Ananya Rao, MD will be dispatched 30 minutes before your slot.
                    </>
                  ) : (
                    <>
                      <strong className="text-[#1E1E1E]">Clinic Location:</strong> Aurelia Derm &amp; Aesthetics, 14th Road, Bandra West, Mumbai · Lead Specialist: Dr. Ananya Rao, MD.
                    </>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-full border border-[#1E1E1E]/18 bg-white hover:bg-[#F2EDE4] text-sm font-medium text-[#1E1E1E] transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-[#7A8B76]" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSummary}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-[#1E1E1E] hover:bg-[#312F2C] text-sm font-medium text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#C5A47E]" />
                  <span>Download Summary</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full text-center text-xs uppercase tracking-[0.16em] text-[#5C5852] hover:text-[#1E1E1E] py-2 no-print cursor-pointer"
              >
                Return to Clinic Page
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
