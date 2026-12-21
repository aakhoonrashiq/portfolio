"use client";

export function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 bg-[#252525]"
      style={{
        background: "linear-gradient(160deg, #2b2b2b 0%, #252525 48%, #1a1a1a 100%)",
      }}
    />
  );
}
