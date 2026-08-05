import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const runtime = "nodejs";
export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Generated at build time, so link previews on WhatsApp, LinkedIn and X show a
 * branded card instead of a bare logo crop. Uses system fonts only — no font
 * fetch, so the build stays offline-safe.
 */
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
          background: "linear-gradient(135deg, #0a192f 0%, #123a63 100%)",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 999,
              background: "#1b4ed8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            DP
          </div>
          {/* Satori needs an explicit display on any node with >1 child. */}
          <div
            style={{
              display: "flex",
              gap: 8,
              color: "#fff",
              fontSize: 30,
              fontWeight: 600,
            }}
          >
            <span>Dream Placers</span>
            <span style={{ color: "#38bdf8" }}>Academy</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 16,
              color: "#fff",
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            <span>Learn. Build.</span>
            <span style={{ color: "#38bdf8" }}>Get Placed.</span>
          </div>
          <div style={{ color: "#cbd5e1", fontSize: 30, lineHeight: 1.4 }}>
            IT Training &amp; Placement Institute in Chennai, Tamil Nadu
          </div>
        </div>

        <div style={{ display: "flex", gap: 28, color: "#93b8fa", fontSize: 24 }}>
          <span>Full-Stack</span>
          <span>DevOps</span>
          <span>Software Testing</span>
          <span>Data Analytics</span>
        </div>
      </div>
    ),
    size,
  );
}
