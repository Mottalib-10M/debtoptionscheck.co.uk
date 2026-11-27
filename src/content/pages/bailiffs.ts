import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'bailiffs',
  group: 'action',
  order: 2,
  tool: 'bailiffs',
  related: ['council-tax-arrears', 'ccj', 'breathing-space', 'attachment-of-earnings'],
  sources: ['tcg', 'stepChange', 'nationalDebtline', 'moneyHelper'],
  en: {
    slug: 'bailiffs',
    nav: 'Bailiff fees',
    card: 'The fees bailiffs can add at each stage, on the scale in force since May 2026.',
    title: 'Bailiff fees 2026: calculator on the 1 May 2026 scale',
    description: 'Bailiff fees calculator for England and Wales: compliance, enforcement and sale fees on the scale in force from 1 May 2026, plus 7.5% above the threshold.',
    h1: 'Bailiff fees: what they can add to your debt',
    intro: 'Bailiffs (enforcement agents) can only charge the fees set in law. Enter the debt and the stage reached to see the legal maximum, and check the figure on your letter.',
    resume: (h) => { const G = h.P.tcg.general; const O = h.P.tcg.before2026; const e = h.M.bailiffFees(2500, 'enforcement'); return `In England and Wales, bailiff fees are fixed by the Taking Control of Goods (Fees) Regulations 2014. A new scale applies from ${h.date(h.P.tcg.effectiveFrom)}. For council tax, parking, magistrates' court fines and county court warrants, the compliance stage, when you get the notice of enforcement, costs ${h.gbp(G.compliance)}. If you do not pay or agree a plan, the enforcement stage, when an agent visits, adds ${h.gbp(G.enforcement)}, plus ${h.pct(G.pctEnforcement)} of the part of the debt above ${h.gbp(G.threshold)}. The sale stage adds ${h.gbp(G.sale)} and the same percentage again. <!--ex-->On a ${h.gbp(2500)} council tax debt at the visit stage, the fees come to ${h.gbp(e.fees)}.<!--/ex--> The previous scale (${h.gbp(O.compliance)}, ${h.gbp(O.enforcement)} and ${h.pct(O.pct)} above ${h.gbp(O.threshold)}) still appears on many websites and some letters. High Court enforcement officers use a separate table. No other fee can be added for the same debt.`; },
    faqs: (h) => [
      { q: 'Do I have to let bailiffs in?', a: 'For most debts, no: on a first visit an enforcement agent can only enter peacefully, through an unlocked door. Do not let them in if you can avoid it, and talk through the door or by phone. Different rules apply for criminal fines, some tax debts and goods already listed in a controlled goods agreement. Lock doors and keep vehicles out of reach.' },
      { q: 'Can I stop the bailiff fees going up?', a: `Yes, by paying or agreeing a payment plan before the visit. At the compliance stage the fee is only ${h.gbp(h.P.tcg.general.compliance)}, and you have ${h.P.tcg.noticeClearDays} clear days after the notice of enforcement. Ask the creditor (for example the council) to take the debt back from the bailiffs if you are vulnerable, ill, or on a low income.` },
      { q: 'What if a bailiff charged more than the legal fees?', a: 'Ask for a breakdown in writing and compare it with the scale. Complain to the enforcement company, then to the creditor that instructed them. You can also apply to the county court for a detailed assessment of fees. Advisers can help you write the complaint.' },
    ],
    body: (h) => { const G = h.P.tcg.general; const H = h.P.tcg.highCourt; const rows = [800, 1900, 3000, 6000].map((d) => [h.gbp(d), h.gbp(h.M.bailiffFees(d, 'compliance').fees), h.gbp(h.M.bailiffFees(d, 'enforcement').fees, 2), h.gbp(h.M.bailiffFees(d, 'sale').fees, 2)]); return `<h2>Fees by stage, from ${h.date(h.P.tcg.effectiveFrom)}</h2>
${h.table(['Stage', 'Council, magistrates, county court', 'High Court (writ)'], [
  ['First letter (compliance stage)', h.gbp(G.compliance), h.gbp(H.compliance)],
  ['First visit (enforcement stage)', `${h.gbp(G.enforcement)} + ${h.pct(G.pctEnforcement)} above ${h.gbp(G.threshold)}`, `${h.gbp(H.firstEnforcement)} + ${h.pct(H.pctFirst)} above ${h.gbp(H.threshold)}`],
  ['Enforcement (2nd visit)', 'None', h.gbp(H.secondEnforcement)],
  ['Sale or disposal', `${h.gbp(G.sale)} + ${h.pct(G.pctSale)} above ${h.gbp(G.threshold)}`, `${h.gbp(H.sale)} + ${h.pct(H.pctSale)} above ${h.gbp(H.threshold)}`],
], 'Taking Control of Goods (Fees) Regulations 2014, Tables 1 and 2', ['l', 'l', 'l'])}
<h2>Total fees for some common debts</h2>
${h.table(['Debt', 'Letter only', 'Total fees after a visit', 'Total fees after sale'], rows, 'Council, magistrates or county court enforcement', ['l', 'r', 'r', 'r'])}
<p>The percentage applies only to the part above the threshold: on ${h.gbp(3000)}, it is ${h.pct(G.pctEnforcement)} of ${h.gbp(3000 - G.threshold)}.</p>
<h2>Who can be protected</h2>
<p>If you are disabled, seriously ill, elderly, pregnant, recently bereaved or have young children, tell the bailiff company and the creditor in writing. National standards require them to take this into account, and many councils pause or recall the debt. A ${h.a('breathing-space', 'breathing space')} also stops enforcement for ${h.P.breathing.standardDays} days.</p>
${h.help('Contact an adviser as soon as you get a notice of enforcement: a plan agreed at that stage avoids the larger fees.')}
<p>Source: ${h.src('tcg')}.</p>`; },
  },
});
