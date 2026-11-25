/**
 * Une page = UN fichier de données dans `src/content/pages/`. Il porte le texte, la FAQ, les sources,
 * l'outil (un mini-simulateur du registre lib/minis) et les liens ; le cœur du site (routes, menus,
 * pied de page, sitemap, schémas, maillage) le lit seul.
 */
import type { SourceKey, Params } from './engine/params';

export type Lang = 'en';
export type Group = 'solutions' | 'action';
export interface FAQ { q: string; a: string }

export interface Helpers {
  lang: Lang;
  a: (id: string, text: string) => string;
  gbp: (n: number, decimals?: number) => string;
  num: (n: number, decimals?: number) => string;
  pct: (x: number, decimals?: number) => string;
  date: (iso: string) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  src: (key: SourceKey, text?: string) => string;
  /** Encadré « free help » : StepChange, National Debtline, MoneyHelper. */
  help: (lead?: string) => string;
  P: Params;
  M: typeof import('./engine/index');
  today: string;
}

export interface PageText {
  slug: string;
  nav: string;
  card: string;
  /** 50 à 60 caractères, terme-clé en tête, année comprise (RECETTE §11). */
  title: string;
  /** 150 à 160 caractères. */
  description: string;
  h1: string;
  intro: string | ((h: Helpers) => string);
  /** Bloc citable : UN paragraphe d'au moins 120 mots (RECETTE §21). */
  resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
}

export interface PageDef {
  id: string;
  group: Group;
  order: number;
  /** Outil de la page : un `kind` de lib/minis (le calculateur posé sous le H1). */
  tool: string;
  /** Valeurs par défaut propres à la page. */
  defaults?: Record<string, number>;
  related: string[];
  sources: SourceKey[];
  en: PageText;
}
export const definePage = (g: PageDef): PageDef => g;
