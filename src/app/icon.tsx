import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Raster favicon companion — some SEO checkers ignore SVG-only icons. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#7657E8",
          color: "#FFFFFF",
          fontSize: 22,
          fontWeight: 700,
        }}
      >
        F
      </div>
    ),
    { ...size },
  );
}
