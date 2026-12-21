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
            "linear-gradient(135deg, #051F20 0%, #0B2B26 42%, #163832 72%, #235347 100%)",
          color: "#DAF1DE",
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
              background: "linear-gradient(135deg, #8EB69B, #DAF1DE)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 700,
              color: "#051F20",
            }}
          >
            RA
          </div>
          <div
            style={{
              fontSize: "20px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#8EB69B",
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
              color: "#DAF1DE",
            }}
          >
            Rashiq Ashfaq
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#8EB69B",
            }}
          >
            Data Scientist | AI/ML Engineer
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#CBE4D2",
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
            color: "#8EB69B",
            borderTop: "1px solid rgba(142,182,155,0.28)",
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
