import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Rashiq Ashfaq | Software Developer & AI/ML Engineer";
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
          padding: "76px",
          background: "linear-gradient(135deg, #252525 0%, #141414 45%, #0B0B0B 100%)",
          color: "#F2F0EC",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(242,240,236,0.14)",
            paddingBottom: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "20px",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "#F2F0EC",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                background: "#C83E37",
              }}
            />
            Rashiq Ashfaq
          </div>
          <div
            style={{
              fontSize: "16px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#A5A5A5",
            }}
          >
            Portfolio / 2026
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.02,
              color: "#F2F0EC",
            }}
          >
            Building Intelligent Systems.
          </div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 500,
              color: "#A5A5A5",
              letterSpacing: "0.02em",
            }}
          >
            Data Scientist &amp; AI/ML Engineer — Python, FastAPI, LLMs, SQL
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "18px",
            color: "#777777",
            borderTop: "1px solid rgba(242,240,236,0.14)",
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
