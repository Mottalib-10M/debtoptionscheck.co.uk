import type { MiniSpec } from '../mini-types';
import { droCheck, ivaEstimate, dmpMonths, trustDeedEstimate, bankruptcyEstimate } from '../engine/debt';
import { P } from '../engine/params';
import { gbp, num, nationOptions, nationOf } from './_kit';
/** Combien chaque solution efface, sur les chiffres du lecteur. */
export default (): MiniSpec => ({
  title: 'How much each solution writes off',
  cta: 'Full check with your budget',
  exemple: (v) => `Example for £${num(v.debt)} of debts and £${num(v.surplus)} a month spare`,
  inputs: [
    { id: 'debt', label: 'Total unsecured debts', def: 16000, unit: '£', max: 5_000_000 },
    { id: 'surplus', label: 'Spare each month after essentials', def: 60, unit: '£', max: 100_000 },
    { id: 'assets', label: 'Savings, valuables and home equity', def: 0, unit: '£', max: 10_000_000, avance: true },
    { id: 'nation', label: 'Where you live', def: 0, options: nationOptions(), avance: true },
  ],
  run: (v) => {
    const n = nationOf(v.nation);
    const dro = droCheck({ debts: v.debt, surplus: v.surplus, assets: v.assets, vehicle: 0, nation: n });
    const iva = ivaEstimate({ debt: v.debt, monthly: v.surplus });
    const bk = bankruptcyEstimate({ debt: v.debt, surplus: v.surplus });
    const td = trustDeedEstimate(v.debt, v.surplus, P.iva.averageFees);
    const dmp = dmpMonths(v.debt, v.surplus);
    const rows: Array<[string, string]> = [];
    if (n === 'ew') rows.push(['Debt relief order', dro.eligible ? `${gbp(v.debt)} after ${P.dro.lengthMonths} months` : 'Not eligible']);
    if (n === 'scot') rows.push(['Protected trust deed (48 months, average fees)', td.eligible ? gbp(td.writtenOff) : 'Not possible']);
    else rows.push(['IVA (average fees)', iva.paysInFull ? 'Nothing: you would repay in full' : gbp(iva.writtenOff)]);
    if (n === 'ew') rows.push(['Bankruptcy', `${gbp(Math.max(0, v.debt - bk.ipaTotal))} (fee ${gbp(bk.fee)})`]);
    rows.push(['Debt management plan', `Nothing: repaid in ${Number.isFinite(dmp) ? num(dmp) : '∞'} months`]);
    const best = n === 'ew' && dro.eligible ? v.debt : n === 'scot' ? (td.eligible ? td.writtenOff : 0) : Math.max(iva.writtenOff, n === 'ew' ? v.debt - bk.ipaTotal : 0);
    return { head: ['Most that could be written off', gbp(Math.max(0, best))], rows, note: 'Write-off is never free: each route has a cost, a credit record of 6 years and conditions. A free adviser compares them on your full budget.' };
  },
});
