import React from 'react';
import { DoodleTulip, StationeryImage } from './BotanicalMotifs';

export function LifestyleSection() {
  return (
    <section
      className="bg-[#DDF1EC]/65 py-20 sm:py-24"
      aria-labelledby="lifestyle-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Large Lifestyle Desk Photography */}
          <div className="lg:col-span-7">
            <div className="h-full overflow-hidden rounded-[2rem] bg-white p-3 shadow-[0_18px_48px_rgba(81,70,109,0.1)] sm:p-4">
              <div className="aspect-[4/3] h-full w-full overflow-hidden rounded-[1.35rem]">
                <StationeryImage
                  src="/src/assets/images/lifestyle_study_desk_1797325605600.jpg"
                  alt="Sunlit Pinterest-inspired pastel desk setup with open lavender journal, weekly planner, ceramic pen cup, and dried florals"
                  fallbackTitle="Your Happy Desk Setup"
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Editorial Copy & Handwritten-Style Quote Card */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest text-[#51466D] uppercase">
              Everyday Rituals
            </p>
            <h2
              id="lifestyle-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#383344] text-balance sm:text-4xl"
            >
              Your desk is your happy place.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#383344]/85">
              Make room for ideas, little doodles, big dreams and everything in between. Your
              creative corner deserves something special.
            </p>

            {/* Tactile stationery note quote with washi-tape strip */}
            <figure className="relative mt-8 rounded-2xl bg-white p-6 shadow-[0_10px_28px_rgba(81,70,109,0.08)] sm:p-7">
              <span
                aria-hidden="true"
                className="absolute -top-2.5 left-8 h-5 w-20 -rotate-2 rounded-xs bg-[#DCD2F4]/85"
              />
              <div className="flex items-start justify-between gap-4">
                <blockquote className="font-display text-xl leading-snug italic text-[#51466D] sm:text-2xl">
                  &ldquo;Create a life you love, one little note at a time.&rdquo;
                </blockquote>
                <DoodleTulip className="h-9 w-9 shrink-0 opacity-85" />
              </div>
              <figcaption className="mt-3 text-xs font-medium tracking-wider text-[#383344]/60 uppercase">
                PAPERBLOOM Studio Note
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
