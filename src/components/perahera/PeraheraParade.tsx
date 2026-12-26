"use client";

import React from "react";

interface PeraheraParadeProps {
  /** Hero parade marches continuously; divider is slightly tighter */
  variant?: "hero" | "divider";
  className?: string;
}

const TROUPE = [
  { src: "/images/perahera/conch.webp", alt: "Conch blower", h: "h-[82px]", anim: "mp-step-a" },
  { src: "/images/perahera/sesath.webp", alt: "Sesath bearer", h: "h-[104px]", anim: "mp-step-sway" },
  { src: "/images/perahera/drummer.webp", alt: "Kandyan drummer", h: "h-[84px]", anim: "mp-step-drum" },
  { src: "/images/perahera/drummer.webp", alt: "Kandyan drummer", h: "h-[82px]", anim: "mp-step-drum-alt" },
  { src: "/images/perahera/dancer.webp", alt: "Ves dancer", h: "h-[88px]", anim: "mp-step-dance" },
  { src: "/images/perahera/tusker.webp", alt: "Ceremonial tusker and rider", h: "h-[120px]", anim: "mp-step-tusker" },
  { src: "/images/perahera/drummer.webp", alt: "Kandyan drummer", h: "h-[80px]", anim: "mp-step-drum" },
  { src: "/images/perahera/palanquin.webp", alt: "Royal palanquin bearers", h: "h-[92px]", anim: "mp-step-palanquin" },
];

/**
 * Signature continuous living Mangala Perahera procession.
 * GPU-composited horizontal loop of articulated birch-woodcut puppets
 * — silky 60fps inside WhatsApp's in-app browser with zero video decode stall.
 */
export function PeraheraParade({ variant = "hero", className = "" }: PeraheraParadeProps) {
  const isDivider = variant === "divider";

  return (
    <div
      className={`relative w-full overflow-hidden select-none ${
        isDivider ? "h-[92px]" : "h-[132px]"
      } ${className}`}
      aria-label="Animated Kandyan Perahera procession"
    >
      {/* Subtle ground ribbon / golden hairline shadow */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-2 h-[1.5px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(229,196,142,0.5) 18%, rgba(229,196,142,0.5) 82%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Seamless 2-copy infinite horizontal marching strip */}
      <div
        className={`mp-parade-track absolute bottom-2 left-0 flex w-max items-end ${
          isDivider ? "scale-[0.72] origin-bottom-left" : ""
        }`}
      >
        {[0, 1].map((loopCopy) => (
          <div
            key={loopCopy}
            className="flex shrink-0 items-end gap-5 pr-8"
            aria-hidden={loopCopy === 1}
          >
            {TROUPE.map((fig, idx) => (
              <div
                key={`${loopCopy}-${idx}`}
                className={`relative flex shrink-0 items-end ${fig.anim}`}
              >
                {/* Soft contact shadow beneath each woodcut puppet */}
                <span
                  className="pointer-events-none absolute -bottom-1 left-1/2 h-2 w-[72%] -translate-x-1/2 rounded-full bg-[#120003]/55 blur-[3px]"
                  aria-hidden="true"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={fig.src}
                  alt={loopCopy === 0 ? fig.alt : ""}
                  className={`${fig.h} w-auto max-w-none object-contain mp-wood-drop`}
                  draggable={false}
                />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Soft maroon edge fade masks so puppets emerge & vanish gracefully */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-10"
        style={{
          background: "linear-gradient(90deg, #4A0412 0%, rgba(74,4,18,0) 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-10"
        style={{
          background: "linear-gradient(270deg, #4A0412 0%, rgba(74,4,18,0) 100%)",
        }}
        aria-hidden="true"
      />
    </div>
  );
}
