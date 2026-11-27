import type { MiniSpec } from '../mini-types';
import { ccjTimeline, ccjInterest, isoOf } from '../engine/debt';
import { P } from '../engine/params';
import { gbp, dateEn, monthOptions, yesNo, num, yearOptions, path } from './_kit';
import { BUILD_TODAY } from '../today';
const [Y, M] = BUILD_TODAY.split('-').map(Number);
/** CCJ : date limite pour la faire retirer, fin du registre, intérêt de 8 % quand il s'applique. */
export default (): MiniSpec => ({
  title: 'CCJ dates and interest',
  cta: 'If you cannot pay: breathing space (60 days of protection)',
  exemple: 'Example for a £6,200 card debt judgment dated the 10th of this month',
  ensuite: { texte: `Pay in full within one month of the judgment to have it removed; afterwards, ask the court for a certificate (${gbp(P.ccj.certificateFee)}).`, lien: ['County court judgments (GOV.UK) →', P.sources.ccjGuide.url] },
  lignesLibres: 'Dates and judgment interest: the register date comes first.',
  inputs: [
    { id: 'amount', label: 'Amount of the judgment', def: 6200, unit: '£', max: 10_000_000 },
    { id: 'day', label: 'Day of the judgment', def: 10, max: 31, help: 'On the court letter (it may say N30 at the top). Only a claim form so far? There is no judgment yet: reply within 14 days.' },
    { id: 'month', label: 'Month', def: M, options: monthOptions() },
    { id: 'year', label: 'Year', def: Y, options: yearOptions(Y - 7, Y) },
    { id: 'cca', label: 'Is it for a card, loan, overdraft or buy now pay later?', def: 1, options: yesNo(), help: 'If yes, no 8% judgment interest is added.' },
    { id: 'inst', label: 'Judgment says pay by instalments?', def: 0, options: yesNo(), avance: true },
  ],
  run: (v) => {
    const j = isoOf(v.year, v.month, Math.min(31, Math.max(1, Math.round(v.day))));
    const t = ccjTimeline(j);
    const i = ccjInterest(v.amount, j, BUILD_TODAY, { consumerCredit: v.cca === 1, instalments: v.inst === 1 });
    const rows: Array<[string, string]> = [
      ['Stays on the register until', dateEn(t.registerUntil)],
      ['Interest', i.applies ? `${gbp(i.daily, 2)} a day (8% a year)` : i.reason === 'under' ? `None: under ${gbp(P.ccj.interestMin)}` : i.reason === 'cca' ? 'None: card, loan, overdraft or buy now pay later debt' : 'None while instalments are paid'],
    ];
    if (i.applies && i.days > 0) rows.push([`Interest so far (${num(i.days)} days)`, gbp(i.toDate)]);
    const past = BUILD_TODAY > t.payInFullBy;
    return { head: [past ? 'Paid in full now: marked satisfied' : 'Pay in full by this date to have it removed', past ? 'Stays 6 years' : dateEn(t.payInFullBy)], rows, go: ['If you cannot pay: breathing space and free advice →', path('breathing-space')], note: `Proof you paid (certificate of satisfaction): ${gbp(P.ccj.certificateFee)} from the court.` };
  },
});
