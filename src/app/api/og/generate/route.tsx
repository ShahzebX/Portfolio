import { ImageResponse } from "next/og";
import { baseURL, person } from "@/resources";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const title = url.searchParams.get("title") || `${person.name} — ${person.role}`;

  async function loadGoogleFont(font: string) {
    const fontUrl = `https://fonts.googleapis.com/css2?family=${font}`;
    const css = await (await fetch(fontUrl)).text();
    const resource = css.match(
      /src: url\((.+)\) format\('(opentype|truetype)'\)/,
    );

    if (resource?.[1]) {
      const response = await fetch(resource[1]);
      if (response.status === 200) {
        return await response.arrayBuffer();
      }
    }

    throw new Error("failed to load font data");
  }

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "5rem 5.5rem",
        background: "#121110",
        color: "#FAF8F4",
        borderTop: "10px solid #D94E28",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          fontSize: "2rem",
          color: "#A49B8E",
          letterSpacing: "-0.01em",
        }}
      >
        <span>shahzebx</span>
        <span style={{ color: "#F07246" }}>.dev</span>
      </div>

      <div
        style={{
          fontSize: "4.5rem",
          lineHeight: 1.12,
          letterSpacing: "-0.03em",
          color: "#FAF8F4",
          fontWeight: 700,
        }}
      >
        {title}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1.75rem",
        }}
      >
        <img
          src={`${baseURL}${person.avatar}`}
          alt=""
          style={{
            width: "5.5rem",
            height: "5.5rem",
            objectFit: "cover",
            borderRadius: "16px",
            border: "2px solid #292623",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.35rem",
          }}
        >
          <span
            style={{
              fontSize: "2.25rem",
              fontWeight: 700,
              color: "#FAF8F4",
            }}
          >
            {person.name}
          </span>
          <span
            style={{
              fontSize: "1.5rem",
              color: "#F07246",
            }}
          >
            {person.role}
          </span>
        </div>
      </div>
    </div>,
    {
      width: 1280,
      height: 720,
      fonts: [
        {
          name: "Bricolage Grotesque",
          data: await loadGoogleFont("Bricolage+Grotesque:wght@700"),
          style: "normal",
          weight: 700,
        },
        {
          name: "DM Sans",
          data: await loadGoogleFont("DM+Sans:wght@400"),
          style: "normal",
          weight: 400,
        },
      ],
    },
  );
}
