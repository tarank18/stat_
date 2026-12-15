import React, { useEffect, useState } from 'react';
import { X, Minus, Plus, MessageCircle, Check } from 'lucide-react';
import { Product, PRODUCTS } from '../data/products';
import { buildProductOrderUrl } from '../config/whatsapp';
import {
  StationeryImage,
  StickerPackStudioVisual,
  WashiTapeStudioVisual,
} from './BotanicalMotifs';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onSelectProduct,
}: ProductDetailModalProps) {
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [selectedMediaIndex, setSelectedMediaIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedVariantIndex(0);
    setSelectedMediaIndex(0);
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant = product.variants[selectedVariantIndex] ?? product.variants[0];
  const activeMedia = product.media[selectedMediaIndex] ?? product.media[0];
  const totalAmount = `₹${product.numericPrice * quantity}`;

  const whatsappUrl = buildProductOrderUrl({
    productName: product.name,
    variant: activeVariant.name,
    quantity,
    price: product.price,
  });

  const relatedProducts = PRODUCTS.filter((item) => item.id !== product.id).slice(0, 3);

  const renderMediaFrame = (mediaItem: Product['media'][number], isThumb = false) => {
    if (mediaItem.type === 'sticker-studio') {
      return <StickerPackStudioVisual className={isThumb ? 'h-full w-full scale-75' : 'h-full w-full'} />;
    }
    if (mediaItem.type === 'washi-studio') {
      return <WashiTapeStudioVisual className={isThumb ? 'h-full w-full scale-75' : 'h-full w-full'} />;
    }
    return (
      <StationeryImage
        src={mediaItem.src}
        alt={mediaItem.alt}
        fallbackTitle={product.name}
        className="h-full w-full"
        imgClassName="h-full w-full object-cover"
      />
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#383344]/50 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-5 shadow-[0_24px_64px_rgba(56,51,68,0.22)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EAE4F7] text-[#51466D] transition-colors hover:bg-[#DCD2F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D] sm:top-6 sm:right-6"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Main 2-column detail grid */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Gallery */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#FAF8FD]">
              {renderMediaFrame(activeMedia)}
            </div>
            <p className="mt-2.5 text-xs text-[#383344]/65">{activeMedia.caption}</p>

            {product.media.length > 1 && (
              <div className="mt-3 grid grid-cols-3 gap-3">
                {product.media.map((mediaItem, index) => {
                  const isSelected = index === selectedMediaIndex;
                  return (
                    <button
                      key={`${product.id}-media-${index}`}
                      type="button"
                      onClick={() => setSelectedMediaIndex(index)}
                      aria-label={`View image ${index + 1}: ${mediaItem.caption}`}
                      className={`aspect-[4/3] overflow-hidden rounded-xl transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D] ${
                        isSelected
                          ? 'ring-2 ring-[#51466D] ring-offset-2'
                          : 'opacity-75 hover:opacity-100'
                      }`}
                    >
                      {renderMediaFrame(mediaItem, true)}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Purchase / Order Module */}
          <div className="flex flex-col lg:col-span-6 lg:pr-6">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#51466D]/75 uppercase">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.tag}</span>
            </div>

            <h2
              id="product-modal-title"
              className="mt-2 font-display text-2xl font-semibold text-[#383344] sm:text-3xl"
            >
              {product.name}
            </h2>

            <div className="mt-2 flex items-baseline gap-3">
              <span className="text-2xl font-semibold text-[#51466D] tabular-nums">
                {product.price}
              </span>
              <span className="text-xs text-[#383344]/60">Inclusive of pastel gift wrap</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#383344]/85 sm:text-base">
              {product.fullDescription}
            </p>

            {/* Variant selector */}
            <div className="mt-6 border-t border-[#51466D]/10 pt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold tracking-wide text-[#383344] uppercase">
                  Available Colour / Edition
                </span>
                <span className="font-medium text-[#51466D]">{activeVariant.name}</span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2.5">
                {product.variants.map((variant, idx) => {
                  const isSelected = idx === selectedVariantIndex;
                  return (
                    <button
                      key={variant.name}
                      type="button"
                      onClick={() => setSelectedVariantIndex(idx)}
                      className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D] ${
                        isSelected
                          ? 'border-[#51466D] bg-[#EAE4F7]/70 text-[#383344]'
                          : 'border-[#51466D]/15 bg-white text-[#383344]/80 hover:border-[#51466D]/40'
                      }`}
                    >
                      <span
                        className="flex h-4 w-4 items-center justify-center rounded-full border border-[#51466D]/25"
                        style={{ backgroundColor: variant.swatchHex }}
                        aria-hidden="true"
                      >
                        {isSelected && <Check className="h-2.5 w-2.5 text-[#51466D]" />}
                      </span>
                      <span>{variant.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Specifications */}
            <div className="mt-6 border-t border-[#51466D]/10 pt-5">
              <h3 className="text-xs font-semibold tracking-wide text-[#383344] uppercase">
                Specifications
              </h3>
              <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="border-b border-[#51466D]/8 pb-2">
                    <dt className="text-[#383344]/60">{spec.label}</dt>
                    <dd className="mt-0.5 font-medium text-[#383344]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Quantity & WhatsApp CTA */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="inline-flex items-center justify-between rounded-xl border border-[#51466D]/20 bg-[#FAF8FD] px-2 py-1 sm:w-auto">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#51466D] transition-colors hover:bg-[#EAE4F7] focus-visible:outline-2 focus-visible:outline-[#51466D]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[2.5rem] text-center text-sm font-semibold text-[#383344] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(25, q + 1))}
                  aria-label="Increase quantity"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#51466D] transition-colors hover:bg-[#EAE4F7] focus-visible:outline-2 focus-visible:outline-[#51466D]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#BDE5DF] px-5 py-3 text-sm font-semibold text-[#383344] shadow-sm transition-colors hover:bg-[#a7dbd3] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order on WhatsApp · {totalAmount}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-10 border-t border-[#51466D]/10 pt-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-medium text-[#383344]">
              Pair it with your desk besties
            </h3>
            <span className="text-xs text-[#383344]/60">Click any item to preview</span>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {relatedProducts.map((rel) => {
              const relMedia = rel.media[0];
              return (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectProduct(rel)}
                  className="group flex items-center gap-3 rounded-2xl bg-[#FAF8FD] p-2.5 text-left transition-colors hover:bg-[#EAE4F7]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51466D]"
                >
                  <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-white">
                    {relMedia.type === 'sticker-studio' ? (
                      <StickerPackStudioVisual className="h-full w-full scale-90" />
                    ) : relMedia.type === 'washi-studio' ? (
                      <WashiTapeStudioVisual className="h-full w-full scale-90" />
                    ) : (
                      <StationeryImage
                        src={relMedia.src}
                        alt={relMedia.alt}
                        fallbackTitle={rel.name}
                        className="h-full w-full"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-[#383344] group-hover:text-[#51466D]">
                      {rel.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#383344]/65">{rel.category}</p>
                    <p className="mt-1 text-xs font-semibold text-[#51466D] tabular-nums">
                      {rel.price}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
