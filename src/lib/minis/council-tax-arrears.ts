import type { MiniSpec } from '../mini-types';
import { councilTaxLostInstalments } from '../engine/debt';
import { P } from '../engine/params';
import { gbp, num, path } from './_kit';
/** Arriérés de council tax : ce qui devient dû d'un coup quand on perd le droit aux échéances. */
export default (): MiniSpec => ({
  title: 'Council tax arrears: what falls due at once',
  cta: 'If it goes to bailiffs: their fees',
  exemple: (v) => `Example for a £${num(v.annual)} bill in ${num(v.n)} instalments`,
  inputs: [
    { id: 'annual', label: 'Council tax for the year', def: 2100, unit: '£', max: 100_000, help: 'On your bill, after discounts.' },
    { id: 'n', label: 'Number of instalments', def: 10, options: [{ value: '10', label: '10 (April to January)' }, { value: '12', label: '12 (April to March)' }] },
    { id: 'paid', label: 'Instalments already paid', def: 4, max: 12 },
    { id: 'wales', label: 'Where you live', def: 0, options: [{ value: '1', label: 'England' }, { value: '2', label: 'Wales' }], choisir: 'Choose England or Wales', rapides: ['1', '2'], help: 'The rules differ slightly in Wales.' },
  ],
  run: (v) => {
    const r = councilTaxLostInstalments(v.annual, v.n, v.paid);
    return {
      head: [`Pay this within ${P.councilTax.reminderDays} days of the reminder to keep your instalments`, gbp(r.missed, 2)],
      rows: [['If not paid: due in one go', gbp(r.wholeYearDue, 2)], ['One instalment', gbp(r.each, 2)]],
      alert: 'On a pension or benefits? Ask your council for Council Tax Reduction. Only full-time students at home? You usually pay nothing: tell the council. Already past this stage (summons, bailiffs or deductions)? See the bailiffs and wage deduction pages. Otherwise the council can get a court order letting it collect (a liability order), then use bailiffs or take money from wages or benefits.',
      go: ['Bailiff fees calculator →', path('bailiffs')],
      note: v.wales === 2 ? 'Wales: no prison for council tax debt since 2019, and the council may skip the reminder. Court costs vary by council.' : 'England: the council must send a reminder first. Live in Wales? Choose Wales: no prison there, and the reminder may be skipped. Court costs vary by council.',
    };
  },
});
