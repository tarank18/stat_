import React from 'react';
import { BrandFlowerIcon, HandDrawnSparkle, StationeryImage } from './BotanicalMotifs';

export function BrandStorySection() {
  return (
    <section
      id="our-story"
      className="paper-texture bg-white py-20 sm:py-24"
      aria-labelledby="story-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Editorial Magazine Text Column */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[#51466D] uppercase">
              <HandDrawnSparkle className="h-3.5 w-3.5" />
              <span>Our Story</span>
            </div>

            <h2
              id="story-heading"
              className="mt-3 font-display text-3xl leading-[1.12] font-semibold tracking-tight text-[#383344] text-balance sm:text-4xl"
            >
              Not just stationery.
              <br />
              <span className="italic text-[#51466D]">A little everyday magic.</span>
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#383344]/85">
              <p>
                PAPERBLOOM was imagined for people who find happiness in fresh notebooks,
                colourful pens, perfectly organised planners and little creative moments.
              </p>
              <p>
                We believe stationery is more than paper and pens. It&apos;s a way to express
                yourself, organise your thoughts and make everyday life a little more beautiful.
              </p>
            </div>

            {/* Subtle Pastel Studio Notes */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#EAE4F7]/75 p-5">
                <p className="font-display text-2xl font-semibold text-[#51466D] tabular-nums">
                  100 GSM+
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#383344]/80">
                  Thick archival paper made to love gel ink &amp; mild highlighters.
                </p>
              </div>
              <div className="rounded-2xl bg-[#F5D9E7]/65 p-5">
                <p className="font-display text-2xl font-semibold text-[#51466D]">
                  Hand-packed
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#383344]/80">
                  Wrapped in pastel tissue with a tiny thank-you sticker on every parcel.
                </p>
              </div>
            </div>
          </div>

          {/* Magazine Photo Collage */}
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-7 overflow-hidden rounded-3xl bg-[#EAE4F7] p-2.5 shadow-[0_14px_36px_rgba(81,70,109,0.08)]">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl">
                  <StationeryImage
                    src="/src/assets/images/product_daily_journal_1797325603410.jpg"
                    alt="Close-up of matte lavender hardcover notebook with embossed botanical emblem"
                    fallbackTitle="The Daily Journal"
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="col-span-5 flex flex-col gap-4 pt-8">
                <div className="overflow-hidden rounded-3xl bg-[#DDF1EC] p-2.5 shadow-[0_14px_36px_rgba(81,70,109,0.08)]">
                  <div className="aspect-square overflow-hidden rounded-2xl">
                    <StationeryImage
                      src="/src/assets/images/product_gel_pens_1797325606521.jpg"
                      alt="Pastel matte gel pens aligned neatly"
                      fallbackTitle="Dreamy Gel Pens"
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between rounded-3xl bg-[#EAE4F7]/70 p-5">
                  <BrandFlowerIcon className="h-7 w-7" />
                  <p className="mt-3 font-display text-sm leading-snug italic text-[#51466D]">
                    Designed for students, journal keepers &amp; pastel desk dreamers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
