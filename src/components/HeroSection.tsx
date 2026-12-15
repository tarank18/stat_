import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HandDrawnSparkle, StationeryImage } from './BotanicalMotifs';

export function HeroSection() {
  return (
    <section
      id="home"
      className="paper-texture relative overflow-hidden bg-gradient-to-b from-[#EAE4F7] via-[#EAE4F7]/75 to-white py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle organic pastel background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#DCD2F4]/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#DDF1EC]/70 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[#51466D] uppercase">
              <HandDrawnSparkle className="h-3.5 w-3.5 text-[#51466D]" />
              <span>Your little happy place</span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2.5rem,4.5vw,3.9rem)] leading-[1.06] font-semibold tracking-tight text-[#383344] text-balance">
              Make space
              <br />
              for more{' '}
              <span className="italic text-[#51466D]">creativity.</span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#383344]/80 sm:text-lg">
              Thoughtfully curated stationery to make your notes prettier, your ideas
              bigger and your everyday moments more creative.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#shop"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#BDE5DF] px-6 py-3 text-xs font-semibold tracking-wider text-[#383344] uppercase shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#a9dcd4] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#our-story"
                className="inline-flex min-h-[46px] items-center rounded-xl bg-white/90 px-6 py-3 text-xs font-semibold tracking-wider text-[#51466D] uppercase shadow-[0_4px_14px_rgba(81,70,109,0.06)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D]"
              >
                Discover Our World
              </a>
            </div>

            <p className="mt-8 text-xs font-medium tracking-widest text-[#51466D]/75 uppercase">
              Good things start with a blank page.
            </p>
          </div>

          {/* Right Column: Flat-lay composition */}
          <div className="relative flex flex-col lg:col-span-6">
            <div className="relative flex-1 overflow-hidden rounded-[2rem] bg-white p-3 shadow-[0_18px_48px_rgba(81,70,109,0.12)] sm:p-4">
              <div className="relative aspect-[4/3] h-full w-full overflow-hidden rounded-[1.35rem]">
                <StationeryImage
                  src="/src/assets/images/hero_stationery_flatlay_1797325602707.jpg"
                  alt="Overhead flat-lay of pastel lavender and teal notebooks, coloured gel pens, highlighters, patterned washi tapes, flower stickers, and pink sticky notes"
                  fallbackTitle="PAPERBLOOM Studio Flat-Lay"
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>

              {/* Tactile pinned stationery notes */}
              <div className="animate-soft-float pointer-events-none absolute top-7 left-7 hidden rounded-xl bg-white/95 px-3.5 py-2 shadow-[0_8px_20px_rgba(81,70,109,0.12)] backdrop-blur-xs sm:block">
                <span className="block h-1.5 w-8 rounded-full bg-[#DCD2F4]" />
                <span className="mt-1.5 block text-[11px] font-semibold tracking-wider text-[#51466D] uppercase">
                  Stay Creative
                </span>
              </div>

              <div className="animate-soft-float-delayed pointer-events-none absolute right-7 bottom-7 hidden rounded-xl bg-[#DDF1EC]/95 px-3.5 py-2 shadow-[0_8px_20px_rgba(81,70,109,0.12)] backdrop-blur-xs sm:block">
                <span className="block h-1.5 w-8 rounded-full bg-[#51466D]/40" />
                <span className="mt-1.5 block text-[11px] font-semibold tracking-wider text-[#383344] uppercase">
                  Made For Your Desk
                </span>
              </div>

              <div className="animate-soft-float pointer-events-none absolute bottom-8 left-8 hidden rounded-xl bg-[#F5D9E7]/95 px-3.5 py-2 shadow-[0_8px_20px_rgba(81,70,109,0.12)] backdrop-blur-xs md:block">
                <span className="block text-[11px] font-semibold tracking-wider text-[#51466D] uppercase">
                  Plan Your Dreams
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
