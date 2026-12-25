import { ImageResponse } from "next/og";
import { site } from "@/data/site";

const [headBefore, headAfter] = site.hero.headline.split(site.hero.highlight);

export const alt = "Akrevia | Software that makes running your business easier";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#F6F8FD",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          color: "#00246B",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 44,
            fontWeight: 500,
            letterSpacing: "-0.02em",
          }}
        >
          Akrevia
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontSize: 84,
            fontWeight: 500,
            letterSpacing: "-0.035em",
            lineHeight: 1.08,
            maxWidth: 980,
          }}
        >
          <span style={{ marginRight: 20 }}>{headBefore.trim()}</span>
          <span style={{ background: "#CADCFC", padding: "0 14px" }}>{site.hero.highlight}</span>
          <span style={{ marginLeft: 20 }}>{headAfter.trim()}</span>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#45547A" }}>
          akrevia.in
        </div>
      </div>
    ),
    { ...size },
  );
}
