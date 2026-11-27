import type { MiniSpec } from '../mini-types';
import { ivaEstimate, dmpMonths } from '../engine/debt';
import { P } from '../engine/params';
import { EX, DEBTS_KEY, gbp, num, path } from './_kit';
/** IVA : ce qui est versé en 5 ans (6 avec l'équité), les frais, ce que reçoivent les créanciers et ce qui est effacé. */
export default (): MiniSpec => ({
  title: 'IVA calculator: what you pay and what is written off',
  cta: 'Compare every debt solution on your figures',
  exemple: (v) => `Example for £${num(v.debt)} of debts and £${num(v.monthly)} a month`,
  ensuite: { texte: 'Only an insolvency practitioner can propose an IVA. Talk to a free debt adviser first: they tell you if it suits your budget.', lien: ['IVA: check if you can afford one (Citizens Advice) →', P.sources.ivaCa.url] },
  inputs: [
    { id: 'debt', label: 'Total unsecured debts', def: EX.debts, unit: '£', max: 5_000_000, remember: DEBTS_KEY, help: 'Cards, loans, overdrafts, catalogues, arrears. Not your mortgage.' },
    { id: 'monthly', label: 'Monthly payment you can afford', def: 220, unit: '£', max: 100_000, help: 'What is left after rent or mortgage, bills, food and travel.' },
    { id: 'fees', label: 'Fees quoted by the insolvency practitioner', def: P.iva.averageFees, unit: '£', max: 100_000, avance: true, help: 'Taken from your payments. Ask for the total in writing.' },
    { id: 'home', label: 'Home value, if you own', def: 0, unit: '£', max: 10_000_000, avance: true },
    { id: 'secured', label: 'Mortgage and secured loans left', def: 0, unit: '£', max: 10_000_000, avance: true, showIf: (v) => v.home > 0 },
  ],
  run: (v) => {
    const r = ivaEstimate({ debt: v.debt, monthly: v.monthly, fees: v.fees, homeValue: v.home, secured: v.secured });
    const dmp = dmpMonths(v.debt, v.monthly);
    const rows: Array<[string, string]> = [
      ['You pay in', gbp(r.paidIn)],
      ['Fees out of that', `− ${gbp(r.fees)}`],
      ['Creditors get back', gbp(r.toCreditors)],
    ];
    const details: Array<[string, string]> = [['Length', `${r.months} months (${r.months / 12} years)`], ['Creditors get back, per £1 owed', `${num(r.pPerPound * 100)}%`]];
    if (v.home > 0) details.push(['Available equity (85% of value − secured)', gbp(r.equity)]);
    const alert = r.paysInFull
      ? `At this payment you would repay everything in ${Number.isFinite(dmp) ? num(dmp) : '?'} months without fees: an IVA makes no sense, look at a debt management plan.`
      : r.belowTypicalSurplus ? `Under £${P.iva.typicalMinSurplus} a month, creditors rarely accept an IVA.`
      : r.belowTypicalDebt ? `Under £${num(P.iva.typicalMinDebt)} of debts, fees take a large share: compare a DRO or a DMP first.` : undefined;
    return { head: ['Written off at the end, if creditors accept', gbp(r.writtenOff)], rows, details, alert, go: r.paysInFull ? ['Debt management plan length →', path('debt-management-plan')] : undefined, ensuite: r.paysInFull ? { texte: 'Look at a debt management plan instead: free providers set one up at no cost.', lien: ['Debt management plan length →', path('debt-management-plan')] } : undefined, note: `Of the ${gbp(r.paidIn)} you pay, ${gbp(r.fees)} goes in fees and ${gbp(r.toCreditors)} to lenders; the other ${gbp(r.writtenOff)} of your ${gbp(v.debt)} is written off. ` + 'Estimate: the practitioner sets the payment after checking your budget, and creditors vote on it.' };
  },
});
