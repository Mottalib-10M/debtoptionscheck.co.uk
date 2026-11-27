import type { MiniSpec } from '../mini-types';
import { bankruptcyEstimate } from '../engine/debt';
import { P } from '../engine/params';
import { EX, DEBTS_KEY, SURPLUS_KEY, gbp, num } from './_kit';
/** Faillite (Angleterre et pays de Galles) : frais, income payments agreement, équité du logement. */
export default (): MiniSpec => ({
  title: 'Bankruptcy cost calculator',
  cta: 'Would a DRO be cheaper?',
  exemple: (v) => `Example for £${num(v.debt)} of debts and £${num(v.surplus)} a month spare`,
  ensuite: { texte: `You apply online on GOV.UK and pay the ${gbp(P.bankruptcy.fee)} fee. Talk to a free debt adviser before you apply.`, lien: ['Becoming bankrupt (GOV.UK) →', P.sources.bankruptcy.url] },
  inputs: [
    { id: 'debt', label: 'Total debts', def: EX.debts, unit: '£', max: 50_000_000, remember: DEBTS_KEY },
    { id: 'surplus', label: 'Spare each month after reasonable living costs', def: EX.surplus, unit: '£', max: 100_000, remember: SURPLUS_KEY },
    { id: 'home', label: 'Home value, if you own', def: 0, unit: '£', max: 10_000_000, avance: true },
    { id: 'secured', label: 'Mortgage left', def: 0, unit: '£', max: 10_000_000, avance: true, showIf: (v) => v.home > 0 },
  ],
  run: (v) => {
    const r = bankruptcyEstimate({ debt: v.debt, surplus: v.surplus, homeValue: v.home, secured: v.secured });
    const rows: Array<[string, string]> = [
      ['Application fee', gbp(r.fee)],
      [`Income payments (up to ${P.bankruptcy.ipaMaxMonths} months)`, r.ipaMonthly > 0 ? `${gbp(r.ipaMonthly)} × ${r.ipaMonths} = ${gbp(r.ipaTotal)}` : 'None'],
    ];
    if (v.home > 0) rows.push(['Equity in your home', gbp(r.equity)]);
    return { head: ['What bankruptcy may cost you', gbp(r.totalCost)], rows, details: [['Debts released after', `${r.dischargeMonths} months`]], alert: r.homeAtRisk ? `Equity over ${gbp(P.bankruptcy.homeEquityThreshold)}: the trustee can sell your share or ask a partner to buy it.` : undefined, note: 'England and Wales. The trustee decides the income payments; anything you own of value can be sold.' };
  },
});
