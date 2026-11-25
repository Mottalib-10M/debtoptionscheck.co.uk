import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'debt-write-off',
  group: 'solutions',
  order: 6,
  tool: 'debt-write-off',
  related: ['debt-relief-order', 'iva', 'bankruptcy', 'trust-deed'],
  sources: ['droGuide', 'ivaCa', 'bankruptcy', 'ptdRegs', 'stepChange', 'nationalDebtline', 'moneyHelper'],
  en: {
    slug: 'debt-write-off',
    nav: 'Debt write-off',
    card: 'How much a DRO, an IVA, bankruptcy or a trust deed would write off.',
    title: 'Debt write off 2026: how much each solution clears',
    description: 'Debt write off calculator: how much a DRO, an IVA, bankruptcy or a Scottish trust deed would clear on your figures, and what each one would cost you now.',
    h1: 'Debt write-off: how much could be cleared?',
    intro: 'Adverts promise to write off up to 80% of your debt. Enter your debts and what you have spare each month to see what each legal route would actually clear.',
    resume: (h) => { const D = h.P.dro; const iva = h.M.ivaEstimate({ debt: 16000, monthly: 60 }); return `There is no single government scheme that writes off debt. Adverts that say so describe the formal insolvency solutions set in law, and each one clears a different share. A debt relief order writes off all the debts it covers after ${D.lengthMonths} months, but only up to ${h.gbp(D.maxDebt)} of debt and with almost no spare income or assets. Bankruptcy clears most debts after ${h.P.bankruptcy.dischargeMonths} months, in return for your assets and up to ${h.P.bankruptcy.ipaMaxMonths} years of income payments. An IVA writes off what is left after ${h.P.iva.standardMonths / 12} years of payments: with ${h.gbp(16000)} of debts and ${h.gbp(60)} a month, about ${h.gbp(iva.writtenOff)} after average fees, although creditors rarely accept such a small payment. In Scotland, a protected trust deed does the same over ${h.P.trustDeed.paymentMonths} months. A debt management plan writes nothing off. Each written-off debt leaves a mark on your credit file for six years.`; },
    faqs: () => [
      { q: 'Is the government debt write-off scheme real?', a: 'Not as a single scheme. The phrase is used in adverts for IVAs, which are a legal process, but not a government grant. The real government-backed routes are debt relief orders, bankruptcy, IVAs and, in Scotland, trust deeds and the Minimal Asset Process. Free advisers can set up any of them without a sales commission.' },
      { q: 'Can I ask a creditor to write off a debt?', a: 'Yes. If your situation will not improve, for example because of serious illness or a fixed low income, a creditor may agree to write a debt off or accept a smaller lump sum. Advisers write these requests with medical or income evidence. Get any agreement in writing before paying.' },
      { q: 'Does writing off debt affect my credit score?', a: 'Yes. A DRO, bankruptcy, IVA or trust deed stays on your credit file for six years, and a partial settlement is marked as such. After that it drops off. Many people find their score improves sooner than they feared, because the missed payments stop.' },
    ],
    body: (h) => { const rows = [8000, 16000, 30000, 60000].map((d) => { const dro = h.M.droCheck({ debts: d, surplus: 50, assets: 0, vehicle: 0 }); const iva = h.M.ivaEstimate({ debt: d, monthly: 150 }); return [h.gbp(d), dro.eligible ? h.gbp(d) : 'Over the limit', iva.paysInFull ? 'Nothing' : h.gbp(iva.writtenOff)]; }); return `<h2>Debt write off: compare the routes</h2>
${h.table(['Route', 'Clears', 'Cost', 'Length'], [
  [h.a('debt-relief-order', 'Debt relief order'), 'All included debts', 'No fee', `${h.P.dro.lengthMonths} months`],
  [h.a('bankruptcy', 'Bankruptcy'), 'Most debts', `${h.gbp(h.P.bankruptcy.fee)} + assets + income payments`, `${h.P.bankruptcy.dischargeMonths} months`],
  [h.a('iva', 'IVA'), 'What is left at the end', 'Fees from your payments', `${h.P.iva.standardMonths} months`],
  [h.a('trust-deed', 'Trust deed (Scotland)'), 'What is left at the end', 'Fees from your contributions', `${h.P.trustDeed.paymentMonths} months`],
  [h.a('debt-management-plan', 'Debt management plan'), 'Nothing', 'Free with a charity', 'Until repaid'],
], 'Debt solutions compared', ['l', 'l', 'l', 'r'])}
<h2>Examples</h2>
<p>Two budgets: ${h.gbp(50)} spare a month (DRO test) and ${h.gbp(150)} a month (IVA, average fees).</p>
${h.table(['Debts', `DRO with ${h.gbp(50)} spare`, `IVA at ${h.gbp(150)} a month`], rows, undefined, ['l', 'r', 'r'])}
<h2>Read adverts carefully</h2>
<p>“Write off up to 80%” is a maximum, not a promise. Firms that run IVAs earn their fee from your payments and some pay comparison sites for your details. The Insolvency Service and the FCA have both warned about misleading debt adverts. None of this is needed: free advisers set up the same solutions.</p>
${h.help()}`; },
  },
});
