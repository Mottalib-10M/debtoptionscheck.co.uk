import type { MiniSpec } from '../mini-types';
import { bailiffFees } from '../engine/debt';
import { P } from '../engine/params';
import { gbp, num, dateEn, ADVISER } from './_kit';
const LABEL: Record<string, string> = { compliance: 'Fee for the first letter', enforcement: 'Fee for a visit', enforcement2: 'Second visit fee (High Court)', sale: 'Sale fee' };
/** Frais d'huissier au barème du 1er mai 2026 (Table 1 ou Table 2 pour un bref de la High Court). */
export default (): MiniSpec => ({
  title: `Bailiff fees calculator (rules from ${dateEn(P.tcg.effectiveFrom)})`,
  cta: 'Can they take my wages instead?',
  exemple: 'Example for £2,500 of council tax, letter received',
  ensuite: { texte: 'Call a free debt adviser today: they can ask for a breathing space, which pauses bailiff action for 60 days.', lien: ADVISER },
  inputs: [
    { id: 'debt', label: 'Debt passed to the bailiffs', def: 2500, unit: '£', max: 10_000_000, help: 'The sum on the notice of enforcement, before their fees.' },
    { id: 'stage', label: 'What has happened so far', def: 0, help: 'Only a reminder, or a letter from a debt collection agency? Collectors are not bailiffs: there are no bailiff fees yet.', options: [{ value: '3', label: 'Only texts, calls or letters from the lender or a collector' }, { value: '0', label: 'A bailiff letter (notice of enforcement)' }, { value: '1', label: 'They have come to my home' }, { value: '2', label: 'They have taken goods to sell' }] },
    { id: 'hc', label: 'Who instructed them', def: 0, options: [{ value: '0', label: 'Council, magistrates or county court' }, { value: '1', label: 'High Court enforcement officer (writ)' }], avance: true },
  ],
  run: (v, touched) => {
    if (v.stage === 3) return { head: ['Bailiff fees they may add', gbp(0, 2)], rows: [['Why', 'Collectors and lenders are not bailiffs'], ['Before bailiffs', 'Council tax: a liability order. Cards, loans, energy: a court judgment (CCJ) first']], alert: 'Not bailiffs yet: reply, ask for a payment plan or call a free adviser. A free adviser can pause chasing and interest for 60 days.', go: ['Breathing space: pause chasing for 60 days →', '/en/breathing-space/'], ensuite: { texte: 'Reply to the lender or collector and ask for a payment plan, or talk to a free debt adviser.', lien: ADVISER } };
    const hc = v.hc === 1;
    const stage = v.stage === 0 ? 'compliance' : v.stage === 2 ? 'sale' : 'enforcement';
    const r = bailiffFees(v.debt, stage, hc);
    const th0 = hc ? P.tcg.highCourt.threshold : P.tcg.general.threshold;
    const rows: Array<[string, string]> = r.lines.map((l) => [LABEL[l.key], l.pct > 0 ? `${gbp(l.fixed, 2)} + ${gbp(l.pct, 2)} (7.5% of the debt above ${gbp(th0)})` : gbp(l.fixed, 2)]);
    rows.push(['Total to pay (debt + fees)', gbp(r.total, 2)]);
    const th = hc ? P.tcg.highCourt.threshold : P.tcg.general.threshold;
    const saisi = !!touched && Object.keys(touched).length > 0;
    return { head: ['Bailiff fees they may add', gbp(r.fees, 2)], rows, alert: !saisi ? undefined : stage === 'compliance' ? `Do not ignore it: call a free adviser today. You do not have to let them in. A visit would add ${gbp(hc ? P.tcg.highCourt.firstEnforcement : P.tcg.general.enforcement)} or more. Older, recently bereaved, ill, disabled, pregnant or with young children? Tell the bailiff firm and the creditor in writing.` : `Older, recently bereaved, ill, disabled, pregnant or with young children? Tell the bailiff firm in writing. A breathing space, arranged by a free adviser, pauses bailiffs for ${P.breathing.standardDays} days.`,
      go: ['Breathing space: pause bailiffs →', '/en/breathing-space/'], note: stage === 'compliance' ? `At the letter stage the fee is a flat ${gbp(P.tcg.general.compliance)}. Old letters may show ${gbp(P.tcg.before2026.compliance)}: the fee changed on ${dateEn(P.tcg.effectiveFrom)}.` : `The 7.5% applies only to the part of the debt above ${gbp(th)}${hc ? ' (High Court table)' : ''}. Old letters may still show ${gbp(P.tcg.before2026.compliance)} and ${gbp(P.tcg.before2026.enforcement)}: the fees changed on ${dateEn(P.tcg.effectiveFrom)}.` };
  },
});
