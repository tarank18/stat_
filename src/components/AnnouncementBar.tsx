import React, { useState } from 'react';
import { X } from 'lucide-react';

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="relative z-40 bg-[#51466D] px-10 py-2 text-center text-xs font-medium tracking-wide text-white">
      <p className="truncate">
        Make ordinary days a little more colourful · Direct WhatsApp ordering &amp; complimentary pastel gift wrap
      </p>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-white/80 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
