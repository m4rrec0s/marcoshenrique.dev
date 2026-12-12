import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Marcos Araújo · Desenvolvedor Full Stack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const portrait = await readFile(join(process.cwd(), "public/og-portrait.png"));
  const portraitSrc = `data:image/png;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0a0a0a",
          color: "#f2ece4",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "72px 0 72px 80px",
            width: 700,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 20,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "rgba(242,236,228,0.6)",
            }}
          >
            marcoshenrique-dev.vercel.app
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 104,
                fontWeight: 800,
                lineHeight: 0.92,
                letterSpacing: -3,
                textTransform: "uppercase",
              }}
            >
              Marcos
            </div>
            <div
              style={{
                fontSize: 104,
                fontWeight: 800,
                lineHeight: 0.92,
                letterSpacing: -3,
                textTransform: "uppercase",
              }}
            >
              Araújo
            </div>
            <div
              style={{
                marginTop: 32,
                fontSize: 30,
                color: "rgba(242,236,228,0.7)",
              }}
            >
              Desenvolvedor Full Stack
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              color: "rgba(242,236,228,0.5)",
            }}
          >
            Next.js · Node.js · Agentes de IA
          </div>
        </div>
        <div style={{ display: "flex", flex: 1, position: "relative" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={portraitSrc}
            alt=""
            width={500}
            height={600}
            style={{
              position: "absolute",
              right: 0,
              bottom: 0,
              height: 630,
              width: 525,
              objectFit: "cover",
            }}
          />
        </div>
      </div>
    ),
    size,
  );
}
