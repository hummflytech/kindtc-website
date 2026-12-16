import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: import, export and construction`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(path.join(process.cwd(), "src/app/icon.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0a1a33 0%, #13284d 55%, #084aa4 130%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <img src={logoSrc} width={96} height={96} style={{ borderRadius: 96, background: "white" }} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 40, fontWeight: 700 }}>Kind</div>
            <div style={{ fontSize: 20, letterSpacing: 4, opacity: 0.7 }}>TRADING &amp; CONSTRUCTION</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>We build at home.</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, color: "#e3ad63" }}>We trade worldwide.</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 26 }}>
          {["Import", "Export", "Construction"].map((t, i) => (
            <div
              key={t}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 24px",
                borderRadius: 999,
                border: "2px solid rgba(255,255,255,0.25)",
              }}
            >
              <div style={{ width: 12, height: 12, borderRadius: 12, background: ["#3b7cea", "#e3ad63", "#df3f2b"][i] }} />
              {t}
            </div>
          ))}
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", opacity: 0.7 }}>kindtc.com</div>
        </div>
      </div>
    ),
    size,
  );
}
