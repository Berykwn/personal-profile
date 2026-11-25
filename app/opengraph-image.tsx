import { ImageResponse } from "next/og";

// Link-preview card shown when the site is shared (LinkedIn, WhatsApp, X, …).
export const alt = "Berry Kurniawan — Software Engineer";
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
          padding: "72px 80px",
          background: "#ffffff",
          color: "#171717",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#a3a3a3" }}>
          Lahat, South Sumatera — Indonesia
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: "-0.04em" }}>
            Berry Kurniawan
          </div>
          <div style={{ fontSize: 38, color: "#525252", marginTop: 12 }}>
            Software Engineer · IBM Maximo · Fullstack
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #ececec",
            paddingTop: 28,
            fontSize: 24,
            color: "#737373",
          }}
        >
          <div style={{ display: "flex" }}>Laravel · Java · React / Next.js · Angular · Vue.js</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, background: "#22c55e" }} />
            Open to opportunities
          </div>
        </div>
      </div>
    ),
    size
  );
}
