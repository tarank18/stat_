import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COLLECTION_MOODS, CollectionMoodId } from '../data/products';
import { StationeryImage } from './BotanicalMotifs';

interface FeaturedCollectionsProps {
  onExploreCollection: (collectionId: CollectionMoodId) => void;
}

export function FeaturedCollections({ onExploreCollection }: FeaturedCollectionsProps) {
  return (
    <section
      id="collections"
      className="bg-white py-20 sm:py-24"
      aria-labelledby="collections-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#51466D] uppercase">
              Curated Edits
            </p>
            <h2
              id="collections-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#383344] text-balance sm:text-4xl"
            >
              Find your creative mood.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#383344]/75">
            Select a mood edit below to jump straight into its hand-picked desk essentials.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {COLLECTION_MOODS.map((collection) => (
            <article
              key={collection.id}
              className={`group flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition-transform duration-200 hover:-translate-y-0.5 ${collection.bgClass}`}
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold tracking-widest text-[#51466D] uppercase">
                  <span>Edit {collection.index}</span>
                  <span>{collection.subtitle}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold text-[#383344]">
                  {collection.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#383344]/80">
                  {collection.description}
                </p>
              </div>

              <div className="mt-6">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-white p-2 shadow-xs">
                  <StationeryImage
                    src={collection.imageSrc}
                    alt={collection.imageAlt}
                    fallbackTitle={collection.title}
                    className="h-full w-full rounded-xl"
                    imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => onExploreCollection(collection.id)}
                  className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-semibold tracking-wider text-[#383344] uppercase shadow-xs transition-colors hover:bg-[#51466D] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D]"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
