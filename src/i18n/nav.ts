import { route, type Locale } from './routes';
import { pageById } from '../lib/guides';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<string, string> = { home: 'Check my debt options', method: 'Method and sources', about: 'About', widget: 'Embed the checker', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' };
/** Menu par situation (trame 2026-11-25, MASTERFACTORY §17.9) : ce qui arrive au lecteur, pas le nom des procédures.
 *  Chaque page paraît dans une seule rubrique ; l'ordre suit la question la plus fréquente. */
const SITUATIONS: Array<{ label: string; long: string; sub: string; ids: string[] }> = [
  { label: 'I want my debts gone', long: 'Ways out of debt: DRO, IVA, payment plan, bankruptcy', sub: 'Which way out fits, what it costs and what it wipes', ids: ['debt-relief-order', 'debt-write-off', 'debt-management-plan', 'iva', 'bankruptcy', 'trust-deed'] },
  { label: 'Lenders are chasing me', long: 'Lenders chasing you: letters, court, old debts', sub: 'Letters, calls, court claims and very old debts', ids: ['breathing-space', 'statute-barred-debt', 'ccj', 'charging-order'] },
  { label: 'Bailiffs, council tax or wages', long: 'Bailiffs, council tax and money taken from wages', sub: 'Fees, arrears and how much can be taken', ids: ['bailiffs', 'council-tax-arrears', 'attachment-of-earnings', 'direct-earnings-attachment'] },
];
export const label = (id: string, _lang: Locale = 'en') => CORE[id] ?? pageById(id)?.en.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
/** `court` : intitulés courts du menu du haut (§10.3) ; le pied de page et l'accueil prennent l'intitulé long. */
export const navCategories = (lang: Locale, court = true) => SITUATIONS.map((g) => ({ label: court ? g.label : g.long, sub: g.sub, links: g.ids.filter((id) => pageById(id)).map((id) => link(id, lang)) })).filter((c) => c.links.length);
export const navDirect = (lang: Locale): NavLink[] => [{ href: route('home', lang), label: 'Check my debt options' }];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang, false), { label: 'This site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
