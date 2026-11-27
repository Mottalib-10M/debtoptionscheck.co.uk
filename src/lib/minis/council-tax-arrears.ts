import type { MiniSpec } from '../mini-types';
import { councilTaxLostInstalments } from '../engine/debt';
import { P } from '../engine/params';
import { gbp, num, path, ADVISER } from './_kit';
/** Arriérés de council tax : ce qui devient dû d'un coup quand on perd le droit aux échéances. */
export default (): MiniSpec => ({
  title: 'Council tax arrears: what falls due at once',
  cta: 'If it goes to bailiffs: their fees',
  exemple: (v) => `Example for a £${num(v.annual)} bill in ${num(v.n)} instalments`,
  ensuite: { texte: 'Contact your council about the missed instalments now, or talk to a free debt adviser.', lien: ADVISER },
  inputs: [
    { id: 'annual', label: 'Council tax for the year', def: 2100, unit: '£', max: 100_000, help: 'On your bill, after discounts.' },
    { id: 'n', label: 'Number of instalments', def: 10, options: [{ value: '10', label: '10 (April to January)' }, { value: '12', label: '12 (April to March)' }] },
    { id: 'paid', label: 'Instalments already paid', def: 4, max: 12 },
    { id: 'wales', label: 'Where you live', def: 0, options: [{ value: '1', label: 'England' }, { value: '2', label: 'Wales' }], choisir: 'Choose England or Wales', rapides: ['1', '2'], help: 'The rules differ slightly in Wales.' },
  ],
  run: (v) => {
    const r = councilTaxLostInstalments(v.annual, v.n, v.paid);
    // Pays de Galles : depuis le 1.4.2026 le rappel est facultatif et la règle des 7 jours vise l'Angleterre (reg. 23 SI 1992/613,
    // modifiée par SI 2025/1109, lue sur legislation.gov.uk le 27/11/2026). Quand le solde devient dû au pays de Galles : non couvert.
    const galles = v.wales === 2;
    return {
      head: galles ? ['Instalments missed so far', gbp(r.missed, 2)] : [`Pay this within ${P.councilTax.reminderDays} days of the reminder to keep your instalments`, gbp(r.missed, 2)],
      rows: galles ? [['Rest of the year still to pay', gbp(r.wholeYearDue, 2)], ['One instalment', gbp(r.each, 2)]] : [['If not paid: due in one go', gbp(r.wholeYearDue, 2)], ['One instalment', gbp(r.each, 2)]],
      alert: 'On a pension or benefits? Ask your council for Council Tax Reduction.',
      go: ['Bailiff fees calculator →', path('bailiffs')],
      note: galles ? 'Wales: since 1 April 2026 the council may send a reminder but does not have to, and the 7-day rule is written for England. When the rest of the year falls due in Wales is not covered here: ask your council. No prison for council tax debt in Wales since 2019.' : 'England: the council must send a reminder first. If you still do not pay, it can get a liability order from the court, then use bailiffs or take money from wages or benefits. Court costs vary by council.',
    };
  },
});
