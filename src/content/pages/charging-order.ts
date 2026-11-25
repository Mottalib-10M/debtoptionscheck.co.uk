import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'charging-order',
  group: 'action',
  order: 5,
  tool: 'charging-order',
  related: ['ccj', 'bankruptcy', 'iva', 'attachment-of-earnings'],
  sources: ['chargingAct', 'chargingThreshold', 'interestOrder1991', 'stepChange', 'nationalDebtline', 'moneyHelper'],
  en: {
    slug: 'charging-order',
    nav: 'Charging order',
    card: 'When a creditor can secure a CCJ on your home and whether it can force a sale.',
    title: 'Charging order 2026: order for sale threshold and interest',
    description: 'Charging order check: whether a creditor can ask for an order for sale on your home, the £1,000 threshold for consumer credit debts and the 8% interest.',
    h1: 'Charging order: can they force a sale of your home?',
    intro: 'A charging order secures a court judgment on your home. Enter the debt and its type to see whether an order for sale is barred and what the charge may cost by the time you sell.',
    resume: (h) => { const min = h.P.charging.orderForSaleMin; return `A charging order turns an unpaid county court judgment into a debt secured on your home or other property, under the Charging Orders Act 1979. The creditor applies to the court; an interim order is made first, and you can object before it becomes final. The charge is usually paid when the property is sold or remortgaged. A creditor can also ask the court for an order for sale, which forces a sale to pay the debt. For debts under a regulated consumer credit agreement, such as most loans, cards and overdrafts, the Charging Orders (Orders for Sale: Financial Thresholds) Regulations 2013 bar an order for sale if the judgment debt is under ${h.gbp(min)}. Above that amount, the court still weighs the effect on you and your family, and orders for sale are rare. Judgment interest of 8% may keep running on the charge if the judgment is ${h.gbp(h.P.ccj.interestMin)} or more and is not for consumer credit. If you own your home jointly, the charge applies only to your share.`; },
    faqs: (h) => [
      { q: 'Can I stop a charging order being made?', a: 'You can object to the interim order within the time stated, usually 28 days, by explaining why it should not be made final: for example that you are keeping to instalments, or that other creditors would be treated unfairly. The court decides at a hearing. A free adviser can help with the written statement.' },
      { q: 'Does a charging order stop me selling my home?', a: 'No, but the charge must be paid from the sale money before you get the rest, along with any interest. A restriction is usually registered at the Land Registry so the creditor is paid on completion. Ask the creditor for a settlement figure before you sell.' },
      { q: 'Is a charging order removed if I go bankrupt or get a DRO?', a: `A charging order made before bankruptcy usually stays: the creditor is now secured on your home. Getting advice before a charging order is made matters. The threshold of ${h.gbp(h.P.charging.orderForSaleMin)} applies only to orders for sale on regulated consumer credit debts.` },
    ],
    body: (h) => { const min = h.P.charging.orderForSaleMin; return `<h2>When an order for sale is possible</h2>
${h.table(['Judgment debt', 'Consumer credit (loan, card, overdraft)', 'Other debt'], [
  [`Under ${h.gbp(min)}`, 'Order for sale barred', 'Court can consider one'],
  [`${h.gbp(min)} or more`, 'Court can consider one', 'Court can consider one'],
], 'Charging Orders (Orders for Sale: Financial Thresholds) Regulations 2013', ['l', 'l', 'l'])}
<h2>How a charging order happens</h2>
<ol><li>The creditor gets a ${h.a('ccj', 'CCJ')}.</li><li>It applies for an interim charging order; you are sent a copy.</li><li>You can object before the hearing that makes it final.</li><li>The charge is registered against your property and is repaid on sale.</li><li>Rarely, the creditor asks for an order for sale.</li></ol>
<h2>Interest on the charge</h2>
<p>For judgments of ${h.gbp(h.P.ccj.interestMin)} or more that are not for consumer credit, 8% a year can be added until payment. For a ${h.gbp(7500)} business or rent debt held for eight years, that is ${h.gbp(h.M.ccjInterest(7500, '2026-01-01', '2026-12-31').yearly * 8)} of interest.</p>
${h.help('If you own a home and have a CCJ, get advice early: offers of payment can prevent a charging order.')}
<p>Sources: ${h.src('chargingAct')}; ${h.src('chargingThreshold')}.</p>`; },
  },
});
