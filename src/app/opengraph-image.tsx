import { ImageResponse } from "next/og";

export const alt =
  "Keyboard Adventure – Free typing games for kids ages 4–8. Little fingers. Big adventures.";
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
          background: "linear-gradient(165deg, #F4FBFF 0%, #E8F4FF 55%, #F0EBFF 100%)",
          color: "#34364A",
          fontSize: 56,
        }}
      >
        <div style={{ fontSize: 72 }}>🐻</div>
        <div style={{ color: "#7657E8", fontWeight: 700, marginTop: 16 }}>
          Keyboard Adventure
        </div>
        <div style={{ fontSize: 28, marginTop: 8, color: "#5a5d73" }}>
          Little fingers. Big adventures.
        </div>
        <div
          style={{
            fontSize: 30,
            marginTop: 16,
            textAlign: "center",
            padding: "0 48px",
          }}
        >
          Free typing games for kids ages 4–8
        </div>
        <div style={{ fontSize: 22, marginTop: 10, color: "#4a4d63" }}>
          Accuracy first · no ads · no signup
        </div>
        <div style={{ fontSize: 120, marginTop: 20, color: "#7657E8" }}>F</div>
      </div>
    ),
    { ...size },
  );
}
