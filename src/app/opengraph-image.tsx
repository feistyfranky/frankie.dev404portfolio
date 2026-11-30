import { ImageResponse } from "next/og";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export const alt = `${PORTFOLIO_DATA.developer.name} — ${PORTFOLIO_DATA.developer.role}`;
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
          backgroundColor: "#000412",
          color: "#E8EEF2",
          padding: "64px 72px",
          borderTop: "6px solid #2BF08A",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "8px",
                border: "2px solid rgba(232, 238, 242, 0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 700,
                color: "#2BF08A",
              }}
            >
              FK
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "26px", fontWeight: 700, color: "#FFFFFF" }}>
                {PORTFOLIO_DATA.developer.name}
              </span>
              <span style={{ fontSize: "18px", color: "#8A99A8" }}>
                {PORTFOLIO_DATA.developer.role}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "6px",
              border: "1px solid rgba(43, 240, 138, 0.4)",
              backgroundColor: "rgba(43, 240, 138, 0.08)",
              fontSize: "18px",
              color: "#2BF08A",
            }}
          >
            Available for projects & roles
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.12,
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
            }}
          >
            Fast, reliable web applications built for real-world impact.
          </div>
          <div style={{ fontSize: "24px", color: "#8A99A8", lineHeight: 1.4 }}>
            Next.js · React · TypeScript · Tailwind CSS · PostgreSQL
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(232, 238, 242, 0.16)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#8A99A8",
          }}
        >
          <span>{PORTFOLIO_DATA.developer.location}</span>
          <span style={{ color: "#2BF08A" }}>{PORTFOLIO_DATA.developer.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
