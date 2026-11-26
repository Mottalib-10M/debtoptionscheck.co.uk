import type { MiniSpec } from '../mini-types';
import { trustDeedEstimate } from '../engine/debt';
import { P } from '../engine/params';
import { EX, DEBTS_KEY, gbp, num, path } from './_kit';
/** Trust deed protégé (Écosse) : seuil de 5 000 £, 48 mois de contributions, part effacée. */
export default (): MiniSpec => ({
  title: 'Protected trust deed calculator (Scotland)',
  cta: 'Compare with the other options',
  exemple: (v) => `Example for £${num(v.debt)} of debts and £${num(v.monthly)} a month`,
  inputs: [
    { id: 'debt', label: 'Total debts', def: EX.debts, unit: '£', max: 5_000_000, remember: DEBTS_KEY },
    { id: 'monthly', label: 'Monthly contribution', def: 180, unit: '£', max: 100_000, help: 'Set by the trustee with the Common Financial Tool.' },
    { id: 'fees', label: 'Trustee fees and outlays', def: 0, unit: '£', max: 100_000, avance: true, help: 'Ask the trustee for the figure; they come out of your contributions.' },
  ],
  run: (v) => {
    const r = trustDeedEstimate(v.debt, v.monthly, v.fees);
    return {
      head: ['Written off at the end, before fees', r.eligible ? gbp(r.writtenOff) : 'Not possible'],
      rows: [
        ['Minimum debt for a protected trust deed', gbp(P.trustDeed.minDebt)],
        ['Payment period', `${r.months} months`],
        ['You pay in', gbp(r.paidIn)],
        ['Creditors receive', gbp(r.toCreditors)],
      ],
      alert: !r.eligible ? `Under ${gbp(P.trustDeed.minDebt)} of debts a trust deed cannot be protected.` : v.fees === 0 ? 'Fees are not counted yet: open the details to add them.' : undefined,
      go: !r.eligible ? ['Other ways to deal with the debt →', path('debt-write-off')] : undefined,
      note: 'Scotland only. Creditors can object within the time set in the notice: the deed is then not protected.',
    };
  },
});
