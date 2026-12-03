import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Cartolina per l'anteprima del link (WhatsApp, mail): logo Flowerex + cosa c'e' dentro.

export const alt = "Wedding flowers at Villa Teloni, 14 July 2027 · Flowerex";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public", "logo-flowerex.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#FAFAF8",
          color: "#1A1A1A",
        }}
      >
        <div style={{ height: 18, background: "#E8642C", display: "flex" }} />
        <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "0 72px", gap: 56 }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: 2,
                textTransform: "uppercase",
                color: "#A8441B",
                marginBottom: 24,
              }}
            >
              Wedding · 14 July 2027
            </div>
            <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, display: "flex" }}>
              The flower plan for Villa Teloni
            </div>
            <div style={{ fontSize: 32, color: "#555555", marginTop: 28, display: "flex" }}>
              Timeline, deadlines and what we need from you
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={300} height={300} alt="" />
        </div>
      </div>
    ),
    size,
  );
}
