/** Petits outils communs aux calculateurs (fichier ignoré par le registre : préfixe « _ »). */
import { P } from '../engine/params';
import { formatMoney, formatPercent, formatNumber, displayDate } from '../format';
export const gbp = (x: number, d = 0) => formatMoney(x, d, 'en');
export const pct = (x: number, d = 1) => formatPercent(x, d, 'en');
export const num = (x: number, d = 0) => formatNumber(x, d, 'en');
export const dateEn = (iso: string) => displayDate(iso, 'en-GB');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const monthOptions = () => MONTHS.map((m, i) => ({ value: String(i + 1), label: m }));
export const yearOptions = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => to - i).map((y) => ({ value: String(y), label: String(y) }));
export const yesNo = () => [{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }];
// Trame 2026-11-25 : « Where you live » vide par défaut (0 = pas encore choisi), retenu d'une page à l'autre.
export const nationOptions = () => [{ value: '1', label: 'England or Wales' }, { value: '2', label: 'Scotland' }, { value: '3', label: 'Northern Ireland' }];
export const nationOf = (v: number) => (v === 2 ? 'scot' : v === 3 ? 'ni' : 'ew') as 'ew' | 'scot' | 'ni';
export const NATION_KEY = 'debtoptionscheck-nation';
/** Champ « Where you live » de la trame : vide, trois boutons rapides, mémorisé. */
export const nationInput = (label = 'Where you live') => ({ id: 'nation', label, def: 0, options: nationOptions(), choisir: 'Choose where you live', rapides: ['1', '2', '3'], remember: NATION_KEY });
/** Montants communs à plusieurs pages (dettes, reste mensuel) : retenus d'une page à l'autre (testeurs : « un exemple différent sur chaque page »). */
export const DEBTS_KEY = 'debtoptionscheck-debts';
export const SURPLUS_KEY = 'debtoptionscheck-surplus';
/** Le personnage d'exemple unique du site (params-2026.json `exemple`, trame 2026-11-26). */
export const EX = P.exemple.valeurs;
/** Liens « réponse » vers les pages du site (chemins en dur côté client, sans importer le routeur). */
export const path = (slug: string) => `/en/${slug}/`;
/** Étape suivante commune (trame 2026-11-27) : conseiller gratuit, source params `moneyHelper` (annuaire officiel MoneyHelper). */
export const ADVISER: [string, string] = ['Find a free debt adviser (MoneyHelper) →', P.sources.moneyHelper.url];
