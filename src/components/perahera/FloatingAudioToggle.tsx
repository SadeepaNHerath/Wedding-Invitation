"use client";

import React, { useEffect, useImperativeHandle, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import type { PeraheraLocale } from "@/data/peraheraWedding";

export interface AudioControllerHandle {
  start: () => void;
  toggle: () => void;
}

interface FloatingAudioToggleProps {
  audioUrl: string;
  youtubeAudioId?: string;
  locale: PeraheraLocale;
  onToggleLocale: () => void;
  showControls: boolean;
}

/**
 * Unobtrusive corner audio controller + subtle language pill.
 * Priority:
 *  1. Direct MP3/audio `audioUrl` (<audio> element)
 *  2. Embedded YouTube soundtrack (`youtubeAudioId` via privacy-enhanced iframe API)
 *  3. Gentle synthesized ceremonial chime/drone fallback
 */
export const FloatingAudioToggle = React.forwardRef<
  AudioControllerHandle,
  FloatingAudioToggleProps
>(function FloatingAudioToggle(
  { audioUrl, youtubeAudioId, locale, onToggleLocale, showControls },
  ref
) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const ytFrameRef = useRef<HTMLIFrameElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const activeRef = useRef(false);

  const sendYtCommand = (func: string, args: unknown[] = []) => {
    const win = ytFrameRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: "command", func, args }),
      "https://www.youtube-nocookie.com"
    );
  };

  const stopSynth = () => {
    activeRef.current = false;
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (masterGainRef.current && ctxRef.current) {
      const now = ctxRef.current.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.setTargetAtTime(0.0001, now, 0.25);
    }
  };

  const startSynth = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!ctxRef.current) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = 0.0001;
        master.connect(ctx.destination);

        [146.83, 220.0, 293.66].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const g = ctx.createGain();
          osc.type = i === 0 ? "sine" : "triangle";
          osc.frequency.value = freq;
          osc.detune.value = (i - 1) * 3;
          filter.type = "lowpass";
          filter.frequency.value = 520;
          g.gain.value = i === 0 ? 0.09 : i === 1 ? 0.045 : 0.025;
          osc.connect(filter);
          filter.connect(g);
          g.connect(master);
          osc.start();
        });

        ctxRef.current = ctx;
        masterGainRef.current = master;
      }

      const ctx = ctxRef.current;
      const master = masterGainRef.current!;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(0.32, now, 0.6);

      activeRef.current = true;

      const notes = [293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63];
      let step = 0;
      const playNote = () => {
        if (!activeRef.current || !ctxRef.current || !masterGainRef.current) return;
        const t = ctxRef.current.currentTime;
        const osc = ctxRef.current.createOscillator();
        const env = ctxRef.current.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(notes[step % notes.length], t);
        step += 1;
        env.gain.setValueAtTime(0.0001, t);
        env.gain.exponentialRampToValueAtTime(0.055, t + 0.14);
        env.gain.exponentialRampToValueAtTime(0.0001, t + 2.3);
        osc.connect(env);
        env.connect(masterGainRef.current);
        osc.start(t);
        osc.stop(t + 2.4);
      };

      playNote();
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      timerRef.current = window.setInterval(playNote, 2800);
      setIsPlaying(true);
    } catch {
      // Ignore Web Audio blocks gracefully
    }
  };

  const start = () => {
    if (audioUrl && audioElRef.current) {
      audioElRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
      return;
    }
    if (youtubeAudioId && ytFrameRef.current) {
      sendYtCommand("unMute");
      sendYtCommand("setVolume", [78]);
      sendYtCommand("playVideo");
      setIsPlaying(true);
      return;
    }
    startSynth();
  };

  const toggle = () => {
    if (isPlaying) {
      if (audioUrl && audioElRef.current) {
        audioElRef.current.pause();
      } else if (youtubeAudioId && ytFrameRef.current) {
        sendYtCommand("pauseVideo");
      } else {
        stopSynth();
      }
      setIsPlaying(false);
    } else {
      start();
    }
  };

  useImperativeHandle(ref, () => ({ start, toggle }));

  useEffect(() => {
    return () => {
      stopSynth();
      if (ctxRef.current) {
        void ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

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
        <audio ref={audioElRef} src={audioUrl} loop preload="auto" playsInline />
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
          className="flex h-10 items-center justify-center rounded-full border border-[#E5C48E]/65 bg-[#4A0412]/90 px-3.5 text-[11px] font-medium tracking-[0.14em] text-[#F6E7C8] shadow-[0_6px_18px_rgba(12,0,3,0.55)] backdrop-blur-sm transition hover:bg-[#6E071B] active:scale-95"
        >
          {locale === "en" ? "සිංහල" : "EN"}
        </button>

        <button
          type="button"
          onClick={toggle}
          aria-label={isPlaying ? "Mute music" : "Play music"}
          className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#E5C48E]/75 bg-[#6B0719]/92 text-[#F6E7C8] shadow-[0_8px_22px_rgba(12,0,3,0.6)] backdrop-blur-sm transition hover:bg-[#85061F] active:scale-95"
        >
          {isPlaying ? (
            <div className="flex h-4 items-end gap-[2.5px]" aria-hidden="true">
              <span className="mp-eq-bar h-2 w-[2.5px] rounded-full bg-[#E5C48E]" />
              <span className="mp-eq-bar mp-eq-bar-2 h-3.5 w-[2.5px] rounded-full bg-[#E5C48E]" />
              <span className="mp-eq-bar mp-eq-bar-3 h-2.5 w-[2.5px] rounded-full bg-[#E5C48E]" />
            </div>
          ) : (
            <VolumeX className="h-[18px] w-[18px] text-[#E5C48E]/80" strokeWidth={1.7} />
          )}
          <span className="sr-only">{isPlaying ? "Music playing" : "Music muted"}</span>
          {!isPlaying ? null : <Volume2 className="hidden" aria-hidden="true" />}
        </button>
      </div>
    </>
  );
});
