import { ImageResponse } from "next/og";

export const alt = "Ember Studio Lima — Diseño y desarrollo web en Perú";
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
          justifyContent: "center",
          padding: "80px",
          background: "#0a0a0a",
          color: "#faf8f5",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#a8896a",
            marginBottom: 24,
          }}
        >
          Lima, Perú
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 300,
            lineHeight: 1.1,
            marginBottom: 24,
          }}
        >
          Ember Studio
        </div>
        <div style={{ fontSize: 32, color: "#c8c2b8", maxWidth: 700 }}>
          Diseño y desarrollo web para negocios en Lima
        </div>
      </div>
    ),
    { ...size },
  );
}
