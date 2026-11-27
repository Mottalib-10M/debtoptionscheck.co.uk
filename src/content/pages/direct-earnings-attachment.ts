import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'direct-earnings-attachment',
  group: 'action',
  order: 3,
  tool: 'direct-earnings-attachment',
  related: ['attachment-of-earnings', 'council-tax-arrears', 'breathing-space', 'debt-relief-order'],
  sources: ['deaGuide', 'stepChange', 'nationalDebtline', 'moneyHelper'],
  defaults: {},
  en: {
    slug: 'direct-earnings-attachment',
    nav: 'Benefits office taking money from wages',
    card: 'What DWP can take from your pay, at the standard or higher rate.',
    title: 'Direct earnings attachment 2026: DEA rates table, calculator',
    description: 'Direct earnings attachment calculator: what DWP can take from your net pay at the standard or higher rate, from the 2026 tables, with the 60% pay floor.',
    h1: 'Direct earnings attachment: what DWP can take',
    intro: 'A direct earnings attachment is something only DWP can do, for benefit overpayments, from wages (not pensions). Lenders cannot. Enter your pay and the rate. You see the deduction, the employer charge and what you keep, using the official tables.',
    resume: (h) => { const r = h.M.deaDeduction(1800); return `A direct earnings attachment (DEA) lets the Department for Work and Pensions take money straight from your wages, without going to court, to recover a benefit overpayment or a Social Fund loan once you are no longer on benefits. Your employer applies a percentage of your net earnings, meaning pay after income tax, National Insurance and pension contributions, from Table A (standard rate) or Table B (higher rate) of the DWP employer guide. <!--ex-->With ${h.gbp(1800)} net a month at the standard rate, ${h.pct(r.pct / 100, 0)} is taken: ${h.gbp(r.deduction)}.<!--/ex--> The higher rate, roughly double, is used when DWP decides you can afford more. Total deductions, including any court or council attachment orders, may not leave you with less than ${h.pct(h.P.dea.protectedShare, 0)} of your net pay. The employer can also take ${h.gbp(h.P.dea.adminFee)} each pay day for its costs. If the deduction causes hardship, you can ask DWP Debt Management to lower it.`; },
    faqs: () => [
      { q: 'Can I stop a direct earnings attachment?', a: 'You can offer DWP Debt Management a voluntary repayment plan instead: if they accept and you keep to it, the DEA is not needed. If you think the overpayment is wrong, ask for a mandatory reconsideration of the overpayment decision. A breathing space pauses a DEA while it lasts.' },
      { q: 'Is a DEA the same as an attachment of earnings order?', a: 'No. A DEA is made by DWP without a court and uses DWP tables. An attachment of earnings order is made by a county court after a CCJ, with its own protected earnings rate, or by a council for council tax, with yet another table. Some websites mix the tables up.' },
      { q: 'Will my employer know why money is being taken?', a: 'Your employer receives a notice from DWP saying a deduction is needed to repay a debt, and the rate to apply. It does not include details of your benefits. Employers must keep it confidential and cannot treat you unfairly because of it.' },
    ],
    body: (h) => { const A = h.P.dea.standard; const B = h.P.dea.higher; const lo = (i: number, t: typeof A) => (i === 0 ? h.gbp(0) : h.gbp(t[i - 1].upToMonthly! + 0.01, 2)); const rows = A.map((b, i) => [b.upToMonthly === null ? `Over ${h.gbp(A[i - 1].upToMonthly!)}` : `${lo(i, A)} to ${h.gbp(b.upToMonthly)}`, `${b.pct}%`, `${B[i].pct}%`]); return `<h2>Direct earnings attachment rates, monthly pay</h2>
${h.table(['Net earnings a month', 'Standard (Table A)', 'Higher (Table B)'], rows, 'DWP Direct Earnings Attachment tables', ['l', 'r', 'r'])}
<p>The percentage applies to all of your net pay, not only to the part in the band. Weekly-paid workers use the weekly columns of the same tables, which the calculator above applies when you choose weekly.</p>
<h2>Worked example</h2>
<p>${h.gbp(2000)} net a month falls in the ${h.gbp(1615.01, 2)} to ${h.gbp(2240)} band: ${h.pct(h.M.deaDeduction(2000).pct / 100, 0)} at the standard rate is ${h.gbp(h.M.deaDeduction(2000).deduction)}, and ${h.pct(h.M.deaDeduction(2000, 'monthly', 'higher').pct / 100, 0)} at the higher rate is ${h.gbp(h.M.deaDeduction(2000, 'monthly', 'higher').deduction)}. With the ${h.gbp(h.P.dea.adminFee)} charge, you keep ${h.gbp(h.M.deaDeduction(2000).left)} at the standard rate.</p>
<h2>Other deductions from pay</h2>
<p>Councils can take council tax arrears with their own table, and courts can make an ${h.a('attachment-of-earnings', 'attachment of earnings order')} after a CCJ. Together with a DEA, they cannot take you below ${h.pct(h.P.dea.protectedShare, 0)} of your net pay.</p>
${h.help('If you were overpaid through no fault of your own and repaying causes hardship, DWP can reduce the rate or, rarely, waive the debt.')}
<p>Source: ${h.src('deaGuide')}.</p>`; },
  },
});
