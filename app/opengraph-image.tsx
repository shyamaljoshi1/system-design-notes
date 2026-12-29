import { ImageResponse } from "next/og";

import { creators } from "@/data/creators";
import { allChapters } from "@/lib/notes";
import { site } from "@/lib/site";

export const alt = `${site.name}: one chapter per video`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The picture people see when the site is shared. */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#0f1e3d",
        color: "#ffffff",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 72,
            height: 72,
            borderRadius: 18,
            background: "#ffcf6b",
            color: "#0f1e3d",
            fontSize: 34,
            fontWeight: 700,
          }}
        >
          SD
        </div>
        <div style={{ fontSize: 38 }}>{site.name}</div>
      </div>
      <div style={{ fontSize: 84, lineHeight: 1.08, letterSpacing: -2 }}>
        System design, one chapter per video
      </div>
      <div style={{ fontSize: 32, color: "#ffcf6b" }}>
        {`${allChapters.length} chapters from ${creators
          .map((creator) => creator.name)
          .join(" and ")} · Free and open source`}
      </div>
    </div>,
    size
  );
}
