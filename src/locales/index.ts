// src/locales/index.ts

import type { Translation, Lang } from "../translations";
import no from "./no";
import en from "./en";
import de from "./de";
import es from "./es";
import ar from "./ar";
import zh from "./zh";
import ja from "./ja";

const translations: Record<Lang, Translation> = {
  no,
  en,
  de,
  es,
  ar,
  zh,
  ja,
};

export default translations;
