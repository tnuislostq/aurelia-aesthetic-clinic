import React, { useState, useEffect } from 'react';
import { Calendar, MessageCircle } from 'lucide-react';

export default function MobileConciergeBar({ onBookClick }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  const whatsappText = encodeURIComponent(
    'Hello Aurelia Derm Concierge, I would like guidance on booking a skin consultation with Dr. Ananya Rao.'
  );

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-t border-[#1E1E1E]/12 px-4 py-3 shadow-[0_-8px_28px_-14px_rgba(30,30,30,0.22)] animate-panel-fade no-print">
      <div className="flex items-center gap-2.5 max-w-md mx-auto">
        <a
          href={`https://wa.me/912248903210?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full border border-[#7A8B76]/50 bg-[#7A8B76]/10 text-[#1E1E1E] text-xs font-semibold shrink-0"
        >
          <MessageCircle className="w-4 h-4 text-[#5F6F5B]" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => onBookClick()}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1E1E1E] text-[#FAF8F5] text-xs font-medium py-3 px-4 rounded-full cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5 text-[#C5A47E]" />
          <span>Book Consultation</span>
        </button>
      </div>
    </div>
  );
}
