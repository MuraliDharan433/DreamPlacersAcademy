import { readFile } from "node:fs/promises";
import { join } from "node:path";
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
export default async function OpenGraphImage() {
  const logo = await readFile(
    join(process.cwd(), "public/assets/Images/Cricle Logo Image.png"),
    "base64",
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#06070d",
          backgroundImage:
            "radial-gradient(circle at 100% 0%, rgba(27,78,216,0.65), rgba(6,7,13,0) 55%), radial-gradient(circle at 0% 100%, rgba(245,184,0,0.25), rgba(6,7,13,0) 45%)",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain img only */}
          <img
            src={`data:image/png;base64,${logo}`}
            width={112}
            height={112}
            alt=""
          />
          {/* Satori needs an explicit display on any node with >1 child. */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              color: "#f5b800",
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: 1,
              lineHeight: 1.2,
            }}
          >
            <span>DREAM PLACERS</span>
            <span>ACADEMY</span>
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
            <span style={{ color: "#f5b800" }}>Get Placed.</span>
          </div>
          <div style={{ color: "#cbd3ee", fontSize: 30, lineHeight: 1.4 }}>
            IT Training &amp; Placement Institute in Chennai, Tamil Nadu
          </div>
        </div>

        <div style={{ display: "flex", gap: 28, color: "#ffe58a", fontSize: 24 }}>
          <span>MERN Stack</span>
          <span>DevOps</span>
          <span>Testing</span>
          <span>Data & AI/ML</span>
        </div>
      </div>
    ),
    size,
  );
}
