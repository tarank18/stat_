import React, { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { buildGeneralInquiryUrl } from '../config/whatsapp';
import { BrandFlowerIcon } from './BotanicalMotifs';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#shop' },
  { label: 'Collections', href: '#collections' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const whatsappHref = buildGeneralInquiryUrl();

  const handleMobileNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#51466D]/10 bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Brand wordmark + icon */}
        <a
          href="#home"
          className="inline-flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-[#51466D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D]"
        >
          <BrandFlowerIcon className="h-6 w-6 shrink-0" />
          <span>PAPERBLOOM.</span>
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="relative py-1 text-sm font-medium text-[#383344]/85 transition-colors hover:text-[#51466D] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#51466D] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#51466D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[40px] items-center gap-2 rounded-xl bg-[#BDE5DF] px-4 py-2 text-xs font-semibold tracking-wide text-[#383344] transition-colors duration-150 hover:bg-[#a9dcd4] whitespace-nowrap shrink-0 sm:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>ORDER VIA WHATSAPP</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAE4F7]/70 text-[#51466D] transition-colors hover:bg-[#DCD2F4] md:hidden focus-visible:outline-2 focus-visible:outline-[#51466D]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`overflow-hidden border-t border-[#51466D]/10 bg-white transition-all duration-200 md:hidden ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 border-t-0'
        }`}
      >
        <nav className="flex flex-col gap-1 px-5 py-4" aria-label="Mobile navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={handleMobileNavClick}
              className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#383344] transition-colors hover:bg-[#EAE4F7]/70 hover:text-[#51466D]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleMobileNavClick}
            className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#BDE5DF] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#383344] transition-colors hover:bg-[#a9dcd4]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>ORDER VIA WHATSAPP</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
