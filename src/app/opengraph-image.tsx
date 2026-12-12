import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Meko Denim Mills — Innovating textiles with technology";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#022636", color: "white", padding: 80 }}>
        <div style={{ fontSize: 44, letterSpacing: 8 }}>MDM</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, lineHeight: 1, letterSpacing: -3 }}>Innovating textiles</div>
          <div style={{ fontSize: 88, lineHeight: 1.1, letterSpacing: -3 }}>with technology.</div>
          <div style={{ marginTop: 30, fontSize: 30, color: "#a9bccb" }}>Denim fabric · Denim garments · Knitwear — Karachi, Pakistan</div>
        </div>
        <div style={{ height: 10, width: "100%", background: "repeating-linear-gradient(90deg,#c0262d 0 40px,#fff 40px 48px)" }} />
      </div>
    ),
    size,
  );
}
