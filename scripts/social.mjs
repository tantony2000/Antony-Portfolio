// Build the 1200×630 sharing card with local fonts and the optimised hero asset.
import { readFile, writeFile } from "node:fs/promises";
import { ImageResponse } from "next/og.js";
import { createElement as h } from "react";
import sharp from "sharp";

const font = (name) => readFile("node_modules/geist/dist/fonts/geist-sans/Geist-" + name + ".ttf");
const png = await sharp("public/images/antony.webp").png().toBuffer();
const card = h(
  "div",
  {
    style: {
      width: "100%",
      height: "100%",
      backgroundColor: "#08090c",
      backgroundImage: "radial-gradient(ellipse at 82% 55%, #263970, #08090c 50%)",
      display: "flex",
      alignItems: "center",
      fontFamily: "Geist",
      padding: 74,
      color: "#f5f5f7",
    },
  },
  h(
    "div",
    { style: { display: "flex", flexDirection: "column", width: 720 } },
    h(
      "span",
      { style: { fontSize: 24, letterSpacing: 3, color: "#87b3ff", marginBottom: 30 } },
      "SOFTWARE ENGINEER  /  AI ENGINEER",
    ),
    h(
      "span",
      { style: { fontSize: 90, fontWeight: 700, lineHeight: 1.04, letterSpacing: -5 } },
      "Antony Cyriac",
    ),
    h(
      "span",
      {
        style: { fontSize: 90, fontWeight: 700, lineHeight: 1.05, letterSpacing: -5, color: "#8097ff" },
      },
      "Thekkedath.",
    ),
    h("span", { style: { fontSize: 32, color: "#c4cad7", marginTop: 40 } }, "Co. Wicklow, Ireland"),
  ),
  h("img", {
    src: "data:image/png;base64," + png.toString("base64"),
    width: 444,
    height: 555,
    style: { position: "absolute", bottom: 0, right: 16 },
  }),
);
const output = new ImageResponse(card, {
  width: 1200,
  height: 630,
  fonts: [
    { name: "Geist", weight: 400, data: await font("Regular") },
    { name: "Geist", weight: 700, data: await font("Bold") },
  ],
});
await writeFile("public/images/social.png", new Uint8Array(await output.arrayBuffer()));
