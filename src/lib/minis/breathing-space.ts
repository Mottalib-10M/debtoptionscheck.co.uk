import type { MiniSpec } from '../mini-types';
import { breathingSpace, isoOf } from '../engine/debt';
import { P } from '../engine/params';
import { dateEn, monthOptions, yearOptions } from './_kit';
import { BUILD_TODAY } from '../today';
const [Y, M, D] = BUILD_TODAY.split('-').map(Number);
/** Breathing space : fin des 60 jours, fenêtre de la revue de mi-parcours, prochaine possibilité. */
export default (): MiniSpec => ({
  title: 'Breathing space dates',
  cta: 'Use the 60 days: check your options',
  exemple: 'Example for a breathing space starting today',
  inputs: [
    { id: 'day', label: 'Start day', def: D, max: 31, help: 'On the confirmation from the Insolvency Service.' },
    { id: 'month', label: 'Month', def: M, options: monthOptions() },
    { id: 'year', label: 'Year', def: Y, options: yearOptions(Y - 1, Y + 1) },
  ],
  run: (v) => {
    const s = isoOf(v.year, v.month, Math.min(31, Math.max(1, Math.round(v.day))));
    const b = breathingSpace(s);
    return {
      head: [`Protection ends after day ${P.breathing.standardDays}`, dateEn(b.end)],
      rows: [
        [`Midway review (day ${P.breathing.midwayFrom} to ${P.breathing.midwayTo})`, `${dateEn(b.midwayFrom)} to ${dateEn(b.midwayTo)}`],
        ['Next standard breathing space possible from', dateEn(b.nextAllowed)],
      ],
      note: 'Keep paying your mortgage, rent, council tax and bills that fall due during the breathing space: missing them can end it early.',
    };
  },
});
