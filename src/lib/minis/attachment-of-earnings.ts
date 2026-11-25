import type { MiniSpec } from '../mini-types';
import { ctaeoDeduction, aeoDeduction } from '../engine/debt';
import { gbp, num } from './_kit';
/** Attachment of earnings : table de la council tax (Angleterre ou pays de Galles) ou ordre du tribunal (taux et revenu protégé). */
export default (): MiniSpec => ({
  title: 'Attachment of earnings calculator',
  cta: 'DWP deductions (DEA)',
  exemple: (v) => `Example for £${num(v.net)} take-home pay a month`,
  inputs: [
    { id: 'kind', label: 'Who made the order', def: 0, options: [{ value: '0', label: 'Council, for council tax (England)' }, { value: '1', label: 'Council, for council tax (Wales)' }, { value: '2', label: 'County court, after a CCJ' }] },
    { id: 'net', label: 'Take-home pay a month', def: 1600, unit: '£', max: 1_000_000 },
    { id: 'rate', label: 'Normal deduction rate in the order', def: 150, unit: '£', max: 1_000_000, showIf: (v) => v.kind === 2, help: 'The court order sets it.' },
    { id: 'prot', label: 'Protected earnings rate in the order', def: 1100, unit: '£', max: 1_000_000, showIf: (v) => v.kind === 2, help: 'Your employer never takes you below this.' },
  ],
  run: (v) => {
    if (v.kind === 2) {
      const r = aeoDeduction(v.net, v.rate, v.prot);
      return { head: ['Taken this month', gbp(r.deduction, 2)], rows: [['You keep', gbp(r.left, 2)], ['Shortfall carried forward', r.shortfall > 0 ? gbp(r.shortfall, 2) : 'None']], note: 'A shortfall is caught up later only if your pay rises above the protected rate. Your employer may add £1 per deduction.' };
    }
    const r = ctaeoDeduction(v.net, 'monthly', v.kind === 1 ? 'wales' : 'england');
    return { head: ['Taken this month', gbp(r.deduction, 2)], rows: [['Rate from the table', r.top ? `${num(r.pct)}% of the top band + 50% above` : `${num(r.pct)}% of net pay`], ['You keep', gbp(v.net - r.deduction, 2)]], note: 'Council tax order: no protected earnings, the table applies to every pay period. A council can run two orders at once.' };
  },
});
