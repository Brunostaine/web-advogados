import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Imagem de compartilhamento gerada no build, sem arquivo pesado e com as cores da marca.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
          background: "#0a1428",
          color: "#f1ecdf",
        }}
      >
        <div
          style={{
            width: 132,
            height: 132,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "3px solid #c9a24b",
            borderRadius: 999,
            color: "#e3c77e",
            fontSize: 52,
          }}
        >
          {siteConfig.monogram}
        </div>
        <div style={{ fontSize: 68, fontWeight: 600 }}>{siteConfig.name}</div>
        <div style={{ fontSize: 30, color: "#e3c77e" }}>{siteConfig.tagline}</div>
      </div>
    ),
    size,
  );
}
