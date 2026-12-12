import { ImageResponse } from "next/og";
import { MARK_STITCH, MARK_THREAD } from "@/components/site/logo";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** The stitched M on ink, the same mark as the site logo. Colours are the ink and selvedge tokens. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#022636", borderRadius: 16 }}>
        <svg viewBox="0 0 40 40" width="46" height="46">
          <path d={MARK_THREAD} fill="none" stroke="white" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d={MARK_STITCH} fill="none" stroke="white" strokeWidth="1.6" strokeDasharray="2.4 2.2" strokeLinecap="round" opacity="0.7" />
          <circle cx="35" cy="34" r="3.2" fill="#c0262d" />
        </svg>
      </div>
    ),
    size,
  );
}
