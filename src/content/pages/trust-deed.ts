import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'trust-deed',
  group: 'solutions',
  order: 5,
  tool: 'trust-deed',
  related: ['iva', 'debt-write-off', 'statute-barred-debt', 'debt-management-plan'],
  sources: ['ptdRegs', 'aibPtd', 'stepChange', 'nationalDebtline', 'moneyHelper'],
  en: {
    slug: 'trust-deed',
    nav: 'Trust deed (Scotland)',
    card: 'Scotland: what you pay in over 48 months and the part written off.',
    title: 'Trust deed calculator 2026: Scotland, 48 months, write-off',
    description: 'Protected trust deed calculator for Scotland: the minimum debt, 48 months of contributions, what creditors receive and what is written off at the end.',
    h1: 'Protected trust deed calculator (Scotland)',
    intro: (h) => `A trust deed is the Scottish counterpart of an IVA. Enter your debts and monthly contribution to see what is paid in over ${h.P.trustDeed.paymentMonths} months and what is left to write off.`,
    resume: (h) => { const T = h.P.trustDeed; const e = h.M.trustDeedEstimate(18000, 180, 0); return `A protected trust deed is a formal debt solution in Scotland. You sign over your spare income, and sometimes assets, to a trustee, who must be an insolvency practitioner. Since the Protected Trust Deeds (Scotland) Regulations 2013, you need debts of at least ${h.gbp(T.minDebt)} and you normally pay contributions for ${T.paymentMonths} months. When the deed ends, the debts it covers are written off. <!--ex-->With ${h.gbp(18000)} of debts and ${h.gbp(180)} a month, ${h.gbp(e.paidIn)} is paid in; the trustee's fees and outlays come out of that before creditors are paid.<!--/ex--> The deed becomes protected unless enough creditors object after the notice is published, and once protected, creditors cannot take further action or make you bankrupt. If you own a home, the trustee will look at your equity and may ask you to release it. The contribution is set with the Common Financial Tool, the standard budget used across Scotland, so you can check it with any free adviser.`; },
    faqs: () => [
      { q: 'What is the difference between a trust deed and an IVA?', a: 'Both are agreements to pay what you can for a set time and have the rest written off, run by an insolvency practitioner. A trust deed exists only in Scotland, normally lasts four years and becomes protected unless enough creditors object. An IVA applies in England, Wales and Northern Ireland, usually lasts five years and needs creditors to vote in favour.' },
      { q: 'Is there a cheaper option than a trust deed in Scotland?', a: 'With very low income and few assets, the Minimal Asset Process (a form of bankruptcy) may fit, and the Debt Arrangement Scheme lets you repay in full with interest frozen and legal protection. Free advisers in Scotland, such as Money Advice Scotland members, compare them at no cost.' },
      { q: 'Can my trust deed fail?', a: 'Yes, if you stop paying or do not cooperate with the trustee. The trustee can then ask for your sequestration (Scottish bankruptcy). If your income falls, tell the trustee straight away: contributions can often be reduced rather than the deed ending.' },
    ],
    body: (h) => { const T = h.P.trustDeed; const rows = [100, 200, 350].map((m) => { const r = h.M.trustDeedEstimate(20000, m, 0); return [h.gbp(m), h.gbp(r.paidIn), h.gbp(r.writtenOff)]; }); return `<h2>Trust deed calculator: contributions over ${T.paymentMonths} months</h2>
<p>For ${h.gbp(20000)} of debts, before the trustee's fees. Ask the trustee for a written estimate of fees and outlays: they reduce what creditors receive, not what you pay.</p>
${h.table(['Monthly contribution', 'Paid in', 'Written off before fees'], rows, `${h.gbp(20000)} of debts over ${T.paymentMonths} months`, ['l', 'r', 'r'])}
<h2>Conditions</h2>
<ul><li>Debts of at least ${h.gbp(T.minDebt)}.</li><li>Living in Scotland, or with your main interests there.</li><li>A trustee who is a qualified insolvency practitioner.</li><li>A contribution based on the Common Financial Tool.</li></ul>
<p>Scotland also has different time limits: an unpaid debt is normally extinguished after five years without payment or acknowledgment (${h.a('statute-barred-debt', 'statute barred debt')}).</p>
${h.help('In Scotland, free advice is also available through Money Advice Scotland members and local Citizens Advice Bureaux.')}
<p>Sources: ${h.src('ptdRegs')}; ${h.src('aibPtd')}.</p>`; },
  },
});
