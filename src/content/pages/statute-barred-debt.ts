import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'statute-barred-debt',
  group: 'action',
  order: 7,
  tool: 'statute-barred-debt',
  related: ['ccj', 'trust-deed', 'debt-write-off', 'debt-management-plan'],
  sources: ['limitationAct', 'prescriptionScot', 'limitationNI', 'stepChange', 'nationalDebtline', 'moneyHelper'],
  en: {
    slug: 'statute-barred-debt',
    nav: 'Old debts (statute barred)',
    card: 'The date an old debt becomes too old to chase through the courts.',
    title: 'Statute barred debt 2026: 6-year rule date calculator',
    description: 'Statute barred debt calculator: the date an old debt passes the 6-year limit in England, Wales and Northern Ireland, or 5 years in Scotland. What restarts it.',
    h1: 'Statute barred debt: when is an old debt too old?',
    intro: 'A debt collector chasing a debt with no payment for about 6 years? Do not pay or sign anything until you have checked the date below: it may be a statute barred debt, too old to take to court. Enter your last payment to see when the time limit runs out.',
    resume: (h) => { const L = h.P.limitation; return `A debt becomes statute barred when the creditor has waited too long to take court action. In England and Wales, the Limitation Act 1980 gives creditors ${L.ewYears} years for most unsecured debts such as cards, loans, overdrafts and catalogues, counted from the date of default, which in practice is close to your last payment. A payment, or an acknowledgment of the debt in writing and signed by you, restarts the clock, so a debt can be revived. Northern Ireland also uses ${L.niYears} years. In Scotland the rule is different: after ${L.scotYears} years without a payment or a written acknowledgment, the debt is extinguished and no longer exists. For the capital left after a home is repossessed, the limit in England and Wales is ${L.mortgageCapitalYears} years. Once statute barred, the debt still exists in England and Wales, but the creditor cannot win a court claim if you raise the time limit as a defence. A CCJ stops the clock: judgment debts follow their own rules.`; },
    faqs: () => [
      { q: 'Can a statute barred debt still be chased?', a: 'In England, Wales and Northern Ireland, a creditor or debt collector can still ask you to pay, but cannot take you to court successfully if you use the time limit as a defence. FCA rules say firms must not threaten court action on a statute barred debt. You can write to them stating that the debt is statute barred.' },
      { q: 'Does a statute barred debt stay on my credit file?', a: 'Usually not. Defaults are removed from credit files six years after the default date, which is often around the time the debt becomes statute barred. A debt can drop off your credit file but still be pursued, or the reverse, because the two dates do not always match.' },
      { q: 'Which debts are not covered by the time limit?', a: 'Several follow different rules. Council tax after a liability order, benefit overpayments recovered by deduction from benefits, tax debts, court fines and some student loans can be recovered without the usual limit, or under longer or different periods. An adviser can check the rule for a specific debt.' },
    ],
    body: (h) => { const L = h.P.limitation; return `<h2>Statute barred debt time limits across the UK</h2>
${h.table(['Where and which debt', 'Time limit', 'Effect'], [
  ['England and Wales, most unsecured debts', `${L.ewYears} years`, 'Creditor cannot win a court claim'],
  ['Northern Ireland, most unsecured debts', `${L.niYears} years`, 'Creditor cannot win a court claim'],
  ['Scotland, most unsecured debts', `${L.scotYears} years`, 'The debt is extinguished'],
  ['Mortgage shortfall, England and Wales', `${L.mortgageCapitalYears} years (capital), ${L.ewYears} years (interest)`, 'Creditor cannot win a court claim'],
], 'Limitation Act 1980; Limitation (NI) Order 1989; Prescription and Limitation (Scotland) Act 1973', ['l', 'r', 'l'])}
<h2>What restarts the clock</h2>
<ul><li>Any payment, however small, made by you or someone on your behalf.</li><li>A written, signed acknowledgment that you owe the debt.</li><li>In Scotland, a payment or a written admission before the ${L.scotYears} years run out.</li></ul>
<p>A phone call or an unsigned email does not restart the time limit in England and Wales. Before you reply to a debt collector about an old debt, check the dates.</p>
<h2>If you receive a court claim</h2>
<p>Respond within the deadline on the claim form and say the debt is statute barred in your defence. If you ignore it, the court may give a ${h.a('ccj', 'CCJ')} by default, and the time limit no longer helps.</p>
${h.help('National Debtline has a template letter for statute barred debts. Advisers can check the dates on your statements.')}
<p>Sources: ${h.src('limitationAct')}; ${h.src('prescriptionScot')}; ${h.src('limitationNI')}.</p>`; },
  },
});
