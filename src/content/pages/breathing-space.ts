import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'breathing-space',
  group: 'solutions',
  order: 7,
  tool: 'breathing-space',
  related: ['debt-relief-order', 'bailiffs', 'ccj', 'council-tax-arrears'],
  sources: ['breathing', 'breathingRegs', 'stepChange', 'nationalDebtline', 'moneyHelper'],
  en: {
    slug: 'breathing-space',
    nav: 'Breathing space',
    card: 'When your 60 days end, the midway review and when you can apply again.',
    title: 'Breathing space 2026: 60-day dates, midway review, rules',
    description: 'Breathing space dates calculator: the day your 60 days of protection end, the midway review window and the next date you can apply, with what is paused.',
    h1: 'Breathing space: your 60 days, date by date',
    intro: 'Enter the start date on your confirmation. You see the last day of protection, the window for the midway review and when another breathing space is possible.',
    resume: (h) => { const B = h.P.breathing; return `Breathing space, the Debt Respite Scheme, gives people in England and Wales legal protection from creditors for ${B.standardDays} days. During that time most creditors must stop contacting you, stop adding interest, fees and charges, and stop enforcement action such as bailiffs or court claims. You cannot apply yourself: a debt adviser authorised by the FCA, or a local authority adviser, checks that you cannot pay your debts and applies to the Insolvency Service. The adviser must carry out a review between day ${B.midwayFrom} and day ${B.midwayTo}, and can cancel the breathing space if you no longer need it or do not keep up with ongoing payments. You can have a standard breathing space only once every ${B.repeatMonths} months. People receiving mental health crisis treatment can get a separate breathing space that lasts for the treatment plus ${B.mentalHealthExtraDays} days. Rent, mortgage, council tax and bills that fall due during the period must still be paid.`; },
    faqs: (h) => [
      { q: 'Which debts are covered by breathing space?', a: 'Most personal debts: cards, loans, overdrafts, arrears of council tax, rent, energy and water, benefit overpayments and tax debts. Some are excluded, such as secured debts (the mortgage itself, although arrears are covered), student loans, court fines and child maintenance. Creditors are told by the Insolvency Service when it starts.' },
      { q: 'Does breathing space go on my credit file?', a: 'It is recorded on a private register that creditors can check, not the public insolvency register, and it does not appear on your credit file as a breathing space. Missed payments before or during it can still be reported by creditors.' },
      { q: 'What should I do during the breathing space?', a: `Use the ${h.P.breathing.standardDays} days to agree a lasting solution with your adviser: a debt management plan, a DRO, an IVA or bankruptcy. Keep paying ongoing costs, answer the adviser at the midway review, and gather payslips, bills and letters so the budget is quick to finish.` },
    ],
    body: (h) => { const B = h.P.breathing; const ex = h.M.breathingSpace('2027-01-04'); return `<h2>The dates that matter</h2>
<p>Day 1 is the day it starts. For a breathing space that starts on ${h.date('2027-01-04')}, protection runs until ${h.date(ex.end)}, the midway review falls between ${h.date(ex.midwayFrom)} and ${h.date(ex.midwayTo)}, and the next standard breathing space is possible from ${h.date(ex.nextAllowed)}.</p>
${h.table(['What', 'During breathing space'], [
  ['Interest, fees and charges on included debts', 'Frozen'],
  ['Creditor letters and calls about the debt', 'Stopped'],
  ['Bailiffs, court claims, deductions from wages', 'Paused'],
  ['Ongoing rent, mortgage, council tax, bills', 'Must still be paid'],
  ['Debts not included (fines, student loans, maintenance)', 'Carry on as normal'],
], `Standard breathing space, ${B.standardDays} days`, ['l', 'l'])}
<h2>How to get one</h2>
<p>Speak to a free debt adviser. If they think you may not be able to pay your debts and a breathing space would help, they apply on your behalf. In Scotland there is a separate moratorium scheme run by the Accountant in Bankruptcy.</p>
${h.help('Only a debt adviser can start a breathing space. StepChange, National Debtline and local advice services can do it at no cost.')}
<h2>After the breathing space</h2>
<p>Protection ends at midnight on the last day, and creditors can resume. Interest that was frozen is not added back. If a ${h.a('debt-relief-order', 'DRO')} or ${h.a('iva', 'IVA')} is being set up, the adviser times it so you stay protected.</p>
<p>Sources: ${h.src('breathing')}; ${h.src('breathingRegs')}.</p>`; },
  },
});
