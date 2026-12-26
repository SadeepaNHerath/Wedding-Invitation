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
          className="flex h-10 items-center justify-center rounded-full border border-[#BFA87E] bg-[#FBF7EE]/92 px-3.5 text-[11px] font-medium tracking-[0.14em] text-[#4E4335] shadow-[0_6px_18px_rgba(70,60,46,0.2)] backdrop-blur-sm transition hover:bg-[#F2E9D8] active:scale-95"
        >
          {locale === "en" ? "සිංහල" : "EN"}
        </button>

        <button
          type="button"
          onClick={toggle}
          aria-label={isPlaying ? "Mute music" : "Play music"}
          className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#BFA87E] bg-[#4E4335]/94 text-[#FBF7EE] shadow-[0_8px_22px_rgba(70,60,46,0.28)] backdrop-blur-sm transition hover:bg-[#61202C] active:scale-95"
        >
          {isPlaying ? (
            <div className="flex h-4 items-end gap-[2.5px]" aria-hidden="true">
              <span className="nl-eq-bar h-2 w-[2.5px] rounded-full bg-[#DFC487]" />
              <span className="nl-eq-bar nl-eq-bar-2 h-3.5 w-[2.5px] rounded-full bg-[#DFC487]" />
              <span className="nl-eq-bar nl-eq-bar-3 h-2.5 w-[2.5px] rounded-full bg-[#DFC487]" />
            </div>
          ) : (
            <VolumeX className="h-[18px] w-[18px] text-[#DFC487]" strokeWidth={1.7} />
          )}
        </button>
      </div>
    </>
  );
});
