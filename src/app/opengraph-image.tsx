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
          backgroundColor: "#F8FAFC",
          color: "#0F172A",
          padding: "64px 72px",
          borderTop: "6px solid #0369A1",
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
                border: "1px solid #CBD5E1",
                backgroundColor: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 700,
                color: "#0369A1",
              }}
            >
              FK
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "26px", fontWeight: 700, color: "#0F172A" }}>
                {PORTFOLIO_DATA.developer.name}
              </span>
              <span style={{ fontSize: "18px", color: "#475569" }}>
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
              border: "1px solid rgba(4, 120, 87, 0.3)",
              backgroundColor: "#FFFFFF",
              fontSize: "18px",
              color: "#047857",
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
              color: "#0F172A",
              letterSpacing: "-0.02em",
            }}
          >
            Fast, reliable web applications built for real-world impact.
          </div>
          <div style={{ fontSize: "24px", color: "#475569", lineHeight: 1.4 }}>
            Next.js · React · TypeScript · Tailwind CSS · PostgreSQL
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E2E8F0",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#475569",
          }}
        >
          <span>{PORTFOLIO_DATA.developer.location}</span>
          <span style={{ color: "#0369A1" }}>{PORTFOLIO_DATA.developer.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
