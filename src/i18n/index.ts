import type { Locale } from '../site';
import fr from './fr';
import en from './en';
import de from './de';
import it from './it';
import es from './es';
import nl from './nl';

export type Dict = typeof fr;

export const dictionaries: Record<Locale, Dict> = { fr, en, de, it, es, nl };

export const pathFor = (lang: Locale) => (lang === 'fr' ? '/' : `/${lang}/`);

// Language codes without region: the audience is also Swiss, Austrian and Belgian.
export const htmlLang: Record<Locale, string> = { fr: 'fr', en: 'en', de: 'de', it: 'it', es: 'es', nl: 'nl' };

export const ogLocale: Record<Locale, string> = {
  fr: 'fr_FR',
  en: 'en_GB',
  de: 'de_DE',
  it: 'it_IT',
  es: 'es_ES',
  nl: 'nl_NL',
};

// Language names written in their own language, as people look for them in a switcher.
export const languageNames: Record<Locale, string> = {
  fr: 'Français',
  en: 'English',
  de: 'Deutsch',
  it: 'Italiano',
  es: 'Español',
  nl: 'Nederlands',
};

/** Fills `{name}` placeholders. Unknown placeholders are left as they are. */
export const fmt = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));

/** Locale-aware number, e.g. 1 750 (fr) or 1,750 (en). */
export const num = (lang: Locale, value: number, digits = 0) =>
  value.toLocaleString(htmlLang[lang], { minimumFractionDigits: digits, maximumFractionDigits: digits });
