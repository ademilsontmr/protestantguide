import type { ProtestantArticle } from "../../articleTypes";
import { toFamilyArticle } from "./helpers";
import { HISTORIC_FAMILIES } from "./historicFamilies";
import { MODERN_FAMILIES } from "./modernFamilies";
import { RENEWAL_FAMILIES } from "./renewalFamilies";

const SPECS = [...HISTORIC_FAMILIES, ...RENEWAL_FAMILIES, ...MODERN_FAMILIES];

export const protestantDenominationFamilyArticles: ProtestantArticle[] = SPECS.map(toFamilyArticle);
