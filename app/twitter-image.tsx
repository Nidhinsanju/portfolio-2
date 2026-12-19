import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview card shown when your link is shared on LinkedIn, WhatsApp, X… */
export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 70, color: "#fff",
        background: "radial-gradient(60% 70% at 12% 88%,#f06b4f 0,transparent 62%),radial-gradient(55% 60% at 88% 16%,#7b5cff 0,transparent 62%),#20163f" }}>
        <div style={{ display: "flex", gap: 14, alignItems: "center", fontSize: 30 }}>
          <div style={{ width: 22, height: 22, borderRadius: 22, border: "3px solid #fff", display: "flex" }} /> {site.osName}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -3 }}>{site.name}</div>
          <div style={{ fontSize: 40, opacity: 0.9 }}>{site.role}</div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {["#3b9bff", "#ffffff", "#e7e3d9", "#efeae0", "#ffd54a", "#1c1c1e", "#5fb4ff"].map((c) => (
            <div key={c} style={{ width: 64, height: 64, borderRadius: 15, background: c, display: "flex" }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
