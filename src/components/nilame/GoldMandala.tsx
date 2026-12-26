"use client";

import React from "react";

/**
 * Intricate antique-gold circular Sri Lankan Kandyan Mandala SVG.
 * Placed at the top-left and bottom-right corners of the ivory hero card
 * with smooth slow continuous circular rotation (matching the physical card).
 */
export function GoldMandala({
  className = "",
  reverse = false,
}: {
  className?: string;
  reverse?: boolean;
}) {
  const petals12 = Array.from({ length: 12 }, (_, i) => i * 30);
  const petals24 = Array.from({ length: 24 }, (_, i) => i * 15);

  return (
    <svg
      viewBox="0 0 260 260"
      className={`${reverse ? "nl-spin-ccw" : "nl-spin-cw"} ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="nlGoldGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#DFC487" />
          <stop offset="55%" stopColor="#B89143" />
          <stop offset="100%" stopColor="#8B6826" />
        </radialGradient>
      </defs>

      {/* Outer scalloped dotted lace ring */}
      <circle
        cx="130"
        cy="130"
        r="122"
        stroke="url(#nlGoldGrad)"
        strokeWidth="1.2"
        strokeDasharray="2 5"
      />
      <circle cx="130" cy="130" r="115" stroke="url(#nlGoldGrad)" strokeWidth="1.4" />
      <circle cx="130" cy="130" r="96" stroke="url(#nlGoldGrad)" strokeWidth="0.9" />

      {/* Outer 24 delicate lotus arches */}
      {petals24.map((deg) => (
        <g key={`o-${deg}`} transform={`rotate(${deg} 130 130)`}>
          <path
            d="M130 15C136 22 138 30 130 35C122 30 124 22 130 15Z"
            stroke="url(#nlGoldGrad)"
            strokeWidth="1.05"
            fill="#C7A357"
            fillOpacity="0.16"
          />
          <circle cx="130" cy="24" r="1.4" fill="#9D772F" />
        </g>
      ))}

      {/* Mid 12 ornate teardrop Kandyan bo-leaf petals */}
      {petals12.map((deg) => (
        <g key={`m-${deg}`} transform={`rotate(${deg} 130 130)`}>
          <path
            d="M130 36C141 48 144 64 130 78C116 64 119 48 130 36Z"
            stroke="url(#nlGoldGrad)"
            strokeWidth="1.2"
            fill="#C7A357"
            fillOpacity="0.2"
          />
          <path
            d="M130 45C135 53 136 62 130 70C124 62 125 53 130 45Z"
            stroke="#8B6826"
            strokeWidth="0.85"
          />
          <circle cx="130" cy="56" r="1.8" fill="#8B6826" />
        </g>
      ))}

      {/* Inner compass rings & petals */}
      <circle cx="130" cy="130" r="52" stroke="url(#nlGoldGrad)" strokeWidth="1.25" />
      <circle cx="130" cy="130" r="46" stroke="url(#nlGoldGrad)" strokeWidth="0.8" strokeDasharray="3 3" />
      {petals12.map((deg) => (
        <g key={`i-${deg}`} transform={`rotate(${deg + 15} 130 130)`}>
          <path
            d="M130 82C136 92 136 102 130 109C124 102 124 92 130 82Z"
            stroke="url(#nlGoldGrad)"
            strokeWidth="1"
            fill="#D4B26A"
            fillOpacity="0.26"
          />
        </g>
      ))}

      <circle cx="130" cy="130" r="21" stroke="url(#nlGoldGrad)" strokeWidth="1.2" fill="#F6EFE1" fillOpacity="0.4" />
      <circle cx="130" cy="130" r="11" stroke="#9D772F" strokeWidth="1" fill="#C7A357" fillOpacity="0.3" />
      <circle cx="130" cy="130" r="3.5" fill="#8B6826" />
    </svg>
  );
}

/**
 * Circular champagne-silver filigree wreath framing the Kandyan couple portrait
 * (matching the top-center medallion on the physical wedding card).
 */
export function CoupleWreath({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const leaves = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <div className="relative mx-auto flex h-[176px] w-[176px] items-center justify-center">
      <svg
        viewBox="0 0 200 200"
        className="nl-spin-cw-ultra pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="76" stroke="#B6AC9A" strokeWidth="1.1" />
        <circle cx="100" cy="100" r="81" stroke="#B6AC9A" strokeWidth="0.7" strokeDasharray="2 4" />
        {leaves.map((deg) => (
          <g key={deg} transform={`rotate(${deg} 100 100)`}>
            <path
              d="M100 9C106 16 105 24 100 27C95 24 94 16 100 9Z"
              fill="#C7BFB0"
              fillOpacity="0.65"
              stroke="#9D9484"
              strokeWidth="0.7"
            />
            <path
              d="M93 17C89 19 88 23 91 26"
              stroke="#A8A090"
              strokeWidth="0.8"
              strokeLinecap="round"
            />
            <path
              d="M107 17C111 19 112 23 109 26"
              stroke="#A8A090"
              strokeWidth="0.8"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>

      {/* Circular couple portrait inside wreath */}
      <div className="relative z-10 h-[132px] w-[132px] overflow-hidden rounded-full border border-[#C7B89B] bg-[#FAF6EE] shadow-[0_8px_20px_rgba(70,62,54,0.16)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover object-top"
        />
      </div>
    </div>
  );
}

/**
 * Twin swans forming a heart over gentle water ripples
 * (matching the bottom emblem of the uploaded physical card).
 */
export function TwinSwansEmblem({ className = "h-14 w-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 72" className={className} fill="none" aria-hidden="true">
      {/* Left swan neck forming left half of heart */}
      <path
        d="M60 32C57 18 46 12 40 20C36 25 40 33 44 38C47 42 46 47 40 49H56C59 49 60 46 60 42V32Z"
        stroke="#4E463E"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="#EDE6D8"
      />
      {/* Left wing plumage */}
      <path
        d="M44 49C31 49 21 42 18 29C24 31 28 36 31 39C26 30 24 24 23 19C30 22 35 28 38 35C35 27 33 21 34 15C40 19 44 27 45 36"
        stroke="#4E463E"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right swan neck forming right half of heart */}
      <path
        d="M60 32C63 18 74 12 80 20C84 25 80 33 76 38C73 42 74 47 80 49H64C61 49 60 46 60 42V32Z"
        stroke="#4E463E"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="#EDE6D8"
      />
      {/* Right wing plumage */}
      <path
        d="M76 49C89 49 99 42 102 29C96 31 92 36 89 39C94 30 96 24 97 19C90 22 85 28 82 35C85 27 87 21 86 15C80 19 76 27 75 36"
        stroke="#4E463E"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Water ripples */}
      <path d="M22 55H98" stroke="#6E655A" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M32 60H88" stroke="#8C8276" strokeWidth="1" strokeLinecap="round" />
      <path d="M44 65H76" stroke="#A89F92" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}
