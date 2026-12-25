import { jsPDF, GState } from "jspdf";
import {
  APOSTLES_CREED,
  DAILY_PRAYERS,
  GUIDE_PARTS,
  HEIDELBERG_ONE,
  PROMISES,
  REFLECTION_QUESTIONS,
  THIRTY_DAYS,
} from "../data/faithGuide/chapters";
import { AREAS, areaReading, areaWord, BLESSING, WELCOME_TRUTHS, type FaithPortrait } from "../data/faithGuide/portrait";
import type { GuideBlock, GuidePart, Verse } from "../data/faithGuide/types";
import { SITE_DOMAIN, SITE_URL } from "../lib/site";

/** Base64 TTF files from public/fonts/pdf. */
export type GuideFonts = Record<"sourceRegular" | "sourceItalic" | "sourceBold" | "playfairBold" | "playfairItalic", string>;

const FONT_FILES: Record<keyof GuideFonts, string> = {
  sourceRegular: "source-regular",
  sourceItalic: "source-italic",
  sourceBold: "source-bold",
  playfairBold: "playfair-bold",
  playfairItalic: "playfair-italic",
};

type Rgb = [number, number, number];
const NAVY: Rgb = [13, 77, 146];
const DEEP: Rgb = [9, 42, 84];
const GOLD: Rgb = [214, 164, 21];
const GOLD_INK: Rgb = [142, 101, 11];
const INK: Rgb = [30, 41, 59];
const MUTED: Rgb = [92, 107, 128];
const CREAM: Rgb = [251, 246, 234];
const MIST: Rgb = [236, 241, 248];
const WHITE: Rgb = [255, 255, 255];

type FontName = "regular" | "italic" | "bold" | "display" | "displayItalic";
const FONTS: Record<FontName, [string, string]> = {
  regular: ["Source", "normal"],
  italic: ["Source", "italic"],
  bold: ["Source", "bold"],
  display: ["Playfair", "bold"],
  displayItalic: ["Playfair", "italic"],
};

/** Millimetres per typographic point. */
const PT = 0.3528;

/** The embedded fonts cover Latin-1: "Şule" becomes "Sule"; a name in another script falls back to "Friend". */
function printable(name: string): string {
  const special: Record<string, string> = { Ł: "L", ł: "l", Đ: "D", đ: "d", ı: "i" };
  const latin = [...name.replace(/[ŁłĐđı]/g, (c) => special[c])].map((c) => (c.charCodeAt(0) <= 255 ? c : c.normalize("NFD").replace(/[^\x20-\xff]/g, ""))).join("");
  return latin.replace(/\s+/g, " ").trim() || "Friend";
}

export function buildFaithGuidePdf(portrait: FaithPortrait, name: string, fonts: GuideFonts, date = new Date()): jsPDF {
  const userName = printable(name);
  const firstName = userName.split(" ")[0];
  const doc = new jsPDF({ unit: "mm", format: "letter", compress: true });
  const register = (data: string, file: string, family: string, style: string) => {
    doc.addFileToVFS(file, data);
    doc.addFont(file, family, style);
  };
  register(fonts.sourceRegular, "source-regular.ttf", "Source", "normal");
  register(fonts.sourceItalic, "source-italic.ttf", "Source", "italic");
  register(fonts.sourceBold, "source-bold.ttf", "Source", "bold");
  register(fonts.playfairBold, "playfair-bold.ttf", "Playfair", "bold");
  register(fonts.playfairItalic, "playfair-italic.ttf", "Playfair", "italic");
  doc.setProperties({
    title: `Beloved: a personal faith guide for ${userName}`,
    author: "Protestant Guide",
    subject: "Protestant faith, doctrine and practice",
  });

  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const LEFT = 32;
  const WIDTH = W - LEFT * 2;
  const TOP = 34;
  const BOTTOM = H - 25;
  const contents: { title: string; page: number; part: boolean }[] = [];

  const fill = (c: Rgb) => doc.setFillColor(...c);
  const stroke = (c: Rgb) => doc.setDrawColor(...c);
  const font = (name: FontName, size: number, color: Rgb) => {
    doc.setFont(...FONTS[name]);
    doc.setFontSize(size);
    doc.setTextColor(...color);
  };
  const opacity = (value: number) => doc.setGState(new GState({ opacity: value, "stroke-opacity": value }));
  const wrap = (text: string, name: FontName, size: number, width: number): string[] => {
    doc.setFont(...FONTS[name]);
    doc.setFontSize(size);
    return doc.splitTextToSize(text, width);
  };
  /** Same number of lines, but evenly filled, so no single word is left on the last line. */
  const balance = (text: string, name: FontName, size: number, width: number): string[] => {
    const count = wrap(text, name, size, width).length;
    let narrow = width;
    while (count > 1 && narrow > width * 0.55 && wrap(text, name, size, narrow - 2).length === count) narrow -= 2;
    return wrap(text, name, size, narrow);
  };
  /** Draws lines with the first baseline just under `y`; returns the y after the last line. */
  const lines = (rows: string[], x: number, y: number, size: number, leading: number, align: "left" | "center" = "left") => {
    rows.forEach((row, i) => doc.text(row, x, y + size * PT * 0.8 + i * leading, { align }));
    return y + rows.length * leading;
  };

  /** Rising sun over a horizon: the guide's recurring motif. */
  const sunrise = (cx: number, cy: number, radius: number, strength = 1) => {
    stroke(GOLD);
    for (let i = 5; i >= 1; i--) {
      opacity(0.11 * strength * (6 - i));
      doc.setLineWidth(0.35);
      doc.circle(cx, cy, radius + i * radius * 0.42, "S");
    }
    opacity(1);
    fill(GOLD);
    doc.circle(cx, cy, radius, "F");
  };

  const numberedPages = new Set<number>();
  const pageChrome = (label: string) => {
    font("bold", 8, GOLD_INK);
    doc.text(label.toUpperCase(), LEFT, 20, { charSpace: 0.35 });
    stroke([222, 226, 233]);
    doc.setLineWidth(0.2);
    doc.line(LEFT, H - 17, W - LEFT, H - 17);
    font("regular", 8.5, MUTED);
    // One line that stops short of the site address.
    doc.text(wrap(`Prepared for ${userName}`, "regular", 8.5, WIDTH * 0.65)[0], LEFT, H - 11.5);
    doc.text(String(doc.getNumberOfPages()), W - LEFT, H - 11.5, { align: "right" });
    numberedPages.add(doc.getNumberOfPages());
  };

  /** Pages with a full navy background, where the site address is printed in white. */
  const darkPages = new Set<number>();

  /** Site address in the bottom right corner of every page, just before the page number where there is one. */
  const stampSite = () => {
    for (let page = 1; page <= doc.getNumberOfPages(); page++) {
      doc.setPage(page);
      font("bold", 8.5, darkPages.has(page) ? WHITE : NAVY);
      const right = W - LEFT - (numberedPages.has(page) ? 7 : 0);
      doc.textWithLink(SITE_DOMAIN, right - doc.getTextWidth(SITE_DOMAIN), H - 11.5, { url: SITE_URL });
    }
  };

  const track = (title: string, part = false) => contents.push({ title, page: doc.getNumberOfPages(), part });

  // ---- Flowing blocks ------------------------------------------------------------------------

  type Draw = { height: number; draw: (y: number) => void; keepWithNext?: boolean };

  const verseBox = (verse: Verse, s: number): Draw => {
    const size = 12.2 * s;
    const leading = 6 * s;
    const rows = balance(verse.text, "displayItalic", size, WIDTH - 18);
    const height = rows.length * leading + 15.5 * s;
    return {
      height,
      draw: (y) => {
        fill(CREAM);
        doc.roundedRect(LEFT, y, WIDTH, height, 2.2, 2.2, "F");
        fill(GOLD);
        doc.rect(LEFT, y + 4, 1.1, height - 8, "F");
        font("displayItalic", size, DEEP);
        const end = lines(rows, LEFT + 9, y + 5 * s, size, leading);
        font("bold", 9.2 * s, GOLD_INK);
        doc.text(verse.ref, LEFT + 9, end + 5.2 * s);
      },
    };
  };

  const block = (b: GuideBlock, s: number): Draw => {
    const size = 11.2 * s;
    const leading = 5.55 * s;
    switch (b.type) {
      case "p": {
        const rows = wrap(b.text, "regular", size, WIDTH);
        return {
          height: rows.length * leading,
          draw: (y) => {
            font("regular", size, INK);
            lines(rows, LEFT, y, size, leading);
          },
        };
      }
      case "h":
        return {
          height: 6.2 * s,
          keepWithNext: true,
          draw: (y) => {
            font("display", 13 * s, NAVY);
            lines([b.text], LEFT, y, 13 * s, 6 * s);
          },
        };
      case "list": {
        const items = b.items.map((t) => wrap(t, "regular", size, WIDTH - 7));
        const gap = 1.4 * s;
        return {
          height: items.reduce((h, r) => h + r.length * leading + gap, -gap),
          draw: (y) => {
            for (const rows of items) {
              fill(GOLD);
              doc.circle(LEFT + 1.5, y + 2.1 * s, 0.85, "F");
              font("regular", size, INK);
              y = lines(rows, LEFT + 7, y, size, leading) + gap;
            }
          },
        };
      }
      case "pairs": {
        const items = b.items.map((i) => ({ term: i.term, rows: wrap(i.text, "regular", size, WIDTH - 9) }));
        const gap = 2.3 * s;
        return {
          height: items.reduce((h, i) => h + (i.rows.length + 1) * leading + gap, -gap),
          draw: (y) => {
            items.forEach((item, i) => {
              font("display", 11 * s, GOLD_INK);
              doc.text(String(i + 1), LEFT + 0.5, y + 3.5 * s);
              font("bold", size, NAVY);
              y = lines([item.term], LEFT + 9, y, size, leading);
              font("regular", size, INK);
              y = lines(item.rows, LEFT + 9, y, size, leading) + gap;
            });
          },
        };
      }
      case "verse":
        return verseBox(b.verse, s);
      case "confession": {
        const rows = wrap(b.text, "italic", 11 * s, WIDTH - 14);
        const height = rows.length * 5.4 * s + 7 * s;
        return {
          height,
          draw: (y) => {
            stroke(NAVY);
            doc.setLineWidth(0.4);
            doc.line(LEFT + 2, y + 0.5, LEFT + 2, y + height - 1);
            font("italic", 11 * s, INK);
            const end = lines(rows, LEFT + 8, y, 11 * s, 5.4 * s);
            font("bold", 9 * s, MUTED);
            doc.text(b.source, LEFT + 8, end + 4 * s);
          },
        };
      }
      case "today":
      case "prayer": {
        const prayer = b.type === "prayer";
        const name: FontName = prayer ? "italic" : "regular";
        const rows = wrap(b.text, name, size, WIDTH - 16);
        const height = rows.length * leading + 15 * s;
        return {
          height,
          draw: (y) => {
            fill(MIST);
            doc.roundedRect(LEFT, y, WIDTH, height, 2.2, 2.2, "F");
            font("bold", 8.2 * s, NAVY);
            doc.text(prayer ? "A PRAYER" : "FOR TODAY", LEFT + 8, y + 6.6 * s, { charSpace: 0.35 });
            font(name, size, INK);
            lines(rows, LEFT + 8, y + 9.4 * s, size, leading);
          },
        };
      }
    }
  };

  const heading = (title: string, lead: string, y: number) => {
    const titleRows = wrap(title, "display", 24, WIDTH);
    font("display", 24, DEEP);
    y = lines(titleRows, LEFT, y, 24, 10) + 1.5;
    if (lead) {
      const leadRows = balance(lead, "regular", 13, WIDTH);
      font("regular", 13, MUTED);
      y = lines(leadRows, LEFT, y, 13, 6.1) + 2.5;
    }
    fill(GOLD);
    doc.rect(LEFT, y, 18, 0.8, "F");
    return y + 7;
  };

  /** Lays blocks out on one page: type shrinks slightly when tight, spacing opens when there is room. */
  const flow = (blocks: GuideBlock[], start: number) => {
    const space = BOTTOM - start;
    let scale = 1.06;
    let gap = 4.2;
    let drawn: Draw[] = [];
    let total = 0;
    for (; scale >= 0.88; scale -= 0.02) {
      drawn = blocks.map((b) => block(b, scale));
      gap = 4.2 * scale;
      total = drawn.reduce((h, d) => h + d.height, 0) + gap * (drawn.length - 1);
      if (total <= space) break;
    }
    if (total > space) throw new Error(`Guide page overflows by ${Math.round(total - space)} mm: ${contents[contents.length - 1]?.title}`);
    gap += Math.min(3, (space - total) / Math.max(1, drawn.length - 1));
    let y = start;
    for (const d of drawn) {
      d.draw(y);
      y += d.height + (d.keepWithNext ? gap * 0.55 : gap);
    }
    return y;
  };

  const page = (label: string, title: string, lead: string, blocks: GuideBlock[] = []) => {
    doc.addPage();
    track(title);
    pageChrome(label);
    return flow(blocks, heading(title, lead, TOP));
  };

  // ---- Full-page designs -----------------------------------------------------------------------

  const cover = () => {
    darkPages.add(1);
    fill(DEEP);
    doc.rect(0, 0, W, H, "F");
    sunrise(W / 2, 172, 25);
    // Hills
    fill(NAVY);
    doc.ellipse(W * 0.2, H + 6, W * 0.62, 96, "F");
    fill([10, 58, 112]);
    doc.ellipse(W * 0.92, H + 22, W * 0.6, 104, "F");

    font("bold", 10, GOLD);
    doc.text("PROTESTANT GUIDE", W / 2, 30, { align: "center", charSpace: 0.7 });
    font("display", 54, WHITE);
    doc.text("Beloved", W / 2, 66, { align: "center" });
    font("regular", 14.5, [222, 230, 241]);
    doc.text("A personal guide to the God who loves you", W / 2, 79, { align: "center" });
    doc.text("and the faith that Protestants confess", W / 2, 86.5, { align: "center" });

    font("regular", 11.5, [205, 217, 233]);
    doc.text("Written for", W / 2, 232, { align: "center" });
    const nameSize = userName.length > 26 ? 20 : 27;
    const nameRows = wrap(userName, "display", nameSize, W - 50).slice(0, 2);
    font("display", nameSize, WHITE);
    const end = lines(nameRows, W / 2, 236, nameSize, 11, "center");
    font("regular", 10.5, [205, 217, 233]);
    doc.text(date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }), W / 2, end + 6, { align: "center" });
  };

  const partOpener = (part: GuidePart) => {
    doc.addPage();
    track(part.title, true);
    darkPages.add(doc.getNumberOfPages());
    fill(NAVY);
    doc.rect(0, 0, W, H, "F");
    sunrise(W - 38, 40, 13, 0.75);
    font("bold", 10, GOLD);
    doc.text(part.label.toUpperCase(), LEFT, 102, { charSpace: 0.6 });
    font("display", 38, WHITE);
    let y = lines(wrap(part.title, "display", 38, WIDTH), LEFT, 108, 38, 15.5) + 4;
    font("regular", 14, [222, 230, 241]);
    y = lines(balance(part.intro, "regular", 14, WIDTH - 12), LEFT, y, 14, 6.8) + 14;
    fill(GOLD);
    doc.rect(LEFT, y, 18, 0.8, "F");
    y += 9;
    font("displayItalic", 16, WHITE);
    y = lines(balance(part.verse.text, "displayItalic", 16, WIDTH - 6), LEFT, y, 16, 8.2);
    font("bold", 10.5, GOLD);
    doc.text(part.verse.ref, LEFT, y + 5);
  };

  const portraitPage = () => {
    doc.addPage();
    track("A portrait of your walk");
    pageChrome("Your story");
    let y = heading(
      "A portrait of your walk",
      "This describes your habits today. It is not a measure of how much God loves you.",
      TOP
    );
    const rowsFor = portrait.ranked.map((key) => ({
      key,
      percent: portrait.scores[key],
      rows: wrap(areaReading(key, portrait.scores[key]), "regular", 10.8, WIDTH),
    }));
    const used = rowsFor.reduce((h, r) => h + 15 + r.rows.length * 5.2, 0);
    const gap = Math.min(10, (BOTTOM - 24 - y - used) / rowsFor.length);
    for (const { key, percent, rows } of rowsFor) {
      font("display", 13, NAVY);
      lines([AREAS[key].label], LEFT, y, 13, 6);
      font("bold", 10, GOLD_INK);
      doc.text(areaWord(percent), W - LEFT, y + 3.8, { align: "right" });
      y += 8;
      fill(MIST);
      doc.roundedRect(LEFT, y, WIDTH, 2.6, 1.3, 1.3, "F");
      fill(GOLD);
      doc.roundedRect(LEFT, y, Math.max(4, (WIDTH * percent) / 100), 2.6, 1.3, 1.3, "F");
      font("regular", 10.8, INK);
      y = lines(rows, LEFT, y + 5.4, 10.8, 5.2) + 1.6 + gap;
    }
    const note = balance(
      `You are in ${portrait.season.heading}. Seasons change, and God is faithful in all of them.`,
      "displayItalic",
      12.5,
      WIDTH
    );
    font("displayItalic", 12.5, DEEP);
    lines(note, LEFT, BOTTOM - note.length * 6.2, 12.5, 6.2);
  };

  const contentsPage = 3;
  const paintContents = () => {
    doc.setPage(contentsPage);
    font("bold", 8, GOLD_INK);
    doc.text("INSIDE THIS GUIDE", LEFT, 20, { charSpace: 0.35 });
    font("display", 24, DEEP);
    let y = lines(["Contents"], LEFT, 27, 24, 10) + 3;
    const parts = contents.filter((c) => c.part).length;
    const step = Math.min(5.9, (BOTTOM + 3 - y - parts * 3.4) / contents.length);
    for (const item of contents) {
      if (item.part) y += 3.4;
      font(item.part ? "display" : "regular", item.part ? 11.5 : 10.5, item.part ? NAVY : INK);
      doc.text(item.title, LEFT + (item.part ? 0 : 4), y + 3.4);
      if (!item.part) {
        const from = LEFT + 6 + doc.getTextWidth(item.title);
        stroke([205, 212, 222]);
        doc.setLineWidth(0.2);
        doc.setLineDashPattern([0.3, 1.2], 0);
        doc.line(from, y + 3.2, W - LEFT - 8, y + 3.2);
        doc.setLineDashPattern([], 0);
      }
      doc.text(String(item.page), W - LEFT, y + 3.4, { align: "right" });
      doc.link(LEFT, y - 0.6, WIDTH, step, { pageNumber: item.page });
      y += step;
    }
  };

  // ---- Assemble ----------------------------------------------------------------------------------

  const tender = AREAS[portrait.tender];

  cover();

  page("A letter for you", `Dear ${firstName},`, "", [
    { type: "p", text: "Thank you for your honesty. Answering thirty questions about your soul takes courage, and your answers shaped the pages that follow." },
    ...portrait.season.letter.map((text) => ({ type: "p", text }) as const),
    {
      type: "p",
      text: `${portrait.summary} The seven-day plan in part three begins there.`,
    },
    {
      type: "p",
      text: "Please read it slowly. Part one is about being loved. Part two opens the great truths of the Christian faith, as Protestants have learned them from Scripture. Part three offers simple practices. You can read a page a day, or go straight to the one you need tonight.",
    },
    {
      type: "p",
      text: "This guide cannot replace a church, a pastor or a friend who knows your name. We hope that it leads you toward all three, and above all toward Jesus, who knows you already.",
    },
    { type: "verse", verse: WELCOME_TRUTHS[1].verse },
    { type: "p", text: "With gratitude,\nProtestant Guide" },
  ]);
  contents[contents.length - 1].title = "A letter for you";

  doc.addPage(); // contents, painted at the end
  pageChrome("");

  portraitPage();

  page("Your story", "What we thank God for in you", "Grace leaves traces. These are some we noticed in your answers.", [
    { type: "list", items: portrait.graces },
    { type: "h", text: "Three gentle next steps" },
    { type: "p", text: "Choose one. The others can wait." },
    { type: "list", items: portrait.steps },
    { type: "h", text: `A companion for the road: ${tender.companion.name} (${tender.companion.years})` },
    { type: "p", text: tender.companion.story },
    { type: "prayer", text: tender.prayer },
  ]);

  for (const part of GUIDE_PARTS) {
    partOpener(part);
    for (const chapter of part.chapters) page(`${part.label}: ${part.title}`, chapter.title, chapter.lead, chapter.blocks);
  }

  const last = `${GUIDE_PARTS[2].label}: ${GUIDE_PARTS[2].title}`;

  // Seven days
  doc.addPage();
  track("Your next seven days");
  pageChrome(last);
  let y = heading("Your next seven days", `One small step a day, chosen for ${tender.phrase}. Start any day you like.`, TOP);
  const dayRows = tender.week.map((d) => wrap(d.action, "regular", 11, WIDTH - 44));
  const dayGap = Math.min(6, (BOTTOM - y - dayRows.reduce((h, r) => h + 14 + r.length * 5.4, 0)) / 7);
  tender.week.forEach((day, i) => {
    const height = 11 + dayRows[i].length * 5.4;
    fill(i % 2 ? WHITE : CREAM);
    doc.roundedRect(LEFT, y, WIDTH, height + 2, 2, 2, "F");
    font("display", 20, GOLD_INK);
    doc.text(String(i + 1), LEFT + 9, y + height / 2 + 3.4, { align: "center" });
    font("bold", 11.5, NAVY);
    doc.text(day.title, LEFT + 19, y + 6.2);
    const passageX = LEFT + 23 + doc.getTextWidth(day.title);
    font("bold", 9.2, GOLD_INK);
    doc.text(day.passage, passageX, y + 6.2);
    font("regular", 11, INK);
    lines(dayRows[i], LEFT + 19, y + 8.4, 11, 5.4);
    stroke(GOLD);
    doc.setLineWidth(0.5);
    doc.roundedRect(W - LEFT - 12, y + height / 2 - 2, 5.5, 5.5, 1, 1, "S");
    y += height + 3 + dayGap;
  });

  // Thirty days
  doc.addPage();
  track("Thirty days in the Bible");
  pageChrome(last);
  y = heading("Thirty days in the Bible", "One short reading a day, following the message of this guide from beginning to end.", TOP);
  let day = 0;
  for (const week of THIRTY_DAYS) {
    font("display", 13, NAVY);
    y = lines([week.week], LEFT, y, 13, 7.5);
    week.days.forEach((passage, i) => {
      day++;
      const x = LEFT + (i % 2) * (WIDTH / 2);
      stroke(GOLD);
      doc.setLineWidth(0.4);
      doc.roundedRect(x, y + 0.2, 3.9, 3.9, 0.7, 0.7, "S");
      font("bold", 10, MUTED);
      doc.text(String(day), x + 7, y + 3.4);
      font("regular", 11.2, INK);
      doc.text(passage, x + 14, y + 3.4);
      if (i % 2 || i === week.days.length - 1) y += 7;
    });
    y += 3.6;
  }
  font("italic", 10.8, MUTED);
  lines(wrap(`Every chapter can be read free of charge at ${SITE_DOMAIN}/bible. If you miss a day, simply open the next one.`, "italic", 10.8, WIDTH), LEFT, y + 1, 10.8, 5.4);

  // Prayers
  page(last, "Prayers for ordinary days", "Use these words until your own arrive. Change them as you like.",
    DAILY_PRAYERS.flatMap((p) => [{ type: "h", text: p.title } as const, { type: "prayer", text: p.text } as const])
  );

  // Promises
  doc.addPage();
  track("Promises to keep close");
  pageChrome(last);
  y = heading("Promises to keep close", "Copy one onto a card. Leave it where you will see it on a hard day.", TOP);
  const promiseRows = PROMISES.map((p) => wrap(p.text, "displayItalic", 12, WIDTH - 14));
  const promiseGap = Math.min(5, (BOTTOM - y - promiseRows.reduce((h, r) => h + 15.5 + r.length * 5.8, 0)) / (PROMISES.length - 1));
  PROMISES.forEach((p, i) => {
    const height = 14 + promiseRows[i].length * 5.8;
    fill(i % 2 ? MIST : CREAM);
    doc.roundedRect(LEFT, y, WIDTH, height, 2.2, 2.2, "F");
    font("bold", 9.5, NAVY);
    doc.text(p.when, LEFT + 7, y + 6.2);
    font("bold", 9.5, GOLD_INK);
    doc.text(p.ref, W - LEFT - 7, y + 6.2, { align: "right" });
    font("displayItalic", 12, DEEP);
    lines(promiseRows[i], LEFT + 7, y + 9.4, 12, 5.8);
    y += height + 1.5 + promiseGap;
  });

  // Creed and comfort
  page(last, "Words the church has carried", "Christians have said these words at baptisms, at bedsides and in prison cells. You can say them too.", [
    { type: "h", text: "The Apostles’ Creed" },
    ...APOSTLES_CREED.map((text) => ({ type: "p", text }) as const),
    { type: "p", text: "In the Creed, catholic means universal: the whole church of Christ in every place and time." },
    { type: "h", text: HEIDELBERG_ONE.question },
    { type: "confession", text: HEIDELBERG_ONE.answer, source: "Heidelberg Catechism, Question and Answer 1 (1563)" },
  ]);

  // Reflection
  doc.addPage();
  track("Your own words");
  pageChrome(last);
  y = heading("Your own words", "Write, pray or talk these through with a friend or small group.", TOP);
  const slot = (BOTTOM - y) / REFLECTION_QUESTIONS.length;
  for (const question of REFLECTION_QUESTIONS) {
    font("bold", 11.2, NAVY);
    const end = lines(wrap(question, "bold", 11.2, WIDTH), LEFT, y, 11.2, 5.5);
    stroke([205, 212, 222]);
    doc.setLineWidth(0.25);
    for (let line = end + 8; line < y + slot - 3; line += 8) doc.line(LEFT, line, W - LEFT, line);
    y += slot;
  }

  // Blessing
  doc.addPage();
  track("A blessing");
  darkPages.add(doc.getNumberOfPages());
  fill(DEEP);
  doc.rect(0, 0, W, H, "F");
  sunrise(W / 2, 62, 15);
  font("bold", 10, GOLD);
  doc.text(`A BLESSING FOR ${firstName.toUpperCase()}`, W / 2, 118, { align: "center", charSpace: 0.5 });
  font("displayItalic", 20, WHITE);
  y = lines(balance(BLESSING.text, "displayItalic", 20, WIDTH - 4), W / 2, 127, 20, 10.4, "center");
  font("bold", 11, GOLD);
  doc.text(BLESSING.ref, W / 2, y + 7, { align: "center" });
  font("regular", 9.6, [205, 217, 233]);
  const colophon = wrap(
    "Scripture quotations are from the World English Bible, which is in the public domain. It uses the name Yahweh where many English Bibles print the LORD. Historic texts: the Westminster Shorter Catechism (1647), the Heidelberg Catechism (1563), and Luther’s Small Catechism and the Apostles’ Creed as given in the Concordia Triglotta (1921). This guide offers biblical teaching and encouragement. It does not replace pastoral, medical or psychological care.",
    "regular",
    9.6,
    WIDTH - 6
  );
  lines(colophon, W / 2, H - 56, 9.6, 4.9, "center");

  paintContents();
  stampSite();
  return doc;
}

async function loadFonts(): Promise<GuideFonts> {
  const entries = await Promise.all(
    (Object.keys(FONT_FILES) as (keyof GuideFonts)[]).map(async (key) => {
      const res = await fetch(`/fonts/pdf/${FONT_FILES[key]}.ttf`);
      if (!res.ok) throw new Error(`Font ${FONT_FILES[key]} ${res.status}`);
      const bytes = new Uint8Array(await res.arrayBuffer());
      let binary = "";
      for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
      return [key, btoa(binary)] as const;
    })
  );
  return Object.fromEntries(entries) as GuideFonts;
}

export async function downloadFaithGuide(portrait: FaithPortrait, userName: string): Promise<void> {
  const doc = buildFaithGuidePdf(portrait, userName, await loadFonts());
  const slug = userName.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "friend";
  doc.save(`beloved-faith-guide-${slug}.pdf`);
}
