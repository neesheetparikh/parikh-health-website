import { ImageResponse } from "next/og";
import { SITE } from "@/content/site";

// Default social-preview image for every page that does not set its own.
export const alt = `${SITE.name} — Primary Care & Sports Medicine in Sunnyvale, CA`;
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
          background: "linear-gradient(135deg, #0a0a0a 0%, #1f1f1f 100%)",
          color: "#F8F7F4",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 40, letterSpacing: 1 }}>{SITE.name}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.08, maxWidth: 1000 }}>
            Primary Care &amp; Sports Medicine in Sunnyvale, CA
          </div>
          <div style={{ fontSize: 30, marginTop: 28, color: "#c9b27c", fontFamily: "sans-serif" }}>
            Physical therapy · Concierge medicine · Women&apos;s health · Immigration exams
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#bdbdbd", fontFamily: "sans-serif" }}>
          {SITE.address.full} · {SITE.phone.general}
        </div>
      </div>
    ),
    size
  );
}
