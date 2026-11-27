import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'iva',
  group: 'solutions',
  order: 2,
  tool: 'iva',
  related: ['debt-management-plan', 'debt-relief-order', 'bankruptcy', 'debt-write-off'],
  sources: ['ivaCa', 'ivaProtocol', 'stepChange', 'nationalDebtline', 'moneyHelper'],
  en: {
    slug: 'iva',
    nav: 'IVA (5-year deal with lenders)',
    card: 'What you pay in over five years, the fees and the part written off.',
    title: 'IVA calculator 2026: payments, fees and debt written off',
    description: 'IVA calculator: what you pay over 5 years, the practitioner fees taken from it, what creditors get and the debt written off. Home equity rule included.',
    h1: 'IVA calculator: what you pay and what is written off',
    intro: 'With this IVA calculator, enter your debts and the monthly payment you can afford. You see the total paid in, the fees, what creditors receive and the part written off, without giving a phone number.',
    resume: (h) => { const I = h.P.iva; const e = h.M.ivaEstimate({ debt: 22000, monthly: 220 }); return `An individual voluntary arrangement (IVA) is a legal agreement with your creditors, set up by an insolvency practitioner, in England, Wales and Northern Ireland. You usually pay one monthly amount for ${I.standardMonths} months; at the end, what is left of the debts included is written off. The practitioner's fees come out of your payments: Citizens Advice puts them at around ${h.gbp(I.averageFees)} on average. <!--ex-->With ${h.gbp(22000)} of debts and ${h.gbp(220)} a month, you pay in ${h.gbp(e.paidIn)}, about ${h.gbp(e.fees)} goes in fees, creditors receive ${h.gbp(e.toCreditors)} and ${h.gbp(e.writtenOff)} is written off.<!--/ex--> If you own a home, the practitioner looks at ${h.pct(I.equityShare, 0)} of its value minus the mortgage: above ${h.gbp(I.equityThreshold)} of equity, expect to remortgage or to pay for an extra ${I.equityExtraMonths} months. Creditors vote on the proposal and it stays on your credit file for six years.`; },
    faqs: (h) => [
      { q: 'How much do I need to pay each month for an IVA?', a: `There is no legal minimum, but Citizens Advice says creditors usually expect at least ${h.gbp(h.P.iva.typicalMinSurplus)} a month and debts above ${h.gbp(h.P.iva.typicalMinDebt)}. The payment is what is left after your reasonable living costs, worked out with a standard budget. If your income rises during the IVA, you may be asked to pay more.` },
      { q: 'Who gets paid first in an IVA?', a: 'The insolvency practitioner takes a fee for setting it up (the nominee fee) and a fee for running it (the supervisor fee) from your payments. The rest goes to creditors in proportion to what they are owed. Ask for the total fees in writing before you sign, and compare with a debt management plan, which free providers run at no cost.' },
      { q: 'What happens if I miss IVA payments?', a: 'A missed payment or two can usually be discussed: many IVAs allow a payment break or a reduced payment for a while. If the IVA fails, the debts not yet paid come back in full, minus what creditors already received, and creditors can take further action, including bankruptcy.' },
      { q: 'Does an IVA cover student loans or a mortgage?', a: 'No. Student loans, court fines, child maintenance and secured debts such as a mortgage or a car on hire purchase stay outside and must be paid as normal. An IVA covers unsecured debts: cards, loans, overdrafts, catalogues, buy now pay later, most arrears and money owed to friends or family, who are treated like any other creditor.' },
    ],
    body: (h) => { const I = h.P.iva; const rows = [12000, 20000, 35000, 60000].map((d) => { const r = h.M.ivaEstimate({ debt: d, monthly: 250 }); return [h.gbp(d), h.gbp(r.paidIn), h.gbp(r.fees), h.gbp(r.toCreditors), r.paysInFull ? 'Repaid in full' : r.paidIn > d ? `Not worth it: you pay ${h.gbp(r.paidIn)} in all to clear ${h.gbp(d)}` : h.gbp(r.writtenOff)]; }); return `<h2>The same payment, four levels of debt</h2>
<p>With ${h.gbp(250)} a month for ${I.standardMonths} months and fees of ${h.gbp(I.averageFees)}, here is what changes with the size of the debt. On small debts, an IVA can cost you more than the debt itself: below a certain level, the payment would repay everything and an IVA only adds fees.</p>
${h.table(['Debts', 'Paid in', 'Fees', 'To creditors', 'Written off'], rows, `${h.gbp(250)} a month for ${I.standardMonths} months, average fees`, ['l', 'r', 'r', 'r', 'r'])}
<h2>Your home in an IVA</h2>
<p>The equity counted is ${h.pct(I.equityShare, 0)} of your home's value minus what is secured on it. Citizens Advice gives the example of a ${h.gbp(200000)} home with a ${h.gbp(162000)} mortgage: ${h.gbp(170000)} minus ${h.gbp(162000)} leaves ${h.gbp(h.M.availableEquity(200000, 162000))}, under ${h.gbp(I.equityThreshold)}, so nothing more is asked. Above that, you are usually asked to try to remortgage in the last year, or to pay for ${I.equityExtraMonths} more months instead.</p>
<h2>Who an IVA suits</h2>
<p>An IVA makes sense with steady income, a payment creditors will accept and debts too large to repay in a reasonable time. With a small surplus and few assets, a ${h.a('debt-relief-order', 'debt relief order')} is free and quicker. With a payment that clears the debt within a few years, a ${h.a('debt-management-plan', 'debt management plan')} avoids fees and insolvency.</p>
${h.help('Many IVA firms advertise on search engines and pay for leads. A free adviser will tell you whether an IVA is right before anyone earns a fee from it.')}
<p>Sources: ${h.src('ivaCa')}; ${h.src('ivaProtocol')}.</p>`; },
  },
});
