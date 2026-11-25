/** Petits outils communs aux calculateurs (fichier ignoré par le registre : préfixe « _ »). */
import { formatMoney, formatPercent, formatNumber, displayDate } from '../format';
export const gbp = (x: number, d = 0) => formatMoney(x, d, 'en');
export const pct = (x: number, d = 1) => formatPercent(x, d, 'en');
export const num = (x: number, d = 0) => formatNumber(x, d, 'en');
export const dateEn = (iso: string) => displayDate(iso, 'en-GB');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const monthOptions = () => MONTHS.map((m, i) => ({ value: String(i + 1), label: m }));
export const yearOptions = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => to - i).map((y) => ({ value: String(y), label: String(y) }));
export const yesNo = () => [{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }];
export const nationOptions = () => [{ value: '0', label: 'England or Wales' }, { value: '1', label: 'Scotland' }, { value: '2', label: 'Northern Ireland' }];
export const nationOf = (v: number) => (v === 1 ? 'scot' : v === 2 ? 'ni' : 'ew') as 'ew' | 'scot' | 'ni';
/** Liens « réponse » vers les pages du site (chemins en dur côté client, sans importer le routeur). */
export const path = (slug: string) => `/en/${slug}/`;
