import { ImageResponse } from "next/og";
import { MARK_STITCH, MARK_THREAD } from "@/components/site/logo";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Meko Denim Mills: denim and knitwear, made in Karachi";

// Image generation cannot read CSS variables; these are the ink, chambray and selvedge tokens.
const INK = "#022636";
const CHAMBRAY = "#a9bccb";
const SELVEDGE = "#c0262d";

/** Jost as TTF from Google Fonts (the share-card renderer cannot read woff2). Falls back to the default face. */
async function jost(weight: number): Promise<ArrayBuffer | null> {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Jost:wght@${weight}`, { headers: { "User-Agent": "Mozilla/4.0" } })).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

/** Share card: the stitched-M lockup, the home headline, and the selvedge edge along the bottom. */
export default async function OgImage() {
  const [light, regular, medium] = await Promise.all([jost(300), jost(400), jost(500)]);
  const fonts = [
    light && { name: "Jost", data: light, weight: 300 as const },
    regular && { name: "Jost", data: regular, weight: 400 as const },
    medium && { name: "Jost", data: medium, weight: 500 as const },
  ].filter((f) => !!f);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: INK,
        fontFamily: "Jost",
        color: "white",
        padding: "72px 80px 0",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <svg viewBox="0 0 40 40" width="88" height="88">
          <path
            d={MARK_THREAD}
            fill="none"
            stroke="white"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={MARK_STITCH}
            fill="none"
            stroke="white"
            strokeWidth="1.4"
            strokeDasharray="2.4 2.2"
            strokeLinecap="round"
            opacity="0.7"
          />
          <circle cx="35" cy="34" r="2.9" fill={SELVEDGE} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 46,
              fontWeight: 500,
              letterSpacing: -1,
              lineHeight: 1,
            }}
          >
            Meko Denim
          </div>
          <div style={{ fontSize: 26, fontWeight: 400, color: CHAMBRAY, marginTop: 8 }}>
            Mills
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: 92,
            fontWeight: 300,
            lineHeight: 1,
            letterSpacing: -4,
          }}
        >
          Denim and knitwear,
        </div>
        <div
          style={{
            fontSize: 92,
            fontWeight: 300,
            lineHeight: 1.1,
            letterSpacing: -4,
          }}
        >
          made in Karachi.
        </div>
        <div style={{ marginTop: 28, fontSize: 30, fontWeight: 400, color: CHAMBRAY }}>
          An integrated manufacturer in the Mekotex Group, established 1979.
        </div>
      </div>

      {/* The selvedge: red runs with short white breaks, edge to edge */}
      <div style={{ display: "flex", margin: "48px -80px 0", height: 12 }}>
        {Array.from({ length: 25 }, (_, i) => (
          <div key={i} style={{ display: "flex", width: 48, height: 12 }}>
            <div style={{ width: 40, height: 12, background: SELVEDGE }} />
            <div style={{ width: 8, height: 12, background: "white" }} />
          </div>
        ))}
      </div>
    </div>,
    { ...size, fonts },
  );
}
