import type { ProtestantArticle } from "../../articleTypes";
import { biographiesPart1 } from "./part1";
import { biographiesPart2 } from "./part2";
import { biographiesPart3 } from "./part3";
import { biographiesPart4 } from "./part4";
import { biographiesPart5 } from "./part5";
import { biographiesPart6 } from "./part6";

/** Biographies of Reformers, revival preachers, missionaries, and modern Protestant voices. */
export const biographyArticles: ProtestantArticle[] = [
  ...biographiesPart1,
  ...biographiesPart2,
  ...biographiesPart3,
  ...biographiesPart4,
  ...biographiesPart5,
  ...biographiesPart6,
];
