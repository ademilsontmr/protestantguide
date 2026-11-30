import type { ProtestantArticle } from "../../articleTypes";
import { lutherBiographyArticles } from "./lutherBiography";
import { protestantQuestionsA } from "./questionsA";
import { protestantQuestionsB } from "./questionsB";
import { protestantComparisonsA } from "./comparisonsA";
import { protestantComparisonsB } from "./comparisonsB";

import { wave2ConfessionsA } from "./wave2ConfessionsA";
import { wave2ConfessionsB } from "./wave2ConfessionsB";
import { wave2EventsA } from "./wave2EventsA";
import { wave2EventsB } from "./wave2EventsB";
import { wave2Solas } from "./wave2Solas";
import { wave2Doctrines } from "./wave2Doctrines";
/** Growth content: wave 1 (Luther, questions, comparisons) and wave 2 (confessions, events, Solas, doctrines). */
export const protestantGrowthArticles: ProtestantArticle[] = [
  ...lutherBiographyArticles,
  ...protestantQuestionsA,
  ...protestantQuestionsB,
  ...protestantComparisonsA,
  ...protestantComparisonsB,
  ...wave2ConfessionsA,
  ...wave2ConfessionsB,
  ...wave2EventsA,
  ...wave2EventsB,
  ...wave2Solas,
  ...wave2Doctrines,
];
