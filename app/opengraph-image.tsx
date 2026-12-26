import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Kean Salvahan — Data Analytics, QA & Software Engineering";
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
          padding: "64px 72px",
          backgroundColor: "#11100f",
          backgroundImage:
            "radial-gradient(circle at 82% 16%, rgba(232, 125, 75, 0.22), transparent 46%), radial-gradient(circle at 14% 88%, rgba(232, 125, 75, 0.1), transparent 44%)",
          color: "#f5f2ec",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                backgroundColor: "#1b1917",
                border: "1px solid rgba(245, 242, 236, 0.16)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "#f5f2ec",
              }}
            >
              KS
            </div>
            <span
              style={{
                fontSize: "20px",
                fontWeight: 500,
                color: "#a8a29e",
              }}
            >
              kenji-dev.vercel.app
            </span>
          </div>

          <div
            style={{
              fontSize: "16px",
              color: "#d6d3d1",
              padding: "8px 16px",
              borderRadius: "10px",
              border: "1px solid rgba(245, 242, 236, 0.14)",
              backgroundColor: "rgba(27, 25, 23, 0.9)",
            }}
          >
            CS / Intelligent Systems
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              letterSpacing: "-0.035em",
              lineHeight: 1.02,
              color: "#f5f2ec",
            }}
          >
            Kean Salvahan
          </div>
          <div
            style={{
              fontSize: "32px",
              fontWeight: 500,
              letterSpacing: "-0.015em",
              color: "#e88b5a",
            }}
          >
            Data Analytics, QA &amp; Software Engineering
          </div>
          <div
            style={{
              fontSize: "22px",
              lineHeight: 1.45,
              color: "#c7c2bb",
              marginTop: "4px",
            }}
          >
            Building data-driven software, auditing data integrity, and
            automating quality workflows.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(245, 242, 236, 0.12)",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {["SQL & PostgreSQL", "Python & Pandas", "AI-Assisted QA", "Next.js & Flutter"].map(
              (label) => (
                <span
                  key={label}
                  style={{
                    fontSize: "16px",
                    color: "#d6d3d1",
                    backgroundColor: "#1b1917",
                    border: "1px solid rgba(245, 242, 236, 0.12)",
                    padding: "8px 14px",
                    borderRadius: "8px",
                  }}
                >
                  {label}
                </span>
              )
            )}
          </div>
          <span style={{ fontSize: "16px", color: "#8c857e" }}>
            Laguna, Philippines
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
