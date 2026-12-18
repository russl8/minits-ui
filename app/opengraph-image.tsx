import { ImageResponse } from "next/og";

export const alt = "miniTS: a TypeScript-like language with its own interpreter, built from scratch in Java";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const kw = "#ffffff";
const fg = "#d4d4d4";
const dim = "#a3a3a3";
const cm = "#5c5c5c";

const CODE: Array<Array<[string, string]>> = [
  [["class ", kw], ["B ", fg], ["extends ", kw], ["A {", fg]],
  [["  a = a + ", fg], ["1", dim], [";", fg], ["  // 5", cm]],
  [["  function ", kw], ["getA() : ", fg], ["int", kw], [" {", fg]],
  [["    return ", kw], ["a;", fg]],
  [["  }", fg]],
  [["  f : ", fg], ["int", kw], [" = getA();", fg], ["  // 5", cm]],
  [["}", fg]],
];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px",
          background: "#0a0a0a",
          color: "#e5e5e5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 480 }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700, fontFamily: "monospace" }}>
            miniTS
          </div>
          <div style={{ marginTop: 28, fontSize: 32, color: "#8a8a8a", lineHeight: 1.3 }}>
            A TypeScript-like language with its own interpreter, built from scratch in Java.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 540,
            padding: "28px 32px",
            border: "2px solid #262626",
            background: "#141414",
            fontFamily: "monospace",
            fontSize: 26,
            lineHeight: 1.6,
          }}
        >
          {CODE.map((line, i) => (
            <div key={i} style={{ display: "flex", whiteSpace: "pre" }}>
              {line.map(([text, color], j) => (
                <span key={j} style={{ color }}>
                  {text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
