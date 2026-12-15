import React from 'react';
import { DoodleDeskPen, DoodleNotebook, DoodleTulip } from './BotanicalMotifs';

const BRAND_PILLARS = [
  {
    number: '01.',
    title: 'Designed to inspire',
    description: 'Beautiful stationery for everyday creativity.',
    bgClass: 'bg-[#EAE4F7]/75',
    Illustration: DoodleNotebook,
  },
  {
    number: '02.',
    title: 'Little details, big joy',
    description: 'Thoughtful details that make ordinary stationery special.',
    bgClass: 'bg-[#DDF1EC]/85',
    Illustration: DoodleTulip,
  },
  {
    number: '03.',
    title: 'Your space, your style',
    description: 'Products that make your study desk feel like your happy place.',
    bgClass: 'bg-[#F5D9E7]/65',
    Illustration: DoodleDeskPen,
  },
];

export function BrandIntroSection() {
  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="intro-heading">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="intro-heading"
            className="font-display text-3xl font-semibold tracking-tight text-[#383344] text-balance sm:text-4xl"
          >
            A little colour. A lot of creativity.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#383344]/80 sm:text-lg">
            From the first page of your journal to the last-minute notes before an exam,
            PAPERBLOOM brings joy to every little stationery moment.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {BRAND_PILLARS.map((pillar) => {
            const IconComponent = pillar.Illustration;
            return (
              <div
                key={pillar.number}
                className={`flex flex-col justify-between rounded-3xl p-7 transition-transform duration-200 hover:-translate-y-0.5 ${pillar.bgClass}`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-display text-2xl font-semibold text-[#51466D] tabular-nums">
                    {pillar.number}
                  </span>
                  <div className="rounded-2xl bg-white/80 p-2.5 shadow-xs">
                    <IconComponent className="h-9 w-9" />
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="font-display text-xl font-semibold text-[#383344]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#383344]/80">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
