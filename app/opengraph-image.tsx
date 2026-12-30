import { ImageResponse } from "next/og";
import { cards, site } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}, ${site.role}`;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", background: "#fdfefd", paddingTop: 110, position: "relative" }}>
        <div style={{ fontSize: 104, letterSpacing: -4 }}>{site.name}</div>
        <div style={{ fontSize: 34, color: "#596e85", marginTop: 12 }}>{site.role}</div>
        {cards.map((c, i) => (
          <div key={c.id} style={{ position: "absolute", left: 130 + i * 190, top: 400 + Math.abs(i - 2) * 22, width: 210, height: 300, borderRadius: 20, background: c.color, transform: `rotate(${(i - 2) * 7}deg)` }} />
        ))}
      </div>
    ),
    size,
  );
}
