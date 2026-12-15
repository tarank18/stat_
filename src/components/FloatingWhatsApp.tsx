import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildGeneralInquiryUrl } from '../config/whatsapp';

export function FloatingWhatsApp() {
  const href = buildGeneralInquiryUrl();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat and order via WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-[#BDE5DF] text-[#383344] shadow-[0_10px_28px_rgba(81,70,109,0.22)] ring-2 ring-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#a8dbd3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D] sm:right-6 sm:bottom-6 sm:h-12 sm:w-auto sm:rounded-2xl sm:px-4"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden text-xs font-semibold tracking-wide sm:inline whitespace-nowrap">
        Order on WhatsApp
      </span>
    </a>
  );
}
