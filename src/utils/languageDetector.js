import { LANGUAGES } from "./constants";

/** Maps a browser locale to one of the supported response languages. */
export function detectLanguage(locale) {
  const raw = (locale || navigator.language || "en").toLowerCase();
  const base = raw.split("-")[0];

  const aliases = {
    en: "en",
    es: "es",
    fr: "fr",
    de: "de",
    pt: "pt",
    it: "it",
    ru: "ru",
    zh: "zh",
    ja: "ja",
    ko: "ko",
    ar: "ar",
    hi: "hi",
  };

  return aliases[base] || "en";
}

export function languageLabel(code) {
  return LANGUAGES.find((language) => language.value === code)?.label || code;
}

export function speechLocale(code) {
  const map = {
    en: "en-US",
    es: "es-ES",
    fr: "fr-FR",
    de: "de-DE",
    pt: "pt-BR",
    it: "it-IT",
    ru: "ru-RU",
    zh: "zh-CN",
    ja: "ja-JP",
    ko: "ko-KR",
    ar: "ar-SA",
    hi: "hi-IN",
  };
  return map[code] || "en-US";
}
