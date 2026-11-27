import type { MiniSpec } from '../mini-types';
import { deaDeduction } from '../engine/debt';
import { P } from '../engine/params';
import { gbp, num } from './_kit';
/** DEA : taux standard ou majoré de la table DWP, plafonné à 40 % du net avec les autres ordres. */
export default (): MiniSpec => ({
  title: 'DEA calculator: what DWP takes from your wages',
  cta: 'Council tax deductions from pay',
  exemple: (v) => `Example for £${num(v.net)} take-home pay ${v.period === 1 ? 'a week' : 'a month'}`,
  ensuite: { texte: 'Check the deduction on your next payslip. If it causes hardship, ask DWP Debt Management to reduce it.', lien: ['DEA guide (GOV.UK) →', P.sources.deaGuide.url] },
  inputs: [
    { id: 'net', label: 'Take-home pay', def: 1800, unit: '£', max: 1_000_000, help: 'After tax, National Insurance and pension: the payslip net.' },
    { id: 'period', label: 'Paid', def: 0, options: [{ value: '0', label: 'Monthly' }, { value: '1', label: 'Weekly' }] },
    { id: 'rate', label: 'Rate in the DWP letter', def: 0, options: [{ value: '0', label: 'Standard rate' }, { value: '1', label: 'Higher rate' }], help: 'Not sure? Standard is the default.' },
    { id: 'other', label: 'Other court or council orders already taken', def: 0, unit: '£', max: 1_000_000, avance: true },
  ],
  run: (v) => {
    const per = v.period === 1 ? 'weekly' : 'monthly';
    const r = deaDeduction(v.net, per, v.rate === 1 ? 'higher' : 'standard', v.other);
    const each = per === 'weekly' ? 'a week' : 'a month';
    return {
      head: [`Taken ${each}`, gbp(r.deduction, 2)],
      rows: [
        ['You keep', gbp(r.left, 2)],
        ['Employer admin charge', r.admin ? gbp(r.admin) : 'None'],
      ],
      details: [
        ['Rate from the table', `${num(r.pct)}% of net pay`],
        ['Protected: at least 60% of net pay', gbp(r.protectedFloor, 2)],
      ],
      alert: r.capped ? 'Capped: the rate would take you below 60% of your net pay.' : r.pct === 0 ? 'Below the first band: nothing is taken this pay period.' : undefined,
      note: 'DWP can switch you to the higher rate if you can pay more. You can ask DWP Debt Management to reduce it if it causes hardship.',
    };
  },
});
