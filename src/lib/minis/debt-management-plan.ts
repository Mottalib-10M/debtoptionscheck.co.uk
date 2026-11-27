import type { MiniSpec } from '../mini-types';
import { dmpMonths, ivaEstimate } from '../engine/debt';
import { P } from '../engine/params';
import { EX, DEBTS_KEY, gbp, num, pct, path } from './_kit';
const years = (m: number) => (Number.isFinite(m) ? `${Math.floor(m / 12)} years ${m % 12} months` : 'Never');
/** DMP : durée selon la dette et la mensualité, intérêts gelés ou non ; comparée aux 5 ans d'une IVA. */
export default (): MiniSpec => ({
  title: 'Debt management plan: how long it takes',
  cta: 'IVA on the same figures',
  exemple: (v) => `Example for £${num(v.debt)} repaid at £${num(v.monthly)} a month`,
  ensuite: { texte: 'Free providers set up a debt management plan at no cost: contact StepChange or National Debtline.', lien: ['StepChange (free) →', P.sources.stepChange.url] },
  inputs: [
    { id: 'debt', label: 'Debts in the plan', def: EX.debts, unit: '£', max: 5_000_000, remember: DEBTS_KEY },
    { id: 'monthly', label: 'Monthly payment', def: 250, unit: '£', max: 100_000, help: 'Free providers charge no fee: all of it goes to creditors.' },
    { id: 'apr', label: 'Interest still charged (yearly rate)', def: 0, unit: '%', max: 100, decimals: 1, avance: true, help: 'Most creditors freeze it, but they do not have to.' },
  ],
  run: (v) => {
    const m = dmpMonths(v.debt, v.monthly, v.apr / 100);
    const total = Number.isFinite(m) ? v.monthly * m : NaN;
    const iva = ivaEstimate({ debt: v.debt, monthly: v.monthly });
    const rows: Array<[string, string]> = [
      ['Total you repay', Number.isFinite(total) ? gbp(total) : '—'],
      [`IVA on the same payment (${P.iva.standardMonths} months)`, iva.paysInFull ? 'Would repay in full: no point' : `${gbp(iva.writtenOff)} written off`],
    ];
    const details: Array<[string, string]> = [
      ['Months of payments', Number.isFinite(m) ? num(m) : 'Never at this payment'],
      ['Interest assumed', v.apr > 0 ? pct(v.apr / 100) : 'Frozen (0%)'],
    ];
    return { head: ['Debt-free in', years(m)], rows, details, alert: !Number.isFinite(m) ? 'The payment does not cover the interest: ask creditors to freeze it, or look at an IVA or DRO.' : m > P.iva.standardMonths * 2 ? 'More than 10 years: a formal solution may cost you less time.' : undefined, note: 'A DMP repays the whole debt. It is informal: creditors can refuse it or keep adding interest.' };
  },
});
