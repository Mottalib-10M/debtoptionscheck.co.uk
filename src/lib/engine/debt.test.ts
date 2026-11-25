import { describe, it, expect } from 'vitest';
import { droCheck, ivaEstimate, availableEquity, dmpMonths, bailiffFees, deaDeduction, ctaeoDeduction, ccjInterest, ccjTimeline, statuteBarredDate, breathingSpace, chargingOrder, trustDeedEstimate, bankruptcyEstimate, councilTaxLostInstalments, addMonths, debtOptions, aeoDeduction } from './debt';

describe('DRO (GOV.UK, SI 2024/626, SI 2021/673, SI 2024/622)', () => {
  it('à la limite : 50 000 £ de dettes, 75 £ de reste, 2 000 £ d’actifs → éligible', () => {
    expect(droCheck({ debts: 50000, surplus: 75, assets: 2000, vehicle: 0 }).eligible).toBe(true);
  });
  it('juste au-dessus de chaque borne → refusé, avec le critère nommé', () => {
    expect(droCheck({ debts: 50001, surplus: 0, assets: 0, vehicle: 0 }).failed.map((c) => c.key)).toEqual(['debts']);
    expect(droCheck({ debts: 9000, surplus: 76, assets: 0, vehicle: 0 }).failed.map((c) => c.key)).toEqual(['surplus']);
    expect(droCheck({ debts: 9000, surplus: 0, assets: 2001, vehicle: 0 }).failed.map((c) => c.key)).toEqual(['assets']);
  });
  it('véhicule « worth less than £4,000 » : 3 999 passe, 4 000 non', () => {
    expect(droCheck({ debts: 9000, surplus: 0, assets: 0, vehicle: 3999 }).eligible).toBe(true);
    expect(droCheck({ debts: 9000, surplus: 0, assets: 0, vehicle: 4000 }).eligible).toBe(false);
  });
  it('Écosse : pas de DRO', () => {
    expect(droCheck({ debts: 9000, surplus: 0, assets: 0, vehicle: 0, nation: 'scot' }).failed[0].key).toBe('nation');
  });
});

describe('IVA (Citizens Advice)', () => {
  it('exemple Laura : 200 000 £, 162 000 £ de prêt → 8 000 £ d’équité, pas d’année en plus', () => {
    expect(availableEquity(200000, 162000)).toBe(8000);
    expect(ivaEstimate({ debt: 20000, monthly: 200, homeValue: 200000, secured: 162000 }).months).toBe(60);
  });
  it('équité au-dessus de 10 000 £ → 72 mois', () => {
    expect(ivaEstimate({ debt: 20000, monthly: 200, homeValue: 200000, secured: 150000 }).months).toBe(72);
  });
  it('200 £ × 60 = 12 000 £ versés, 5 000 £ de frais → 7 000 £ aux créanciers, 13 000 £ effacés sur 20 000 £', () => {
    const r = ivaEstimate({ debt: 20000, monthly: 200, fees: 5000 });
    expect(r.paidIn).toBe(12000); expect(r.toCreditors).toBe(7000); expect(r.writtenOff).toBe(13000);
  });
});

describe('DMP', () => {
  it('12 000 £ à 250 £ par mois, intérêts gelés → 48 mois', () => expect(dmpMonths(12000, 250)).toBe(48));
  it('paiement inférieur aux intérêts → jamais', () => expect(dmpMonths(10000, 50, 0.2)).toBe(Infinity));
});

describe('Frais d’huissier (SI 2014/1 Table 1 et 2, au 1er mai 2026)', () => {
  it('dette de 1 500 £ : 79 £ seulement à la mise en demeure', () => expect(bailiffFees(1500, 'compliance').fees).toBe(79));
  it('dette de 2 500 £ à la visite : 79 + 247 + 7,5 % de 600 = 371 £', () => expect(bailiffFees(2500, 'enforcement').fees).toBe(371));
  it('dette de 2 500 £ à la vente : + 116 + 45 = 532 £', () => expect(bailiffFees(2500, 'sale').fees).toBe(532));
  it('sous le seuil de 1 900 £ : pas de pourcentage', () => expect(bailiffFees(1900, 'enforcement').fees).toBe(326));
  it('High Court, 5 000 £, deux visites : 79 + 200 + 7,5 % de 3 800 + 520 = 1 084 £', () => expect(bailiffFees(5000, 'enforcement2', true).fees).toBe(1084));
  it('ancien barème : 75 + 235 + 7,5 % de 1 000 sur 2 500 £ = 385 £', () => expect(bailiffFees(2500, 'enforcement', false, true).fees).toBe(385));
});

describe('DEA (DWP Tables A et B, 2026)', () => {
  it('1 800 £ net par mois, taux standard : 15 % = 270 £', () => { const r = deaDeduction(1800); expect(r.pct).toBe(15); expect(r.deduction).toBe(270); });
  it('bornes inclusives : 430 £ → néant, 430,01 £ → 3 %', () => { expect(deaDeduction(430).pct).toBe(0); expect(deaDeduction(430.01).pct).toBe(3); });
  it('taux majoré au-dessus de 2 240 £ : 40 %, plafonné par les 60 % protégés quand d’autres ordres existent', () => {
    const r = deaDeduction(3000, 'monthly', 'higher', 500);
    expect(r.pct).toBe(40); expect(r.raw).toBe(1200); expect(r.deduction).toBe(700); expect(r.capped).toBe(true);
  });
  it('hebdomadaire 300 £ standard → 11 %', () => expect(deaDeduction(300, 'weekly').pct).toBe(11));
});

describe('Council tax attachment (annexe 4)', () => {
  it('Angleterre, 1 500 £ net par mois → 12 % = 180 £', () => expect(ctaeoDeduction(1500).deduction).toBe(180));
  it('Angleterre, 3 000 £ : 17 % de 2 860 + 50 % de 140 = 556,20 £', () => expect(ctaeoDeduction(3000).deduction).toBe(556.2));
  it('Pays de Galles, 1 500 £ → 17 %', () => expect(ctaeoDeduction(1500, 'monthly', 'wales').pct).toBe(17));
});

describe('CCJ', () => {
  it('payer dans le mois, registre 6 ans', () => expect(ccjTimeline('2026-01-31')).toEqual({ payInFullBy: '2026-02-28', registerUntil: '2032-01-31' }));
  it('6 000 £, 365 jours, hors crédit → 480 £ d’intérêts', () => expect(ccjInterest(6000, '2025-11-25', '2026-11-25').toDate).toBe(480));
  it('4 999 £ → pas d’intérêts ; crédit réglementé → pas d’intérêts', () => {
    expect(ccjInterest(4999, '2025-11-25', '2026-11-25').applies).toBe(false);
    expect(ccjInterest(8000, '2025-11-25', '2026-11-25', { consumerCredit: true }).reason).toBe('cca');
  });
});

describe('Prescription, breathing space, trust deed, charging order, faillite, council tax', () => {
  it('6 ans en Angleterre, 5 en Écosse, 12 pour un reliquat de prêt immobilier', () => {
    expect(statuteBarredDate('2020-03-15', 'ew')).toBe('2026-03-15');
    expect(statuteBarredDate('2020-03-15', 'scot')).toBe('2025-03-15');
    expect(statuteBarredDate('2020-03-15', 'ew', true)).toBe('2032-03-15');
  });
  it('breathing space du 1er décembre 2026 : jour 60 le 29 janvier 2027, revue du 25 au 35e jour', () => {
    expect(breathingSpace('2026-12-01')).toEqual({ end: '2027-01-29', midwayFrom: '2026-12-25', midwayTo: '2027-01-04', nextAllowed: '2027-12-01' });
  });
  it('trust deed : 5 000 £ minimum, 48 mois', () => { expect(trustDeedEstimate(4999, 100).eligible).toBe(false); expect(trustDeedEstimate(5000, 100).paidIn).toBe(4800); });
  it('order for sale barred under £1,000 on a consumer credit debt', () => { expect(chargingOrder(999, true).saleBarred).toBe(true); expect(chargingOrder(999, false).saleBarred).toBe(false); });
  it('faillite : 680 £, IPA 36 mois', () => expect(bankruptcyEstimate({ debt: 30000, surplus: 100 }).totalCost).toBe(680 + 3600));
  it('council tax 1 800 £ en 10 échéances, 3 payées → 1 260 £ dus d’un coup', () => expect(councilTaxLostInstalments(1800, 10, 3).wholeYearDue).toBe(1260));
  it('aeo : protégé 1 200 £ sur 1 300 £ net, taux 200 £ → 100 £', () => expect(aeoDeduction(1300, 200, 1200).deduction).toBe(100));
  it('addMonths garde la fin de mois', () => expect(addMonths('2027-03-31', -1)).toBe('2027-02-28'));
  it('synthèse : un propriétaire avec équité sort du DRO', () => {
    const r = debtOptions({ nation: 'ew', debts: 15000, income: 1500, spending: 1450, assets: 0, vehicle: 0, homeValue: 150000, secured: 140000 });
    expect(r.dro.eligible).toBe(false); expect(r.surplus).toBe(50);
  });
});
