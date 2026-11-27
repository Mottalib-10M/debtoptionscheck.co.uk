import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'council-tax-arrears',
  group: 'action',
  order: 6,
  tool: 'council-tax-arrears',
  related: ['bailiffs', 'attachment-of-earnings', 'breathing-space', 'debt-relief-order'],
  sources: ['ctRegs', 'ctRegsSch4', 'tcg', 'stepChange', 'nationalDebtline', 'moneyHelper'],
  en: {
    slug: 'council-tax-arrears',
    nav: 'Council tax arrears',
    card: 'Miss an instalment and the whole year can fall due: see how much.',
    title: 'Council tax arrears 2026: what falls due and what comes next',
    description: 'Council tax arrears calculator: how much falls due at once if you lose your instalments, the 7-day reminder, the liability order and what comes next now.',
    h1: 'Council tax arrears: what you owe at once if you miss a payment',
    intro: 'Council tax arrears start with one missed payment. Enter your yearly bill and how many instalments you have paid. You see what to pay within the reminder to keep instalments, and what falls due in one go if you do not.',
    resume: (h) => { const r = h.M.councilTaxLostInstalments(2100, 10, 4); const d = h.P.councilTax.reminderDays; return `Council tax is a priority debt: councils have strong powers to collect it. In England, if you miss an instalment, the council must send a reminder giving you ${d} days to pay what is due. If you pay, your instalments carry on. If you do not, you lose the right to pay by instalments and the whole balance for the year becomes due after a further ${d} days. <!--ex-->On a ${h.gbp(2100)} bill paid in 10 instalments, with 4 paid, that is ${h.gbp(r.wholeYearDue)} at once.<!--/ex--> The council then issues a summons and asks the magistrates' court for a liability order, adding court costs. With a liability order it can send bailiffs, take money from your wages or benefits, and in some cases ask for a charging order or bankruptcy. After two reminders in one year, a third missed instalment can lose you the instalments without another reminder. Councils can agree a new plan at any stage, and council tax support may lower the bill. In Wales, since 1 April 2026, the council may send a reminder but does not have to, and the 7-day rule above is written for England: ask your council how it handles a missed instalment.`; },
    faqs: () => [
      { q: 'Can I go to prison for council tax arrears?', a: 'In England, a magistrates’ court can still send someone to prison for wilful refusal or culpable neglect to pay, but only after other methods have failed and it is rare. In Wales, imprisonment for council tax debt was abolished in 2019. Talking to the council early avoids this completely.' },
      { q: 'Can I get my instalments back after a reminder?', a: 'Many councils will agree a new payment plan even after the balance has become due, especially if you contact them before a summons. Ask in writing, offer an amount you can keep up, and ask whether you qualify for council tax support or a discount, such as the single person discount.' },
      { q: 'Are council tax arrears covered by a DRO or IVA?', a: 'Yes, arrears can be included in a debt relief order, an IVA or bankruptcy, and are frozen during a breathing space. The current year’s ongoing council tax still has to be paid. Because councils act quickly, advisers usually deal with council tax before other debts.' },
    ],
    body: (h) => { const d = h.P.councilTax.reminderDays; const g = h.P.tcg.general; return `<h2>What happens, step by step</h2>
${h.table(['Step', 'What it means', 'Extra cost'], [
  ['Reminder', `Pay what is due within ${d} days to keep instalments`, 'None'],
  ['Loss of instalments', `Whole year's balance due after a further ${d} days`, 'None'],
  ['Summons', 'Court hearing date for a liability order', 'Court costs (set by each council)'],
  ['Liability order', 'Council can enforce without another hearing', 'Included in costs'],
  [h.a('bailiffs', 'Bailiffs'), 'Notice of enforcement, then visits', `${h.gbp(g.compliance)} then ${h.gbp(g.enforcement)} + ${h.pct(g.pctEnforcement)} above ${h.gbp(g.threshold)}`],
  [h.a('attachment-of-earnings', 'Attachment of earnings'), 'Your employer takes a set % of your pay', 'None'],
], 'Council tax recovery in England', ['l', 'l', 'l'])}
<p>Wales follows the same steps, but a council there may, rather than must, send a reminder, and imprisonment is no longer possible.</p>
<h2>Council tax arrears already further along?</h2>
<p>Bailiffs have written: check their fees with the ${h.a('bailiffs', 'bailiff fees calculator')}. Money taken from wages: see ${h.a('attachment-of-earnings', 'council tax deductions from pay')}. The council can also ask for deductions from some benefits.</p>
<h2>What to do now</h2>
<p>Contact the council before the reminder runs out, ask for a plan over the remaining months of the year or into next year, and check council tax support. If other debts are involved, a ${h.a('breathing-space', 'breathing space')} pauses council action for ${h.P.breathing.standardDays} days.</p>
${h.help('Council tax is a priority debt: advisers deal with it first and can negotiate with the council for you.')}
<p>Sources: ${h.src('ctRegs')}; ${h.src('ctRegsSch4')}.</p>`; },
  },
});
