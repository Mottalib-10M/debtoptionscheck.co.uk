import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'debt-management-plan',
  group: 'solutions',
  order: 3,
  tool: 'debt-management-plan',
  related: ['iva', 'debt-write-off', 'breathing-space', 'ccj'],
  sources: ['stepChange', 'nationalDebtline', 'moneyHelper', 'ivaCa'],
  en: {
    slug: 'debt-management-plan',
    nav: 'Debt management plan (DMP)',
    card: 'How many months to clear your debts at the payment you can afford.',
    title: 'Debt management plan 2026: how long to clear your debts',
    description: 'Debt management plan calculator: the months to clear your debts at your payment, with interest frozen or not, compared with an IVA on the same figures.',
    h1: 'Debt management plan: how long until you are debt-free?',
    intro: 'See how long a debt management plan takes: type your debts and the monthly payment. You see the date you would be clear, and what an IVA would do on the same payment.',
    resume: (h) => { const m = h.M.dmpMonths(14000, 250); return `A debt management plan (DMP) is an informal agreement to repay your non-priority debts at a rate you can afford. A provider collects one monthly payment and shares it between your creditors. Nothing is written off: you repay the whole debt, so the length depends only on the amount, the payment and whether creditors freeze interest. ${h.gbp(14000)} at ${h.gbp(250)} a month with interest frozen takes ${m} months, about ${Math.round(m / 12)} years. Free providers, such as StepChange or a debt charity found through MoneyHelper, charge no fee, so all of your payment reaches creditors. Because the plan is not legally binding, creditors can refuse it, keep adding interest or take court action, although most accept a reasonable offer. A DMP does not cover priority debts like rent, mortgage, council tax or energy arrears, which must be dealt with first. Your credit file shows the reduced payments while the plan runs.`; },
    faqs: () => [
      { q: 'Do creditors have to freeze interest on a debt management plan?', a: 'No. Most do when a free provider sets up the plan, and FCA rules require lenders to treat customers in difficulty fairly, but nothing forces them. If one keeps charging interest, the provider asks again, and you can complain to the lender and then to the Financial Ombudsman Service.' },
      { q: 'Can I pay off a DMP early?', a: 'Yes, at any time and without a penalty. If your income rises, you can increase the payment, or pay a lump sum. Some creditors also accept a reduced lump sum as full settlement, which can shorten the plan a lot.' },
      { q: 'Should I pay a company for a debt management plan?', a: 'There is no need. Free providers run the same plans and pass the whole payment to creditors. A fee-charging firm takes part of each payment, so the plan lasts longer. If you are already with one, you can move to a free provider.' },
    ],
    body: (h) => { const rows = [150, 250, 400, 600].map((p) => { const m = h.M.dmpMonths(14000, p); const m8 = h.M.dmpMonths(14000, p, 0.08); return [h.gbp(p), `${m} months`, Number.isFinite(m8) ? `${m8} months` : 'Never']; }); return `<h2>How long a debt management plan takes</h2>
<p>For ${h.gbp(14000)} of debts, the payment changes everything. If a creditor keeps charging interest, even at a modest rate, the plan stretches out.</p>
${h.table(['Monthly payment', 'Interest frozen', 'Interest at 8% a year'], rows, `${h.gbp(14000)} of debts`, ['l', 'r', 'r'])}
<h2>DMP or IVA?</h2>
<p>A DMP is flexible: you can stop it, change the payment or leave it when your situation improves. An ${h.a('iva', 'IVA')} binds all creditors and writes off the rest after five years, but has fees and counts as insolvency. If the plan would take more than about ten years, compare both. The checker on the ${h.a('home', 'home page')} shows them side by side.</p>
<h2>Debts that come first</h2>
<p>Before any plan, make sure rent or mortgage, council tax, energy, TV licence, court fines and child maintenance are paid or covered by an arrangement. These creditors have stronger powers: eviction, ${h.a('bailiffs', 'bailiffs')}, disconnection or, for some, prison. A provider builds them into your budget before working out the DMP payment.</p>
${h.help()}`; },
  },
});
