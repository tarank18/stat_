import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export function BrandFlowerIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform="translate(20 20)">
        <ellipse
          rx="4.2"
          ry="8.5"
          transform="rotate(0) translate(0 -7)"
          fill="#DCD2F4"
          stroke="#51466D"
          strokeWidth="1.5"
        />
        <ellipse
          rx="4.2"
          ry="8.5"
          transform="rotate(72) translate(0 -7)"
          fill="#BDE5DF"
          stroke="#51466D"
          strokeWidth="1.5"
        />
        <ellipse
          rx="4.2"
          ry="8.5"
          transform="rotate(144) translate(0 -7)"
          fill="#F5D9E7"
          stroke="#51466D"
          strokeWidth="1.5"
        />
        <ellipse
          rx="4.2"
          ry="8.5"
          transform="rotate(216) translate(0 -7)"
          fill="#DCD2F4"
          stroke="#51466D"
          strokeWidth="1.5"
        />
        <ellipse
          rx="4.2"
          ry="8.5"
          transform="rotate(288) translate(0 -7)"
          fill="#BDE5DF"
          stroke="#51466D"
          strokeWidth="1.5"
        />
        <circle r="4.2" fill="#FFFFFF" stroke="#51466D" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export function HandDrawnSparkle({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2C12.4 7.4 16.6 11.6 22 12C16.6 12.4 12.4 16.6 12 22C11.6 16.6 7.4 12.4 2 12C7.4 11.6 11.6 7.4 12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function DoodleTulip({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 27V42M24 36C20 35.5 16.5 32.5 16 28.5C19.8 29 22.8 31.8 24 36ZM24 39C28 38.5 31.5 35.5 32 31.5C28.2 32 25.2 34.8 24 39Z"
        stroke="#51466D"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 14C16 10 19 8 24 12C29 8 32 10 32 14C32 21 28.5 26.5 24 26.5C19.5 26.5 16 21 16 14Z"
        fill="#F5D9E7"
        stroke="#51466D"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M20.5 11.5C22 8.5 26 8.5 27.5 11.5"
        stroke="#51466D"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DoodleNotebook({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="11"
        y="8"
        width="26"
        height="32"
        rx="4"
        fill="#DCD2F4"
        stroke="#51466D"
        strokeWidth="1.6"
      />
      <path d="M17 8V40" stroke="#51466D" strokeWidth="1.6" />
      <rect x="21" y="15" width="11" height="6" rx="1.5" fill="#FFFFFF" stroke="#51466D" strokeWidth="1.3" />
      <path d="M21 26H31M21 31H28" stroke="#51466D" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function DoodleDeskPen({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32.5 9.5L38.5 15.5L18 36L10.5 37.5L12 30L32.5 9.5Z"
        fill="#BDE5DF"
        stroke="#51466D"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M28.5 13.5L34.5 19.5" stroke="#51466D" strokeWidth="1.5" />
      <path d="M12 30L18 36" stroke="#51466D" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Studio-styled SVG composition for "LITTLE THINGS STICKER PACK"
 */
export function StickerPackStudioVisual({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#FAF8FD] via-[#F5F2FB] to-[#EBF6F3] p-5 ${className}`}
    >
      <div className="relative grid w-full max-w-[300px] grid-cols-2 gap-3.5">
        {/* Sheet 1 */}
        <div className="rotate-[-3deg] rounded-xl bg-white p-3.5 shadow-[0_10px_24px_rgba(81,70,109,0.09)] ring-1 ring-[#51466D]/8">
          <div className="mb-2 flex items-center justify-between border-b border-[#EAE4F7] pb-1.5">
            <span className="text-[9px] font-semibold tracking-wider text-[#51466D]/70 uppercase">
              Flora · 01
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#BDE5DF]" />
          </div>
          <svg viewBox="0 0 110 115" className="w-full" aria-hidden="true">
            {/* Tulip sticker */}
            <g transform="translate(10,8)">
              <rect x="0" y="0" width="42" height="48" rx="12" fill="#FAF7FE" stroke="#EAE4F7" strokeWidth="1.5" />
              <path d="M21 26V40" stroke="#51466D" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M13 15C13 11 16 9 21 13C26 9 29 11 29 15C29 21 25.5 26 21 26C16.5 26 13 21 13 15Z" fill="#F5D9E7" stroke="#51466D" strokeWidth="1.6" />
            </g>
            {/* Cloud sticker */}
            <g transform="translate(58,12)">
              <rect x="0" y="0" width="46" height="36" rx="12" fill="#F2FAF8" stroke="#DDF1EC" strokeWidth="1.5" />
              <path d="M12 24H34C37 24 39 22 39 19.5C39 17 37 15 34.5 15C33.8 11.8 30.8 9.5 27.5 9.5C24.5 9.5 22 11.3 21 14C18.5 13.4 16 15 15.5 17.5C13.2 17.8 11.5 19.6 11.5 21.8C11.5 23 12 24 12 24Z" fill="#BDE5DF" stroke="#51466D" strokeWidth="1.5" />
            </g>
            {/* Daisy sticker */}
            <g transform="translate(12,62)">
              <rect x="0" y="0" width="42" height="44" rx="12" fill="#FFFDF9" stroke="#EAE4F7" strokeWidth="1.5" />
              <g transform="translate(21,22)">
                <circle cx="0" cy="-8" r="4.5" fill="#DCD2F4" stroke="#51466D" strokeWidth="1.3" />
                <circle cx="7.5" cy="-2.5" r="4.5" fill="#DCD2F4" stroke="#51466D" strokeWidth="1.3" />
                <circle cx="4.8" cy="6.5" r="4.5" fill="#DCD2F4" stroke="#51466D" strokeWidth="1.3" />
                <circle cx="-4.8" cy="6.5" r="4.5" fill="#DCD2F4" stroke="#51466D" strokeWidth="1.3" />
                <circle cx="-7.5" cy="-2.5" r="4.5" fill="#DCD2F4" stroke="#51466D" strokeWidth="1.3" />
                <circle cx="0" cy="0" r="4" fill="#FFFFFF" stroke="#51466D" strokeWidth="1.3" />
              </g>
            </g>
            {/* Sparkle note sticker */}
            <g transform="translate(60,56)">
              <rect x="0" y="2" width="44" height="46" rx="10" fill="#EAE4F7" stroke="#DCD2F4" strokeWidth="1.5" />
              <path d="M22 12L24 18L30 20L24 22L22 28L20 22L14 20L20 18Z" fill="#FFFFFF" stroke="#51466D" strokeWidth="1.3" />
              <line x1="12" y1="36" x2="32" y2="36" stroke="#51466D" strokeWidth="1.5" strokeLinecap="round" />
            </g>
          </svg>
        </div>

        {/* Sheet 2 */}
        <div className="translate-y-2 rotate-[3.5deg] rounded-xl bg-white p-3.5 shadow-[0_10px_24px_rgba(81,70,109,0.09)] ring-1 ring-[#51466D]/8">
          <div className="mb-2 flex items-center justify-between border-b border-[#DDF1EC] pb-1.5">
            <span className="text-[9px] font-semibold tracking-wider text-[#51466D]/70 uppercase">
              Daily · 02
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#F5D9E7]" />
          </div>
          <svg viewBox="0 0 110 115" className="w-full" aria-hidden="true">
            {/* Matcha / coffee cup */}
            <g transform="translate(10,10)">
              <rect x="0" y="0" width="44" height="46" rx="12" fill="#FDF7FA" stroke="#F5D9E7" strokeWidth="1.5" />
              <path d="M13 20H29V30C29 34 25.5 36.5 21 36.5C16.5 36.5 13 34 13 30V20Z" fill="#BDE5DF" stroke="#51466D" strokeWidth="1.5" />
              <path d="M29 22.5H32C34 22.5 35 24 35 25.5C35 27 34 28.5 32 28.5H29" stroke="#51466D" strokeWidth="1.5" />
              <path d="M17 14C17 12.5 18.5 12 18.5 10.5M23 14C23 12.5 24.5 12 24.5 10.5" stroke="#51466D" strokeWidth="1.4" strokeLinecap="round" />
            </g>
            {/* Heart envelope */}
            <g transform="translate(58,14)">
              <rect x="0" y="0" width="44" height="40" rx="12" fill="#FAF7FE" stroke="#DCD2F4" strokeWidth="1.5" />
              <rect x="9" y="11" width="26" height="18" rx="3" fill="#FFFFFF" stroke="#51466D" strokeWidth="1.4" />
              <path d="M9 12L22 21L35 12" stroke="#51466D" strokeWidth="1.4" strokeLinecap="round" />
            </g>
            {/* Label sticker */}
            <g transform="translate(10,64)">
              <rect x="0" y="0" width="92" height="36" rx="10" fill="#DDF1EC" stroke="#BDE5DF" strokeWidth="1.5" />
              <text
                x="46"
                y="22"
                textAnchor="middle"
                fill="#51466D"
                fontSize="10"
                fontWeight="600"
                letterSpacing="0.8"
              >
                STAY CREATIVE
              </text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

/**
 * Studio-styled SVG composition for "WASHI TAPE PARTY"
 */
export function WashiTapeStudioVisual({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#FBF9FE] via-[#FFFFFF] to-[#EAE4F7]/50 p-5 ${className}`}
    >
      <svg viewBox="0 0 320 220" className="h-full w-full max-w-[320px]" aria-hidden="true">
        {/* Torn peeled tape strips across background paper */}
        <g transform="translate(26, 26) rotate(-6)">
          <path d="M0 0 H150 L144 10 L150 20 L145 28 H0 L5 18 L0 9 Z" fill="#DCD2F4" fillOpacity="0.85" />
          <line x1="12" y1="8" x2="136" y2="8" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="12" y1="20" x2="136" y2="20" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="4 4" />
        </g>

        <g transform="translate(135, 162) rotate(4)">
          <path d="M0 0 H155 L149 9 L155 18 L150 26 H0 L4 16 L0 8 Z" fill="#BDE5DF" fillOpacity="0.9" />
          <line x1="0" y1="13" x2="150" y2="13" stroke="#51466D" strokeOpacity="0.22" strokeWidth="1.2" />
          <line x1="25" y1="0" x2="25" y2="26" stroke="#51466D" strokeOpacity="0.22" strokeWidth="1.2" />
          <line x1="55" y1="0" x2="55" y2="26" stroke="#51466D" strokeOpacity="0.22" strokeWidth="1.2" />
          <line x1="85" y1="0" x2="85" y2="26" stroke="#51466D" strokeOpacity="0.22" strokeWidth="1.2" />
          <line x1="115" y1="0" x2="115" y2="26" stroke="#51466D" strokeOpacity="0.22" strokeWidth="1.2" />
        </g>

        {/* Washi Roll 1 - Lavender Gingham */}
        <g transform="translate(86, 108)">
          <ellipse cx="0" cy="0" rx="44" ry="44" fill="#DCD2F4" stroke="#51466D" strokeWidth="1.6" />
          <ellipse cx="0" cy="0" rx="34" ry="34" fill="#EAE4F7" />
          <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke="#51466D" strokeWidth="1.4" />
          <circle cx="0" cy="0" r="18" fill="#FAF8FD" stroke="#DCD2F4" strokeWidth="1.5" />
          {/* Gingham markings */}
          <path d="M-38 -12 H-22 M22 -12 H38 M-38 12 H-22 M22 12 H38" stroke="#51466D" strokeOpacity="0.25" strokeWidth="2" />
        </g>

        {/* Washi Roll 2 - Mint Teal */}
        <g transform="translate(166, 98)">
          <ellipse cx="0" cy="0" rx="46" ry="46" fill="#BDE5DF" stroke="#51466D" strokeWidth="1.6" />
          <ellipse cx="0" cy="0" rx="36" ry="36" fill="#DDF1EC" />
          <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke="#51466D" strokeWidth="1.4" />
          <circle cx="0" cy="0" r="18" fill="#F4FBF9" stroke="#BDE5DF" strokeWidth="1.5" />
          <circle cx="-30" cy="-8" r="2.2" fill="#51466D" fillOpacity="0.3" />
          <circle cx="30" cy="10" r="2.2" fill="#51466D" fillOpacity="0.3" />
          <circle cx="10" cy="-30" r="2.2" fill="#51466D" fillOpacity="0.3" />
        </g>

        {/* Washi Roll 3 - Soft Pink */}
        <g transform="translate(238, 114)">
          <ellipse cx="0" cy="0" rx="40" ry="40" fill="#F5D9E7" stroke="#51466D" strokeWidth="1.6" />
          <ellipse cx="0" cy="0" rx="31" ry="31" fill="#FBEBF3" />
          <circle cx="0" cy="0" r="19" fill="#FFFFFF" stroke="#51466D" strokeWidth="1.4" />
          <circle cx="0" cy="0" r="15" fill="#FFF9FC" stroke="#F5D9E7" strokeWidth="1.5" />
          <path d="M-28 -6 L-24 -10 L-20 -6 L-24 -2 Z" fill="#51466D" fillOpacity="0.25" />
          <path d="M22 8 L26 4 L30 8 L26 12 Z" fill="#51466D" fillOpacity="0.25" />
        </g>
      </svg>
    </div>
  );
}

interface StationeryImageProps {
  src?: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  imgClassName?: string;
}

/**
 * Resilient image component implementing the Zero-Broken-Image Policy.
 */
export function StationeryImage({
  src,
  alt,
  fallbackTitle = 'PAPERBLOOM.',
  className = '',
  imgClassName = 'h-full w-full object-cover',
}: StationeryImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAE4F7] via-[#FFFFFF] to-[#DDF1EC] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="mb-2 h-6 w-6 text-[#51466D]/60" />
        <span className="font-display text-sm font-medium text-[#51466D]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#FAF8FD] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
}
