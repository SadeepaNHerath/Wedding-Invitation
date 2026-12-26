"use client";

import React from "react";

interface EventPlankProps {
  time: string;
  isSinhala?: boolean;
}

/**
 * Carved birch-wood bevelled time plaque inspired by traditional
 * temple signage / Mangala Perahera event markers.
 */
export function EventPlank({ time, isSinhala = false }: EventPlankProps) {
  return (
    <div className="mp-wood-plank relative mx-auto inline-flex items-center justify-center px-6 py-1.5">
      {/* Left & right tiny brass pin dots */}
      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#6B3F22]/55 shadow-[inset_0_1px_1px_rgba(255,244,214,0.6)]"
        aria-hidden="true"
      />
      <span
        className={`mx-3 whitespace-nowrap text-[#3A1410] ${
          isSinhala
            ? "font-si-display text-[15px] font-semibold tracking-normal"
            : "font-marcellus text-[14px] tracking-[0.18em] uppercase"
        }`}
      >
        {time}
      </span>
      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#6B3F22]/55 shadow-[inset_0_1px_1px_rgba(255,244,214,0.6)]"
        aria-hidden="true"
      />
    </div>
  );
}
