import type { MiniSpec } from '../mini-types';
import { chargingOrder, ccjInterest } from '../engine/debt';
import { P } from '../engine/params';
import { gbp, yesNo } from './_kit';
/** Charging order : seuil de vente forcée (1 000 £ pour le crédit réglementé) et intérêt qui court sur la charge. */
export default (): MiniSpec => ({
  title: 'Charging order check',
  cta: 'CCJ dates and interest',
  exemple: 'Example for a £7,500 card debt judgment secured on a home',
  inputs: [
    { id: 'debt', label: 'Judgment debt still owed', def: 7500, unit: '£', max: 10_000_000 },
    { id: 'cca', label: 'Card, loan or overdraft debt?', def: 1, options: yesNo() },
    { id: 'years', label: 'Years until the home is sold anyway', def: 8, max: 60, avance: true, help: 'The charge is usually paid when you sell or remortgage.' },
  ],
  run: (v) => {
    const r = chargingOrder(v.debt, v.cca === 1);
    const i = ccjInterest(v.debt, '2000-01-01', '2000-01-01', { consumerCredit: v.cca === 1 });
    const extra = i.applies ? i.yearly * Math.max(0, v.years) : 0;
    return {
      head: ['Can they force a sale?', r.saleBarred ? `No: under ${gbp(r.min)}` : 'They can ask the court'],
      rows: [
        ['Judgment interest on the charge', i.applies ? `${gbp(i.yearly)} a year (8%)` : i.reason === 'cca' ? 'None (regulated credit)' : `None (under ${gbp(P.ccj.interestMin)})`],
        ['Owed when the home is sold', gbp(v.debt + extra)],
      ],
      verdict: true,
      note: 'The court weighs your family and home before ordering a sale: it is rare and never automatic.',
    };
  },
});
