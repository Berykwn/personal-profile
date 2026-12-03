import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Link-preview card shown when the site is shared (LinkedIn, WhatsApp, X, …).
export const alt = "Berry Kurniawan — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  // Small grayscale crop of the hero photo (keeps the card light for WhatsApp).
  const portrait = await readFile(join(process.cwd(), "app/_assets/og-portrait.jpg"));
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#ffffff",
          color: "#171717",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 64px 64px 80px",
          }}
        >
          <div style={{ display: "flex", fontSize: 24, color: "#737373" }}>
            Lahat, South Sumatera — Indonesia
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 76, fontWeight: 600, letterSpacing: "-0.04em" }}>
              Berry Kurniawan
            </div>
            <div style={{ fontSize: 34, color: "#525252", marginTop: 12 }}>
              Software Engineer · IBM Maximo · Fullstack
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
              borderTop: "2px solid #ececec",
              paddingTop: 26,
              fontSize: 22,
              color: "#737373",
            }}
          >
            <div style={{ display: "flex" }}>Laravel · Java · React / Next.js · Angular · Vue.js</div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#171717" }}>
              <div style={{ width: 12, height: 12, borderRadius: 6, background: "#22c55e" }} />
              Open to opportunities
            </div>
          </div>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element -- Satori needs a plain <img> */}
        <img src={portraitSrc} width={420} height={630} alt="" style={{ objectFit: "cover" }} />
      </div>
    ),
    size
  );
}
