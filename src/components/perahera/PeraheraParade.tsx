"use client";

import React from "react";

interface PeraheraParadeProps {
  /** Hero parade marches continuously; divider is slightly tighter */
  variant?: "hero" | "divider";
  className?: string;
}

type PuppetKind =
  | "conch"
  | "sesath"
  | "drummer"
  | "drummer-alt"
  | "dancer"
  | "dancer-alt"
  | "tusker"
  | "palanquin";

interface TroupeMember {
  kind: PuppetKind;
  src: string;
  alt: string;
  h: string;
  wClass: string;
}

const TROUPE: TroupeMember[] = [
  { kind: "conch", src: "/images/perahera/conch.webp", alt: "Conch blower", h: "h-[82px]", wClass: "w-[41px]" },
  { kind: "sesath", src: "/images/perahera/sesath.webp", alt: "Sesath bearer", h: "h-[104px]", wClass: "w-[41px]" },
  { kind: "drummer", src: "/images/perahera/drummer.webp", alt: "Kandyan drummer", h: "h-[84px]", wClass: "w-[47px]" },
  { kind: "drummer-alt", src: "/images/perahera/drummer.webp", alt: "Kandyan drummer", h: "h-[82px]", wClass: "w-[46px]" },
  { kind: "dancer", src: "/images/perahera/dancer.webp", alt: "Ves dancer", h: "h-[90px]", wClass: "w-[62px]" },
  { kind: "tusker", src: "/images/perahera/tusker.webp", alt: "Ceremonial tusker and rider", h: "h-[120px]", wClass: "w-[128px]" },
  { kind: "dancer-alt", src: "/images/perahera/dancer.webp", alt: "Ves dancer", h: "h-[86px]", wClass: "w-[59px]" },
  { kind: "drummer", src: "/images/perahera/drummer.webp", alt: "Kandyan drummer", h: "h-[80px]", wClass: "w-[45px]" },
  { kind: "palanquin", src: "/images/perahera/palanquin.webp", alt: "Royal palanquin bearers", h: "h-[92px]", wClass: "w-[132px]" },
];

/**
 * Articulated birch-woodcut puppet rendered with overlapping CSS clip-path
 * pivot layers so limbs genuinely step, drum, and dance at 60fps with zero
 * extra image downloads and zero seams.
 */
function ArticulatedPuppet({
  member,
  isDuplicate,
}: {
  member: TroupeMember;
  isDuplicate: boolean;
}) {
  const altText = isDuplicate ? "" : member.alt;

  if (member.kind === "tusker") {
    return (
      <div className={`relative shrink-0 ${member.h} ${member.wClass}`}>
        {/* Dynamic weight-shifting contact shadow */}
        <span
          className="mp-shadow-tusker pointer-events-none absolute -bottom-1 left-1/2 h-2.5 w-[78%] -translate-x-1/2 rounded-full bg-[#120003]/60 blur-[3px]"
          aria-hidden="true"
        />
        {/* Back legs — alternating rear stride */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={member.src}
          alt=""
          aria-hidden="true"
          className="mp-tusker-leg-back mp-wood-drop pointer-events-none absolute inset-0 h-full w-full object-contain"
          draggable={false}
        />
        {/* Front legs — opposing front stride */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={member.src}
          alt=""
          aria-hidden="true"
          className="mp-tusker-leg-front mp-wood-drop pointer-events-none absolute inset-0 h-full w-full object-contain"
          draggable={false}
        />
        {/* Upper body, caparison, trunk & Kandyan rider — heavy rolling gait */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={member.src}
          alt={altText}
          className="mp-tusker-body mp-wood-drop absolute inset-0 h-full w-full object-contain"
          draggable={false}
        />
      </div>
    );
  }

  if (member.kind === "drummer" || member.kind === "drummer-alt") {
    const isAlt = member.kind === "drummer-alt";
    return (
      <div className={`relative shrink-0 ${member.h} ${member.wClass}`}>
        <span
          className="pointer-events-none absolute -bottom-1 left-1/2 h-2 w-[72%] -translate-x-1/2 rounded-full bg-[#120003]/55 blur-[3px]"
          aria-hidden="true"
        />
        {/* Subtle gold rhythmic pulse ring radiating from drumhead */}
        <span
          className={`pointer-events-none absolute right-[8%] top-[44%] h-4 w-4 rounded-full border border-[#F1D594]/70 ${
            isAlt ? "mp-beat-ring-alt" : "mp-beat-ring"
          }`}
          aria-hidden="true"
        />
        {/* Marching legs */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={member.src}
          alt=""
          aria-hidden="true"
          className={`${isAlt ? "mp-march-legs-alt" : "mp-march-legs"} mp-wood-drop pointer-events-none absolute inset-0 h-full w-full object-contain`}
          draggable={false}
        />
        {/* Upper torso & drum — punchy double-hit Kandyan drumming */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={member.src}
          alt={altText}
          className={`${isAlt ? "mp-drummer-upper-alt" : "mp-drummer-upper"} mp-wood-drop absolute inset-0 h-full w-full object-contain`}
          draggable={false}
        />
      </div>
    );
  }

  if (member.kind === "dancer" || member.kind === "dancer-alt") {
    const isAlt = member.kind === "dancer-alt";
    return (
      <div className={`relative shrink-0 ${member.h} ${member.wClass}`}>
        <span
          className={`${isAlt ? "mp-shadow-dance-alt" : "mp-shadow-dance"} pointer-events-none absolute -bottom-1 left-1/2 h-2 w-[70%] -translate-x-1/2 rounded-full bg-[#120003]/55 blur-[3px]`}
          aria-hidden="true"
        />
        {/* Lower mandiya knees & flared pleated skirt — rhythmic leap/squat */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={member.src}
          alt=""
          aria-hidden="true"
          className={`${isAlt ? "mp-dancer-lower-alt" : "mp-dancer-lower"} mp-wood-drop pointer-events-none absolute inset-0 h-full w-full object-contain`}
          draggable={false}
        />
        {/* Upper Ves crown, torso & raised arms — expressive swaying dance */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={member.src}
          alt={altText}
          className={`${isAlt ? "mp-dancer-upper-alt" : "mp-dancer-upper"} mp-wood-drop absolute inset-0 h-full w-full object-contain`}
          draggable={false}
        />
      </div>
    );
  }

  const singleAnim =
    member.kind === "sesath"
      ? "mp-step-sesath"
      : member.kind === "conch"
        ? "mp-step-conch"
        : "mp-step-palanquin";

  return (
    <div className={`relative shrink-0 ${member.h} ${member.wClass} ${singleAnim}`}>
      <span
        className="pointer-events-none absolute -bottom-1 left-1/2 h-2 w-[72%] -translate-x-1/2 rounded-full bg-[#120003]/55 blur-[3px]"
        aria-hidden="true"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={member.src}
        alt={altText}
        className="mp-wood-drop h-full w-full object-contain"
        draggable={false}
      />
    </div>
  );
}

/**
 * Signature continuous living Mangala Perahera procession.
 * All right-facing birch-woodcut puppets march FORWARD (left -> right),
 * with articulated stepping elephant, rhythmic twin drummers, and
 * lively dancing Ves dancers — smooth 60fps inside WhatsApp WebView.
 */
export function PeraheraParade({ variant = "hero", className = "" }: PeraheraParadeProps) {
  const isDivider = variant === "divider";

  return (
    <div
      className={`relative w-full overflow-hidden select-none ${
        isDivider ? "h-[94px]" : "h-[136px]"
      } ${className}`}
      aria-label="Animated Kandyan Perahera procession marching forward"
    >
      {/* Subtle golden hairline ground track */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-2 h-[1.5px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(229,196,142,0.5) 16%, rgba(229,196,142,0.5) 84%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Seamless 2-copy infinite FORWARD marching strip (-50% -> 0%) */}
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
            {TROUPE.map((member, idx) => (
              <ArticulatedPuppet
                key={`${loopCopy}-${idx}`}
                member={member}
                isDuplicate={loopCopy === 1}
              />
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
