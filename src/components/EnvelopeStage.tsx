"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { GuestInvitation, Language, WEDDING_CARD } from "@/data/weddingConfig";
import { GoldCornerMandala, GoldWaxSeal } from "./CardOrnaments";

interface EnvelopeStageProps {
  guest: GuestInvitation;
  lang: Language;
  onOpened: (withSound: boolean) => void;
}

export function EnvelopeStage({
  guest,
  lang,
  onOpened,
}: EnvelopeStageProps) {
  const isSi = lang === "si";
  const [phase, setPhase] = useState<"sealed" | "unsealing" | "sliding">("sealed");

  const recipientLabel =
    (isSi && guest.displayNameSi ? guest.displayNameSi : guest.displayName) ||
    (isSi ? WEDDING_CARD.defaultGuestSi : WEDDING_CARD.defaultGuestEn);

  const triggerOpen = (withSound: boolean) => {
    if (phase !== "sealed") return;
    setPhase("unsealing");

    window.setTimeout(() => {
      setPhase("sliding");
    }, 340);

    window.setTimeout(() => {
      onOpened(withSound);
    }, 1020);
  };

  const isUnsealing = phase === "unsealing" || phase === "sliding";
  const isSliding = phase === "sliding";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.35, ease: "easeOut" } }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-[396px] flex flex-col items-center justify-center py-6 sm:py-10"
    >
      {/* Recipient label gracefully above envelope */}
      <motion.div
        animate={{ opacity: isSliding ? 0 : 1, y: isSliding ? -12 : 0 }}
        transition={{ duration: 0.4 }}
        className="text-center mb-6"
      >
        <p className="text-[11px] uppercase tracking-[0.26em] text-gold-deep/85 font-semibold">
          {isSi ? "සෙනෙහසින් පිළිගන්වන්නේ" : "Lovingly Addressed To"}
        </p>
        <p
          className={`mt-1.5 text-xl sm:text-2xl font-semibold text-charcoal-ink ${
            isSi ? "font-si-body" : "font-en-serif italic text-2xl sm:text-3xl"
          }`}
        >
          {recipientLabel}
        </p>
      </motion.div>

      {/* 3D Physical Envelope Container */}
      <div className="relative w-full aspect-[4/2.9] perspective-1400">
        {/* Envelope Back Interior */}
        <div className="absolute inset-0 rounded-2xl bg-[#E4DCCB] shadow-[0_28px_60px_-16px_rgba(58,45,28,0.34)] border border-antique-gold/35" />

        {/* Inner Pearlescent Wedding Card peeking & sliding upward out of pocket */}
        <motion.div
          initial={{ y: 8, scale: 0.94 }}
          animate={
            isSliding
              ? { y: -124, scale: 1.04 }
              : isUnsealing
                ? { y: -14, scale: 0.96 }
                : { y: 8, scale: 0.94 }
          }
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-4 top-3 bottom-3 rounded-xl cardstock-pearl overflow-hidden z-10 flex flex-col items-center justify-center px-4 text-center"
        >
          <GoldCornerMandala position="top-left" className="absolute top-0 left-0 w-16 h-16 opacity-85" />
          <GoldCornerMandala position="bottom-right" className="absolute bottom-0 right-0 w-16 h-16 opacity-85" />
          <p className={`text-xl sm:text-2xl font-bold text-charcoal-ink ${isSi ? "font-si-name" : "font-en-serif"}`}>
            {isSi
              ? `${WEDDING_CARD.couple.brideSi}  සහ  ${WEDDING_CARD.couple.groomSi}`
              : `${WEDDING_CARD.couple.brideEn} & ${WEDDING_CARD.couple.groomEn}`}
          </p>
          <p className="mt-1 text-[11px] tracking-[0.2em] uppercase text-gold-deep">
            14 · 08 · 2027 · MAHO
          </p>
        </motion.div>

        {/* Front Lower Pocket Folds */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden z-20 pointer-events-none">
          <svg viewBox="0 0 400 290" preserveAspectRatio="none" className="w-full h-full">
            <defs>
              <linearGradient id="envPocket" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F8F4EB" />
                <stop offset="55%" stopColor="#EFE9DC" />
                <stop offset="100%" stopColor="#E6DEC9" />
              </linearGradient>
            </defs>
            <polygon points="0,0 200,152 0,290" fill="#F2ECE0" stroke="#D5C8B0" strokeWidth="1" />
            <polygon points="400,0 200,152 400,290" fill="#ECE5D6" stroke="#D5C8B0" strokeWidth="1" />
            <polygon points="0,290 200,136 400,290" fill="url(#envPocket)" stroke="#CBB996" strokeWidth="1.2" />
          </svg>
          <GoldCornerMandala
            position="bottom-right"
            className="absolute bottom-0 right-0 w-24 h-24 opacity-45"
          />
        </div>

        {/* 3D Top Triangular Flap that physically swings upward */}
        <motion.div
          style={{ transformOrigin: "top center" }}
          initial={{ rotateX: 0 }}
          animate={{ rotateX: isUnsealing ? -176 : 0 }}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className={`absolute inset-x-0 top-0 h-[58%] preserve-3d ${
            isSliding ? "z-[5]" : "z-30"
          }`}
        >
          <div className="absolute inset-0 backface-hidden">
            <svg
              viewBox="0 0 400 168"
              preserveAspectRatio="none"
              className="w-full h-full drop-shadow-[0_10px_14px_rgba(78,62,36,0.14)]"
            >
              <defs>
                <linearGradient id="envTopFlap" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FAF7F0" />
                  <stop offset="100%" stopColor="#EAE2D1" />
                </linearGradient>
              </defs>
              <path
                d="M0,12 Q0,0 14,0 L386,0 Q400,0 400,12 L212,158 Q200,168 188,158 Z"
                fill="url(#envTopFlap)"
                stroke="#C9AE74"
                strokeWidth="1.4"
              />
              <path
                d="M16,10 L200,150 L384,10"
                fill="none"
                stroke="#C9AE74"
                strokeOpacity="0.45"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            </svg>
          </div>

          <div
            style={{ transform: "rotateX(180deg)" }}
            className="absolute inset-0 backface-hidden"
          >
            <svg viewBox="0 0 400 168" preserveAspectRatio="none" className="w-full h-full">
              <path
                d="M0,12 Q0,0 14,0 L386,0 Q400,0 400,12 L212,158 Q200,168 188,158 Z"
                fill="#DFC487"
                stroke="#B48A3C"
                strokeWidth="1"
              />
            </svg>
          </div>
        </motion.div>

        {/* Interactive Antique-Gold Wax Seal (Center Tap Target) */}
        <motion.button
          type="button"
          onClick={() => triggerOpen(true)}
          animate={
            isUnsealing
              ? { scale: 1.22, opacity: 0, y: -18 }
              : { scale: 1, opacity: 1, y: 0 }
          }
          whileHover={!isUnsealing ? { scale: 1.07 } : undefined}
          whileTap={!isUnsealing ? { scale: 0.94 } : undefined}
          transition={{ duration: 0.35 }}
          className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 z-40 rounded-full animate-gold-pulse cursor-pointer focus:outline-none"
          aria-label={isSi ? "මුද්‍රාව විවෘත කරන්න" : "Tap gold wax seal to open wedding card"}
        >
          <GoldWaxSeal monogram={WEDDING_CARD.couple.monogram} className="w-20 h-20 sm:w-24 sm:h-24" />
        </motion.button>
      </div>

      {/* Tap Instructions underneath envelope */}
      <motion.div
        animate={{ opacity: isUnsealing ? 0 : 1, y: isUnsealing ? 10 : 0 }}
        transition={{ duration: 0.3 }}
        className="mt-7 flex flex-col items-center gap-2.5"
      >
        <button
          type="button"
          onClick={() => triggerOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-charcoal-ink text-pearl-ivory text-xs sm:text-sm font-medium tracking-wide shadow-md hover:bg-black transition cursor-pointer"
        >
          <Volume2 className="w-4 h-4 text-gold-bright" />
          <span className={isSi ? "font-si-body text-sm" : ""}>
            {isSi ? "මුද්‍රාව විවෘත කර ආරාධනා පත බලන්න" : "Tap Wax Seal to Open Invitation"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => triggerOpen(false)}
          className="inline-flex items-center gap-1.5 text-xs text-ink-soft/80 hover:text-charcoal-ink underline underline-offset-4 transition cursor-pointer"
        >
          <VolumeX className="w-3.5 h-3.5" />
          <span>{isSi ? "ශබ්දය රහිතව විවෘත කරන්න" : "Open quietly"}</span>
        </button>
      </motion.div>
    </motion.div>
  );
}
