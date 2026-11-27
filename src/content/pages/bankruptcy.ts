import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'bankruptcy',
  group: 'solutions',
  order: 4,
  tool: 'bankruptcy',
  related: ['debt-relief-order', 'iva', 'debt-write-off', 'charging-order'],
  sources: ['bankruptcy', 'stepChange', 'nationalDebtline', 'moneyHelper'],
  en: {
    slug: 'bankruptcy',
    nav: 'Bankruptcy',
    card: 'The fee, income payments for up to three years and the risk to your home.',
    title: 'Bankruptcy calculator 2026: fee, income payments, home',
    description: 'Bankruptcy calculator for England and Wales: the application fee, income payments for up to 3 years, release after 12 months and the risk to your home.',
    h1: 'Bankruptcy: what it would cost you',
    intro: (h) => `This bankruptcy calculator starts from the fee of ${h.gbp(h.P.bankruptcy.fee)}. Add what you have spare each month and, if you own, your home's value: you see the income payments and whether your home is at risk.`,
    resume: (h) => { const B = h.P.bankruptcy; return `Bankruptcy is a legal process for people in England and Wales who cannot pay their debts. You apply online to the Insolvency Service for a fee of ${h.gbp(B.fee)}, which can be paid in instalments; a creditor owed at least ${h.gbp(B.creditorPetitionMin)} can also ask the court to make you bankrupt. An official receiver takes control of your assets. Items of value can be sold, but you keep basic household goods and things you need for work. If you have spare income, you may have to pay it for up to ${B.ipaMaxMonths} months under an income payments agreement. You are normally released from most debts after ${B.dischargeMonths} months. If you own a home with equity of more than ${h.gbp(B.homeEquityThreshold)}, the trustee can sell your share, or a partner or relative can buy it. While bankrupt, you must tell lenders before borrowing more than ${h.gbp(B.creditDisclosure)}, and the record stays on your credit file for ${B.creditFileYears} years.`; },
    faqs: (h) => [
      { q: 'Can I pay the bankruptcy fee in instalments?', a: `Yes. You can pay the ${h.gbp(h.P.bankruptcy.fee)} online in instalments, and the application is only submitted once it is paid in full. There is no fee reduction for low income, which is one reason a debt relief order, which is free, is often a better fit for people with very little.` },
      { q: 'Will I lose my job if I go bankrupt?', a: 'Most jobs are not affected. Some roles have restrictions: solicitors, accountants, some financial services jobs, the police and company directors (you cannot be a director without court permission while bankrupt). Check your contract and any professional body rules before applying.' },
      { q: 'What debts are not cleared by bankruptcy?', a: 'Court fines, student loans, child maintenance, debts from fraud and some personal injury compensation stay. Secured lenders can still repossess the property the loan is secured on. Most other debts, including cards, loans, overdrafts, council tax and benefit overpayments not caused by fraud, are released.' },
      { q: 'Is bankruptcy different in Scotland and Northern Ireland?', a: 'Yes. Scotland has sequestration, run by the Accountant in Bankruptcy, with its own fees and rules. Northern Ireland has bankruptcy through the High Court, with a different cost. The calculator on this page applies the rules for England and Wales.' },
    ],
    body: (h) => { const B = h.P.bankruptcy; return `<h2>Bankruptcy step by step</h2>
${h.table(['Stage', 'What happens', 'When'], [
  ['Application', `Online, fee ${h.gbp(B.fee)}`, 'Decision by an adjudicator, usually within a few weeks'],
  ['Official receiver', 'Interview, list of assets and income', 'Soon after the order'],
  ['Income payments', 'Spare income paid to the trustee', `Up to ${B.ipaMaxMonths} months`],
  ['Discharge', 'Released from most debts', `Usually after ${B.dischargeMonths} months`],
  ['Home', 'Trustee deals with your share', `Within ${B.homeReturnYears} years, or it returns to you`],
  ['Credit file', 'Bankruptcy shown', `${B.creditFileYears} years`],
], 'Bankruptcy in England and Wales', ['l', 'l', 'l'])}
<h2>Bankruptcy or a debt relief order?</h2>
<p>If your debts are under ${h.gbp(h.P.dro.maxDebt)}, your surplus under ${h.gbp(h.P.dro.maxSurplusMonthly)} and you own little, a ${h.a('debt-relief-order', 'debt relief order')} has the same effect at no fee. Bankruptcy fits people who are over those limits but cannot repay, or whose creditors already petition.</p>
<p><a data-lien-outil href="/en/debt-relief-order/" class="font-semibold text-accent-700 underline">Check if a debt relief order fits you instead (your figures carry over) →</a></p>
<h2>Your home</h2>
<p>Equity is the value minus the mortgage and other secured loans. If your share is worth more than ${h.gbp(B.homeEquityThreshold)}, the trustee can force a sale, but usually first offers it to a partner or family member. If the trustee does nothing within ${B.homeReturnYears} years, your share normally comes back to you.</p>
${h.help('Bankruptcy is hard to undo. A free adviser checks first whether a DRO, an IVA or a breathing space would work.')}
<p>Source: ${h.src('bankruptcy')}.</p>`; },
  },
});
