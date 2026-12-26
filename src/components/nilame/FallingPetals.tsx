"use client";

import React from "react";

const PETALS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${6 + ((i * 23) % 88)}%`,
  delay: `${(i * 1.45) % 14}s`,
  duration: `${13 + (i % 5) * 2.5}s`,
  sway: `${4 + (i % 3) * 1.1}s`,
  size: 10 + (i % 3) * 3,
  tint: i % 3 === 0 ? "#EEDFB9" : i % 2 === 0 ? "#FAF4E8" : "#DFC793",
}));

/**
 * Softly drifting ivory & gold jasmine petals across the viewport,
 * giving the Ivory Nilame invitation a gentle living-film ambience.
 */
export function FallingPetals() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true"
    >
      {PETALS.map((p) => (
        <span
          key={p.id}
          className="nl-petal-fall absolute -top-6"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        >
          <span
            className="nl-petal-sway block rounded-full opacity-75 shadow-[0_2px_4px_rgba(70,62,54,0.08)]"
            style={{
              width: p.size,
              height: p.size * 0.68,
              backgroundColor: p.tint,
              borderRadius: "65% 35% 60% 40% / 55% 45% 55% 45%",
              animationDuration: p.sway,
            }}
          />
        </span>
      ))}
    </div>
  );
}
