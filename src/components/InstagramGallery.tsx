import React from 'react';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { WHATSAPP_CONFIG } from '../config/whatsapp';
import {
  StationeryImage,
  StickerPackStudioVisual,
  WashiTapeStudioVisual,
} from './BotanicalMotifs';

interface GalleryTile {
  id: string;
  caption: string;
  type: 'photo' | 'sticker-studio' | 'washi-studio';
  src?: string;
  alt: string;
  objectPosition?: string;
}

const GALLERY_TILES: GalleryTile[] = [
  {
    id: 'ig-1',
    caption: 'Morning pastel flat-lay',
    type: 'photo',
    src: '/src/assets/images/hero_stationery_flatlay_1797325602707.jpg',
    alt: 'Pastel lavender and teal stationery flat-lay on white linen desk',
    objectPosition: 'object-center',
  },
  {
    id: 'ig-2',
    caption: 'Sunday reset desk setup',
    type: 'photo',
    src: '/src/assets/images/lifestyle_study_desk_1797325605600.jpg',
    alt: 'Sunlit study desk with open journal, weekly planner, and ceramic vase',
    objectPosition: 'object-center',
  },
  {
    id: 'ig-3',
    caption: 'Linen cover & ribbon detail',
    type: 'photo',
    src: '/src/assets/images/product_daily_journal_1797325603410.jpg',
    alt: 'Close-up of pastel lavender daily journal notebook',
    objectPosition: 'object-center',
  },
  {
    id: 'ig-4',
    caption: 'Die-cut sticker sheets',
    type: 'sticker-studio',
    alt: 'Pastel floral and desk doodle sticker pack sheets',
  },
  {
    id: 'ig-5',
    caption: 'Soft-toned study notes',
    type: 'photo',
    src: '/src/assets/images/product_highlighters_1797325605487.jpg',
    alt: 'Four pastel study highlighters in teal, lavender, rose, and buttercream',
    objectPosition: 'object-center',
  },
  {
    id: 'ig-6',
    caption: 'Week 24 planning spread',
    type: 'photo',
    src: '/src/assets/images/product_weekly_planner_1797325605891.jpg',
    alt: 'Open weekly planner paired with pastel teal gel pens',
    objectPosition: 'object-center',
  },
];

export function InstagramGallery() {
  return (
    <section
      className="bg-[#FAF8FD] py-20 sm:py-24"
      aria-labelledby="instagram-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#51466D] uppercase">
              {WHATSAPP_CONFIG.instagramHandle}
            </p>
            <h2
              id="instagram-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#383344] text-balance sm:text-4xl"
            >
              Our little corner of creativity.
            </h2>
          </div>

          <a
            href={WHATSAPP_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-xl bg-[#BDE5DF] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#383344] uppercase transition-colors hover:bg-[#a8dbd3] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D] sm:self-auto"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            <span>Follow Along</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {GALLERY_TILES.map((tile) => (
            <a
              key={tile.id}
              href={WHATSAPP_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_6px_20px_rgba(81,70,109,0.06)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D]"
            >
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                {tile.type === 'sticker-studio' ? (
                  <StickerPackStudioVisual className="h-full w-full scale-95 transition-transform duration-300 group-hover:scale-105" />
                ) : tile.type === 'washi-studio' ? (
                  <WashiTapeStudioVisual className="h-full w-full scale-95 transition-transform duration-300 group-hover:scale-105" />
                ) : (
                  <StationeryImage
                    src={tile.src}
                    alt={tile.alt}
                    fallbackTitle={tile.caption}
                    className="h-full w-full"
                    imgClassName={`h-full w-full object-cover ${tile.objectPosition ?? ''} transition-transform duration-300 group-hover:scale-105`}
                  />
                )}

                {/* Measured Scrim Overlay on Hover */}
                <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-[#383344]/80 via-[#383344]/25 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <span className="text-xs font-medium text-white">{tile.caption}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
