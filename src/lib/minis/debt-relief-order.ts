import type { MiniSpec } from '../mini-types';
import { droCheck } from '../engine/debt';
import { P } from '../engine/params';
import { DEBTS_KEY, SURPLUS_KEY, gbp, nationInput, nationOf, path, yesNo } from './_kit';
/** Test DRO critère par critère (dettes, reste mensuel, biens, véhicule, pays, DRO récent). */
export default (): MiniSpec => ({
  title: 'Debt relief order eligibility check',
  cta: 'If not, see the other debt solutions',
  exemple: 'Example for £12,000 of debts and £60 left each month',
  inputs: [
    nationInput(),
    { id: 'debts', label: 'Total debts', def: 12000, unit: '£', max: 5_000_000, remember: DEBTS_KEY, help: 'Count everything except fines, student loans and child maintenance.' },
    { id: 'surplus', label: 'Money left each month after essential bills', def: 60, unit: '£', max: 100_000, remember: SURPLUS_KEY, help: 'Income minus rent, bills, food, travel. Can be zero.' },
    { id: 'assets', label: 'Savings and valuables', def: 0, unit: '£', max: 5_000_000, help: 'Cash, savings, items you could sell. Own your home? Add its value minus the mortgage. Not ordinary furniture.' },
    { id: 'vehicle', label: 'Value of your car, if any', def: 0, unit: '£', max: 1_000_000, help: 'What it would sell for today. 0 if none.' },
    { id: 'repeat', label: 'Had a DRO in the last 6 years', def: 0, options: yesNo(), avance: true },
  ],
  run: (v, touched) => {
    const r = droCheck({ debts: v.debts, surplus: v.surplus, assets: v.assets, vehicle: v.vehicle, nation: nationOf(v.nation), droLast6y: v.repeat === 1 });
    const D = P.dro;
    const mark = (ok: boolean) => (ok ? 'OK' : 'Over the limit');
    const c = (k: string) => r.checks.find((x) => x.key === k)!.ok;
    const rows: Array<[string, string]> = [
      [`Debts up to ${gbp(D.maxDebt)}`, mark(c('debts'))],
      [`Left over up to ${gbp(D.maxSurplusMonthly)} a month`, mark(c('surplus'))],
      [`Savings and valuables up to ${gbp(D.maxAssets)}`, mark(c('assets'))],
      [`Car worth less than ${gbp(D.maxVehicle)}`, mark(c('vehicle'))],
    ];
    if (!c('nation')) rows.push(['England or Wales only', 'No: not available where you live']);
    if (!c('repeat')) rows.push([`No DRO in the last ${D.repeatYears} years`, 'No']);
    const ex = !touched || !Object.keys(touched).some((k) => k !== 'nation'); // choisir où l'on vit ne rend pas les chiffres d'exemple siens
    const head: [string, string] = [ex ? 'Example result: debt relief order' : 'Debt relief order', r.eligible ? (ex ? 'This example qualifies' : 'You appear to qualify') : `Not eligible on ${r.failed.length} point${r.failed.length > 1 ? 's' : ''}`];
    return {
      head, rows,
      alert: r.eligible ? `No fee. An approved adviser makes the application: debts are written off after ${D.lengthMonths} months.` : nationOf(v.nation) === 'scot' ? 'In Scotland the nearest route is the Minimal Asset Process or a trust deed.' : undefined,
      go: r.eligible ? ['Find a free approved adviser →', path('debt-relief-order') + '#apply'] : nationOf(v.nation) === 'scot' ? ['Trust deed calculator →', path('trust-deed')] : ['Compare IVA, bankruptcy and DMP →', '/en/'],
      note: 'Checks the legal limits only. The adviser also looks at payments to friends or family and sales below value in the last 2 years.',
    };
  },
});
