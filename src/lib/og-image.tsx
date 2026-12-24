import { ImageResponse } from "next/og";
import { SITE } from "@/constants/site";

export const OG_SIZE = { width: 1200, height: 630 };

type OgImageOptions = {
  eyebrow: string;
  title: string;
  footer?: string;
};

/** Branded 1200×630 social preview card for Uttar Siri. */
export async function renderOgImage({ eyebrow, title, footer }: OgImageOptions) {
  const host = new URL(SITE.url).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#334b35",
          backgroundImage:
            "radial-gradient(circle at 18% 20%, rgba(241,207,105,0.35), transparent 42%), radial-gradient(circle at 88% 10%, rgba(109,140,84,0.55), transparent 40%)",
          color: "#ffffff",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 42, fontWeight: 700, color: "#f1cf69" }}>
            {SITE.name}
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.12)",
              color: "#f7f1e4",
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            {eyebrow}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: title.length > 60 ? 54 : 64,
            fontWeight: 600,
            lineHeight: 1.12,
            letterSpacing: -1.5,
            maxWidth: 1020,
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 24,
            color: "rgba(255,255,255,0.72)",
          }}
        >
          <div style={{ display: "flex" }}>
            {footer ?? "Grains · Millets · Pulses · Regional specialities"}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, color: "#ffffff", fontWeight: 600 }}>
            <div style={{ display: "flex", width: 14, height: 14, borderRadius: 999, background: "#f1cf69" }} />
            {host}
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
