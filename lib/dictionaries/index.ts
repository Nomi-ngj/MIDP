import type { Locale } from "@/lib/i18n";
import { en, type Dict } from "./en";
import { ur } from "./ur";
import { ja } from "./ja";

// Register each language's text here (see lib/i18n.ts for the language list).
const dictionaries: Record<Locale, Dict> = { en, ur, ja };
export const getDict = (l: Locale): Dict => dictionaries[l];
export type { Dict };
