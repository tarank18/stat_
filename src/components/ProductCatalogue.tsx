import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  COLLECTION_MOODS,
  CollectionMoodId,
  FILTER_TABS,
  FilterCategory,
  PRODUCTS,
  Product,
} from '../data/products';
import { ProductCard } from './ProductCard';

interface ProductCatalogueProps {
  activeCategory: FilterCategory;
  activeCollection: CollectionMoodId | null;
  onSelectCategory: (category: FilterCategory) => void;
  onClearCollection: () => void;
  onViewProductDetails: (product: Product) => void;
}

export function ProductCatalogue({
  activeCategory,
  activeCollection,
  onSelectCategory,
  onClearCollection,
  onViewProductDetails,
}: ProductCatalogueProps) {
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleTabClick = (categoryId: FilterCategory) => {
    setIsTransitioning(true);
    onClearCollection();
    onSelectCategory(categoryId);
    window.setTimeout(() => setIsTransitioning(false), 160);
  };

  const filteredProducts = PRODUCTS.filter((product) => {
    if (activeCollection) {
      return product.collections.includes(activeCollection);
    }
    if (activeCategory === 'ALL') return true;
    return product.filterGroup === activeCategory;
  });

  const activeCollectionMeta = activeCollection
    ? COLLECTION_MOODS.find((c) => c.id === activeCollection)
    : null;

  return (
    <section
      id="shop"
      className="paper-texture bg-[#EAE4F7]/55 py-20 sm:py-24"
      aria-labelledby="catalogue-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-widest text-[#51466D] uppercase">
              Curated Catalogue
            </p>
            <h2
              id="catalogue-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#383344] text-balance sm:text-4xl"
            >
              Meet your desk besties.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#383344]/80">
              Things you didn&apos;t know you needed, but now cannot live without.
            </p>
          </div>

          {/* Functional Category Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-white/85 p-1.5 shadow-[0_4px_16px_rgba(81,70,109,0.06)]"
            role="tablist"
            aria-label="Filter stationery by category"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = !activeCollection && activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabClick(tab.id)}
                  className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D] ${
                    isActive
                      ? 'bg-[#BDE5DF] text-[#383344] shadow-xs'
                      : 'text-[#51466D]/80 hover:bg-[#EAE4F7]/60 hover:text-[#383344]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Collection Mood Indicator (when jumped from Featured Collections) */}
        {activeCollectionMeta && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-5 py-3.5 shadow-[0_4px_16px_rgba(81,70,109,0.06)]">
            <p className="text-sm text-[#383344]">
              Showing mood edit:{' '}
              <span className="font-semibold text-[#51466D]">{activeCollectionMeta.title}</span>{' '}
              <span className="text-[#383344]/65">· {activeCollectionMeta.subtitle}</span>
            </p>
            <button
              type="button"
              onClick={() => {
                onClearCollection();
                onSelectCategory('ALL');
              }}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#EAE4F7] px-3.5 py-1.5 text-xs font-semibold text-[#51466D] transition-colors hover:bg-[#DCD2F4] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Show all items</span>
            </button>
          </div>
        )}

        {/* Product Grid */}
        {isTransitioning ? (
          <div
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            aria-label="Loading stationery items"
          >
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="h-[400px] animate-pulse rounded-2xl bg-white/75 p-4"
              >
                <div className="aspect-[4/3] rounded-xl bg-[#EAE4F7]/70" />
                <div className="mt-4 h-3 w-24 rounded bg-[#EAE4F7]" />
                <div className="mt-3 h-5 w-44 rounded bg-[#EAE4F7]" />
                <div className="mt-2 h-4 w-full rounded bg-[#EAE4F7]/60" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={onViewProductDetails}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl bg-white p-12 text-center shadow-[0_8px_28px_rgba(81,70,109,0.06)]">
            <p className="font-display text-xl font-medium text-[#383344]">
              No stationery items matched that filter.
            </p>
            <button
              type="button"
              onClick={() => handleTabClick('ALL')}
              className="mt-4 inline-flex min-h-[42px] items-center rounded-xl bg-[#BDE5DF] px-5 py-2.5 text-xs font-semibold text-[#383344] hover:bg-[#a8dbd3]"
            >
              View All Desk Besties
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
