import { ImageResponse } from "next/og";
import { SITE } from "@/content/site";

// Square logo used in structured data (Google's knowledge panel and AI tools
// read it from the organization's "logo" field). Replace with a designed logo
// file in /public when one exists, and point layout.tsx at it.
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#111111",
          color: "#F8F7F4",
          fontFamily: "Georgia, serif",
          fontSize: 76,
        }}
      >
        {SITE.name}
      </div>
    ),
    { width: 512, height: 512 }
  );
}
