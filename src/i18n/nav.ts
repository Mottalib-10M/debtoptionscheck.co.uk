import { route, type Locale } from './routes';
import { PAGES, pageById, GROUPS } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<string, string> = { home: 'Check my debt options', method: 'Method and sources', about: 'About', widget: 'Embed the checker', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' };
const GROUP_LABEL: Record<Group, string> = { solutions: 'Ways out of debt', action: 'When lenders or the council act' };
const GROUP_LONG: Record<Group, string> = { solutions: 'Ways out of debt: DRO, IVA, DMP, bankruptcy', action: 'When lenders or the council act: CCJ, bailiffs, deductions' };
export const label = (id: string, _lang: Locale = 'en') => CORE[id] ?? pageById(id)?.en.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
const inGroup = (g: Group, lang: Locale) => PAGES.filter((p) => p.group === g).sort((a, b) => a.order - b.order).map((p) => link(p.id, lang));
/** `court` : intitulés courts du menu du haut (§10.3) ; le pied de page et l'accueil prennent l'intitulé long. */
export const navCategories = (lang: Locale, court = true): NavCategory[] => GROUPS.map((g) => ({ label: court ? GROUP_LABEL[g] : GROUP_LONG[g], links: inGroup(g, lang) })).filter((c) => c.links.length);
export const navDirect = (lang: Locale): NavLink[] => [{ href: route('home', lang), label: 'Check my debt options' }];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang, false), { label: 'This site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
