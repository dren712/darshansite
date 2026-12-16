import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Darshan Gaikwad — Protocol Lead & Systems Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#111210", color: "#e9e8e0", padding: "65px 75px", border: "1px solid #30322b", fontFamily: "serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#c4c9a3", fontFamily: "sans-serif", fontSize: 18, letterSpacing: 3 }}>
        <span>CRYPTOGRAPHY / PROTOCOLS / SYSTEMS</span>
        <span>PUNE, INDIA</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 25 }}>
        <div style={{ fontSize: 80, letterSpacing: -3 }}>Darshan Gaikwad</div>
        <div style={{ color: "#b2b3a8", fontFamily: "sans-serif", fontSize: 27 }}>Protocol lead. Tech lead. Endlessly curious builder.</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #30322b", paddingTop: 25, fontFamily: "sans-serif", fontSize: 18 }}>
        <span style={{ color: "#b2b3a8" }}>From first principles to things that ship.</span>
        <span style={{ color: "#c4c9a3" }}>github.com/dren712</span>
      </div>
    </div>,
    size
  );
}
