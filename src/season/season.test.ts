import { describe, it, expect } from 'vitest';
import cases from './season-cases.txt?raw';
import { seasonForDate, decoratedSeason, parseSeasonCases } from './season';

describe('seasonForDate', () => {
  it('matches every shared case (the Java opening clip reads the same file)', () => {
    const parsed = parseSeasonCases(cases);
    expect(parsed).toHaveLength(16);
    for (const c of parsed) {
      const date = `${c.year}-${c.month}-${c.day}`;
      expect(`${date} ${seasonForDate(c.year, c.month, c.day)}`).toBe(`${date} ${c.season}`);
    }
  });
});

describe('parseSeasonCases', () => {
  it('skips blank lines', () => {
    expect(parseSeasonCases('\n2027-02-06 tet\n\n')).toEqual([{ year: 2027, month: 2, day: 6, season: 'tet' }]);
  });
});

describe('decoratedSeason', () => {
  it('only Tet has a decoration set', () => {
    expect(decoratedSeason('tet')).toBe('tet');
    expect(decoratedSeason('noel')).toBeNull();
    expect(decoratedSeason('halloween')).toBeNull();
    expect(decoratedSeason('none')).toBeNull();
  });
});
