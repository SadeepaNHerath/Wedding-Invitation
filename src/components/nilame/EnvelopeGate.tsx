"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NILAME_WEDDING, type NilameLocale } from "@/data/nilameWedding";

interface EnvelopeGateProps {
  guestName: string;
  locale: NilameLocale;
  onUnlockAudio: () => void;
  onFinishOpen: () => void;
}

/**
 * Theatrical ivory-linen envelope opening gate inspired by Ivory Nilame.
 * Features a scalloped pearl & antique-silver brooch wax seal with a 3D heart.
 * Single tap unlocks the Kandyan Perahera drums soundtrack, breaks the seal,
 * lifts the envelope flap in 3D, and dissolves onto the physical-style card.
 */
export function EnvelopeGate({
  guestName,
  locale,
  onUnlockAudio,
  onFinishOpen,
}: EnvelopeGateProps) {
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
      className={`fixed inset-0 z-[80] flex items-center justify-center bg-[#E9E2D4] overflow-hidden touch-none ${
        phase === "leaving" ? "pointer-events-none" : ""
      }`}
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === "leaving" ? 0 : 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-modal="true"
      aria-label={`Open wedding invitation for ${guestName}`}
    >
      {/* Subtle warm radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 62% at 50% 45%, rgba(255,253,247,0.8) 0%, rgba(226,216,198,0.95) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Centered portrait envelope stage */}
      <div className="relative flex h-[100dvh] w-full max-w-[460px] flex-col items-center justify-center px-5 py-8">
        <motion.button
          type="button"
          onClick={handleOpen}
          disabled={phase !== "idle"}
          className="group relative flex h-[560px] max-h-[82vh] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[6px] nl-linen-card focus:outline-none"
          style={{ perspective: "1400px" }}
          animate={
            phase === "opening"
              ? { scale: 1.045, filter: "brightness(1.04)" }
              : { scale: 1, filter: "brightness(1)" }
          }
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Top triangular envelope flap (lifts upward on tap) */}
          <motion.div
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[56%] origin-top"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              background:
                "linear-gradient(175deg, #FBF8F1 0%, #F0E8DA 78%, #E4D9C6 100%)",
              boxShadow: "0 12px 28px rgba(78,63,46,0.12)",
            }}
            animate={
              phase === "opening"
                ? { rotateX: 165, opacity: 0 }
                : { rotateX: 0, opacity: 1 }
            }
            transition={{ duration: 1.1, ease: [0.32, 0.04, 0.24, 1] }}
          />

          {/* Subtle fold creases */}
          <svg
            viewBox="0 0 400 560"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full opacity-45"
            aria-hidden="true"
          >
            <path d="M0 0 L200 315 L400 0" stroke="#C5B9A4" strokeWidth="1.2" fill="none" />
            <path d="M0 560 L155 290" stroke="#D2C7B4" strokeWidth="1" fill="none" />
            <path d="M400 560 L245 290" stroke="#D2C7B4" strokeWidth="1" fill="none" />
          </svg>

          {/* Subtle monogram embossed above seal */}
          <motion.div
            className="relative z-30 mb-8 text-center"
            animate={phase === "opening" ? { opacity: 0, y: -14 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="font-mont text-[10px] tracking-[0.34em] text-[#9B8B73] uppercase">
              {NILAME_WEDDING.dateDots}
            </span>
          </motion.div>

          {/* Scalloped Pearl & Silver Heart Brooch Wax Seal */}
          <motion.div
            className="relative z-30 flex h-[116px] w-[116px] items-center justify-center rounded-full"
            style={{
              background:
                "radial-gradient(circle at 32% 28%, #FFFFFF 0%, #EFEBE2 52%, #DCD3C4 100%)",
              boxShadow:
                "0 14px 28px rgba(70,60,46,0.22), inset 0 2px 4px rgba(255,255,255,0.95), inset 0 -3px 8px rgba(138,125,104,0.25)",
            }}
            animate={
              phase === "opening"
                ? { scale: 0.85, opacity: 0, rotate: -10 }
                : { scale: [1, 1.03, 1] }
            }
            transition={
              phase === "opening"
                ? { duration: 0.45 }
                : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
            }
          >
            {/* Scalloped pearl ring SVG */}
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-0 h-full w-full"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="60" cy="60" r="50" stroke="#C7B9A0" strokeWidth="1" strokeDasharray="3 3" />
              <circle cx="60" cy="60" r="42" stroke="#D2C7B4" strokeWidth="0.9" />
              {Array.from({ length: 12 }, (_, i) => i * 30).map((deg) => (
                <circle
                  key={deg}
                  cx={60 + 50 * Math.cos((deg * Math.PI) / 180)}
                  cy={60 + 50 * Math.sin((deg * Math.PI) / 180)}
                  r="3.2"
                  fill="#FAF7F0"
                  stroke="#C9BCA4"
                  strokeWidth="0.8"
                />
              ))}
            </svg>
            {/* 3D brushed silver-pearl heart */}
            <svg viewBox="0 0 48 44" className="relative z-10 h-11 w-11 drop-shadow-[0_4px_6px_rgba(70,62,54,0.28)]">
              <defs>
                <radialGradient id="nlHeartSilver" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="45%" stopColor="#E1DDD6" />
                  <stop offset="85%" stopColor="#ABA396" />
                  <stop offset="100%" stopColor="#857C70" />
                </radialGradient>
              </defs>
              <path
                d="M24 41 C24 41 4 28 4 14.5 C4 7.5 9.5 3 15.5 3 C19.5 3 22.5 5.2 24 8.2 C25.5 5.2 28.5 3 32.5 3 C38.5 3 44 7.5 44 14.5 C44 28 24 41 24 41 Z"
                fill="url(#nlHeartSilver)"
              />
            </svg>
          </motion.div>

          {/* Personalized Guest Name & Breathing Hint */}
          <motion.div
            className="relative z-30 mt-10 px-4 text-center"
            animate={phase === "opening" ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <p
              className={`text-[#5C5042] ${
                isSi
                  ? "font-si-display text-[20px] font-semibold"
                  : "font-cormorant text-[26px] italic"
              }`}
            >
              {NILAME_WEDDING.ui.dear[locale]} {guestName}
            </p>
            <motion.p
              className={`mt-4 inline-block text-[#7D6C56] ${
                isSi
                  ? "font-si-body text-[12px]"
                  : "font-mont text-[10px] tracking-[0.3em] uppercase"
              }`}
              animate={{ opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              {NILAME_WEDDING.ui.tapSeal[locale]}
            </motion.p>
          </motion.div>
        </motion.button>

        <AnimatePresence>
          {phase === "opening" ? (
            <motion.button
              type="button"
              onClick={onFinishOpen}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              className="absolute bottom-7 rounded-full border border-[#B8A586] bg-[#FAF6EE]/90 px-4 py-1 font-mont text-[9.5px] tracking-[0.2em] text-[#5C5042] uppercase"
            >
              Skip
            </motion.button>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
