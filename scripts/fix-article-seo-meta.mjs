/**
 * Fix short meta descriptions (120–165) and long titles (≤50 chars + brand).
 * Run: npx tsx scripts/fix-article-seo-meta.mjs
 */
import fs from "fs";
import path from "path";
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";

const BRAND_SUFFIX = " | Protestant Guide";
const MAX_TITLE_WITH_BRAND = 65;
const MAX_TITLE = MAX_TITLE_WITH_BRAND - BRAND_SUFFIX.length;
const DESC_MIN = 120;
const DESC_MAX = 165;

const TITLE_OVERRIDES = {
  "how-to-read-the-bible-for-beginners": "How to Read the Bible for Beginners",
  "daily-reflection-messages-scripture": "Daily Reflection: Scripture Life Messages",
  "core-protestant-doctrines": "Core Protestant Doctrines to Know",
  "counter-reformation-council-of-trent": "Counter-Reformation & Council of Trent",
  "psalm-91-meaning": "Psalm 91: Protection, Fear, and Trust",
  "bible-verses-for-healing": "Bible Verses for Healing and Hope",
  "prayer-for-peace-and-sleep": "Prayer for Peace and Sleep at Night",
  "baptist-methodist-lutheran-differences": "Baptist, Methodist & Lutheran Compared",
  "bible-verses-about-marriage-and-love": "Marriage and Love Bible Verses (1 Cor 13)",
};

const DESC_SUFFIX = " Read free on Protestant Guide.";

function esc(s) {
  return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function shortenTitle(title, slug) {
  if (TITLE_OVERRIDES[slug]) return TITLE_OVERRIDES[slug];
  if ((title + BRAND_SUFFIX).length <= MAX_TITLE_WITH_BRAND) return title;
  let t = title;
  if (t.length > MAX_TITLE) {
    t = t.slice(0, MAX_TITLE);
    const lastSpace = t.lastIndexOf(" ");
    if (lastSpace > 28) t = t.slice(0, lastSpace);
    t = t.replace(/[,:;\-–—\s]+$/u, "");
  }
  return t;
}

function extendDescription(description) {
  let d = description.trim().replace(/\s*Read free on Protestant Guide\.?\s*$/i, "").trim();
  if (!d.endsWith(".")) d += ".";
  if (d.length >= DESC_MIN && d.length <= DESC_MAX) return d;
  if (d.length < DESC_MIN) {
    let candidate = `${d} ${DESC_SUFFIX.trimStart()}`;
    if (candidate.length > DESC_MAX) {
      const room = DESC_MAX - DESC_SUFFIX.length - 1;
      const base = d.slice(0, Math.max(50, room)).replace(/\s+\S*$/, "").replace(/[.,;]+$/, "");
      candidate = `${base}.${DESC_SUFFIX}`;
    }
    d = candidate;
  }
  if (d.length > DESC_MAX) {
    d = d.slice(0, DESC_MAX - 1).replace(/\s+\S*$/, "") + ".";
  }
  if (d.length < DESC_MIN) {
    d = d.replace(/\.\s*Read/, "—Protestant guide. Read");
  }
  return d;
}

const articleFiles = [
  "src/data/articles/bible.ts",
  "src/data/articles/prayers.ts",
  "src/data/articles/devotionals.ts",
  "src/data/articles/bibleStudy.ts",
  "src/data/articles/protestantism.ts",
  "src/data/articles/christianLiving.ts",
  "src/data/articles/seoUsaArticles.ts",
  "src/data/articles/seoUsaRemaining15.ts",
];

function patchSlugBlock(content, slug, newTitle, newDesc, oldTitle) {
  const start = content.indexOf(`slug: "${slug}"`);
  if (start === -1) return content;
  let end = content.indexOf("\n  },\n", start);
  if (end === -1) end = content.indexOf("\n  },", start);
  if (end === -1) return content;
  end += "\n  },".length;

  let block = content.slice(start, end);
  if (newTitle && oldTitle !== newTitle) {
    block = block.replace(`title: "${esc(oldTitle)}"`, `title: "${esc(newTitle)}"`);
  }
  if (newDesc) {
    const multiline = block.match(/description:\s*\n\s*"([^"]*)"/);
    if (multiline) {
      block = block.replace(/description:\s*\n\s*"[^"]*"/, `description:\n      "${esc(newDesc)}"`);
    } else {
      block = block.replace(/description:\s*"[^"]*"/, `description: "${esc(newDesc)}"`);
    }
  }
  return content.slice(0, start) + block + content.slice(end);
}

const changes = [];
for (const article of PROTESTANT_ARTICLES) {
  const newTitle = shortenTitle(article.title, article.slug);
  const newDesc = extendDescription(article.description);
  if (newTitle !== article.title || newDesc !== article.description) {
    changes.push({
      slug: article.slug,
      oldTitle: article.title,
      newTitle,
      newDesc,
    });
  }
}

let filesUpdated = 0;
for (const rel of articleFiles) {
  const filePath = path.join(process.cwd(), rel);
  let content = fs.readFileSync(filePath, "utf8");
  const before = content;
  for (const c of changes) {
    if (content.includes(`slug: "${c.slug}"`)) {
      content = patchSlugBlock(content, c.slug, c.newTitle, c.newDesc, c.oldTitle);
    }
  }
  if (content !== before) {
    fs.writeFileSync(filePath, content, "utf8");
    filesUpdated++;
  }
}

console.log(JSON.stringify({ changes: changes.length, filesUpdated }, null, 2));
