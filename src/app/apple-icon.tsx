import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** PNG apple-touch-icon — many SEO checkers reject SVG-only touch icons. */
export default function AppleIcon() {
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
          fontSize: 96,
          fontWeight: 700,
        }}
      >
        F
      </div>
    ),
    { ...size },
  );
}
