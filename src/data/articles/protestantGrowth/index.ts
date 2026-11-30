import type { ProtestantArticle } from "../../articleTypes";
import { lutherBiographyArticles } from "./lutherBiography";
import { protestantQuestionsA } from "./questionsA";
import { protestantQuestionsB } from "./questionsB";
import { protestantComparisonsA } from "./comparisonsA";
import { protestantComparisonsB } from "./comparisonsB";

/** Wave 1 growth content: Luther biography, "Do Protestants…?" questions, and "X vs Y" comparisons. */
export const protestantGrowthArticles: ProtestantArticle[] = [
  ...lutherBiographyArticles,
  ...protestantQuestionsA,
  ...protestantQuestionsB,
  ...protestantComparisonsA,
  ...protestantComparisonsB,
];
