import type { MiniSpec } from '../mini-types';
import { statuteBarredDate, limitationYears, isoOf } from '../engine/debt';
import { dateEn, monthOptions, nationInput, nationOf, yesNo, yearOptions } from './_kit';
import { BUILD_TODAY } from '../today';
const [Y] = BUILD_TODAY.split('-').map(Number);
/** Prescription : 6 ans (Angleterre, pays de Galles, Irlande du Nord), 5 en Écosse, 12 pour le capital d'un reliquat de prêt immobilier. */
export default (): MiniSpec => ({
  title: 'Statute barred debt date',
  cta: 'If a court claim arrives: CCJ',
  exemple: 'Example for a card last paid in March six years ago',
  inputs: [
    nationInput('Which part of the UK the agreement was made in'),
    { id: 'month', label: 'Month of your last payment or written acknowledgment', def: 3, options: monthOptions() },
    { id: 'year', label: 'Year', def: Y - 6, options: yearOptions(Y - 30, Y), help: 'If you paid and also wrote to them, use whichever is more recent. If there is already a court judgment, this time limit no longer protects you.' },
    { id: 'mortgage', label: 'Shortfall on a mortgage after repossession?', def: 0, options: yesNo(), avance: true },
  ],
  run: (v, touched) => {
    const ex = !touched || !Object.keys(touched).some((k) => k !== 'nation'); // choisir où l'on vit ne rend pas les chiffres d'exemple siens
    const last = isoOf(v.year, v.month, 1);
    const n = nationOf(v.nation);
    const d = statuteBarredDate(last, n, v.mortgage === 1 && n !== 'scot');
    const done = d <= BUILD_TODAY;
    return {
      head: [ex ? (done ? 'Example: too old to take to court since about' : 'Example: too old to take to court from about') : done ? 'Too old to take to court (statute barred) since about' : 'Too old to take to court (statute barred) from about', dateEn(d)],
      rows: [
        ['Period that applies', `${limitationYears(n, v.mortgage === 1 && n !== 'scot')} years${n === 'scot' ? ' (prescription: the debt is extinguished)' : ''}`],
        ['Counted from your last payment', dateEn(last)],
      ],
      alert: done ? (ex ? 'Enter your own date above. ' : '') + 'Do not pay or sign anything that admits it before checking: in England and Wales a payment or written acknowledgment restarts the clock.' : undefined,
      note: 'First of the month used: check the exact date on your statements. Some debts (council tax after a liability order, benefit overpayments, tax) follow other rules.',
    };
  },
});
