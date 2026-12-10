import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

// Generated favicon: navy square with white "SM".
// Replace with a branded icon.png (512x512) when a real logo is available.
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
          background: "#252923",
          color: "#ffffff",
          fontSize: 200,
          fontWeight: 800,
          fontFamily: "sans-serif",
        }}
      >
        SM
      </div>
    ),
    { ...size },
  );
}
