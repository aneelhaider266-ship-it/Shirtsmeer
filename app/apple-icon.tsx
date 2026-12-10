import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Generated Apple touch icon: navy square with white "SM".
// Replace with a branded apple-icon.png (180x180) when a real logo is available.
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
          background: "#252923",
          color: "#ffffff",
          fontSize: 72,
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
