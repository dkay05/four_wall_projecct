import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Fifth Wall Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Drawn from code. Set OG-IMAGE in content/media.ts to use a file instead. */
export default async function OpenGraphImage() {
  const [mincho, liter] = await Promise.all([
    readFile(join(process.cwd(), "assets/og-mincho.ttf")),
    readFile(join(process.cwd(), "assets/og-liter.ttf")),
  ]);
  const cell = 105;
  const row = (letters: string[], top: number) =>
    letters.map((letter, i) => (
      <div
        key={`${top}-${i}`}
        style={{
          position: "absolute",
          left: 338 + i * cell,
          top,
          width: cell + 2,
          height: cell + 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "2px solid #161616",
          background: letter ? "#F6F7F2" : "#F3B725",
          fontFamily: "Mincho",
          fontSize: 78,
        }}
      >
        {letter}
      </div>
    ));

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#F6F7F2", color: "#161616" }}>
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} style={{ position: "absolute", left: i * 200, top: 0, width: 1, height: 630, background: "#D5D6D0" }} />
        ))}
        {[1, 2].map((i) => (
          <div key={i} style={{ position: "absolute", top: i * 210, left: 0, width: 1200, height: 1, background: "#D5D6D0" }} />
        ))}
        {row(["F", "I", "F", "T", "H"], 150)}
        {row(["W", "A", "L", "L", ""], 150 + cell)}
        <div style={{ position: "absolute", left: 338, top: 390, width: 527, display: "flex", justifyContent: "space-between", fontFamily: "Liter", fontSize: 58 }}>
          {"STUDIO".split("").map((l, i) => (
            <span key={i}>{l}</span>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Mincho", data: mincho, weight: 400 },
        { name: "Liter", data: liter, weight: 400 },
      ],
    },
  );
}
