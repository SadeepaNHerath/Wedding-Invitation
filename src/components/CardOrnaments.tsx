"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * Intricate Antique-Gold Foil Quarter-Mandala Medallion
 * Matches the diagonal top-left & bottom-right corner mandalas on the physical invitation.
 */
export function GoldCornerMandala({
  position,
  className = "",
}: {
  position: "top-left" | "bottom-right";
  className?: string;
}) {
  const isBottomRight = position === "bottom-right";
  const gradId = isBottomRight ? "goldFoilBR" : "goldFoilTL";

  // 9 radial petals spanning a 90-degree quarter-circle (0 to 90 deg)
  const petalAngles = [5, 16, 27, 38, 49, 60, 71, 82];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 220 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-full ${isBottomRight ? "rotate-180" : ""}`}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="220" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#855E1E" />
            <stop offset="32%" stopColor="#D8B663" />
            <stop offset="62%" stopColor="#A97F31" />
            <stop offset="86%" stopColor="#E5C878" />
            <stop offset="100%" stopColor="#7C571B" />
          </linearGradient>
        </defs>

        {/* Core quarter lotus sunburst */}
        <circle cx="0" cy="0" r="34" fill={`url(#${gradId})`} fillOpacity="0.22" />
        <circle cx="0" cy="0" r="34" stroke={`url(#${gradId})`} strokeWidth="1.6" />
        <circle cx="0" cy="0" r="56" stroke={`url(#${gradId})`} strokeWidth="1.4" strokeDasharray="3 3" />
        <circle cx="0" cy="0" r="88" stroke={`url(#${gradId})`} strokeWidth="1.8" />
        <circle cx="0" cy="0" r="95" stroke={`url(#${gradId})`} strokeWidth="0.9" strokeOpacity="0.7" />
        <circle cx="0" cy="0" r="134" stroke={`url(#${gradId})`} strokeWidth="1.5" />
        <circle cx="0" cy="0" r="142" stroke={`url(#${gradId})`} strokeWidth="0.9" strokeDasharray="2.5 3.5" />

        {/* Layered filigree lotus petals */}
        {petalAngles.map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            {/* Inner filigree petal */}
            <path
              d="M36 0 C50 -10 72 -9 86 0 C72 9 50 10 36 0 Z"
              fill={`url(#${gradId})`}
              fillOpacity="0.16"
              stroke={`url(#${gradId})`}
              strokeWidth="1.35"
            />
            <circle cx="62" cy="0" r="2.6" fill={`url(#${gradId})`} />

            {/* Middle ornate scalloped arch */}
            <path
              d="M92 0 C106 -14 122 -13 134 0 C122 13 106 14 92 0 Z"
              fill={`url(#${gradId})`}
              fillOpacity="0.12"
              stroke={`url(#${gradId})`}
              strokeWidth="1.4"
            />
            <path
              d="M100 0 C109 -7 119 -7 126 0 C119 7 109 7 100 0 Z"
              stroke={`url(#${gradId})`}
              strokeWidth="0.95"
            />

            {/* Outer pointed mandala crown petal */}
            <path
              d="M140 0 C156 -16 176 -12 194 0 C176 12 156 16 140 0 Z"
              fill={`url(#${gradId})`}
              fillOpacity="0.18"
              stroke={`url(#${gradId})`}
              strokeWidth="1.55"
            />
            <path
              d="M149 0 C160 -8 172 -6 182 0 C172 6 160 8 149 0 Z"
              stroke={`url(#${gradId})`}
              strokeWidth="1"
            />
            <circle cx="164" cy="0" r="2.8" fill={`url(#${gradId})`} />
            <circle cx="201" cy="0" r="2.1" fill={`url(#${gradId})`} />
          </g>
        ))}

        {/* Fine radial dots between outer petals */}
        {petalAngles.slice(0, -1).map((deg) => (
          <g key={`dot-${deg}`} transform={`rotate(${deg + 5.5})`}>
            <circle cx="114" cy="0" r="2.2" fill={`url(#${gradId})`} />
            <circle cx="176" cy="0" r="2.4" fill={`url(#${gradId})`} fillOpacity="0.85" />
          </g>
        ))}
      </svg>
    </motion.div>
  );
}

/**
 * Delicate Warm Pearl-Silver Circular Botanical Filigree Wreath
 * Surrounds the Kandyan Nilame & Osariya couple portrait at the top center of the card.
 */
export function SilverFiligreeWreath({ className = "w-full h-full" }: { className?: string }) {
  const leafCount = 16;
  const angles = Array.from({ length: leafCount }, (_, i) => (360 / leafCount) * i);

  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Subtle double champagne-silver circular rings */}
      <circle cx="120" cy="120" r="88" stroke="#C4BDB0" strokeWidth="1.2" strokeOpacity="0.7" />
      <circle
        cx="120"
        cy="120"
        r="95"
        stroke="#B5AD9E"
        strokeWidth="0.9"
        strokeDasharray="3 4"
        strokeOpacity="0.75"
      />

      {angles.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 120 120)`}>
          {/* Ornate scroll petal */}
          <path
            d="M120 14 C126 22 128 31 120 38 C112 31 114 22 120 14 Z"
            fill="#CFC8BB"
            fillOpacity="0.55"
            stroke="#ABA293"
            strokeWidth="1"
          />
          {/* Tiny flanking scroll leaves */}
          <path
            d="M120 35 C127 29 133 27 137 31 C134 36 127 38 120 35 Z"
            fill="#D8D2C6"
            fillOpacity="0.65"
            stroke="#B2AA9B"
            strokeWidth="0.8"
          />
          <path
            d="M120 35 C113 29 107 27 103 31 C106 36 113 38 120 35 Z"
            fill="#D8D2C6"
            fillOpacity="0.65"
            stroke="#B2AA9B"
            strokeWidth="0.8"
          />
          <circle cx="120" cy="10" r="1.8" fill="#B8AF9F" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Self-Drawing Charcoal & Silver Ink Mirrored Swans Heart Emblem
 * Faithfully echoes the graceful swan pair crest at the bottom-center of the physical card.
 */
export function TwinSwansHeartEmblem({ className = "w-28 h-20" }: { className?: string }) {
  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (delay: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { delay, duration: 1.25, ease: [0.22, 1, 0.36, 1] as const },
        opacity: { delay, duration: 0.35 },
      },
    }),
  };

  return (
    <svg
      viewBox="0 0 220 135"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Mirrored twin swans forming a heart"
    >
      {/* Left Swan curving neck into left half of Heart */}
      <motion.path
        d="M110 34 C104 18 85 16 80 31 C75 46 89 65 110 88 C90 95 62 96 42 84 C32 76 30 61 36 48 C42 56 50 61 60 63 C50 53 48 42 52 33 C58 43 68 50 80 54 C74 44 74 34 79 27"
        stroke="#2A2725"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={draw}
        initial="hidden"
        animate="visible"
        custom={0.35}
      />
      {/* Left Swan inner wing feather strokes */}
      <motion.path
        d="M46 77 C58 75 72 78 88 85 M40 65 C55 66 71 71 86 79 M55 52 C66 57 76 63 87 72"
        stroke="#5A5550"
        strokeWidth="1.5"
        strokeLinecap="round"
        variants={draw}
        initial="hidden"
        animate="visible"
        custom={0.75}
      />

      {/* Right Swan curving neck into right half of Heart (Symmetrical) */}
      <motion.path
        d="M110 34 C116 18 135 16 140 31 C145 46 131 65 110 88 C130 95 158 96 178 84 C188 76 190 61 184 48 C178 56 170 61 160 63 C170 53 172 42 168 33 C162 43 152 50 140 54 C146 44 146 34 141 27"
        stroke="#2A2725"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={draw}
        initial="hidden"
        animate="visible"
        custom={0.35}
      />
      {/* Right Swan inner wing feather strokes */}
      <motion.path
        d="M174 77 C162 75 148 78 132 85 M180 65 C165 66 149 71 134 79 M165 52 C154 57 144 63 133 72"
        stroke="#5A5550"
        strokeWidth="1.5"
        strokeLinecap="round"
        variants={draw}
        initial="hidden"
        animate="visible"
        custom={0.75}
      />

      {/* Delicate heart highlight between kissing beaks */}
      <motion.path
        d="M110 38 C105 26 91 27 90 38 C89 51 102 64 110 78 C118 64 131 51 130 38 C129 27 115 26 110 38 Z"
        stroke="#B48A3C"
        strokeOpacity="0.65"
        strokeWidth="1.35"
        variants={draw}
        initial="hidden"
        animate="visible"
        custom={0.95}
      />

      {/* Gentle water ripples underneath */}
      <motion.path
        d="M34 103 C62 99 90 106 110 103 C130 100 158 106 186 103"
        stroke="#3E3A36"
        strokeWidth="1.7"
        strokeLinecap="round"
        variants={draw}
        initial="hidden"
        animate="visible"
        custom={1.05}
      />
      <motion.path
        d="M54 113 C82 110 100 116 110 114 C120 112 138 116 166 113"
        stroke="#7D766D"
        strokeWidth="1.35"
        strokeLinecap="round"
        variants={draw}
        initial="hidden"
        animate="visible"
        custom={1.18}
      />
      <motion.path
        d="M78 122 C96 120 124 120 142 122"
        stroke="#A49C90"
        strokeWidth="1.15"
        strokeLinecap="round"
        variants={draw}
        initial="hidden"
        animate="visible"
        custom={1.28}
      />
    </svg>
  );
}

/**
 * Embossed Antique-Gold Wax Seal for the Sealed Pearlescent Envelope
 */
export function GoldWaxSeal({
  monogram = "K & D",
  className = "w-24 h-24",
}: {
  monogram?: string;
  className?: string;
}) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_10px_20px_rgba(68,48,14,0.34)]"
      >
        <defs>
          <radialGradient id="antiqueSealGold" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#F4DC92" />
            <stop offset="48%" stopColor="#CFA652" />
            <stop offset="100%" stopColor="#8A631D" />
          </radialGradient>
        </defs>
        <path
          d="M60 6 C75 5 88 11 98 20 C108 29 114 43 114 58 C114 74 107 88 97 98 C87 109 73 115 58 114 C42 113 28 108 18 97 C8 86 5 71 7 56 C9 40 13 27 24 18 C35 9 47 7 60 6 Z"
          fill="url(#antiqueSealGold)"
        />
        <circle cx="60" cy="60" r="42" stroke="#6E4D12" strokeOpacity="0.45" strokeWidth="2.2" />
        <circle
          cx="60"
          cy="60"
          r="36.5"
          stroke="#FFF5D4"
          strokeOpacity="0.65"
          strokeWidth="1.1"
          strokeDasharray="3 3.5"
        />
      </svg>
      <span className="absolute font-en-serif italic font-semibold text-[#4B3207] text-lg tracking-wider select-none">
        {monogram}
      </span>
    </div>
  );
}

/**
 * Subtle Falling Jasmine & Antique-Gold Petals on RSVP Confirmation
 */
const PETALS = [
  { id: 1, left: "12%", delay: 0, dur: 2.8, size: 10, color: "#D9B664", drift: 18 },
  { id: 2, left: "24%", delay: 0.2, dur: 3.1, size: 9, color: "#FFFFFF", drift: -16 },
  { id: 3, left: "38%", delay: 0.1, dur: 2.6, size: 11, color: "#E6CC85", drift: 22 },
  { id: 4, left: "52%", delay: 0.35, dur: 3.0, size: 9, color: "#FAF4E6", drift: -20 },
  { id: 5, left: "66%", delay: 0.15, dur: 2.9, size: 10, color: "#CFA44B", drift: 14 },
  { id: 6, left: "78%", delay: 0.25, dur: 3.2, size: 8, color: "#FFFFFF", drift: -18 },
  { id: 7, left: "88%", delay: 0.05, dur: 2.7, size: 10, color: "#D9B664", drift: -12 },
];

export function JasmineGoldPetals() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-20" aria-hidden="true">
      {PETALS.map((p) => (
        <motion.span
          key={p.id}
          initial={{ y: -20, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: 340,
            x: p.drift,
            opacity: [0, 0.95, 0.85, 0],
            rotate: 220,
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            ease: "easeOut",
          }}
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 1.4,
            backgroundColor: p.color,
            borderRadius: "60% 40% 70% 30% / 55% 45% 55% 45%",
            boxShadow: "0 2px 6px rgba(133, 97, 32, 0.2)",
          }}
          className="absolute top-0 block"
        />
      ))}
    </div>
  );
}
