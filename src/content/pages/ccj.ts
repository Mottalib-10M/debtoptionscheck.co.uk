import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'ccj',
  group: 'action',
  order: 1,
  tool: 'ccj',
  related: ['bailiffs', 'attachment-of-earnings', 'charging-order', 'statute-barred-debt'],
  sources: ['ccjGuide', 'interestOrder1991', 'rate1993', 'stepChange', 'nationalDebtline', 'moneyHelper'],
  en: {
    slug: 'ccj',
    nav: 'Court judgment (CCJ)',
    card: 'The date to pay to have it removed, six years on the register, 8% interest.',
    title: 'CCJ 2026: one-month deadline, 6 years, judgment interest',
    description: 'CCJ calculator: the last day to pay in full and have the judgment removed, the date it leaves the register after 6 years, and whether 8% interest runs.',
    h1: 'CCJ: removal date, register and interest',
    intro: 'Got a CCJ? Enter the amount and the date on your judgment. You see the last day to pay in full and have it removed, the date it leaves the register and any interest.',
    resume: (h) => { const C = h.P.ccj; const i = h.M.ccjInterest(6200, '2026-01-10', '2027-01-10'); return `A county court judgment (CCJ) is a court order to pay a debt, made in England and Wales when a creditor sues and you do not pay or defend the claim. If you pay the full amount within one month of the judgment date, you can ask the court to remove it from the Register of Judgments, Orders and Fines, and it will not affect your credit file. After that, paying in full only marks it satisfied: it stays on the register for ${C.registerYears} years from the judgment date. A certificate of cancellation or satisfaction costs ${h.gbp(C.certificateFee)}. Interest at 8% a year runs only on judgments of ${h.gbp(C.interestMin)} or more, and never on debts under a regulated consumer credit agreement such as most loans and cards. <!--ex-->On a ${h.gbp(6200)} judgment that qualifies, that is ${h.gbp(i.yearly)} a year.<!--/ex--> If you cannot pay in one go, you can ask the court to let you pay by instalments with form N245.`; },
    faqs: (h) => [
      { q: 'How do I get a CCJ removed?', a: 'Pay the full amount within one month of the judgment date, then send the court proof of payment and the fee to have it cancelled. You can also apply to set it aside if you never received the claim, for example because it went to an old address, or if you have a real defence. A set-aside application has its own court fee.' },
      { q: 'Can bailiffs come after a CCJ?', a: `If you do not pay as ordered, the creditor can ask for a warrant of control (county court bailiffs) or transfer the judgment to the High Court for enforcement if it is ${h.gbp(h.P.ccj.highCourtTransferMin)} or more (not for regulated consumer credit debts). Other options are an attachment of earnings order or a charging order on your home. Keeping to the instalments set by the court prevents all of these.` },
      { q: 'Does a CCJ affect my partner?', a: `Only if the debt is joint. A CCJ is against the person named on it, and it does not appear on your partner's credit file. If you are linked financially, for example through a joint account or mortgage, lenders may look at both files. Interest of 8% applies only to judgments from ${h.gbp(h.P.ccj.interestMin)}.` },
    ],
    body: (h) => { const C = h.P.ccj; const t = h.M.ccjTimeline('2026-11-10'); return `<h2>CCJ key dates for a judgment of ${h.date('2026-11-10')}</h2>
${h.table(['What', 'Date'], [['Pay in full by (removed from the register)', h.date(t.payInFullBy)], [`Leaves the register (${C.registerYears} years)`, h.date(t.registerUntil)]], undefined, ['l', 'r'])}
<h2>When interest runs</h2>
${h.table(['Judgment', 'Interest'], [
  [`Under ${h.gbp(C.interestMin)}`, 'None'],
  [`${h.gbp(C.interestMin)} or more, regulated loan, card, overdraft or buy now pay later`, 'None (consumer credit)'],
  [`${h.gbp(C.interestMin)} or more, other debt (e.g. unpaid invoice, rent)`, '8% a year from the judgment'],
  ['Any judgment paid by instalments that are kept up', 'None on instalments not yet due'],
], 'County Courts (Interest on Judgment Debts) Order 1991', ['l', 'l'])}
<p>The creditor may also have claimed contractual interest up to the judgment; that is already in the judgment amount.</p>
<h2>If you cannot pay</h2>
<p>Ask the court to vary the payments with form N245, with a budget showing what you can afford. A judge decides. While you keep to the order, the creditor cannot send ${h.a('bailiffs', 'bailiffs')}. If the debt is old, check whether the claim was made after it became ${h.a('statute-barred-debt', 'statute barred')}.</p>
<p>If bailiffs are sent, see what they can legally charge with the ${h.a('bailiffs', 'bailiff fees calculator')}.</p>
${h.help('A court claim has a 14-day deadline to respond. Advisers can help you fill in the admission or defence form.')}
<p>Sources: ${h.src('ccjGuide')}; ${h.src('interestOrder1991')}; ${h.src('rate1993')}.</p>`; },
  },
});
