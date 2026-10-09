import { ImageResponse } from "next/og";
import { site } from "@/lib/data";

export const alt = `${site.name} — Full Stack Developer & Backend Engineer based in Dammam, Saudi Arabia`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#080a0f",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          color: "#f2f4f7",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -120,
            width: 520,
            height: 520,
            borderRadius: 9999,
            backgroundColor: "rgba(52,211,153,0.16)",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 72,
                height: 72,
                borderRadius: 18,
                backgroundColor: "#34d399",
                color: "#04150e",
                fontSize: 34,
                fontWeight: 700,
              }}
            >
              HS
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 30, fontWeight: 600 }}>{site.name}</span>
              <span style={{ fontSize: 22, color: "#99a3b1" }}>{site.title}</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 22px",
              borderRadius: 9999,
              border: "1px solid rgba(52,211,153,0.4)",
              backgroundColor: "rgba(52,211,153,0.1)",
              color: "#34d399",
              fontSize: 22,
            }}
          >
            Open to opportunities
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span style={{ fontSize: 76, fontWeight: 650, letterSpacing: -2.5, lineHeight: 1.05 }}>
            Production software
          </span>
          <span style={{ fontSize: 76, fontWeight: 650, letterSpacing: -2.5, lineHeight: 1.05, color: "#34d399" }}>
            that scales.
          </span>
          <span style={{ fontSize: 26, color: "#99a3b1", marginTop: 10 }}>
            SaaS platforms · Backend systems · APIs · Microservices · AI-integrated applications
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 28,
            fontSize: 24,
            color: "#99a3b1",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span
              style={{
                width: 14,
                height: 14,
                borderRadius: 9999,
                backgroundColor: "#34d399",
                display: "flex",
              }}
            />
            {site.location}
          </span>
          <span style={{ display: "flex", gap: 28 }}>
            <span>{site.email}</span>
            <span style={{ color: "#f2f4f7" }}>{site.phoneDisplay}</span>
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
