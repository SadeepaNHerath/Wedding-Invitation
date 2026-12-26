"use client";

import React, { useEffect, useRef, useState } from "react";
import { NILAME_WEDDING, type NilameLocale } from "@/data/nilameWedding";

/**
 * Interactive gold-foil scratch-to-reveal heart (signature Ivory Nilame touch).
 * Works cleanly with mouse & touch, plus a one-tap accessible reveal fallback.
 */
export function ScratchHeart({ locale }: { locale: NilameLocale }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const drawingRef = useRef(false);
  const isSi = locale === "si";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Paint brushed antique-gold foil coat
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#DEC382");
    grad.addColorStop(0.32, "#C4A054");
    grad.addColorStop(0.55, "#E8D39E");
    grad.addColorStop(0.8, "#B48B3E");
    grad.addColorStop(1, "#D8BA74");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Delicate metallic shimmer flecks
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,250,235,0.28)" : "rgba(96,70,22,0.16)";
      ctx.fillRect((i * 37) % w, (i * 53) % h, 2, 2);
    }

    ctx.fillStyle = "rgba(70,50,18,0.68)";
    ctx.font = "500 13px 'Cormorant Garamond', Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("SCRATCH", w / 2, h / 2 - 4);
    ctx.fillText("TO REVEAL", w / 2, h / 2 + 13);
  }, [revealed]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();

    // Check cleared ratio
    const sample = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    const step = 16;
    let total = 0;
    for (let i = 3; i < sample.length; i += 4 * step) {
      total += 1;
      if (sample[i] < 128) transparent += 1;
    }
    if (total > 0 && transparent / total > 0.36) {
      setRevealed(true);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <p
        className={`mb-4 max-w-[260px] text-center text-[#7A6C5C] ${
          isSi
            ? "font-si-body text-[13px]"
            : "font-cormorant text-[16px] italic"
        }`}
      >
        {NILAME_WEDDING.ui.scratchPrompt[locale]}
      </p>

      {/* Heart mask container */}
      <div
        className="relative h-[190px] w-[210px] select-none drop-shadow-[0_14px_24px_rgba(78,63,46,0.2)]"
        style={{
          clipPath:
            "path('M105 182 C105 182 14 126 14 62 C14 28 40 8 68 8 C86 8 98 18 105 32 C112 18 124 8 142 8 C170 8 196 28 196 62 C196 126 105 182 105 182 Z')",
        }}
      >
        {/* Underneath: revealed date (zero sparkle star icon!) */}
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#FAF3E2] px-4 pb-6 pt-3 text-center">
          <span className="mb-1.5 h-px w-10 bg-[#B68E3B]/65" aria-hidden="true" />
          <span
            className={`text-[#9E782C] ${
              isSi ? "font-si-body text-[11px]" : "font-mont text-[9px] tracking-[0.22em] uppercase"
            }`}
          >
            {isSi ? "සෙනසුරාදා" : "Saturday"}
          </span>
          <span className="mt-1 font-cormorant text-[23px] font-semibold leading-tight text-[#352A1D]">
            {isSi ? "14 අගෝස්තු" : "14 August"}
          </span>
          <span className="font-cormorant text-[18px] text-[#7D6128]">2027</span>
          <span
            className={`mt-1.5 text-[#8F6A1D] ${
              isSi ? "font-si-display text-[13px] font-semibold" : "font-mont text-[10px] tracking-[0.18em] uppercase"
            }`}
          >
            {NILAME_WEDDING.nekathTime[locale]}
          </span>
        </div>

        {/* Gold foil scratch layer */}
        {!revealed ? (
          <canvas
            ref={canvasRef}
            width={210}
            height={190}
            className="absolute inset-0 h-full w-full cursor-pointer touch-none"
            onPointerDown={(e) => {
              drawingRef.current = true;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!drawingRef.current) return;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              drawingRef.current = false;
            }}
            onPointerCancel={() => {
              drawingRef.current = false;
            }}
          />
        ) : null}
      </div>

      {!revealed ? (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className={`mt-3 text-[#8E7A5D] underline decoration-[#C7B38B] underline-offset-4 transition hover:text-[#463E36] ${
            isSi ? "font-si-body text-[12px]" : "font-mont text-[10px] tracking-[0.18em] uppercase"
          }`}
        >
          {NILAME_WEDDING.ui.revealFallback[locale]}
        </button>
      ) : null}
    </div>
  );
}
