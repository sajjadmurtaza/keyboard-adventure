import { ImageResponse } from "next/og";

export const alt =
  "Keyboard Adventure – Free typing games for kids ages 4–8";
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
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#F4FBFF",
          color: "#34364A",
          fontSize: 56,
        }}
      >
        <div style={{ fontSize: 72 }}>🐻</div>
        <div style={{ color: "#7657E8", fontWeight: 700, marginTop: 16 }}>
          Keyboard Adventure
        </div>
        <div style={{ fontSize: 30, marginTop: 12, textAlign: "center", padding: "0 48px" }}>
          Free typing games for kids ages 4–8
        </div>
        <div style={{ fontSize: 22, marginTop: 10, color: "#4a4d63" }}>
          ABC keys · finger hints · no ads
        </div>
        <div style={{ fontSize: 120, marginTop: 20, color: "#7657E8" }}>F</div>
      </div>
    ),
    { ...size },
  );
}
