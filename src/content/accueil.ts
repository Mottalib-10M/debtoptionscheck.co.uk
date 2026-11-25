/**
 * Accueil (page pilier, RECETTE §5) : titre, chapeau, bloc citable, FAQ et texte.
 * Tous les seuils viennent de params-2026.json via les helpers, jamais écrits à la main.
 */
import type { PageText, Helpers } from '../lib/guide-types';
type Home = Omit<PageText, 'slug' | 'card' | 'nav'>;

const cas = (h: Helpers) => [
  { who: 'Renting, £9,000 of debts, £30 a month spare', r: h.M.debtOptions({ nation: 'ew', debts: 9000, income: 1300, spending: 1270, assets: 150, vehicle: 0, homeValue: 0, secured: 0 }) },
  { who: 'Renting, £28,000 of debts, £260 a month spare', r: h.M.debtOptions({ nation: 'ew', debts: 28000, income: 2300, spending: 2040, assets: 500, vehicle: 3000, homeValue: 0, secured: 0 }) },
  { who: 'Homeowner, £40,000 of debts, £180 a month spare', r: h.M.debtOptions({ nation: 'ew', debts: 40000, income: 2900, spending: 2720, assets: 0, vehicle: 2500, homeValue: 220000, secured: 180000 }) },
];

export const HOME: Home = {
  title: 'Debt options UK 2026: DRO, IVA, DMP, bankruptcy check',
  description: 'Debt options checker for the UK: enter your debts and budget to see if a DRO, IVA, debt management plan, bankruptcy or trust deed is open to you in 2026.',
  h1: 'Debt options checker: which solutions are open to you?',
  intro: 'Enter your debts and monthly budget: see which debt solutions you qualify for, what each costs and how much it writes off.',
  resume: (h) => { const D = h.P.dro; const I = h.P.iva; const B = h.P.bankruptcy; return `In the UK, people who cannot keep up with their debts have five main routes, and the right one depends mostly on three figures: how much you owe, how much is left each month after essential costs, and what you own. In England and Wales, a debt relief order writes off up to ${h.gbp(D.maxDebt)} of debt after ${D.lengthMonths} months, with no fee, if you have ${h.gbp(D.maxSurplusMonthly)} a month or less to spare and assets under ${h.gbp(D.maxAssets)}. An IVA suits people with a regular surplus: you pay for ${I.standardMonths} months and the rest is written off, with fees of around ${h.gbp(I.averageFees)} taken from your payments. Bankruptcy costs ${h.gbp(B.fee)} and usually releases you after ${B.dischargeMonths} months, but puts your home and assets at risk. A debt management plan repays everything at a lower rate, informally. Scotland has protected trust deeds instead of IVAs. All of these can be set up for free by advisers at StepChange, National Debtline or through MoneyHelper.`; },
  faqs: (h) => [
    { q: 'Which debt solution is best for me?', a: 'It depends on your surplus, your debts, whether you own a home and where you live. With little spare money and few assets, a debt relief order is usually the cheapest. With a steady surplus, compare a debt management plan and an IVA. If none fits, bankruptcy may. A free adviser checks your full budget before you choose.' },
    { q: 'Will a debt solution affect my job or tenancy?', a: 'Most jobs are not affected, although some roles in finance, law and the police have rules about insolvency. Your landlord is not told about a DRO, IVA or bankruptcy, but rent arrears included in one can still lead to a possession claim. Tell your adviser about your job and housing before you apply.' },
    { q: 'How long does a debt solution stay on my credit file?', a: `A DRO, bankruptcy, IVA or trust deed stays on your credit file for ${h.P.dro.creditFileYears} years from the start date, even if it ends earlier. A debt management plan is not insolvency, but missed and reduced payments are recorded for six years from each default. After that, the record drops off.` },
    { q: 'Do I need to pay a company to deal with my debts?', a: 'No. StepChange, National Debtline, Citizens Advice and the advisers listed on MoneyHelper are free and regulated. They set up debt relief orders and debt management plans at no cost and refer you to an insolvency practitioner only if an IVA or bankruptcy is right. Firms that advertise heavily are often paid by the solution they sell.' },
    { q: 'What should I do first if I am struggling with debt?', a: 'List what you owe and to whom, then work out your monthly budget. Deal first with rent or mortgage, council tax, energy and court fines, because those creditors have the strongest powers. Do not borrow to repay other debts. Then contact a free adviser, who can also arrange a breathing space while you decide.' },
    { q: 'Are these figures the same in Scotland and Northern Ireland?', a: 'No. Scotland has its own system: protected trust deeds, the Debt Arrangement Scheme, the Minimal Asset Process and sequestration. Northern Ireland has IVAs and bankruptcy with its own fees and a lower DRO limit. The checker shows the routes for the part of the UK you choose.' },
  ],
  body: (h) => { const D = h.P.dro; const I = h.P.iva; const B = h.P.bankruptcy; const T = h.P.trustDeed; const C = cas(h); const st = (ok: boolean) => (ok ? 'Yes' : 'No');
    return `<h2>The five main debt solutions at a glance</h2>
<p>Each solution was created for a different situation. They are not ranked by quality: a debt relief order is not a lesser version of an IVA, and bankruptcy is not always the last resort. The table puts the main limits side by side. Every figure is read from the official text cited on the matching page, and changes there are reflected here.</p>
${h.table(['Solution', 'Who it suits', 'Cost', 'Length', 'Writes off'], [
  [h.a('debt-relief-order', 'Debt relief order'), `Debts up to ${h.gbp(D.maxDebt)}, ${h.gbp(D.maxSurplusMonthly)} or less spare, few assets`, 'No fee', `${D.lengthMonths} months`, 'All included debts'],
  [h.a('iva', 'IVA'), 'Regular surplus, debts too large to repay soon', `Fees, around ${h.gbp(I.averageFees)} on average (less on small payments), from payments`, `${I.standardMonths} months`, 'What is left at the end'],
  [h.a('debt-management-plan', 'Debt management plan'), 'Can repay in full at a lower rate', 'Free with a charity', 'Until repaid', 'Nothing'],
  [h.a('bankruptcy', 'Bankruptcy'), 'Cannot pay, over DRO limits', `${h.gbp(B.fee)} + assets`, `${B.dischargeMonths} months, income payments up to ${B.ipaMaxMonths} months`, 'Most debts'],
  [h.a('trust-deed', 'Protected trust deed'), `Scotland, debts of ${h.gbp(T.minDebt)} or more`, 'Fees from contributions', `${T.paymentMonths} months`, 'What is left at the end'],
], 'Debt solutions in 2026', ['l', 'l', 'l', 'l', 'l'])}
<h2>Step 1: work out what is left each month (your surplus)</h2>
<p>Your surplus is the money left each month after essential costs: rent or mortgage, council tax, energy, water, food, travel, phone, insurance, childcare and other necessary spending. It is the single figure that drives almost every decision. Advisers use a standard spending guide (the Standard Financial Statement in England, Wales and Northern Ireland, the Common Financial Tool in Scotland), so lenders accept the budget without arguing line by line.</p>
<p>Be honest and complete. Leaving out spending makes the surplus look bigger than it is, which leads to payments you cannot keep. Including unrealistic spending can lead to a rejected application. If your income changes from month to month, use an average of the last three months.</p>
<h2>Step 2: separate priority and other debts</h2>
<p>Some creditors have stronger powers and must be dealt with first, whatever solution you choose. They are called priority debts.</p>
<ul><li>Rent and mortgage arrears: you could lose your home.</li><li>${h.a('council-tax-arrears', 'Council tax')}: ${h.a('bailiffs', 'bailiffs')}, deductions from wages or benefits and, in England only (not Wales) and very rarely, prison for someone who refuses to pay when they can.</li><li>Energy arrears: a prepayment meter.</li><li>Court fines, child maintenance, TV licence and tax arrears.</li></ul>
<p>Cards, loans, overdrafts, catalogues, buy now pay later, phone bills and most money owed to friends or family are non-priority debts. Creditors can sue for them and get a ${h.a('ccj', 'county court judgment')}, but cannot cut off a service or evict you.</p>
<h2>Step 3: see which solutions are open</h2>
<p>The checker above applies the official limits to your figures. Three typical cases, worked out with the same engine, show how the answer changes.</p>
${h.table(['Situation', 'Surplus', 'DRO', 'IVA writes off', 'DMP length'], C.map((c) => [c.who, h.gbp(c.r.surplus), st(c.r.dro.eligible), c.r.iva.paysInFull ? 'Repays in full' : c.r.iva.belowTypicalSurplus ? 'Unlikely at this payment' : h.gbp(c.r.iva.writtenOff), Number.isFinite(c.r.dmp) ? `About ${Math.round(c.r.dmp / 12)} years` : 'Never']), 'England and Wales, average IVA fees, interest frozen in the DMP', ['l', 'r', 'l', 'r', 'r'])}
<p>The first household qualifies for a DRO and would be debt-free in a year at no cost; an IVA is unlikely, because the payment is too small to cover the fees. The second is over the surplus limit; an IVA would write off part of the debt, a DMP would take several years. The third owns a home with equity, so a DRO is out and bankruptcy would put the home at risk; an IVA or a DMP is the usual route.</p>
<h2>Debt relief order</h2>
<p>A DRO is a legal order made by the Insolvency Service. While it lasts, the creditors listed cannot chase you or add interest, and after ${D.lengthMonths} months the debts are written off. Since April 2024 there is no fee. You must apply through an approved intermediary, which in practice means a free adviser. The limits are strict: debts of ${h.gbp(D.maxDebt)} or less, a surplus of ${h.gbp(D.maxSurplusMonthly)} or less, assets of ${h.gbp(D.maxAssets)} or less and a vehicle worth less than ${h.gbp(D.maxVehicle)}. The ${h.a('debt-relief-order', 'DRO checker')} tests each one.</p>
<h2>Individual voluntary arrangement</h2>
<p>An IVA is a formal agreement with your creditors, proposed by an insolvency practitioner and approved by a vote of creditors holding at least 75% of the debt among those who vote. You make one monthly payment, usually for ${I.standardMonths} months, and the rest of the debt is written off at the end. Fees are taken from your payments. If you own your home, the practitioner looks at ${h.pct(I.equityShare, 0)} of its value minus the mortgage; above ${h.gbp(I.equityThreshold)} of equity, expect a remortgage attempt or an extra ${I.equityExtraMonths} months. The ${h.a('iva', 'IVA calculator')} shows what you pay and what creditors receive.</p>
<h2>Debt management plan</h2>
<p>A DMP is not a legal process. A provider negotiates lower payments with your non-priority creditors, who usually freeze interest. You repay the whole debt, so it can take many years, but you can stop or change it at any time and it is not insolvency. Free providers charge nothing. The ${h.a('debt-management-plan', 'DMP calculator')} shows how long it would take.</p>
<h2>Bankruptcy</h2>
<p>Bankruptcy is for people who cannot pay their debts and for whom other routes do not work. The fee is ${h.gbp(B.fee)}. An official receiver takes control of what you own that has value; you keep essential household items and tools of your trade. Spare income can be taken for up to ${B.ipaMaxMonths} months (${B.ipaMaxMonths / 12} years). You are usually released from your debts after ${B.dischargeMonths} months. If you own a home with equity, it may be sold. The ${h.a('bankruptcy', 'bankruptcy calculator')} adds up the cost.</p>
<h2>Scotland: trust deeds and other routes</h2>
<p>Scotland has its own debt law. A ${h.a('trust-deed', 'protected trust deed')} works like an IVA but needs debts of at least ${h.gbp(T.minDebt)} and normally lasts ${T.paymentMonths} months. The Debt Arrangement Scheme lets you repay in full with interest frozen and legal protection. The Minimal Asset Process is a low-cost form of bankruptcy (sequestration) for people with little income and few assets. Old debts are extinguished after ${h.P.limitation.scotYears} years without payment or acknowledgment.</p>
<h2>When creditors take action</h2>
<p>If you fall behind, creditors follow set steps. Knowing them, and their costs, helps you act at the right moment.</p>
${h.table(['Action', 'What it means', 'Calculator'], [
  ['County court judgment', 'Court order to pay; on the register for 6 years', h.a('ccj', 'CCJ dates and interest')],
  ['Bailiffs', `Fees from ${h.gbp(h.P.tcg.general.compliance)} at the letter stage`, h.a('bailiffs', 'Bailiff fees')],
  ['Deductions by DWP', 'Benefit overpayments taken from wages', h.a('direct-earnings-attachment', 'DEA calculator')],
  ['Attachment of earnings', 'Council tax or court order on wages', h.a('attachment-of-earnings', 'Attachment of earnings')],
  ['Charging order', 'Judgment secured on your home', h.a('charging-order', 'Charging order check')],
  ['Statute barred', 'Debt too old to take to court', h.a('statute-barred-debt', 'Time limit date')],
], undefined, ['l', 'l', 'l'])}
<h2>Breathing space</h2>
<p>In England and Wales, a debt adviser can put most of your debts on hold for ${h.P.breathing.standardDays} days under the Debt Respite Scheme. Interest and charges are frozen, and creditors cannot take enforcement action. It gives you time to choose a solution calmly. See the ${h.a('breathing-space', 'breathing space dates')}.</p>
<h2>How this checker works</h2>
<p>The checker runs in your browser: no name, email or phone number is asked and nothing you type is sent to us. It compares your figures with the limits in the legislation and official guidance, then estimates costs and write-offs with simple rules: IVA fees at the average reported by Citizens Advice, debt management plans with interest frozen, bankruptcy income payments at your full surplus. Real cases differ. An adviser or insolvency practitioner will look at your full budget, your household, assets, the type of debts and any recent payments to family or sales below value. The ${h.a('method', 'method page')} lists every rule and source.</p>
${h.help('This site sells nothing and takes no commission. For a decision about your own debts, use one of these free, regulated services.')}
<p>Main sources: ${h.src('droGuide')}; ${h.src('si2024_626')}; ${h.src('bankruptcy')}; ${h.src('ivaProtocol')}; ${h.src('ptdRegs')}; ${h.src('tcg')}; ${h.src('breathingRegs')}.</p>`; },
};
