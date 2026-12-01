import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { wedding } from "@/data/wedding";

export const runtime = "nodejs";
export const alt = `${wedding.brideName} and ${wedding.groomName} — Nikkah invitation, ${wedding.displayDate}, with a bouquet photo`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photoData = await readFile(join(process.cwd(), "public", "images", "whatsapp-preview.png"), "base64");
  const photoSrc = `data:image/png;base64,${photoData}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#171719",
          color: "#F7F0E8",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ width: 480, height: 630, display: "flex", alignItems: "center", justifyContent: "center", background: "#F7F0E8", overflow: "hidden" }}>
          <img src={photoSrc} width={480} height={630} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
        </div>
        <div style={{ width: 720, height: 630, position: "relative", display: "flex", alignItems: "center", justifyContent: "center", background: "radial-gradient(ellipse at 90% 45%, rgba(181,31,98,.24), transparent 48%), #171719" }}>
          <div style={{ position: "absolute", inset: 22, border: "1px solid #C6A15B", display: "flex" }} />
          <div style={{ position: "absolute", inset: 33, border: "1px solid rgba(198,161,91,.28)", display: "flex" }} />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "48px 36px" }}>
            <div style={{ color: "#E5D1A0", letterSpacing: 6, fontSize: 15, marginBottom: 28 }}>A BLESSED BEGINNING</div>
            <div style={{ color: "#C6A15B", letterSpacing: 6, fontSize: 16 }}>THE NIKKAH OF</div>
            <div style={{ fontSize: 60, marginTop: 24, lineHeight: 1.12 }}>{wedding.brideName}</div>
            <div style={{ color: "#C6A15B", fontSize: 36, margin: "4px 0" }}>&amp;</div>
            <div style={{ fontSize: 60, lineHeight: 1.12 }}>{wedding.groomName}</div>
            <div style={{ width: 120, height: 1, background: "#C6A15B", margin: "28px 0 20px" }} />
            <div style={{ color: "#E5D1A0", letterSpacing: 6, fontSize: 18 }}>{wedding.displayDateCaps}</div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
