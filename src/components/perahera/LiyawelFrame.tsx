"use client";

import React from "react";
import { motion } from "framer-motion";

interface LiyawelFrameProps {
  variant: "maroon" | "cream";
  children: React.ReactNode;
  className?: string;
  id?: string;
  /** Disable scroll reveal (e.g., for the opening gate or hero) */
  staticFrame?: boolean;
  /** Extra top padding when topped by a cutout figure like the palanquin */
  topAllowance?: boolean;
}

/**
 * Modular Kandyan Liyawel repeating scroll-border SVG unit.
 * Draws cleanly at any DPR in cream-on-maroon or crimson-on-cream.
 */
function CornerRosette({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
      fill="none"
    >
      <rect x="1.5" y="1.5" width="25" height="25" stroke={color} strokeWidth="1.2" />
      <path
        d="M14 4.5C15.8 8.2 18.8 10 23 11.2C19.6 13.8 18.4 17.1 19 21.5C15.8 19.6 12.2 19.6 9 21.5C9.6 17.1 8.4 13.8 5 11.2C9.2 10 12.2 8.2 14 4.5Z"
        stroke={color}
        strokeWidth="1.15"
        fill={color}
        fillOpacity="0.22"
      />
      <circle cx="14" cy="14" r="2.1" fill={color} />
    </svg>
  );
}

function LiyawelEdgePattern({ color, vertical = false }: { color: string; vertical?: boolean }) {
  const encoded = encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='36' height='14' viewBox='0 0 36 14' fill='none'>
      <path d='M0 7C4.5 1.5 9.5 1.5 14 7C18.5 12.5 23.5 12.5 28 7C31 3.5 34 3.5 36 7' stroke='${color}' stroke-width='1.15' stroke-linecap='round'/>
      <circle cx='9' cy='6.2' r='1.3' fill='${color}'/>
      <circle cx='21' cy='7.8' r='1.3' fill='${color}'/>
      <path d='M14 7C14 3.8 16.2 2.2 18.2 2.8C17.2 4.6 16.2 6 14 7Z' fill='${color}' fill-opacity='0.6'/>
      <path d='M28 7C28 10.2 25.8 11.8 23.8 11.2C24.8 9.4 25.8 8 28 7Z' fill='${color}' fill-opacity='0.6'/>
    </svg>`
  );

  if (vertical) {
    const encodedV = encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' width='14' height='36' viewBox='0 0 14 36' fill='none'>
        <path d='M7 0C1.5 4.5 1.5 9.5 7 14C12.5 18.5 12.5 23.5 7 28C3.5 31 3.5 34 7 36' stroke='${color}' stroke-width='1.15' stroke-linecap='round'/>
        <circle cx='6.2' cy='9' r='1.3' fill='${color}'/>
        <circle cx='7.8' cy='21' r='1.3' fill='${color}'/>
        <path d='M7 14C3.8 14 2.2 16.2 2.8 18.2C4.6 17.2 6 16.2 7 14Z' fill='${color}' fill-opacity='0.6'/>
        <path d='M7 28C10.2 28 11.8 25.8 11.2 23.8C9.4 24.8 8 25.8 7 28Z' fill='${color}' fill-opacity='0.6'/>
      </svg>`
    );
    return (
      <div
        className="h-full w-3.5 shrink-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,${encodedV}")`,
          backgroundRepeat: "repeat-y",
          backgroundPosition: "center",
          backgroundSize: "14px 36px",
        }}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className="h-3.5 w-full flex-1"
      style={{
        backgroundImage: `url("data:image/svg+xml,${encoded}")`,
        backgroundRepeat: "repeat-x",
        backgroundPosition: "center",
        backgroundSize: "36px 14px",
      }}
      aria-hidden="true"
    />
  );
}

/**
 * Small carved lotus divider crest displayed at the top of each section card.
 */
export function LotusCrest({ color = "#E5C48E" }: { color?: string }) {
  return (
    <svg
      viewBox="0 0 120 26"
      className="mx-auto h-6 w-28"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M60 3C63 9 67 12.5 72 14C66 15.8 63 18.5 60 22C57 18.5 54 15.8 48 14C53 12.5 57 9 60 3Z"
        fill={color}
      />
      <path
        d="M49 16C42 12.5 36 12.5 31 15C36 18 42 18.8 49 16Z"
        fill={color}
        fillOpacity="0.82"
      />
      <path
        d="M71 16C78 12.5 84 12.5 89 15C84 18 78 18.8 71 16Z"
        fill={color}
        fillOpacity="0.82"
      />
      <path
        d="M32 16C25 14.5 18 16 11 19C17 19.8 24 19 32 16Z"
        fill={color}
        fillOpacity="0.5"
      />
      <path
        d="M88 16C95 14.5 102 16 109 19C103 19.8 96 19 88 16Z"
        fill={color}
        fillOpacity="0.5"
      />
      <circle cx="6" cy="19.5" r="1.4" fill={color} fillOpacity="0.65" />
      <circle cx="114" cy="19.5" r="1.4" fill={color} fillOpacity="0.65" />
    </svg>
  );
}

export function LiyawelFrame({
  variant,
  children,
  className = "",
  id,
  staticFrame = false,
  topAllowance = false,
}: LiyawelFrameProps) {
  const isMaroon = variant === "maroon";
  const borderColor = isMaroon ? "#E5C48E" : "#85061F";
  const innerLine = isMaroon ? "rgba(229,196,142,0.45)" : "rgba(133,6,31,0.35)";

  const innerContent = (
    <div
      className={`relative mx-auto w-full ${
        isMaroon ? "mp-card-maroon text-[#F6E7C8]" : "mp-card-cream text-[#3A1410]"
      } ${topAllowance ? "mt-10" : ""} ${className}`}
    >
      {/* Top Liyawel rail */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center px-1.5 pt-1.5">
        <CornerRosette color={borderColor} />
        <LiyawelEdgePattern color={borderColor} />
        <CornerRosette color={borderColor} />
      </div>

      {/* Bottom Liyawel rail */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center px-1.5 pb-1.5">
        <CornerRosette color={borderColor} />
        <LiyawelEdgePattern color={borderColor} />
        <CornerRosette color={borderColor} />
      </div>

      {/* Left & Right Liyawel rails */}
      <div className="pointer-events-none absolute inset-y-6 left-1.5 flex items-center">
        <LiyawelEdgePattern color={borderColor} vertical />
      </div>
      <div className="pointer-events-none absolute inset-y-6 right-1.5 flex items-center">
        <LiyawelEdgePattern color={borderColor} vertical />
      </div>

      {/* Subtle inner pinstripe rule */}
      <div
        className="pointer-events-none absolute inset-[23px] rounded-[1px]"
        style={{ border: `1px solid ${innerLine}` }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 px-8 py-11 sm:px-10">{children}</div>
    </div>
  );

  if (staticFrame) {
    return (
      <section id={id} className="w-full px-3.5 sm:px-4">
        {innerContent}
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="w-full px-3.5 sm:px-4"
    >
      {innerContent}
    </motion.section>
  );
}
