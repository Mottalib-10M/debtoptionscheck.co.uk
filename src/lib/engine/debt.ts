/**
 * Moteur du site : fonctions pures, toutes les valeurs lues dans params-2026.json (RECETTE §4).
 * Angleterre et pays de Galles sauf mention ; l'Écosse et l'Irlande du Nord sont dites à part.
 */
import raw from '../../data/params-2026.json';
const P = raw;

export type Nation = 'ew' | 'scot' | 'ni';
const r2 = (x: number) => Math.round(x * 100) / 100;
const pos = (x: number | undefined) => (typeof x === "number" && Number.isFinite(x) && x > 0 ? x : 0);

/* ---------------- Dates (ISO AAAA-MM-JJ, sans fuseau) ---------------- */
export function addMonths(iso: string, months: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1 + months, 1));
  const last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
  t.setUTCDate(Math.min(d, last));
  return t.toISOString().slice(0, 10);
}
export const addYears = (iso: string, years: number) => addMonths(iso, years * 12);
export function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}
export function daysBetween(a: string, b: string): number {
  const t = (s: string) => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
  return Math.round((t(b) - t(a)) / 86400000);
}
/** Date ISO à partir d'un mois (1-12) et d'une année, jour 1 par défaut. */
export const isoOf = (year: number, month: number, day = 1) => `${String(Math.round(year)).padStart(4, '0')}-${String(Math.min(12, Math.max(1, Math.round(month)))).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

/* ---------------- Debt relief order ---------------- */
export interface DroIn { debts: number; surplus: number; assets: number; vehicle: number; nation?: Nation; livedEW3y?: boolean; droLast6y?: boolean; inOtherProcedure?: boolean }
export interface DroCheck { key: 'debts' | 'surplus' | 'assets' | 'vehicle' | 'nation' | 'residence' | 'repeat' | 'other'; ok: boolean; value: number; limit: number }
export function droCheck(i: DroIn) {
  const D = P.dro;
  const checks: DroCheck[] = [
    { key: 'debts', ok: pos(i.debts) <= D.maxDebt, value: pos(i.debts), limit: D.maxDebt },
    { key: 'surplus', ok: i.surplus <= D.maxSurplusMonthly, value: i.surplus, limit: D.maxSurplusMonthly },
    { key: 'assets', ok: pos(i.assets) <= D.maxAssets, value: pos(i.assets), limit: D.maxAssets },
    // Véhicule : « worth less than £4,000 » (GOV.UK, règle 9.9 des Insolvency Rules 2016 modifiée) : strictement inférieur.
    { key: 'vehicle', ok: pos(i.vehicle) < D.maxVehicle || pos(i.vehicle) === 0, value: pos(i.vehicle), limit: D.maxVehicle },
    { key: 'nation', ok: (i.nation ?? 'ew') === 'ew', value: 0, limit: 0 },
    { key: 'residence', ok: i.livedEW3y !== false, value: 0, limit: D.residenceYears },
    { key: 'repeat', ok: !i.droLast6y, value: 0, limit: D.repeatYears },
    { key: 'other', ok: !i.inOtherProcedure, value: 0, limit: 0 },
  ];
  return { eligible: checks.every((c) => c.ok), failed: checks.filter((c) => !c.ok), checks };
}

/* ---------------- IVA ---------------- */
export interface IvaIn { debt: number; monthly: number; fees?: number; homeValue?: number; secured?: number }
export function availableEquity(homeValue = 0, secured = 0) { return Math.max(0, pos(homeValue) * P.iva.equityShare - pos(secured)); }
export function ivaEstimate(i: IvaIn) {
  const debt = pos(i.debt);
  const monthly = pos(i.monthly);
  const equity = availableEquity(i.homeValue, i.secured);
  const months = P.iva.standardMonths + (equity > P.iva.equityThreshold ? P.iva.equityExtraMonths : 0);
  const paidIn = monthly * months;
  const fees = Math.min(i.fees ?? P.iva.averageFees, paidIn);
  const toCreditors = Math.min(debt, Math.max(0, paidIn - fees));
  const writtenOff = Math.max(0, debt - toCreditors);
  return {
    months, equity, paidIn: r2(paidIn), fees: r2(fees), toCreditors: r2(toCreditors), writtenOff: r2(writtenOff),
    pPerPound: debt > 0 ? toCreditors / debt : 0,
    belowTypicalSurplus: monthly < P.iva.typicalMinSurplus,
    belowTypicalDebt: debt < P.iva.typicalMinDebt,
    paysInFull: paidIn - fees >= debt,
  };
}

/* ---------------- Plan de remboursement (DMP) ---------------- */
/** Nombre de mois pour rembourser `debt` à `monthly` par mois, intérêt annuel `apr` (0 = gelé). Infinity si jamais. */
export function dmpMonths(debt: number, monthly: number, apr = 0, feeMonthly = 0): number {
  const d = pos(debt); const pay = pos(monthly) - pos(feeMonthly);
  if (d === 0) return 0;
  if (pay <= 0) return Infinity;
  const i = pos(apr) / 12;
  if (i === 0) return Math.ceil(d / pay - 1e-9);
  if (pay <= d * i) return Infinity;
  return Math.ceil(-Math.log(1 - (d * i) / pay) / Math.log(1 + i) - 1e-9);
}

/* ---------------- Faillite ---------------- */
export function bankruptcyEstimate(i: { debt: number; surplus: number; homeValue?: number; secured?: number }) {
  const B = P.bankruptcy;
  const ipaMonthly = pos(i.surplus);
  const ipaTotal = ipaMonthly * B.ipaMaxMonths;
  const equity = Math.max(0, pos(i.homeValue) - pos(i.secured));
  return { fee: B.fee, ipaMonthly, ipaTotal, ipaMonths: ipaMonthly > 0 ? B.ipaMaxMonths : 0, equity, homeAtRisk: equity > B.homeEquityThreshold, dischargeMonths: B.dischargeMonths, totalCost: B.fee + ipaTotal };
}

/* ---------------- Trust deed (Écosse) ---------------- */
export function trustDeedEstimate(debt: number, monthly: number, fees = 0) {
  const T = P.trustDeed;
  const paidIn = pos(monthly) * T.paymentMonths;
  const toCreditors = Math.min(pos(debt), Math.max(0, paidIn - pos(fees)));
  return { eligible: pos(debt) >= T.minDebt, months: T.paymentMonths, paidIn, toCreditors, writtenOff: Math.max(0, pos(debt) - toCreditors) };
}

/* ---------------- Frais d'huissier (Taking Control of Goods) ---------------- */
export type TcgStage = 'compliance' | 'enforcement' | 'sale' | 'enforcement2';
/** Frais cumulés jusqu'à l'étape atteinte. `highCourt` : bref de la High Court (Table 2). `old` : barème d'avant le 1er mai 2026. */
export function bailiffFees(debt: number, stage: TcgStage, highCourt = false, old = false) {
  const d = pos(debt);
  const lines: Array<{ key: string; fixed: number; pct: number }> = [];
  if (old) {
    const O = P.tcg.before2026; const over = Math.max(0, d - O.threshold) * O.pct;
    lines.push({ key: 'compliance', fixed: O.compliance, pct: 0 });
    if (stage !== 'compliance') lines.push({ key: 'enforcement', fixed: O.enforcement, pct: over });
    if (stage === 'sale') lines.push({ key: 'sale', fixed: O.sale, pct: over });
  } else if (!highCourt) {
    const G = P.tcg.general; const over = Math.max(0, d - G.threshold);
    lines.push({ key: 'compliance', fixed: G.compliance, pct: 0 });
    if (stage !== 'compliance') lines.push({ key: 'enforcement', fixed: G.enforcement, pct: over * G.pctEnforcement });
    if (stage === 'sale') lines.push({ key: 'sale', fixed: G.sale, pct: over * G.pctSale });
  } else {
    const H = P.tcg.highCourt; const over = Math.max(0, d - H.threshold);
    lines.push({ key: 'compliance', fixed: H.compliance, pct: 0 });
    if (stage !== 'compliance') lines.push({ key: 'enforcement', fixed: H.firstEnforcement, pct: over * H.pctFirst });
    if (stage === 'enforcement2' || stage === 'sale') lines.push({ key: 'enforcement2', fixed: H.secondEnforcement, pct: 0 });
    if (stage === 'sale') lines.push({ key: 'sale', fixed: H.sale, pct: over * H.pctSale });
  }
  const fees = r2(lines.reduce((s, l) => s + l.fixed + l.pct, 0));
  return { lines: lines.map((l) => ({ ...l, total: r2(l.fixed + l.pct) })), fees, total: r2(d + fees) };
}

/* ---------------- Retenues sur salaire ---------------- */
export type Period = 'monthly' | 'weekly';
type Band = { upToMonthly: number | null; upToWeekly: number | null; pct: number };
/** Direct Earnings Attachment (DWP) : taux de la table, plafonné pour laisser 60 % du net. */
export function deaDeduction(net: number, period: Period = 'monthly', rate: 'standard' | 'higher' = 'standard', otherOrders = 0) {
  const n = pos(net);
  const table = (P.dea[rate] as Band[]);
  const band = table.find((b) => { const u = period === 'monthly' ? b.upToMonthly : b.upToWeekly; return u === null || n <= u; })!;
  const raw = r2(n * band.pct / 100);
  const room = Math.max(0, n * (1 - P.dea.protectedShare) - pos(otherOrders));
  const deduction = r2(Math.min(raw, room));
  return { pct: band.pct, raw, deduction, capped: deduction < raw, protectedFloor: r2(n * P.dea.protectedShare), admin: deduction > 0 ? P.dea.adminFee : 0, left: r2(n - pos(otherOrders) - deduction - (deduction > 0 ? P.dea.adminFee : 0)) };
}
/** Council tax attachment of earnings order : table de l'annexe 4, 17 % de la tranche haute puis 50 % au-delà. */
export function ctaeoDeduction(net: number, period: Period = 'monthly', nation: 'england' | 'wales' = 'england') {
  const n = pos(net);
  const T = P.ctaeo[nation];
  const table = period === 'monthly' ? T.monthly : T.weekly;
  const topPct = period === 'monthly' ? T.monthlyTopPct : T.weeklyTopPct;
  const band = table.find((b) => n <= b.upTo);
  if (band) return { pct: band.pct, deduction: r2(n * band.pct / 100), top: false };
  const last = table[table.length - 1];
  return { pct: last.pct, deduction: r2(last.upTo * last.pct / 100 + (n - last.upTo) * topPct / 100), top: true };
}
/** Attachment of earnings order du tribunal : le juge fixe le taux normal et le revenu protégé. */
export function aeoDeduction(net: number, normalRate: number, protectedEarnings: number) {
  const n = pos(net);
  const ded = Math.max(0, Math.min(pos(normalRate), n - pos(protectedEarnings)));
  return { deduction: r2(ded), left: r2(n - ded), shortfall: r2(pos(normalRate) - ded) };
}

/* ---------------- CCJ ---------------- */
export function ccjTimeline(judgment: string) {
  const C = P.ccj;
  return { payInFullBy: addMonths(judgment, 1), registerUntil: addYears(judgment, C.registerYears) };
}
/** Intérêt de jugement (county court) : 8 % par an sur un jugement de 5 000 £ ou plus, sauf crédit à la consommation réglementé ; aucun intérêt sur une échéance non encore due. */
export function ccjInterest(amount: number, judgment: string, today: string, opts: { consumerCredit?: boolean; instalments?: boolean } = {}) {
  const a = pos(amount);
  const C = P.ccj;
  const applies = a >= C.interestMin && !opts.consumerCredit && !opts.instalments;
  const days = Math.max(0, daysBetween(judgment, today));
  const daily = applies ? a * C.interestRate / 365 : 0;
  return { applies, reason: a < C.interestMin ? 'under' : opts.consumerCredit ? 'cca' : opts.instalments ? 'instalments' : 'applies', daily: r2(daily), yearly: r2(applies ? a * C.interestRate : 0), toDate: r2(daily * days), days };
}

/* ---------------- Prescription ---------------- */
export function limitationYears(nation: Nation, mortgageShortfall = false) {
  const L = P.limitation;
  if (nation === 'scot') return L.scotYears;
  if (mortgageShortfall) return L.mortgageCapitalYears;
  return nation === 'ni' ? L.niYears : L.ewYears;
}
/** Date à laquelle la dette devient prescrite (statute barred), à partir du dernier paiement ou de la dernière reconnaissance écrite. */
export function statuteBarredDate(lastActivity: string, nation: Nation, mortgageShortfall = false) {
  return addYears(lastActivity, limitationYears(nation, mortgageShortfall));
}

/* ---------------- Breathing space ---------------- */
export function breathingSpace(start: string) {
  const B = P.breathing;
  // Jour 1 = jour de début : le jour 60 est start + 59.
  return { end: addDays(start, B.standardDays - 1), midwayFrom: addDays(start, B.midwayFrom - 1), midwayTo: addDays(start, B.midwayTo - 1), nextAllowed: addMonths(start, B.repeatMonths) };
}

/* ---------------- Charging order ---------------- */
export function chargingOrder(debt: number, consumerCredit: boolean) {
  const min = P.charging.orderForSaleMin;
  return { saleBarred: consumerCredit && pos(debt) < min, min };
}

/* ---------------- Council tax ---------------- */
/** Ce qui devient dû d'un coup quand les échéances sont perdues : le solde de l'année (Angleterre, reg. 23). */
export function councilTaxLostInstalments(annual: number, instalments: number, paid: number) {
  const n = Math.max(1, Math.round(instalments));
  const each = pos(annual) / n;
  const paidCount = Math.min(n, Math.max(0, Math.round(paid)));
  const remaining = r2(pos(annual) - each * paidCount);
  return { each: r2(each), remaining, missed: r2(each), wholeYearDue: remaining };
}

/* ---------------- Synthèse : quelles solutions sont ouvertes ---------------- */
export interface OptionsIn { nation: Nation; debts: number; income: number; spending: number; assets: number; vehicle: number; homeValue: number; secured: number; ivaFees?: number }
export function debtOptions(i: OptionsIn) {
  const surplus = r2(pos(i.income) - pos(i.spending));
  const dro = droCheck({ debts: i.debts, surplus, assets: i.assets + (i.homeValue > 0 ? Math.max(0, i.homeValue - i.secured) : 0), vehicle: i.vehicle, nation: i.nation });
  const iva = ivaEstimate({ debt: i.debts, monthly: surplus, fees: i.ivaFees, homeValue: i.homeValue, secured: i.secured });
  const dmp = dmpMonths(i.debts, surplus);
  const bk = bankruptcyEstimate({ debt: i.debts, surplus, homeValue: i.homeValue, secured: i.secured });
  const td = trustDeedEstimate(i.debts, surplus, i.ivaFees ?? P.iva.averageFees);
  return { surplus, dro, iva, dmp, bankruptcy: bk, trustDeed: td };
}
