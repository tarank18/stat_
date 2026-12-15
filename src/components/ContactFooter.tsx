import React, { useState } from 'react';
import { Check, Copy, Instagram, Mail, MessageCircle, Clock, Package } from 'lucide-react';
import { buildGeneralInquiryUrl, WHATSAPP_CONFIG } from '../config/whatsapp';
import { FILTER_TABS, FilterCategory } from '../data/products';
import { BrandFlowerIcon } from './BotanicalMotifs';

interface ContactFooterProps {
  onSelectCategoryFromFooter: (category: FilterCategory) => void;
}

export function ContactFooter({ onSelectCategoryFromFooter }: ContactFooterProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_CONFIG.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback safely if clipboard permissions are restricted
      setCopiedEmail(false);
    }
  };

  const whatsappContactUrl = buildGeneralInquiryUrl(
    `Hello PAPERBLOOM!\n\nI would love to get in touch regarding your stationery collection and ordering details.`
  );

  return (
    <>
      {/* Pastel Lavender Contact Section */}
      <section
        id="contact"
        className="paper-texture bg-[#DCD2F4]/75 py-20 sm:py-24"
        aria-labelledby="contact-heading"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="rounded-[2rem] bg-white p-8 shadow-[0_16px_44px_rgba(81,70,109,0.08)] sm:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-widest text-[#51466D] uppercase">
                  Say Hello
                </p>
                <h2
                  id="contact-heading"
                  className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#383344] text-balance sm:text-4xl"
                >
                  Let&apos;s make something beautiful.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#383344]/80">
                  Have a question about paper GSM, custom gift hampers, bulk study kits, or
                  delivery timelines? Chat with us directly on WhatsApp—no automated bots, just real
                  stationery lovers.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <a
                    href={whatsappContactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#BDE5DF] px-6 py-3 text-xs font-semibold tracking-wider text-[#383344] uppercase transition-colors hover:bg-[#a8dbd3] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>

                  <a
                    href={WHATSAPP_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#EAE4F7] px-5 py-3 text-xs font-semibold tracking-wider text-[#51466D] uppercase transition-colors hover:bg-[#DCD2F4] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D]"
                  >
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                    <span>{WHATSAPP_CONFIG.instagramHandle}</span>
                  </a>
                </div>
              </div>

              {/* Studio Details Card */}
              <div className="rounded-3xl bg-[#FAF8FD] p-6 sm:p-7 lg:col-span-5">
                <h3 className="text-xs font-semibold tracking-widest text-[#51466D] uppercase">
                  Studio Desk &amp; Ordering Details
                </h3>

                <ul className="mt-5 space-y-4 text-sm text-[#383344]">
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#51466D]" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <span className="block text-xs text-[#383344]/60">Email Us</span>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2">
                        <a
                          href={`mailto:${WHATSAPP_CONFIG.email}`}
                          className="font-medium text-[#383344] underline decoration-[#51466D]/30 underline-offset-4 hover:text-[#51466D]"
                        >
                          {WHATSAPP_CONFIG.email}
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#EAE4F7] px-2 py-1 text-[11px] font-medium text-[#51466D] transition-colors hover:bg-[#DCD2F4]"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="h-3 w-3" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#51466D]" aria-hidden="true" />
                    <div>
                      <span className="block text-xs text-[#383344]/60">WhatsApp Studio Hours</span>
                      <span className="mt-0.5 block font-medium text-[#383344]">
                        {WHATSAPP_CONFIG.studioHours}
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Package className="mt-0.5 h-4 w-4 shrink-0 text-[#51466D]" aria-hidden="true" />
                    <div>
                      <span className="block text-xs text-[#383344]/60">Packaging &amp; Dispatch</span>
                      <span className="mt-0.5 block font-medium text-[#383344]">
                        {WHATSAPP_CONFIG.dispatchNote}
                      </span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Lavender Footer */}
      <footer className="bg-[#51466D] py-14 text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand Summary */}
            <div className="lg:col-span-5">
              <a
                href="#home"
                className="inline-flex items-center gap-2.5 font-display text-2xl font-semibold tracking-tight text-white"
              >
                <BrandFlowerIcon className="h-6 w-6 shrink-0" />
                <span>PAPERBLOOM.</span>
              </a>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#EAE4F7]/90">
                Make ordinary days a little more colourful. Thoughtfully curated stationery made for
                notes, journals, and everyday creativity.
              </p>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold tracking-widest text-[#BDE5DF] uppercase">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#EAE4F7]/90">
                <li>
                  <a href="#home" className="transition-colors hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#shop" className="transition-colors hover:text-white">
                    Shop
                  </a>
                </li>
                <li>
                  <a href="#collections" className="transition-colors hover:text-white">
                    Collections
                  </a>
                </li>
                <li>
                  <a href="#our-story" className="transition-colors hover:text-white">
                    Our Story
                  </a>
                </li>
                <li>
                  <a href="#contact" className="transition-colors hover:text-white">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Product Categories */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold tracking-widest text-[#BDE5DF] uppercase">
                Categories
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#EAE4F7]/90">
                {FILTER_TABS.filter((t) => t.id !== 'ALL').map((tab) => (
                  <li key={tab.id}>
                    <button
                      type="button"
                      onClick={() => onSelectCategoryFromFooter(tab.id)}
                      className="text-left transition-colors hover:text-white"
                    >
                      {tab.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social & Ordering */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-widest text-[#BDE5DF] uppercase">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#EAE4F7]/90">
                <li>
                  <a
                    href={whatsappContactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4 text-[#BDE5DF]" aria-hidden="true" />
                    <span>WhatsApp Concierge</span>
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <Instagram className="h-4 w-4 text-[#BDE5DF]" aria-hidden="true" />
                    <span>{WHATSAPP_CONFIG.instagramHandle}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${WHATSAPP_CONFIG.email}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-[#BDE5DF]" aria-hidden="true" />
                    <span>{WHATSAPP_CONFIG.email}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#EAE4F7]/75 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} PAPERBLOOM. All rights reserved.</p>
            <p>Make ordinary days a little more colourful.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
