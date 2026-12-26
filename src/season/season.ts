export type Season = 'none' | 'halloween' | 'noel' | 'tet';

export type DecoratedSeason = 'tet';
const DECORATED_SEASONS: readonly DecoratedSeason[] = ['tet'];

function isTet2027(year: number, month: number, day: number): boolean {
  if (year === 2026) return month === 12 && day === 31;
  return year === 2027 && (month === 1 || (month === 2 && day <= 20));
}

export function seasonForDate(year: number, month: number, day: number): Season {
  if (isTet2027(year, month, day)) return 'tet';
  if (month === 10 && day >= 24) return 'halloween';
  if (month === 11 || month === 12) return 'noel';
  return 'none';
}

export function decoratedSeason(s: Season): DecoratedSeason | null {
  return (DECORATED_SEASONS as readonly string[]).includes(s) ? (s as DecoratedSeason) : null;
}

export function parseSeasonCases(text: string): Array<{ year: number; month: number; day: number; season: Season }> {
  return text.split('\n')
    .map((line) => line.trim())
    .filter((line) => line)
    .map((line) => {
      const [date, season] = line.split(/\s+/);
      const [year, month, day] = date.split('-').map(Number);
      return { year, month, day, season: season as Season };
    });
}
