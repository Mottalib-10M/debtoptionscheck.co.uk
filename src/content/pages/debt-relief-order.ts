import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'debt-relief-order',
  group: 'solutions',
  order: 1,
  tool: 'debt-relief-order',
  related: ['iva', 'bankruptcy', 'debt-write-off', 'breathing-space'],
  sources: ['droGuide', 'droAdvisers', 'si2024_626', 'si2021_673', 'si2024_622', 'stepChange', 'nationalDebtline', 'moneyHelper'],
  en: {
    slug: 'debt-relief-order',
    nav: 'Debt relief order (DRO)',
    card: 'Check the DRO limits one by one: debts, money left over, savings, car.',
    title: 'Debt relief order 2026: eligibility check, limits, no fee',
    description: 'Debt relief order check for 2026: test the £50,000 debt limit, £75 monthly surplus, £2,000 assets and £4,000 car rule on your figures. No fee, no sign-up.',
    h1: 'Debt relief order: do you qualify?',
    intro: (h) => `Four limits decide whether you get a debt relief order: debts, money left each month, savings and the value of your car. Enter yours and each one shows OK or over the limit. A DRO has no fee: it costs ${h.gbp(h.P.dro.fee)}.`,
    resume: (h) => { const D = h.P.dro; return `A debt relief order (DRO) is the cheapest formal debt solution in England and Wales. It freezes your debts for ${D.lengthMonths} months and then writes them off, with no fee since April 2024. You qualify if your debts are no more than ${h.gbp(D.maxDebt)}, you have no more than ${h.gbp(D.maxSurplusMonthly)} a month left after essential costs, your savings and items of value come to ${h.gbp(D.maxAssets)} or less, and any car is worth less than ${h.gbp(D.maxVehicle)}. You must have lived or worked in England or Wales in the last ${D.residenceYears} years and not had a DRO in the last ${D.repeatYears} years. You cannot apply yourself: an approved intermediary, usually a free debt adviser, checks your budget and sends the application to the Insolvency Service. The DRO stays on your credit file for ${D.creditFileYears} years. Fines, child maintenance and student loans cannot be included and must still be paid.`; },
    faqs: (h) => [
      { q: 'Who can apply for a debt relief order for me?', a: 'Only an approved intermediary, an adviser authorised by a competent authority. In practice this means a free adviser at a charity such as StepChange, National Debtline, Citizens Advice or a local advice centre. They go through your income, spending and what you own, then submit the application online. Nobody should charge you for it.' },
      { q: 'What happens if my income goes up during the DRO?', a: `You must tell the official receiver. If your surplus rises above ${h.gbp(h.P.dro.maxSurplusMonthly)} a month or you receive money or property, such as an inheritance, the order can be revoked and creditors can chase you again. A small pay rise that keeps you under the limit changes nothing.` },
      { q: 'Does a DRO cover rent arrears and council tax?', a: 'Yes, arrears of rent, council tax, energy and water can be included, along with cards, loans, overdrafts and catalogues. Your current rent and bills still have to be paid each month. A landlord can still seek possession for rent arrears included in a DRO, so tell your adviser if you rent.' },
      { q: 'Can I keep my car with a DRO?', a: `Yes if it is worth less than ${h.gbp(h.P.dro.maxVehicle)}. The limit was doubled in June 2024. A car specially adapted for a disability is not counted. A car bought on hire purchase belongs to the finance company until it is paid off, so it is treated differently: ask your adviser.` },
    ],
    body: (h) => { const D = h.P.dro; return `<h2>Debt relief order limits in 2026</h2>
<p>Each limit is a hard line set in law. Being £1 over one of them is enough to be refused, which is why the checker above tests them one by one.</p>
${h.table(['Test', 'Limit', 'Set by'], [
  ['Total debts', `${h.gbp(D.maxDebt)} or less`, h.src('si2024_626', 'SI 2024/626')],
  ['Money left each month after essentials', `${h.gbp(D.maxSurplusMonthly)} or less`, h.src('si2021_673', 'SI 2021/673')],
  ['Savings and items of value', `${h.gbp(D.maxAssets)} or less`, h.src('si2021_673', 'SI 2021/673')],
  ['One car or vehicle', `worth less than ${h.gbp(D.maxVehicle)}`, h.src('si2024_622', 'SI 2024/622')],
  ['Previous DRO', `none in the last ${D.repeatYears} years`, h.src('droGuide', 'GOV.UK')],
  ['Fee', h.gbp(D.fee), h.src('droGuide', 'GOV.UK')],
], 'Debt relief order criteria, England and Wales', ['l', 'r', 'l'])}
<h2>How the surplus is worked out</h2>
<p>The surplus is your monthly household income minus reasonable living costs: rent or mortgage, council tax, energy, water, food, travel, phone, childcare and similar. Advisers use standard spending guidelines, so a budget that looks too tight or too generous will be adjusted. If the result is ${h.gbp(D.maxSurplusMonthly)} or less, you pass this test.</p>
<h2 id="apply">How to apply</h2>
<p>Contact a free adviser. They check the four limits, look at payments you made to friends or family and anything you sold below its value in the last two years, then submit the application. The Insolvency Service decides, usually within a few days. Once the order is made, listed creditors must stop chasing you and cannot add interest.</p>
${h.help('A DRO can only be made through an approved adviser, and the free ones are as good as any.')}
<h2>If you do not qualify</h2>
<p>Over the debt limit or the surplus limit, look at an ${h.a('iva', 'IVA')} or ${h.a('bankruptcy', 'bankruptcy')}. If the only problem is timing, for example a one-off sum in your account, an adviser can tell you when to apply. In Scotland the nearest route is the Minimal Asset Process; in Northern Ireland the DRO has its own limits.</p>
<p>Want to compare every route on your figures? Use the ${h.a('home', 'debt options checker')}.</p>
<p>Sources: ${h.src('droGuide')}; ${h.src('droAdvisers')}.</p>`; },
  },
});
