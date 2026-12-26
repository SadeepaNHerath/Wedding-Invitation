"use client";

import React from "react";

interface WoodMedallionProps {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Embossed circular birch-wood coin medallion inspired by carved
 * Kandyan temple tokens — used for Countdown numbers and Story milestones.
 */
export function WoodMedallion({
  children,
  size = "md",
  className = "",
}: WoodMedallionProps) {
  const sizeClass =
    size === "lg"
      ? "h-[74px] w-[74px]"
      : size === "md"
        ? "h-[64px] w-[64px]"
        : "h-12 w-12";

  return (
    <div
      className={`mp-wood-coin relative flex shrink-0 flex-col items-center justify-center rounded-full ${sizeClass} ${className}`}
    >
      {/* Inner engraved dashed coin ring */}
      <span
        className="pointer-events-none absolute inset-[4px] rounded-full border border-dashed border-[#6B3F22]/45"
        aria-hidden="true"
      />
      <div className="relative z-10 flex flex-col items-center justify-center leading-none">
        {children}
      </div>
    </div>
  );
}

/** Small monochrome woodcut-style story icons rendered inside birch medallions */
export function StoryCoinIcon({
  icon,
}: {
  icon: "lotus" | "tea" | "journey" | "ring";
}) {
  const stroke = "#4A2116";
  switch (icon) {
    case "lotus":
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M14 5C16.2 9 18 12.2 18 15.2C18 17.8 16.2 19.5 14 20C11.8 19.5 10 17.8 10 15.2C10 12.2 11.8 9 14 5Z"
            stroke={stroke}
            strokeWidth="1.4"
            fill="#C99F5A"
            fillOpacity="0.25"
          />
          <path
            d="M10.2 17.5C7.6 15.5 6 13 5.5 10.8C8.5 11.4 10.2 13 11 15.5"
            stroke={stroke}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M17.8 17.5C20.4 15.5 22 13 22.5 10.8C19.5 11.4 17.8 13 17 15.5"
            stroke={stroke}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path d="M8 21.5H20" stroke={stroke} strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      );
    case "tea":
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M7 13H19V16.5C19 19.3 16.8 21 14 21H12C9.2 21 7 19.3 7 16.5V13Z"
            stroke={stroke}
            strokeWidth="1.4"
            fill="#C99F5A"
            fillOpacity="0.22"
          />
          <path
            d="M19 14H20.8C22.2 14 23 14.8 23 16C23 17.2 22.1 18 20.8 18H19"
            stroke={stroke}
            strokeWidth="1.35"
          />
          <path d="M6 22.5H20" stroke={stroke} strokeWidth="1.35" strokeLinecap="round" />
          <path
            d="M10.5 9.8C10.5 8.5 11.8 8 11.5 6.5M14.5 9.8C14.5 8.5 15.8 8 15.5 6.5"
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "journey":
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M5 19L10.2 11L14.5 16L17.8 11.8L23 19H5Z"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinejoin="round"
            fill="#C99F5A"
            fillOpacity="0.22"
          />
          <circle cx="19.5" cy="8" r="2.1" stroke={stroke} strokeWidth="1.3" />
          <path d="M4 21.5H24" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case "ring":
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" aria-hidden="true">
          <circle
            cx="11.5"
            cy="16"
            r="5.2"
            stroke={stroke}
            strokeWidth="1.45"
          />
          <circle
            cx="17"
            cy="16"
            r="5.2"
            stroke={stroke}
            strokeWidth="1.45"
          />
          <path
            d="M14 6.5L15.4 8.5L14 10.5L12.6 8.5L14 6.5Z"
            stroke={stroke}
            strokeWidth="1.2"
            fill="#C99F5A"
            fillOpacity="0.55"
          />
        </svg>
      );
  }
}
