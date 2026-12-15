import React from 'react';
import { MessageCircle, Eye } from 'lucide-react';
import { Product } from '../data/products';
import { buildProductOrderUrl } from '../config/whatsapp';
import {
  StationeryImage,
  StickerPackStudioVisual,
  WashiTapeStudioVisual,
} from './BotanicalMotifs';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const primaryMedia = product.media[0];
  const defaultVariant = product.variants[0]?.name ?? 'Standard';
  const whatsappUrl = buildProductOrderUrl({
    productName: product.name,
    variant: defaultVariant,
    quantity: 1,
    price: product.price,
  });

  const renderPrimaryVisual = () => {
    if (primaryMedia?.type === 'sticker-studio') {
      return <StickerPackStudioVisual className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]" />;
    }
    if (primaryMedia?.type === 'washi-studio') {
      return <WashiTapeStudioVisual className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]" />;
    }
    return (
      <StationeryImage
        src={primaryMedia?.src}
        alt={primaryMedia?.alt ?? product.name}
        fallbackTitle={product.name}
        className="h-full w-full"
        imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white p-4 shadow-[0_8px_28px_rgba(81,70,109,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(81,70,109,0.11)]">
      {/* 4:3 Studio Product Visual */}
      <button
        type="button"
        onClick={() => onViewDetails(product)}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#FAF8FD] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D]"
        aria-label={`View details for ${product.name}`}
      >
        {renderPrimaryVisual()}
      </button>

      {/* Product Copy & Metadata */}
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#51466D]/75 uppercase">
          <span>{product.category}</span>
          <span aria-hidden="true">·</span>
          <span>{product.tag}</span>
        </div>

        <div className="mt-1.5 flex items-baseline justify-between gap-3">
          <h3 className="font-sans text-base font-semibold tracking-tight text-[#383344]">
            <button
              type="button"
              onClick={() => onViewDetails(product)}
              className="text-left transition-colors hover:text-[#51466D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D]"
            >
              {product.name}
            </button>
          </h3>
          <span className="shrink-0 font-sans text-base font-semibold text-[#51466D] tabular-nums">
            {product.price}
          </span>
        </div>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[#383344]/75">
          {product.shortDescription}
        </p>

        {/* Actions */}
        <div className="mt-5 flex items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#EAE4F7]/80 px-3.5 py-2 text-xs font-semibold text-[#51466D] transition-colors duration-150 hover:bg-[#DCD2F4] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D]"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Details</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] flex-[1.25] items-center justify-center gap-1.5 rounded-xl bg-[#BDE5DF] px-3.5 py-2 text-xs font-semibold text-[#383344] transition-colors duration-150 hover:bg-[#a8dbd3] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
