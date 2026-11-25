/**
 * Outil de l'accueil : quelles solutions de dettes sont ouvertes sur les chiffres du lecteur, et ce que
 * chacune coûte, dure et efface. Calcul : lib/engine/debt.ts (debtOptions), seuils : params-2026.json.
 * Premier rendu = valeurs par défaut (§17.5) ; rien n'est écrit dans l'adresse avant une saisie (§18.1).
 */
import { useMemo, useState } from 'react';
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import { Shell, Head, Note } from './kit';
import MentionExemple from './MentionExemple';
import { debtOptions, type Nation } from '../../lib/engine/debt';
import { P } from '../../lib/engine/params';
import { gbp, num, nationOptions, nationOf } from '../../lib/minis/_kit';

type St = 'open' | 'maybe' | 'near' | 'closed';
interface Opt { id: string; name: string; short: string; badge?: string; what: string; status: St; why: string; cost: string; length: string; writeOff: string; href: string }

const LIGNES: Array<[string, string]> = [['rent', 'Rent or mortgage'], ['ctax', 'Council tax'], ['energy', 'Energy and water'], ['food', 'Food and household'], ['travel', 'Travel and phone'], ['other', 'Childcare and other essentials']];

const DEF = { nation: 0, debts: 12000, income: 1450, spending: 1390, own: 0, assets: 0, vehicle: 0, home: 160000, secured: 120000 };

export function rows(v: typeof DEF, ex = false): Opt[] {
  const n: Nation = nationOf(v.nation);
  const r = debtOptions({ nation: n, debts: v.debts, income: v.income, spending: v.spending, assets: v.assets, vehicle: v.vehicle, homeValue: v.own ? v.home : 0, secured: v.own ? v.secured : 0 });
  const out: Opt[] = [];
  const s = r.surplus;
  if (n === 'ew') {
    const f = r.dro.failed.map((c) => c.key);
    const near = !r.dro.eligible && f.length === 1 && f[0] === 'surplus' && s - P.dro.maxSurplusMonthly <= 50;
    out.push({ id: 'dro', short: 'Debt relief order', name: 'Debt relief order (DRO)', what: `${r.dro.eligible ? 'Debts' : 'If you qualify: debts'} wiped after ${P.dro.lengthMonths} months, no fee`, status: r.dro.eligible ? 'open' : near ? 'near' : 'closed',
      why: r.dro.eligible ? 'Meets all 4 limits: debts, money left, savings and car' : f.length === 1 && f[0] === 'surplus' ? `${ex ? 'In this example' : 'Not for you yet'}: ${gbp(s - P.dro.maxSurplusMonthly)} a month over the ${gbp(P.dro.maxSurplusMonthly)} limit for money left over. An adviser can check your budget: small changes can open this free route` : `Over the limit on: ${f.map((k) => ({ debts: 'debts', surplus: 'money left over', assets: 'savings, valuables or home equity', vehicle: 'car value', nation: 'where you live', residence: 'residence', repeat: 'previous DRO', other: 'other procedure' }[k])).join(', ')}`,
      cost: 'No fee', length: `${P.dro.lengthMonths} months`, writeOff: r.dro.eligible ? gbp(v.debts) : near ? `${gbp(v.debts)} if you get under the limit` : 'Nothing', href: '/en/debt-relief-order/' });
  }
  if (n !== 'scot') {
    const iva = r.iva;
    out.push({ id: 'iva', short: 'IVA', name: 'IVA (individual voluntary arrangement)', what: `A ${P.iva.standardMonths / 12}-year legal deal with lenders, the rest wiped`, status: s <= 0 || iva.paysInFull || iva.belowTypicalSurplus ? 'closed' : iva.belowTypicalDebt ? 'maybe' : 'open',
      why: s <= 0 ? 'Needs money left over each month' : iva.paysInFull ? 'You could repay in full: no write-off' : iva.belowTypicalSurplus ? `Lenders rarely accept under ${gbp(P.iva.typicalMinSurplus)} a month, and fees of about ${gbp(iva.fees)} would take most of your payments` : iva.belowTypicalDebt ? `Fees weigh heavily under ${gbp(P.iva.typicalMinDebt)}` : 'Budget and debt fit a standard IVA',
      cost: `About ${gbp(iva.fees)} of fees here (lower on small payments; around ${gbp(P.iva.averageFees)} on average)`, length: `${iva.months} months`, writeOff: s <= 0 ? 'Nothing' : iva.paysInFull ? 'Nothing: you could repay in full' : iva.belowTypicalSurplus ? `Nothing (not possible with ${gbp(s)} a month)` : gbp(iva.writtenOff), href: '/en/iva/' });
  } else {
    const td = r.trustDeed;
    out.push({ id: 'td', short: 'Protected trust deed', name: 'Protected trust deed', what: `Scotland: ${P.trustDeed.paymentMonths / 12} years of payments, the rest wiped`, status: !td.eligible || s <= 0 ? 'closed' : td.writtenOff > 0 ? 'open' : 'closed',
      why: !td.eligible ? `Needs at least ${gbp(P.trustDeed.minDebt)} of debts` : s <= 0 ? 'Needs a monthly contribution' : td.writtenOff > 0 ? 'Debt and contribution fit' : 'You could repay in full',
      cost: `Fees from contributions`, length: `${td.months} months`, writeOff: td.eligible && s > 0 ? gbp(td.writtenOff) : 'Not possible for you', href: '/en/trust-deed/' });
  }
  if (n === 'ew') {
    const b = r.bankruptcy;
    out.push({ id: 'bk', short: 'Bankruptcy', badge: v.debts < 5000 ? 'Serious step: rarely needed for small debts' : 'Serious step: talk to an adviser first', name: 'Bankruptcy', what: 'Most debts wiped; what you own of value can be sold', status: 'maybe', why: b.homeAtRisk ? `A serious step: home equity over ${gbp(P.bankruptcy.homeEquityThreshold)} is at risk` : 'A serious step, usually when nothing else works. Things of value can be sold, including a home worth more than its mortgage (a modest car needed for work is usually kept); a few jobs are restricted',
      cost: `${gbp(b.fee)} fee${b.ipaTotal > 0 ? ` + up to ${gbp(b.ipaTotal)} income payments` : ''}`, length: `${b.dischargeMonths} months (income payments up to ${P.bankruptcy.ipaMaxMonths} months)`, writeOff: b.ipaTotal > 0 ? `${gbp(v.debts)} of debts, but you may have to pay up to ${gbp(b.ipaTotal)} first (money left each month, for up to ${P.bankruptcy.ipaMaxMonths / 12} years)` : gbp(v.debts), href: '/en/bankruptcy/' });
  }
  const m = r.dmp;
  out.push({ id: 'dmp', short: 'Payment plan with your lenders', badge: Number.isFinite(m) && s > 0 && m > 120 ? 'Possible but very long' : undefined, name: 'Payment plan or debt management plan (DMP)', what: 'Repay everything at a lower monthly rate, agreed with your lenders by you or a free adviser', status: Number.isFinite(m) && s > 0 ? (m > 120 ? 'maybe' : 'open') : 'closed', why: s <= 0 ? 'Needs money left over each month' : m > 120 ? `Would take about ${Math.round(m / 12)} years${ex ? ' in this example' : ''}: ask an adviser about faster routes (on a low fixed income, lenders sometimes write debts off)` : 'Informal: repays everything, interest usually frozen',
    cost: 'Free with a charity', length: Number.isFinite(m) && s > 0 ? `About ${Math.round(m / 12)} years (${num(m)} months)` : 'Not possible without money left over', writeOff: 'Nothing', href: '/en/debt-management-plan/' });
  const rang: Record<string, number> = { dro: 0, dmp: 1, iva: 2, td: 2, bk: 3 };
  return out.sort((a, b) => rang[a.id] - rang[b.id]);
}

const BADGE: Record<St, string> = { open: 'Open to you', maybe: 'Possible: ask an adviser', near: 'Just over the limit', closed: 'Not for you' };
const BADGE_EX: Record<St, string> = { open: 'Available in this example', maybe: 'Possible: ask an adviser', near: 'Just over the limit', closed: 'Not possible in this example' };

/** Une conclusion en tête du résultat : l'option la plus proche, sinon le conseiller gratuit. */
export function closest(list: Opt[]): [string, string] {
  const o = list.find((x) => x.status === 'open') ?? list.find((x) => x.status === 'near');
  if (!o) return ['A free adviser', 'Your figures fit no route neatly: an adviser can look at every option with you.'];
  return o.status === 'near' ? [`${o.short}, just over the limit`, o.why.replace(/^(Not for you yet|In this example): /, '').replace('. An adviser can check your budget: small changes can open this free route', '. A free adviser can check if your budget brings you under it')] : [o.short, o.why];
}
const BADGE_CLS: Record<St, string> = { open: 'border-green-700 text-green-800', maybe: 'border-amber-700 text-amber-900', near: 'border-amber-700 text-amber-900', closed: 'border-navy-400 text-navy-700' };

export default function OptionsTool({ id = 'accueil' }: { id?: string }) {
  const [v, setV] = useState(DEF);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const set = (k: keyof typeof DEF) => (x: number) => { setV((o) => ({ ...o, [k]: x })); setTouched((o) => ({ ...o, [k]: true })); };
  const [lignes, setLignes] = useState<Record<string, number>>({});
  // Le total des lignes remplace « Essential spending » dès qu'une ligne est saisie.
  const ligne = (k: string) => (x: number) => { const n = { ...lignes, [k]: x }; setLignes(n); set('spending')(Object.values(n).reduce((a, b) => a + b, 0)); };
  const surplus = v.income - v.spending;
  const ex = !Object.keys(touched).length;
  const list = useMemo(() => rows(v, ex), [v, ex]);
  const [best, bestWhy] = closest(list);
  const f = (k: string) => `${id}-${k}`;
  const form = (
    <>
      <MentionExemple lang="en" touched={touched} modifiables={8} suppose="These are example figures, not yours" />
      <div className="grid gap-5 sm:grid-cols-2">
        <NumberField id={f('debts')} label="Total debts (not your mortgage)" value={v.debts} onChange={set('debts')} unit="£" max={5_000_000} help="Cards, loans, overdrafts, buy now pay later, catalogues, phone bills, arrears. Not student loans: nothing wipes them." />
        <SelectField id={f('nation')} label="Where you live" value={String(v.nation)} onChange={(x) => set('nation')(Number(x))} options={nationOptions()} help="Scotland has its own debt solutions; Northern Ireland its own limits." />
        <NumberField id={f('income')} label="Household income a month, after tax" value={v.income} onChange={set('income')} unit="£" max={1_000_000} help="Yours and a partner's (not parents' or housemates'): wages, benefits, pensions. A partner does not become liable. Self-employed: average take-home over 3 months." />
        <NumberField id={f('spending')} label="Essential spending a month" value={v.spending} onChange={set('spending')} unit="£" max={1_000_000} help="Rent, council tax, energy, food, childcare, travel, phone, child maintenance you pay. Not debt payments. Not sure? Add it up just below." />
      </div>
      <details className="rounded-lg border border-navy-200 px-3 py-2" data-repli>
        <summary className="cursor-pointer text-sm font-medium text-navy-700">Not sure of your spending? Tap to add up your bills one by one</summary>
        <div className="mt-3 space-y-5">
          {LIGNES.map(([k, l]) => <NumberField key={k} id={f(k)} label={l} value={lignes[k] ?? 0} onChange={ligne(k)} unit="£" max={100_000} />)}
        </div>
      </details>
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField id={f('own')} label="Do you own your home?" value={String(v.own)} onChange={(x) => set('own')(Number(x))} options={[{ value: '0', label: 'No (renting or living with family)' }, { value: '1', label: 'Yes, alone or with someone' }]} help="Owners: a DRO is usually closed if the home is worth more than the mortgage. Card and loan lenders cannot take your home without going to court first." />
        {v.own === 1 && <NumberField id={f('home')} label="Home value today" value={v.home} onChange={set('home')} unit="£" max={10_000_000} />}
        {v.own === 1 && <NumberField id={f('secured')} label="Mortgage and secured loans left" value={v.secured} onChange={set('secured')} unit="£" max={10_000_000} />}
      </div>
      <details className="rounded-lg border border-navy-200 px-3 py-2" data-repli>
        <summary className="cursor-pointer text-sm font-medium text-navy-700">Savings, valuables and car (optional, tap to add): savings {gbp(v.assets)} · car {gbp(v.vehicle)}</summary>
        <div className="mt-3 grid gap-5 sm:grid-cols-2">
          <NumberField id={f('assets')} label="Savings and valuables" value={v.assets} onChange={set('assets')} unit="£" max={10_000_000} />
          <NumberField id={f('vehicle')} label="Car value today" value={v.vehicle} onChange={set('vehicle')} unit="£" max={1_000_000} help="Car on finance? Put the loan in your debts; count the car only if you own it outright." />
        </div>
      </details>
      <p className="text-sm font-medium text-navy-700">No button to press: the result below updates as you type.</p>
    </>
  );
  const result = (
    <>
      <MentionExemple lang="en" touched={touched} modifiables={8} suppose={`Example for £${num(v.debts)} of debts and £${num(surplus)} left each month`} />
      <Head label={ex ? `Not your result: someone with ${gbp(v.debts)} of debts` : 'Closest option for you'} value={ex ? `Example: ${best[0].toLowerCase()}${best.slice(1)}` : best} rappel={ex ? '' : undefined} sub={`${bestWhy}. Money left each month: ${gbp(surplus)}.`} />
      <Note>Estimates from the official limits, not advice. A free adviser (StepChange, National Debtline, MoneyHelper) checks your budget and sets any of these up at no cost.</Note>
    </>
  );
  const after = (
    <div className="mt-6 grid gap-3 md:grid-cols-2" data-options>
      <ul className="md:col-span-2 list-disc space-y-1 pl-5 text-sm text-navy-900" data-priorites>
        <li><strong>Reminder call, text, email or letter, even from solicitors?</strong> It is not bailiffs. Reply, ask for a payment plan or talk to a free adviser.</li>
        <li><strong>Pay these first:</strong> rent or mortgage, council tax, energy, court fines.</li>
        <li><strong>Court claim form?</strong> Reply within 14 days.</li>
        <li><strong>Behind on gas or electricity?</strong> Suppliers must offer a payment plan first; cutting you off is rare. Ask your supplier for a plan.</li>
        <li><strong>Partner died?</strong> Debts only in their name are paid from what they left, not by you; joint debts are yours. Check with a free adviser before paying.</li>
        <li><strong>Being chased?</strong> A free adviser can pause chasing and interest for 60 days: <a className="underline" href="/en/breathing-space/">breathing space</a> · <a className="underline" href="/en/bailiffs/">bailiff fees</a> · <a className="underline" href="/en/council-tax-arrears/">council tax arrears</a>.</li>
      </ul>
      {list.map((o) => (
        <a key={o.id} href={o.href} className="block rounded-lg border border-navy-200 p-4 no-underline hover:border-accent-300 hover:bg-accent-50">
          <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"><span className="font-semibold text-navy-900">{o.name}</span><span className={`rounded border px-2 py-0.5 text-xs font-semibold ${BADGE_CLS[o.status]}`}>{o.badge ?? (ex ? BADGE_EX : BADGE)[o.status]}</span></span>
          <span className="mt-1 block text-sm text-navy-800">{o.why}</span>
          <span className="mt-1 block text-sm text-navy-700">{o.what}</span>
          {o.status !== 'closed' && <span className="mt-2 block text-sm text-navy-800">Cost: {o.cost} · Length: {o.length}</span>}
          {o.status !== 'closed' && <span className="mt-1 block text-sm font-semibold text-navy-900">Written off: {o.writeOff}</span>}
        </a>
      ))}
      <div className="md:col-span-2 rounded-lg border-l-4 border-[#C8102E] bg-[#EEF2FA] p-4" data-aide>
        <p className="font-semibold text-navy-900">Next step: talk to a free adviser</p>
        <p className="mt-1 text-sm text-navy-800">They check your budget, tell you which option fits and set it up at no cost. No sales, no commission.</p>
        <p className="mt-3 flex flex-wrap gap-3"><a className="bouton" href={P.sources.stepChange.url} target="_blank" rel="nofollow noopener noreferrer">StepChange (free, online or phone) →</a><a className="bouton" href={P.sources.nationalDebtline.url} target="_blank" rel="nofollow noopener noreferrer">National Debtline (free, phone or webchat) →</a><a className="bouton" href={P.sources.moneyHelper.url} target="_blank" rel="nofollow noopener noreferrer">MoneyHelper adviser finder →</a></p>
      </div>
    </div>
  );
  return <Shell id="options" form={form} result={result} after={after} />;
}
