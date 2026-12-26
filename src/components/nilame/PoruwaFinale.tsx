"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, RotateCcw } from "lucide-react";
import { NILAME_WEDDING, type NilameLocale } from "@/data/nilameWedding";

interface PoruwaFinaleProps {
  locale: NilameLocale;
  onReplay: () => void;
}

/**
 * Signature Scroll-Driven Kandyan Poruwa Finale:
 *  - 0%  -> 25%: Couple stands gracefully BESIDE the carved Kandyan Poruwa.
 *  - 25% -> 68%: Scrolling guides them gently inward & UP the carved steps
 *                onto the sacred raised platform (with natural stepping motion).
 *  - 68% -> 100%: Bathed in glowing golden candlelight inside the jasmine arch,
 *                 they settle close together in a warm embrace as the final
 *                 blessing and Call Bride / Call Groom buttons rise into view.
 */
export function PoruwaFinale({ locale, onReplay }: PoruwaFinaleProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const isSi = locale === "si";
  const ui = NILAME_WEDDING.ui;

  // Couple starts cleanly BESIDE the Poruwa (right side), glides inward & steps UP onto platform
  const coupleX = useTransform(scrollYProgress, [0, 0.16, 0.42, 0.66, 1], [126, 114, 46, -4, -4]);
  const coupleY = useTransform(
    scrollYProgress,
    [0, 0.16, 0.3, 0.44, 0.56, 0.68, 1],
    [16, 16, 4, -8, -22, -36, -36]
  );
  const coupleScale = useTransform(scrollYProgress, [0, 0.62, 0.88], [0.74, 0.94, 1.0]);
  const coupleRotate = useTransform(scrollYProgress, [0, 0.28, 0.48, 0.68, 1], [2, -1.5, 1.5, 0, 0]);

  // Radiant golden blessing halo blooms behind the Poruwa arch as they unite
  const haloOpacity = useTransform(scrollYProgress, [0.28, 0.72], [0.15, 0.95]);
  const haloScale = useTransform(scrollYProgress, [0.28, 0.75], [0.75, 1.2]);

  // Subtle brass oil-lamp flame glow on left & right lamps
  const lampGlow = useTransform(scrollYProgress, [0.12, 0.68], [0.35, 0.95]);

  // Gentle scroll prompt fades out as guest begins walking them up
  const hintOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  // Final blessing & Call buttons rise smoothly once they embrace
  const finaleTextOpacity = useTransform(scrollYProgress, [0.58, 0.8], [0, 1]);
  const finaleTextY = useTransform(scrollYProgress, [0.58, 0.8], [18, 0]);

  // Subtle intimate camera push-in on the whole Poruwa scene
  const stageScale = useTransform(scrollYProgress, [0, 1], [0.97, 1.04]);

  return (
    <section
      ref={containerRef}
      id="poruwa-finale"
      className="relative h-[225vh] w-full"
    >
      <div className="sticky top-0 flex h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-4 py-7 text-center">
        {/* Top gentle scroll prompt */}
        <motion.div style={{ opacity: hintOpacity }} className="pt-1">
          <p
            className={`text-[#7D6C56] ${
              isSi
                ? "font-si-body text-[13px]"
                : "font-mont text-[10px] tracking-[0.26em] uppercase"
            }`}
          >
            {ui.poruwaFinaleHint[locale]}
          </p>
          <span className="mx-auto mt-2 block h-5 w-px bg-gradient-to-b from-[#A98A4A] to-transparent" />
        </motion.div>

        {/* Center Living Poruwa Theatre Stage */}
        <motion.div
          style={{ scale: stageScale }}
          className="relative mx-auto flex h-[345px] w-full max-w-[400px] items-end justify-center"
        >
          {/* Radiant golden blessing halo behind the carved arch */}
          <motion.div
            style={{ opacity: haloOpacity, scale: haloScale }}
            className="pointer-events-none absolute left-1/2 top-[44%] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full"
            aria-hidden="true"
          >
            <div
              className="h-full w-full rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(226,191,112,0.6) 0%, rgba(226,191,112,0.16) 55%, transparent 75%)",
              }}
            />
          </motion.div>

          {/* Left & Right Brass Oil Lamp Warm Candle Glows */}
          <motion.span
            style={{ opacity: lampGlow }}
            className="pointer-events-none absolute bottom-[122px] left-[42px] z-20 h-10 w-10 rounded-full bg-[#F5C663]/55 blur-md"
            aria-hidden="true"
          />
          <motion.span
            style={{ opacity: lampGlow }}
            className="pointer-events-none absolute bottom-[122px] right-[42px] z-20 h-10 w-10 rounded-full bg-[#F5C663]/55 blur-md"
            aria-hidden="true"
          />

          {/* Subtle ground contact shadow */}
          <div
            className="pointer-events-none absolute bottom-3 left-1/2 h-4 w-[80%] -translate-x-1/2 rounded-full bg-[#463E36]/14 blur-[6px]"
            aria-hidden="true"
          />

          {/* Carved Kandyan Poruwa Platform (transparent arch interior!) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/nilame/poruwa.webp"
            alt="Traditional carved Kandyan Poruwa ceremonial platform"
            className="relative z-10 h-[318px] w-auto max-w-[335px] -translate-x-4 object-contain drop-shadow-[0_12px_20px_rgba(70,60,46,0.16)]"
            draggable={false}
          />

          {/* Couple: starts beside the Poruwa -> steps up -> embraces under the arch */}
          <motion.img
            src="/images/nilame/couple-hug.webp"
            alt="Kavindi and Dineth stepping onto the Poruwa and embracing"
            style={{
              x: coupleX,
              y: coupleY,
              scale: coupleScale,
              rotate: coupleRotate,
            }}
            className="pointer-events-none absolute bottom-[34px] left-1/2 z-30 h-[210px] w-auto -translate-x-[58%] origin-bottom object-contain drop-shadow-[0_12px_22px_rgba(70,60,46,0.22)]"
            draggable={false}
          />
        </motion.div>

        {/* Closing Blessing & Contact Buttons */}
        <motion.div
          style={{ opacity: finaleTextOpacity, y: finaleTextY }}
          className="relative z-40 w-full max-w-[360px] pb-3"
        >
          <p
            className={`text-[#61202C] ${
              isSi
                ? "font-si-display text-[26px] font-bold leading-snug"
                : "font-cormorant text-[30px] italic leading-tight"
            }`}
          >
            {ui.poruwaFinaleTitle[locale]}
          </p>
          <p
            className={`mx-auto mt-1.5 max-w-[300px] text-[#6E5F4E] ${
              isSi
                ? "font-si-body text-[13px] leading-[1.6]"
                : "font-cormorant text-[16px]"
            }`}
          >
            {ui.poruwaFinaleSub[locale]}
          </p>

          <p className="mt-2.5 font-mont text-[10px] tracking-[0.28em] text-[#9A8463] uppercase">
            {NILAME_WEDDING.dateDots} · {NILAME_WEDDING.bride.firstName.en} &{" "}
            {NILAME_WEDDING.groom.firstName.en}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={NILAME_WEDDING.bride.phoneHref}
              className="flex flex-col items-center rounded-[2px] border border-[#C7B492] bg-[#FAF6EE]/95 px-3 py-2 text-[#4E4335] shadow-sm transition hover:bg-[#F2E9D8]"
            >
              <span
                className={`inline-flex items-center gap-1.5 ${
                  isSi ? "font-si-body text-[11.5px] font-semibold" : "font-mont text-[9.5px] tracking-[0.16em] uppercase"
                }`}
              >
                <Phone className="h-3 w-3 text-[#A98A4A]" />
                {ui.callBride[locale]}
              </span>
              <span className="mt-0.5 font-cormorant text-[13.5px]">
                {NILAME_WEDDING.bride.phoneDisplay}
              </span>
            </a>
            <a
              href={NILAME_WEDDING.groom.phoneHref}
              className="flex flex-col items-center rounded-[2px] border border-[#C7B492] bg-[#FAF6EE]/95 px-3 py-2 text-[#4E4335] shadow-sm transition hover:bg-[#F2E9D8]"
            >
              <span
                className={`inline-flex items-center gap-1.5 ${
                  isSi ? "font-si-body text-[11.5px] font-semibold" : "font-mont text-[9.5px] tracking-[0.16em] uppercase"
                }`}
              >
                <Phone className="h-3 w-3 text-[#A98A4A]" />
                {ui.callGroom[locale]}
              </span>
              <span className="mt-0.5 font-cormorant text-[13.5px]">
                {NILAME_WEDDING.groom.phoneDisplay}
              </span>
            </a>
          </div>

          <button
            type="button"
            onClick={onReplay}
            className={`mt-3 inline-flex items-center gap-1.5 text-[#7E6C56] underline-offset-4 transition hover:text-[#463E36] hover:underline ${
              isSi ? "font-si-body text-[12px]" : "font-mont text-[9.5px] tracking-[0.2em] uppercase"
            }`}
          >
            <RotateCcw className="h-3 w-3" />
            {ui.replay[locale]}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
