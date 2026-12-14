/**
 * Renders a 1200×630 Open Graph card (JPEG) for one page.
 * Layout: brand row, category pill, serif title, optional subtitle, gold rule, footer.
 * Fonts are the site's own (Playfair Display + Source Sans 3) from @fontsource, since satori reads WOFF, not WOFF2.
 */
import fs from "fs";
import path from "path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import sharp from "sharp";

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

const root = process.cwd();
const fontFile = (pkg, file) => fs.readFileSync(path.join(root, "node_modules/@fontsource", pkg, "files", file));

const FONTS = [
  { name: "Playfair Display", data: fontFile("playfair-display", "playfair-display-latin-700-normal.woff"), weight: 700, style: "normal" },
  { name: "Source Sans 3", data: fontFile("source-sans-3", "source-sans-3-latin-400-normal.woff"), weight: 400, style: "normal" },
  { name: "Source Sans 3", data: fontFile("source-sans-3", "source-sans-3-latin-600-normal.woff"), weight: 600, style: "normal" },
  { name: "Source Sans 3", data: fontFile("source-sans-3", "source-sans-3-latin-700-normal.woff"), weight: 700, style: "normal" },
];

/** Site palette (src/index.css): --button, --gold, --button-text. */
const NAVY = "#0D4B92";
const GOLD = "#D4A42A";
const CREAM = "#FFFBF0";

/** Open Bible from the site's LogoMark (src/components/BrandLogo.tsx). */
const BOOK_PATHS = `
  <path d="M15.25 10.6C12.9 9.1 10.1 8.6 7 8.9V21.9C10.1 21.6 12.9 22.1 15.25 23.6Z"/>
  <path d="M16.75 10.6C19.1 9.1 21.9 8.6 25 8.9V21.9C21.9 21.6 19.1 22.1 16.75 23.6Z"/>`;
const BOOK_STROKE = `<path d="M5.6 10.6V23.2C9.4 22.9 13 23.5 16 25.2C19 23.5 22.6 22.9 26.4 23.2V10.6" fill="none" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>`;

const svgUri = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

const LOGO_MARK = svgUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${GOLD}"/><g fill="${NAVY}">${BOOK_PATHS}</g><g stroke="${NAVY}">${BOOK_STROKE}</g></svg>`
);

/** Large faint open Bible behind the right side of the card. */
const WATERMARK = svgUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="4 6 24 21"><g fill="none" stroke="${GOLD}" stroke-width="0.35" stroke-linejoin="round">${BOOK_PATHS}</g><g stroke="${GOLD}" stroke-width="0.35">${BOOK_STROKE.replace(' stroke-width="1.1"', "")}</g></svg>`
);

/** Tiny hyperscript for satori's element objects. */
function h(type, style, ...children) {
  const kids = children.flat().filter((c) => c !== null && c !== undefined && c !== false);
  return { type, props: { style, children: kids.length === 1 ? kids[0] : kids } };
}
function img(src, style) {
  return { type: "img", props: { src, style } };
}

function titleSize(title, hasSubtitle) {
  const n = title.length;
  const size = n <= 24 ? 84 : n <= 40 ? 72 : n <= 60 ? 62 : n <= 85 ? 54 : 48;
  return hasSubtitle ? Math.round(size * 0.92) : size;
}

/**
 * @param {{ kicker: string, title: string, subtitle?: string, meta?: string }} card
 * @returns {Promise<Buffer>} JPEG bytes
 */
export async function renderOgImage({ kicker, title, subtitle, meta }) {
  const size = titleSize(title, Boolean(subtitle));

  const tree = h(
    "div",
    {
      width: OG_WIDTH,
      height: OG_HEIGHT,
      display: "flex",
      position: "relative",
      backgroundColor: "#0A3A75",
      backgroundImage: `radial-gradient(circle at 12% 0%, rgba(64,132,214,0.55) 0%, rgba(64,132,214,0) 55%), linear-gradient(140deg, #0E4E9A 0%, #0A3A75 48%, #061E42 100%)`,
      fontFamily: "Source Sans 3",
      color: CREAM,
    },
    img(WATERMARK, { position: "absolute", right: -40, bottom: -30, width: 500, height: 438, opacity: 0.1 }),
    h("div", {
      position: "absolute",
      top: 26,
      left: 26,
      right: 26,
      bottom: 26,
      borderRadius: 22,
      border: `1.5px solid rgba(212,164,42,0.28)`,
    }),
    h(
      "div",
      {
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "absolute",
        top: 66,
        left: 84,
        right: 84,
        bottom: 60,
      },
      // Brand row
      h(
        "div",
        { display: "flex", alignItems: "center" },
        img(LOGO_MARK, { width: 46, height: 46 }),
        h(
          "div",
          { display: "flex", marginLeft: 16, fontSize: 22, fontWeight: 700, letterSpacing: 5 },
          h("span", { color: CREAM }, "PROTESTANT"),
          h("span", { color: GOLD, marginLeft: 10 }, "GUIDE")
        )
      ),
      // Main block
      h(
        "div",
        { display: "flex", flexDirection: "column", maxWidth: 940 },
        h(
          "div",
          { display: "flex" },
          h(
            "div",
            {
              display: "flex",
              border: `2px solid rgba(212,164,42,0.75)`,
              borderRadius: 999,
              padding: "7px 20px",
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: 2.5,
              color: GOLD,
              textTransform: "uppercase",
            },
            kicker
          )
        ),
        h(
          "div",
          {
            display: "block",
            marginTop: 26,
            fontFamily: "Playfair Display",
            fontWeight: 700,
            fontSize: size,
            lineHeight: 1.1,
            color: "#FFFFFF",
            lineClamp: 3,
            textWrap: "balance",
          },
          title
        ),
        subtitle
          ? h(
              "div",
              {
                display: "block",
                marginTop: 20,
                maxWidth: 900,
                fontSize: 28,
                lineHeight: 1.35,
                color: "rgba(255,251,240,0.82)",
                lineClamp: 2,
                textWrap: "balance",
              },
              subtitle
            )
          : null,
        h("div", { display: "flex", marginTop: 30, width: 76, height: 4, borderRadius: 2, backgroundColor: GOLD })
      ),
      // Footer
      h(
        "div",
        { display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 22 },
        h("span", { color: GOLD, fontWeight: 600, letterSpacing: 0.5 }, "protestantguide.com"),
        meta ? h("span", { color: "rgba(255,251,240,0.66)", fontWeight: 400 }, meta) : null
      )
    )
  );

  const svg = await satori(tree, { width: OG_WIDTH, height: OG_HEIGHT, fonts: FONTS });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: OG_WIDTH } }).render().asPng();
  return sharp(png).jpeg({ quality: 86, mozjpeg: true, chromaSubsampling: "4:4:4" }).toBuffer();
}
