export type Lang = 'th' | 'en';

export interface Loc {
  th: string;
  en: string;
}

export const L = (loc: Loc, lang: Lang) => loc[lang];
