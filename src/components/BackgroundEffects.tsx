"use client";

import { useEffect, useState } from "react";

export function BackgroundEffects() {
  const [cursor, setCursor] = useState({ x: -1000, y: -1000 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReduced || !isFinePointer) return;

    setEnabled(true);
    const onMove = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#051F20]"
    >
      {/* Layered tonal backdrop inspired by #051F20 -> #0B2B26 -> #163832 -> #235347 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(35,83,71,0.45),rgba(11,43,38,0.22)_45%,rgba(5,31,32,0.95)_85%)]" />

      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-80" />

      {/* Ambient forest-mint gradient orbs */}
      <div className="animate-pulse-slow absolute -top-44 -left-32 h-[30rem] w-[30rem] rounded-full bg-[#235347]/45 blur-[120px]" />
      <div
        className="animate-pulse-slow absolute top-1/3 -right-32 h-[30rem] w-[30rem] rounded-full bg-[#8EB69B]/16 blur-[130px]"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="animate-pulse-slow absolute bottom-0 left-1/4 h-[26rem] w-[26rem] rounded-full bg-[#163832]/55 blur-[120px]"
        style={{ animationDelay: "4s" }}
      />

      {/* Subtle desktop cursor glow */}
      {enabled && (
        <div
          className="fixed h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DAF1DE]/[0.05] blur-3xl transition-transform duration-150 ease-out"
          style={{ left: cursor.x, top: cursor.y }}
        />
      )}
    </div>
  );
}
