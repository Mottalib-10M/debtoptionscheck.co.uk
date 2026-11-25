import { describe, it, expect } from 'vitest';
import { rows, closest } from '../src/components/calc/OptionsTool';

const base = { nation: 0, debts: 12000, income: 1450, spending: 1390, own: 0, assets: 0, vehicle: 0, home: 0, secured: 0 };

describe('home options checker', () => {
  it('example household: DRO open and named as the closest option', () => {
    const l = rows(base, true);
    expect(l.find((o) => o.id === 'dro')?.status).toBe('open');
    expect(closest(l)[0]).toBe('Debt relief order');
  });
  it('£15 over the DRO limit: "just over", with the example wording only in example mode', () => {
    const v = { ...base, spending: 1360 }; // £90 left
    const ex = rows(v, true).find((o) => o.id === 'dro')!;
    const own = rows(v, false).find((o) => o.id === 'dro')!;
    expect(ex.status).toBe('near');
    expect(ex.why.startsWith('In this example')).toBe(true);
    expect(own.why.startsWith('Not for you yet')).toBe(true);
    expect(closest(rows(v, false))[1].startsWith('£15')).toBe(true);
  });
});

import bailiffs from '../src/lib/minis/bailiffs';
it('bailiffs: collector-only stage shows no bailiff fees', () => {
  const r = bailiffs().run({ debt: 2500, stage: 3, hc: 0 } as never, {} as never);
  expect(r.head[1]).toBe('£0.00');
});
