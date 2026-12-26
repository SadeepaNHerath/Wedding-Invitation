"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LiyawelFrame, LotusCrest } from "./LiyawelFrame";
import { PERAHERA_WEDDING, type PeraheraLocale } from "@/data/peraheraWedding";

interface OpeningGateProps {
  guestName: string;
  locale: PeraheraLocale;
  onUnlockAudio: () => void;
  onFinishOpen: () => void;
}

const GOLD_DUST = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 19) % 84)}%`,
  top: `${12 + ((i * 23) % 74)}%`,
  size: i % 3 === 0 ? 3.5 : 2.2,
  delay: (i * 0.45) % 4,
  duration: 4.6 + (i % 4) * 1.1,
}));

/**
 * Full-screen scroll-locked theatrical opening gate inspired by
 * Mangala Perahera. Single tap unlocks background audio, parts the
 * carved Kandyan velvet curtains with golden ember particles, and
 * dissolves smoothly into the living Hero scene.
 */
export function OpeningGate({
  guestName,
  locale,
  onUnlockAudio,
  onFinishOpen,
}: OpeningGateProps) {
  const [phase, setPhase] = useState<"idle" | "opening" | "leaving">("idle");
  const isSi = locale === "si";

  const handleOpen = () => {
    if (phase !== "idle") return;
    onUnlockAudio();
    setPhase("opening");
  };

  useEffect(() => {
    if (phase === "opening") {
      const t1 = window.setTimeout(() => setPhase("leaving"), 1450);
      return () => window.clearTimeout(t1);
    }
    if (phase === "leaving") {
      const t2 = window.setTimeout(() => onFinishOpen(), 620);
      return () => window.clearTimeout(t2);
    }
    return undefined;
  }, [phase, onFinishOpen]);

  return (
    <motion.div
      className={`fixed inset-0 z-[80] flex items-center justify-center bg-[#2A0209] overflow-hidden touch-none ${
        phase === "leaving" ? "pointer-events-none" : ""
      }`}
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === "leaving" ? 0 : 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-modal="true"
      aria-label={`Wedding invitation for ${guestName}`}
    >
      {/* Subtle ambient deep-maroon vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 45%, rgba(112,12,30,0.45) 0%, rgba(30,2,8,0.95) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Centered portrait film stage matching the main invitation */}
      <div className="relative flex h-[100dvh] w-full max-w-[460px] flex-col items-center justify-center overflow-hidden px-3 py-4 sm:py-6">
        {/* Ambient drifting gold dust motes */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {GOLD_DUST.map((m) => (
            <motion.span
              key={m.id}
              className="absolute rounded-full bg-[#F1D594]"
              style={{
                left: m.left,
                top: m.top,
                width: m.size,
                height: m.size,
              }}
              animate={
                phase === "opening"
                  ? {
                      y: [-10, -140 - m.id * 6],
                      x: [0, (m.id % 2 === 0 ? 1 : -1) * 28],
                      opacity: [0.4, 0.95, 0],
                      scale: [1, 1.5, 0.6],
                    }
                  : {
                      y: [0, -18, 0],
                      opacity: [0.18, 0.58, 0.18],
                    }
              }
              transition={
                phase === "opening"
                  ? { duration: 1.5, ease: "easeOut" }
                  : {
                      duration: m.duration,
                      delay: m.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
            />
          ))}
        </div>

        {/* Carved maroon Liyawel gate card */}
        <motion.button
          type="button"
          onClick={handleOpen}
          disabled={phase !== "idle"}
          className="group relative flex h-full max-h-[820px] w-full cursor-pointer flex-col items-center justify-between text-center focus:outline-none"
          aria-label={`${PERAHERA_WEDDING.ui.dear[locale]} ${guestName}. ${PERAHERA_WEDDING.ui.tapToOpen[locale]}`}
          animate={
            phase === "opening"
              ? { scale: 1.055, filter: "brightness(1.1)" }
              : { scale: 1, filter: "brightness(1)" }
          }
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <LiyawelFrame
            variant="maroon"
            staticFrame
            className="flex h-full flex-col justify-between !py-8"
          >
            {/* Top: Ira (Sun) · Lotus Crest · Handa (Moon) */}
            <motion.div
              className="flex w-full items-center justify-between gap-2 pt-2"
              animate={
                phase === "opening"
                  ? { y: -18, opacity: 0 }
                  : { y: 0, opacity: 1 }
              }
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/perahera/ira.webp"
                alt="Ira sun emblem"
                className="h-16 w-16 sm:h-[72px] sm:w-[72px] object-contain mp-wood-drop mp-slow-spin-subtle"
                draggable={false}
              />
              <LotusCrest color="#E5C48E" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/perahera/handa.webp"
                alt="Handa moon emblem"
                className="h-16 w-16 sm:h-[72px] sm:w-[72px] object-contain mp-wood-drop"
                draggable={false}
              />
            </motion.div>

            {/* Personalized Guest Address */}
            <motion.div
              className="my-2 flex flex-col items-center"
              animate={
                phase === "opening"
                  ? { opacity: 0, y: -10 }
                  : { opacity: 1, y: 0 }
              }
              transition={{ duration: 0.45 }}
            >
              <span
                className={
                  isSi
                    ? "font-si-body text-[13px] text-[#E5C48E]"
                    : "font-marcellus text-[11px] tracking-[0.34em] text-[#E5C48E] uppercase"
                }
              >
                {PERAHERA_WEDDING.ui.dear[locale]}
              </span>
              <span
                className={`mt-1 block max-w-[290px] leading-[1.18] text-[#F6E7C8] ${
                  isSi
                    ? "font-si-display text-[28px] font-semibold"
                    : "font-pinyon text-[40px] sm:text-[44px]"
                }`}
              >
                {guestName}
              </span>
            </motion.div>

            {/* Centerpiece: Ceremonial Tusker & Rider */}
            <motion.div
              className="relative my-auto flex w-full items-center justify-center py-2"
              animate={
                phase === "opening"
                  ? { scale: 1.12, x: 42, opacity: 0 }
                  : { y: [0, -4, 0] }
              }
              transition={
                phase === "opening"
                  ? { duration: 1.35, ease: [0.32, 0, 0.2, 1] }
                  : { duration: 4.4, repeat: Infinity, ease: "easeInOut" }
              }
            >
              {/* Soft backlit warm halo behind the tusker */}
              <div
                className="pointer-events-none absolute h-44 w-56 rounded-full bg-[#E5C48E]/12 blur-2xl"
                aria-hidden="true"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/perahera/tusker.webp"
                alt="Ceremonial Kandyan tusker and rider"
                className="relative z-10 h-[185px] sm:h-[215px] w-auto object-contain mp-wood-drop transition-transform duration-500 group-hover:scale-[1.03]"
                draggable={false}
              />
            </motion.div>

            {/* Breathing Tap-to-Open cue */}
            <motion.div
              className="my-2"
              animate={
                phase === "opening"
                  ? { opacity: 0, scale: 0.92 }
                  : { opacity: [0.55, 1, 0.55] }
              }
              transition={
                phase === "opening"
                  ? { duration: 0.25 }
                  : { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <span
                className={`inline-block border-y border-[#E5C48E]/40 px-5 py-1.5 text-[#F6E7C8] ${
                  isSi
                    ? "font-si-body text-[13px]"
                    : "font-marcellus text-[11px] tracking-[0.34em] uppercase"
                }`}
              >
                {PERAHERA_WEDDING.ui.tapToOpen[locale]}
              </span>
            </motion.div>

            {/* Bottom Performer Troupe */}
            <motion.div
              className="flex w-full items-end justify-center gap-1.5 sm:gap-2.5 pt-2 pb-1"
              animate={
                phase === "opening"
                  ? { opacity: 0, y: 24 }
                  : { opacity: 1, y: 0 }
              }
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/perahera/sesath.webp"
                alt="Sesath bearer"
                className="h-[88px] sm:h-[100px] w-auto object-contain mp-wood-drop mp-step-sway"
                draggable={false}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/perahera/drummer.webp"
                alt="Geta Bera drummer"
                className="h-[72px] sm:h-[82px] w-auto object-contain mp-wood-drop mp-step-drum"
                draggable={false}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/perahera/drummer.webp"
                alt="Geta Bera drummer"
                className="h-[70px] sm:h-[80px] w-auto object-contain mp-wood-drop mp-step-drum-alt"
                draggable={false}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/perahera/dancer.webp"
                alt="Ves dancer"
                className="h-[76px] sm:h-[86px] w-auto object-contain mp-wood-drop mp-step-dance"
                draggable={false}
              />
            </motion.div>
          </LiyawelFrame>
        </motion.button>

        {/* Discreet Skip pill during the short 2.2s reveal */}
        <AnimatePresence>
          {phase === "opening" ? (
            <motion.button
              type="button"
              onClick={onFinishOpen}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              exit={{ opacity: 0 }}
              className="absolute bottom-7 z-30 rounded-full border border-[#E5C48E]/50 bg-[#2A0209]/75 px-4 py-1 font-marcellus text-[10px] tracking-[0.2em] text-[#F6E7C8] uppercase backdrop-blur-sm"
            >
              {PERAHERA_WEDDING.ui.skip[locale]}
            </motion.button>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
