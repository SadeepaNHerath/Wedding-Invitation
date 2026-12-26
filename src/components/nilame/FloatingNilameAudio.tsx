"use client";

import React, { useImperativeHandle, useRef, useState } from "react";
import { VolumeX } from "lucide-react";
import type { NilameLocale } from "@/data/nilameWedding";

export interface NilameAudioHandle {
  start: () => void;
  toggle: () => void;
}

interface FloatingNilameAudioProps {
  audioUrl: string;
  locale: NilameLocale;
  onToggleLocale: () => void;
  showControls: boolean;
}

/**
 * Corner audio & EN/Sinhala toggle styled in Ivory Nilame pearl & antique gold.
 * Plays the exact Kandyan Perahera drums track from ivory-nilame on first tap.
 */
export const FloatingNilameAudio = React.forwardRef<
  NilameAudioHandle,
  FloatingNilameAudioProps
>(function FloatingNilameAudio(
  { audioUrl, locale, onToggleLocale, showControls },
  ref
) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const start = () => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = 0.72;
    el.play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  const toggle = () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      start();
    }
  };

  useImperativeHandle(ref, () => ({ start, toggle }));

  return (
    <>
      <audio ref={audioRef} src={audioUrl} loop preload="auto" playsInline />

      <div
        className={`fixed bottom-4 right-4 z-50 flex items-center gap-2 transition-all duration-500 ${
          showControls
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={onToggleLocale}
          aria-label={locale === "en" ? "Switch to Sinhala" : "Switch to English"}
          className="flex h-10 items-center justify-center rounded-full border border-[#C8A85C] bg-[#FAF4E4]/95 px-3.5 text-[11px] font-medium tracking-[0.14em] text-[#7D5E1E] shadow-[0_6px_18px_rgba(92,70,28,0.18)] backdrop-blur-sm transition hover:bg-[#F1E6CA] active:scale-95"
        >
          {locale === "en" ? "සිංහල" : "EN"}
        </button>

        <button
          type="button"
          onClick={toggle}
          aria-label={isPlaying ? "Mute music" : "Play music"}
          className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#D4B46A] bg-gradient-to-br from-[#C49A3E] to-[#987224] text-white shadow-[0_8px_22px_rgba(116,84,22,0.34)] transition hover:brightness-105 active:scale-95"
        >
          {isPlaying ? (
            <div className="flex h-4 items-end gap-[2.5px]" aria-hidden="true">
              <span className="nl-eq-bar h-2 w-[2.5px] rounded-full bg-white" />
              <span className="nl-eq-bar nl-eq-bar-2 h-3.5 w-[2.5px] rounded-full bg-white" />
              <span className="nl-eq-bar nl-eq-bar-3 h-2.5 w-[2.5px] rounded-full bg-white" />
            </div>
          ) : (
            <VolumeX className="h-[18px] w-[18px] text-white" strokeWidth={1.8} />
          )}
        </button>
      </div>
    </>
  );
});
