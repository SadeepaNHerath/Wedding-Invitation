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
  youtubeAudioId?: string;
  locale: NilameLocale;
  onToggleLocale: () => void;
  showControls: boolean;
}

/**
 * Corner audio & EN/Sinhala toggle styled in antique gold parchment.
 * Supports direct MP3 `audioUrl` or the same YouTube soundtrack used in
 * the `perahera` branch ("Kula Gedarin Dumbara Kanduwetiye").
 */
export const FloatingNilameAudio = React.forwardRef<
  NilameAudioHandle,
  FloatingNilameAudioProps
>(function FloatingNilameAudio(
  { audioUrl, youtubeAudioId, locale, onToggleLocale, showControls },
  ref
) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ytFrameRef = useRef<HTMLIFrameElement | null>(null);

  const sendYtCommand = (func: string, args: unknown[] = []) => {
    const win = ytFrameRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: "command", func, args }),
      "https://www.youtube-nocookie.com"
    );
  };

  const start = () => {
    if (audioUrl && audioRef.current) {
      audioRef.current.volume = 0.72;
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
      return;
    }
    if (youtubeAudioId && ytFrameRef.current) {
      sendYtCommand("unMute");
      sendYtCommand("setVolume", [80]);
      sendYtCommand("playVideo");
      setIsPlaying(true);
    }
  };

  const toggle = () => {
    if (isPlaying) {
      if (audioUrl && audioRef.current) {
        audioRef.current.pause();
      } else if (youtubeAudioId && ytFrameRef.current) {
        sendYtCommand("pauseVideo");
      }
      setIsPlaying(false);
    } else {
      start();
    }
  };

  useImperativeHandle(ref, () => ({ start, toggle }));

  const ytSrc = youtubeAudioId
    ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
        youtubeAudioId
      )}?enablejsapi=1&playsinline=1&loop=1&playlist=${encodeURIComponent(
        youtubeAudioId
      )}&controls=0&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1`
    : "";

  return (
    <>
      {audioUrl ? (
        <audio ref={audioRef} src={audioUrl} loop preload="auto" playsInline />
      ) : youtubeAudioId ? (
        <iframe
          ref={ytFrameRef}
          src={ytSrc}
          title="Wedding background music"
          allow="autoplay; encrypted-media"
          className="pointer-events-none fixed -left-[9999px] top-0 h-[10px] w-[10px] opacity-0"
          aria-hidden="true"
        />
      ) : null}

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
          className="flex h-10 items-center justify-center rounded-full border border-[#B59247] bg-[#EFE4C8]/95 px-3.5 text-[11px] font-medium tracking-[0.14em] text-[#5E4514] shadow-[0_6px_18px_rgba(70,52,20,0.22)] backdrop-blur-sm transition hover:bg-[#E5D6B2] active:scale-95"
        >
          {locale === "en" ? "සිංහල" : "EN"}
        </button>

        <button
          type="button"
          onClick={toggle}
          aria-label={isPlaying ? "Mute music" : "Play music"}
          className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#CCA85A] bg-gradient-to-br from-[#BA8F33] to-[#8F691E] text-white shadow-[0_8px_22px_rgba(88,62,16,0.36)] transition hover:brightness-105 active:scale-95"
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
