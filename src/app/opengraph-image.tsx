import { ImageResponse } from "next/og";
import { wedding } from "@/data/wedding";

export const alt = `${wedding.brideName} and ${wedding.groomName} — Nikkah invitation, ${wedding.displayDate}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(ellipse at 90% 45%, rgba(181,31,98,.24), transparent 48%), radial-gradient(ellipse at 7% 82%, rgba(21,90,74,.13), transparent 44%), #171719",
          color: "#F7F0E8",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", inset: 22, border: "1px solid #C6A15B", display: "flex" }} />
        <div style={{ position: "absolute", inset: 33, border: "1px solid rgba(198,161,91,.28)", display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
          <div style={{ color: "#E5D1A0", letterSpacing: 7, fontSize: 16, marginBottom: 34 }}>A BLESSED BEGINNING</div>
          <div style={{ color: "#C6A15B", letterSpacing: 7, fontSize: 17, textTransform: "uppercase" }}>The Nikkah of</div>
          <div style={{ fontSize: 62, marginTop: 28, lineHeight: 1.15 }}>{wedding.brideName}</div>
          <div style={{ color: "#C6A15B", fontSize: 40, margin: "7px 0" }}>&amp;</div>
          <div style={{ fontSize: 62, lineHeight: 1.15 }}>{wedding.groomName}</div>
          <div style={{ width: 130, height: 1, background: "#C6A15B", margin: "32px 0 24px" }} />
          <div style={{ color: "#E5D1A0", letterSpacing: 7, fontSize: 20 }}>{wedding.displayDateCaps}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
