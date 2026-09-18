import { dictionaries, Dictionary } from "./dictionaries";
import { Locale } from "./config";

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] as Dictionary;
}
