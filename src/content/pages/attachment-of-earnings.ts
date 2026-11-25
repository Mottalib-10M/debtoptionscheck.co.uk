import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'attachment-of-earnings',
  group: 'action',
  order: 4,
  tool: 'attachment-of-earnings',
  related: ['direct-earnings-attachment', 'council-tax-arrears', 'ccj', 'bailiffs'],
  sources: ['aoeAct', 'ctRegsSch4', 'ccjGuide', 'stepChange', 'nationalDebtline', 'moneyHelper'],
  en: {
    slug: 'attachment-of-earnings',
    nav: 'Council or court taking money from wages',
    card: 'Council tax and court orders: how much your employer must take.',
    title: 'Attachment of earnings 2026: council tax and court orders',
    description: 'Attachment of earnings calculator: what your employer takes for council tax arrears in England or Wales, or after a CCJ with protected earnings. Official table.',
    h1: 'Attachment of earnings: how much comes out of your pay',
    intro: 'Choose who made the order and enter your take-home pay. For council tax, the official table applies; for a court order, the rate and protected earnings in the order.',
    resume: (h) => { const e = h.M.ctaeoDeduction(1600); return `An attachment of earnings order tells your employer to take money from your pay and send it to a creditor. In England and Wales there are two common kinds. A council can make one for council tax arrears once it has a liability order from the magistrates' court; the amount comes from a table in Schedule 4 of the Council Tax (Administration and Enforcement) Regulations 1992, applied to your net pay. In England, ${h.gbp(1600)} net a month means ${h.pct(e.pct / 100, 0)}, or ${h.gbp(e.deduction)}. Wales still uses lower bands, so the same pay gives a higher percentage. A county court can also make an order after a CCJ that you have not paid. The court then sets a normal deduction rate and a protected earnings rate, the amount you must always keep, under the Attachment of Earnings Act 1971. An employer may add a small charge for each deduction. You can ask the court to vary an order if your situation changes.`; },
    faqs: () => [
      { q: 'Can a council take council tax from my wages without going to court?', a: 'The council first needs a liability order from the magistrates’ court, which it gets after a summons if the bill is not paid. After that, it can send an attachment of earnings order straight to your employer, without another hearing. It can run two such orders at the same time.' },
      { q: 'How do I change a court attachment of earnings order?', a: 'Apply to the county court that made it, explaining what has changed and with a budget. The court can lower the normal deduction rate, change the protected earnings rate or suspend the order. Keep paying while the application is decided.' },
      { q: 'What if I change jobs?', a: 'You must tell the court or council, and give your new employer’s details, usually within seven days. The order then follows you. Not telling them is an offence for a court order, and the creditor may use other methods, such as bailiffs, in the meantime.' },
    ],
    body: (h) => { const T = h.P.ctaeo; const rows = T.england.monthly.map((b, i) => [i === 0 ? `Up to ${h.gbp(b.upTo)}` : `${h.gbp(T.england.monthly[i - 1].upTo + 0.01, 2)} to ${h.gbp(b.upTo)}`, `${b.pct}%`, `Up to ${h.gbp(T.wales.monthly[i].upTo)}: ${T.wales.monthly[i].pct}%`]); rows.push([`Over ${h.gbp(T.england.monthly[T.england.monthly.length - 1].upTo)}`, `${T.england.monthly[T.england.monthly.length - 1].pct}% of the top band + ${T.england.monthlyTopPct}% above`, `Over ${h.gbp(T.wales.monthly[T.wales.monthly.length - 1].upTo)}: same rule`]); return `<h2>Council tax attachment table, monthly pay</h2>
${h.table(['Net pay a month (England)', 'Deduction', 'Wales'], rows, 'Council Tax (Administration and Enforcement) Regulations 1992, Schedule 4', ['l', 'r', 'l'])}
<p>The percentage applies to all of your net pay. Net pay means gross pay less income tax, National Insurance and pension contributions. There is no protected earnings amount for council tax orders, which is why a second order at the same time can hurt.</p>
<h2>Court orders after a CCJ</h2>
<p>The court looks at your income and spending and fixes two figures: the normal deduction rate and the protected earnings rate. If your pay one month is less than protected earnings plus the deduction, your employer takes only what is above the protected rate, and the shortfall is caught up later. See the ${h.a('ccj', 'CCJ calculator')} for interest and dates.</p>
<p>Benefit overpayments recovered by DWP use a different system: the ${h.a('direct-earnings-attachment', 'direct earnings attachment')}.</p>
${h.help('If deductions leave you unable to pay rent or bills, an adviser can ask the council for a lower rate or help you apply to court.')}
<p>Sources: ${h.src('ctRegsSch4')}; ${h.src('aoeAct')}.</p>`; },
  },
});
