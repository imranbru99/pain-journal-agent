import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#3f3a36",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          borderRadius: 8,
          paddingLeft: 6,
        }}
      >
        <div style={{ width: 5, height: 20, background: "#b4532a", borderRadius: 1, display: "flex" }} />
      </div>
    ),
    size,
  );
}
