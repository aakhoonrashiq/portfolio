import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Rashiq Ashfaq | Data Scientist & AI/ML Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "linear-gradient(135deg, #050811 0%, #0b1430 50%, #140f2d 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #3b82f6, #22d3ee, #8b5cf6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 700,
              color: "#050811",
            }}
          >
            RA
          </div>
          <div
            style={{
              fontSize: "20px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#67e8f9",
            }}
          >
            Personal Portfolio
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Rashiq Ashfaq
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#38bdf8",
            }}
          >
            Data Scientist | AI/ML Engineer
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#cbd5e1",
              maxWidth: "820px",
              lineHeight: 1.4,
            }}
          >
            Building intelligent solutions with Python, Machine Learning, LLMs, FastAPI, SQL &amp; MongoDB.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#94a3b8",
            borderTop: "1px solid rgba(148,163,184,0.22)",
            paddingTop: "24px",
          }}
        >
          <span>Kashmir, India</span>
          <span>aakhoonrashiq@gmail.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
