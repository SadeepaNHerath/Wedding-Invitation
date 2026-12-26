"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { PeraheraGalleryPhoto, PeraheraLocale } from "@/data/peraheraWedding";

interface GalleryCarouselProps {
  photos: PeraheraGalleryPhoto[];
  locale: PeraheraLocale;
}

/**
 * Horizontal scroll-snap Polaroid carousel in cream & maroon double-matted
 * heirloom frames, with tap-to-open fullscreen lightbox.
 */
export function GalleryCarousel({ photos, locale }: GalleryCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const scrollTo = (index: number) => {
    const clamped = Math.max(0, Math.min(photos.length - 1, index));
    setActiveIndex(clamped);
    const el = trackRef.current;
    if (!el) return;
    const child = el.children[clamped] as HTMLElement | undefined;
    if (child) {
      el.scrollTo({ left: child.offsetLeft - 16, behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const width = el.clientWidth;
    if (!width) return;
    const idx = Math.round(el.scrollLeft / (width * 0.78));
    setActiveIndex(Math.max(0, Math.min(photos.length - 1, idx)));
  };

  return (
    <div className="relative">
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="mp-no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2 pt-1"
      >
        {photos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group w-[82%] shrink-0 snap-center cursor-pointer text-left focus:outline-none"
            aria-label={`View photo: ${photo.caption[locale]}`}
          >
            {/* Double-matted heirloom cream/maroon/gold Polaroid frame */}
            <div className="bg-[#EFE6CD] p-2.5 shadow-[0_14px_28px_rgba(12,0,3,0.48)] transition-transform duration-500 group-hover:-translate-y-0.5">
              <div className="border border-[#85061F]/70 bg-[#85061F] p-[3px]">
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#E5C48E]/75 bg-[#2A0209]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={photo.alt[locale]}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="mt-2.5 flex items-baseline justify-between gap-2 px-0.5 text-[#3A1410]">
                <p
                  className={
                    locale === "si"
                      ? "font-si-body text-[13px] leading-snug"
                      : "font-garamond text-[14px] italic leading-snug"
                  }
                >
                  {photo.caption[locale]}
                </p>
                <span className="shrink-0 font-marcellus text-[10px] tracking-[0.14em] text-[#6E071B]/80 uppercase">
                  {photo.date}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Controls & counter */}
      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => scrollTo(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous photo"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5C48E]/65 text-[#F6E7C8] transition hover:bg-[#85061F] disabled:opacity-35"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="font-marcellus text-[12px] tracking-[0.2em] text-[#E5C48E]">
          {activeIndex + 1} / {photos.length}
        </span>
        <button
          type="button"
          onClick={() => scrollTo(activeIndex + 1)}
          disabled={activeIndex === photos.length - 1}
          aria-label="Next photo"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5C48E]/65 text-[#F6E7C8] transition hover:bg-[#85061F] disabled:opacity-35"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && photos[lightboxIndex] ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#180105]/95 p-5 backdrop-blur-sm"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={photos[lightboxIndex].caption[locale]}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#E5C48E]/65 bg-[#4A0412] text-[#F6E7C8]"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-sm bg-[#EFE6CD] p-3 shadow-2xl"
            >
              <div className="border border-[#85061F] p-[3px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photos[lightboxIndex].src}
                  alt={photos[lightboxIndex].alt[locale]}
                  className="max-h-[68vh] w-full object-contain bg-[#2A0209]"
                />
              </div>
              <p className="mt-3 text-center font-garamond text-[15px] italic text-[#3A1410]">
                {photos[lightboxIndex].caption[locale]}
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
