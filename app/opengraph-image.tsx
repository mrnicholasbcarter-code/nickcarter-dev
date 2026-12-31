import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} · Senior Software Engineer · 22 years`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 76px", background: "#0d0d0e", color: "#f3eee5", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #2c2c30", paddingBottom: 24, fontSize: 20, color: "#a7a196", letterSpacing: "0.12em" }}><span>NC / SOFTWARE ENGINEER</span><span>SARASOTA, FLORIDA</span></div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 88, letterSpacing: "-0.03em", fontFamily: "serif" }}>{site.name}</div>
        <div style={{ display: "flex", marginTop: 26, fontSize: 32, color: "#a7a196" }}>Full-stack depth. 22 years of delivery.</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#c8a36a", fontSize: 24 }}><span>Software, from idea to delivery</span><span>nickcarter.dev ↗</span></div>
    </div>,
    size,
  );
}
