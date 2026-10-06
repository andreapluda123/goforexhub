import { ImageResponse } from "next/og";

// Immagine per la condivisione sui social (Open Graph / Twitter card), 1200x630.
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_TYPE = "image/png";

export function renderOg({ kicker, title, subtitle }: { kicker: string; title: string; subtitle?: string }) {
  // Il titolo si rimpicciolisce con la lunghezza, per restare dentro la scheda.
  const fs = title.length > 90 ? 46 : title.length > 60 ? 56 : title.length > 36 ? 68 : 84;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "linear-gradient(135deg, #0b0e14 0%, #12161f 55%, #0f2a1f 100%)",
          color: "#e7ebf3",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#4f46e5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            ↗
          </div>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>
            <span>Go</span>
            <span style={{ color: "#38bdf8", margin: "0 10px" }}>Forex</span>
            <span>Hub</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 28, color: "#22c55e", letterSpacing: 4 }}>{kicker.toUpperCase()}</div>
          <div style={{ display: "flex", fontSize: fs, fontWeight: 700, lineHeight: 1.12 }}>{title}</div>
          {subtitle ? <div style={{ display: "flex", fontSize: 30, color: "#8a93a6", lineHeight: 1.3 }}>{subtitle}</div> : null}
        </div>

        <div style={{ display: "flex", fontSize: 26, color: "#8a93a6" }}>goforexhub.com</div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
