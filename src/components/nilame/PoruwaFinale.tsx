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
 * True Two-Sided Scroll-Driven Kandyan Poruwa Finale:
 *  - 0%  -> 22%: Bride stands on the LEFT beside the Poruwa; Nilame Groom stands
 *                on the RIGHT beside the Poruwa.
 *  - 22% -> 62%: As the guest scrolls, BOTH walk inward from opposite sides and
 *                step UP onto the raised carved Poruwa platform together.
 *  - 62% -> 100%: At the center under the glowing jasmine arch, the two solo
 *                 figures cross-dissolve seamlessly into the warm Kandyan
 *                 embrace (`couple-hug.webp`) as the golden halo & closing
 *                 blessing + Call Bride / Call Groom buttons rise into view.
 */
export function PoruwaFinale({ locale, onReplay }: PoruwaFinaleProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const isSi = locale === "si";
  const ui = NILAME_WEDDING.ui;

  // Bride walks in from LEFT side beside the Poruwa -> steps UP onto left-center platform
  const brideX = useTransform(scrollYProgress, [0, 0.18, 0.42, 0.62, 0.72], [-146, -138, -76, -24, -18]);
  const brideY = useTransform(
    scrollYProgress,
    [0, 0.18, 0.34, 0.48, 0.62, 0.72],
    [16, 16, 2, -16, -34, -36]
  );
  const brideScale = useTransform(scrollYProgress, [0, 0.62], [0.88, 0.94]);

  // Nilame Groom walks in from RIGHT side beside the Poruwa -> steps UP onto right-center platform
  const groomX = useTransform(scrollYProgress, [0, 0.18, 0.42, 0.62, 0.72], [146, 138, 76, 24, 18]);
  const groomY = useTransform(
    scrollYProgress,
    [0, 0.18, 0.34, 0.48, 0.62, 0.72],
    [16, 16, 2, -16, -34, -36]
  );
  const groomScale = useTransform(scrollYProgress, [0, 0.62], [0.88, 0.95]);

  // Graceful cross-dissolve when they meet at the heart of the Poruwa
  const soloOpacity = useTransform(scrollYProgress, [0.58, 0.72], [1, 0]);
  const hugOpacity = useTransform(scrollYProgress, [0.6, 0.76], [0, 1]);
  const hugScale = useTransform(scrollYProgress, [0.6, 0.88], [0.94, 1.02]);

  // Radiant golden blessing halo behind the carved arch
  const haloOpacity = useTransform(scrollYProgress, [0.3, 0.76], [0.16, 0.95]);
  const haloScale = useTransform(scrollYProgress, [0.3, 0.78], [0.75, 1.2]);

  // Brass oil-lamp flame warmth
  const lampGlow = useTransform(scrollYProgress, [0.15, 0.68], [0.38, 0.96]);

  // Scroll hint fades out once guest starts scrolling
  const hintOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  // Final blessing & Call buttons rise smoothly
  const finaleTextOpacity = useTransform(scrollYProgress, [0.64, 0.84], [0, 1]);
  const finaleTextY = useTransform(scrollYProgress, [0.64, 0.84], [18, 0]);

  const stageScale = useTransform(scrollYProgress, [0, 1], [0.97, 1.03]);

  return (
    <section
      ref={containerRef}
      id="poruwa-finale"
      className="relative h-[235vh] w-full"
    >
      <div className="sticky top-0 flex h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-4 py-7 text-center">
        {/* Top gentle scroll prompt */}
        <motion.div style={{ opacity: hintOpacity }} className="pt-1">
          <p
            className={`text-[#8F6A1D] ${
              isSi
                ? "font-si-body text-[13px]"
                : "font-mont text-[10px] tracking-[0.26em] uppercase"
            }`}
          >
            {ui.poruwaFinaleHint[locale]}
          </p>
          <span className="mx-auto mt-2 block h-5 w-px bg-gradient-to-b from-[#A67E26] to-transparent" />
        </motion.div>

        {/* Center Living Poruwa Theatre Stage */}
        <motion.div
          style={{ scale: stageScale }}
          className="relative mx-auto flex h-[348px] w-full max-w-[420px] items-end justify-center"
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
                  "radial-gradient(circle, rgba(226,191,112,0.62) 0%, rgba(226,191,112,0.16) 55%, transparent 75%)",
              }}
            />
          </motion.div>

          {/* Left & Right Brass Oil Lamp Warm Candle Glows */}
          <motion.span
            style={{ opacity: lampGlow }}
            className="pointer-events-none absolute bottom-[120px] left-[54px] z-20 h-10 w-10 rounded-full bg-[#F5C663]/55 blur-md"
            aria-hidden="true"
          />
          <motion.span
            style={{ opacity: lampGlow }}
            className="pointer-events-none absolute bottom-[120px] right-[54px] z-20 h-10 w-10 rounded-full bg-[#F5C663]/55 blur-md"
            aria-hidden="true"
          />

          {/* Subtle ground contact shadow */}
          <div
            className="pointer-events-none absolute bottom-3 left-1/2 h-4 w-[80%] -translate-x-1/2 rounded-full bg-[#5C461C]/16 blur-[6px]"
            aria-hidden="true"
          />

          {/* Carved Kandyan Poruwa Platform (transparent arch interior!) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/nilame/poruwa.webp"
            alt="Traditional carved Kandyan Poruwa ceremonial platform"
            className="relative z-10 h-[316px] w-auto max-w-[330px] object-contain drop-shadow-[0_12px_20px_rgba(92,70,28,0.18)]"
            draggable={false}
          />

          {/* Solo Bride approaching from LEFT side beside the Poruwa */}
          <motion.img
            src="/images/nilame/bride.webp"
            alt="Bride in Kandyan Osariya stepping onto the Poruwa from the left"
            style={{ x: brideX, y: brideY, scale: brideScale, opacity: soloOpacity }}
            className="pointer-events-none absolute bottom-[34px] left-1/2 z-20 h-[194px] w-auto -translate-x-1/2 origin-bottom object-contain drop-shadow-[0_8px_14px_rgba(70,58,36,0.2)]"
            draggable={false}
          />

          {/* Solo Nilame Groom approaching from RIGHT side beside the Poruwa */}
          <motion.img
            src="/images/nilame/groom.webp"
            alt="Groom in Kandyan Nilame attire stepping onto the Poruwa from the right"
            style={{ x: groomX, y: groomY, scale: groomScale, opacity: soloOpacity }}
            className="pointer-events-none absolute bottom-[34px] left-1/2 z-20 h-[204px] w-auto -translate-x-1/2 origin-bottom object-contain drop-shadow-[0_8px_14px_rgba(70,58,36,0.2)]"
            draggable={false}
          />

          {/* Seamless Ring Exchange (mudda danawa) at the Heart of the Poruwa */}
          <motion.img
            src="/images/nilame/couple-ring.webp"
            alt={`${NILAME_WEDDING.bride.firstName.en} and ${NILAME_WEDDING.groom.firstName.en} exchanging rings atop the Kandyan Poruwa`}
            style={{ opacity: hugOpacity, scale: hugScale }}
            className="pointer-events-none absolute bottom-[70px] left-1/2 z-30 h-[206px] w-auto -translate-x-1/2 origin-bottom object-contain drop-shadow-[0_12px_22px_rgba(70,58,36,0.24)]"
            draggable={false}
          />
        </motion.div>

        {/* Closing Blessing & Contact Buttons */}
        <motion.div
          style={{ opacity: finaleTextOpacity, y: finaleTextY }}
          className="relative z-40 w-full max-w-[360px] pb-14"
        >
          <p
            className={`text-[#8F6A1D] ${
              isSi
                ? "font-si-display text-[26px] font-bold leading-snug"
                : "font-cormorant text-[31px] italic font-medium leading-tight"
            }`}
          >
            {ui.poruwaFinaleTitle[locale]}
          </p>
          <p
            className={`mx-auto mt-1.5 max-w-[300px] text-[#5B492A] ${
              isSi
                ? "font-si-body text-[13px] leading-[1.6]"
                : "font-cormorant text-[16px]"
            }`}
          >
            {ui.poruwaFinaleSub[locale]}
          </p>

          <p className="mt-2.5 font-mont text-[10px] tracking-[0.28em] text-[#7D5E1E] uppercase">
            {NILAME_WEDDING.dateDots} · {NILAME_WEDDING.bride.firstName[locale]} &{" "}
            {NILAME_WEDDING.groom.firstName[locale]}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={NILAME_WEDDING.bride.phoneHref}
              className="flex flex-col items-center rounded-[4px] border border-[#C8A85C] bg-[#FAF4E4]/95 px-3 py-2 text-[#5B4416] shadow-sm transition hover:bg-[#F0E4C4]"
            >
              <span
                className={`inline-flex items-center gap-1.5 ${
                  isSi ? "font-si-body text-[11.5px] font-semibold" : "font-mont text-[9.5px] tracking-[0.16em] uppercase"
                }`}
              >
                <Phone className="h-3 w-3 text-[#A67E26]" />
                {ui.callBride[locale]}
              </span>
              <span className="mt-0.5 font-cormorant text-[13.5px]">
                {NILAME_WEDDING.bride.phoneDisplay}
              </span>
            </a>
            <a
              href={NILAME_WEDDING.groom.phoneHref}
              className="flex flex-col items-center rounded-[4px] border border-[#C8A85C] bg-[#FAF4E4]/95 px-3 py-2 text-[#5B4416] shadow-sm transition hover:bg-[#F0E4C4]"
            >
              <span
                className={`inline-flex items-center gap-1.5 ${
                  isSi ? "font-si-body text-[11.5px] font-semibold" : "font-mont text-[9.5px] tracking-[0.16em] uppercase"
                }`}
              >
                <Phone className="h-3 w-3 text-[#A67E26]" />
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
            className={`mt-3 inline-flex items-center gap-1.5 text-[#8F6A1D] underline-offset-4 transition hover:text-[#352A1D] hover:underline ${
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
