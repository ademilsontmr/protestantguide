import type { ContentBlock } from "../../articleTypes";
import { BIBLE_STUDY_DEPTH } from "./bibleStudyDepth";
import { DEVOTIONALS_DEPTH } from "./devotionalsDepth";
import { PRAYERS_DEPTH } from "./prayersDepth";
import { BIBLE_DEPTH } from "./bibleDepth";
import { PROTESTANTISM_DEPTH } from "./protestantismDepth";
import { ARTICLE_DEPTH_BOOST } from "./articleDepthBoost";
import { ARTICLE_DEPTH_CLOSING } from "./articleDepthClosing";
import { ARTICLE_DEPTH_EXTRA } from "./articleDepthExtra";
import { ARTICLE_DEPTH_MICRO } from "./articleDepthMicro";
import { ARTICLE_DEPTH_MICRO2 } from "./articleDepthMicro2";
import { ARTICLE_DEPTH_MICRO3 } from "./articleDepthMicro3";
import { ARTICLE_DEPTH_MICRO4 } from "./articleDepthMicro4";
import { ARTICLE_DEPTH_MICRO5 } from "./articleDepthMicro5";
import { ARTICLE_DEPTH_MICRO6 } from "./articleDepthMicro6";
import { ARTICLE_DEPTH_MICRO7 } from "./articleDepthMicro7";
import { ARTICLE_DEPTH_MICRO8 } from "./articleDepthMicro8";
import { ARTICLE_DEPTH_MICRO9 } from "./articleDepthMicro9";

function mergeDepth(): Record<string, ContentBlock[]> {
  const merged: Record<string, ContentBlock[]> = {
    ...BIBLE_STUDY_DEPTH,
    ...DEVOTIONALS_DEPTH,
    ...PRAYERS_DEPTH,
    ...BIBLE_DEPTH,
    ...PROTESTANTISM_DEPTH,
  };
  for (const [slug, boost] of Object.entries(ARTICLE_DEPTH_BOOST)) {
    merged[slug] = [...(merged[slug] ?? []), ...boost];
  }
  for (const [slug, closing] of Object.entries(ARTICLE_DEPTH_CLOSING)) {
    merged[slug] = [...(merged[slug] ?? []), ...closing];
  }
  for (const [slug, extra] of Object.entries(ARTICLE_DEPTH_EXTRA)) {
    merged[slug] = [...(merged[slug] ?? []), ...extra];
  }
  for (const [slug, micro] of Object.entries(ARTICLE_DEPTH_MICRO)) {
    merged[slug] = [...(merged[slug] ?? []), ...micro];
  }
  for (const [slug, micro] of Object.entries(ARTICLE_DEPTH_MICRO2)) {
    merged[slug] = [...(merged[slug] ?? []), ...micro];
  }
  for (const [slug, micro] of Object.entries(ARTICLE_DEPTH_MICRO3)) {
    merged[slug] = [...(merged[slug] ?? []), ...micro];
  }
  for (const [slug, micro] of Object.entries(ARTICLE_DEPTH_MICRO4)) {
    merged[slug] = [...(merged[slug] ?? []), ...micro];
  }
  for (const [slug, micro] of Object.entries(ARTICLE_DEPTH_MICRO5)) {
    merged[slug] = [...(merged[slug] ?? []), ...micro];
  }
  for (const [slug, micro] of Object.entries(ARTICLE_DEPTH_MICRO6)) {
    merged[slug] = [...(merged[slug] ?? []), ...micro];
  }
  for (const [slug, micro] of Object.entries(ARTICLE_DEPTH_MICRO7)) {
    merged[slug] = [...(merged[slug] ?? []), ...micro];
  }
  for (const [slug, micro] of Object.entries(ARTICLE_DEPTH_MICRO8)) {
    merged[slug] = [...(merged[slug] ?? []), ...micro];
  }
  for (const [slug, micro] of Object.entries(ARTICLE_DEPTH_MICRO9)) {
    merged[slug] = [...(merged[slug] ?? []), ...micro];
  }
  return merged;
}

export const ARTICLE_DEPTH_SUPPLEMENT = mergeDepth();
