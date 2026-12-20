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
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70" />

      {/* Top radial mask */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(30,64,175,0.20),transparent_60%)]" />

      {/* Ambient gradient orbs */}
      <div className="animate-pulse-slow absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-blue-600/15 blur-[110px]" />
      <div
        className="animate-pulse-slow absolute top-1/3 -right-32 h-[30rem] w-[30rem] rounded-full bg-violet-600/15 blur-[120px]"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="animate-pulse-slow absolute bottom-0 left-1/4 h-[26rem] w-[26rem] rounded-full bg-cyan-500/10 blur-[120px]"
        style={{ animationDelay: "4s" }}
      />

      {/* Subtle desktop cursor glow */}
      {enabled && (
        <div
          className="fixed h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/[0.045] blur-3xl transition-transform duration-150 ease-out"
          style={{ left: cursor.x, top: cursor.y }}
        />
      )}
    </div>
  );
}
