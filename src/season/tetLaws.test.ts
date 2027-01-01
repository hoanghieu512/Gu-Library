import { describe, it, expect } from 'vitest';
import { TET_LAWS, findTetLaws, lawOfDay } from './tetLaws';
import type { FoundLaw } from './tetLaws';
import { seasonForDate } from './season';
import { emptyIndex, indexDoc, mergeShards } from '../search/invertedIndex';
import type { SidecarUnit } from '../search/invertedIndex';

describe('TET_LAWS', () => {
  it('holds 32 questions with unique ids', () => {
    expect(TET_LAWS).toHaveLength(32);
    expect(new Set(TET_LAWS.map((l) => l.id)).size).toBe(32);
  });

  it('ends every question with a question mark and holds no em dash', () => {
    for (const law of TET_LAWS) {
      expect(law.question.endsWith('?'), law.id).toBe(true);
      expect(JSON.stringify(law).includes('\u2014'), law.id).toBe(false);
    }
  });

  it('points every question at an article and quotes it', () => {
    for (const law of TET_LAWS) {
      expect(law.at, law.id).toMatch(/^(Khoản \d+ · )?Điều \d+$/);
      expect(law.quote.length, law.id).toBeGreaterThan(0);
      for (const part of law.quote) expect(part.trim(), law.id).not.toBe('');
    }
  });

  it('pins three questions to days inside the Tet season', () => {
    const pinned = TET_LAWS.filter((l) => l.pinned);
    expect(Object.fromEntries(pinned.map((l) => [l.id, l.pinned]))).toEqual({
      fish: '2027-01-30',
      cracker: '2027-02-05',
      'gift-back': '2027-02-06',
    });
    for (const law of pinned) {
      const [year, month, day] = law.pinned!.split('-').map(Number);
      expect(seasonForDate(year, month, day), law.id).toBe('tet');
    }
  });
});

const treeText = '… nếu rễ cây, cành cây vượt quá ranh giới thì phải xén rễ,\ncắt; tỉa cành phần vượt quá, trừ trường hợp có thỏa thuận khác.';
const tree: SidecarUnit = { label: 'Khoản 2', path: ['Chương XI', 'Điều 175'], page: 43, text: treeText };
const hen: SidecarUnit = {
  label: 'Khoản 1',
  path: ['Điều 232'],
  page: 55,
  text: 'Người bắt được phải thông báo công khai để chủ sở hữu gia cầm biết mà nhận lại.',
};
const cracker = (text: string): SidecarUnit => ({ label: 'Khoản 1', path: ['Điều 6'], page: 5, text });

const indexOf = (...docs: SidecarUnit[][]) => mergeShards(docs.map((units, i) =>
  indexDoc({ pdfUri: `u:${i}`, name: `doc ${i}`, mon: 'mon' }, { units })));

describe('findTetLaws', () => {
  it('finds the article across line breaks and other punctuation', () => {
    const found = findTetLaws(indexOf([tree]));
    expect(found).toHaveLength(1);
    expect(found[0].law.id).toBe('tree');
    expect(found[0].pdfUri).toBe('u:0');
    expect(found[0].page).toBe(43);
  });

  it('ignores the same text under another article', () => {
    expect(findTetLaws(indexOf([{ ...tree, path: ['Chương XI', 'Điều 176'] }]))).toEqual([]);
  });

  it('ignores a quote whose last word only starts the same', () => {
    const text = 'thì phải xén rễ, cắt, tỉa cành phần vượt quách';
    expect(findTetLaws(indexOf([{ ...tree, text }]))).toEqual([]);
  });

  it('finds a quote whose parts sit apart in the text', () => {
    const text = 'Cấm các hoạt động đầu tư kinh doanh sau đây: a) Kinh doanh mại dâm; h) Kinh doanh pháo nổ.';
    expect(findTetLaws(indexOf([cracker(text)])).map((f) => f.law.id)).toEqual(['cracker']);
  });

  it('needs every part of a quote', () => {
    const text = 'Cấm các hoạt động đầu tư kinh doanh sau đây: a) Kinh doanh mại dâm.';
    expect(findTetLaws(indexOf([cracker(text)]))).toEqual([]);
  });

  it('skips a document that holds the passage twice', () => {
    expect(findTetLaws(indexOf([tree, tree], [tree])).map((f) => f.pdfUri)).toEqual(['u:1']);
  });

  it('takes the first of two documents that hold it once', () => {
    expect(findTetLaws(indexOf([tree], [tree])).map((f) => f.pdfUri)).toEqual(['u:0']);
  });

  it('finds nothing when the only document holds it twice', () => {
    expect(findTetLaws(indexOf([tree, tree]))).toEqual([]);
  });

  it('returns the laws in list order', () => {
    expect(findTetLaws(indexOf([hen, tree])).map((f) => f.law.id)).toEqual(['tree', 'hen']);
  });

  it('finds nothing in an empty index', () => {
    expect(findTetLaws(emptyIndex())).toEqual([]);
  });
});

describe('lawOfDay', () => {
  const all: FoundLaw[] = TET_LAWS.map((law) => ({ law, pdfUri: 'u:' + law.id, page: 1 }));
  const withoutFish = all.filter((f) => f.law.id !== 'fish');
  const only = (id: string) => all.filter((f) => f.law.id === id);
  const idOn = (found: FoundLaw[], date: string) => {
    const [year, month, day] = date.split('-').map(Number);
    return lawOfDay(found, year, month, day)?.law.id ?? null;
  };

  it.each([
    ['all', '2026-12-31', 'tree', all],
    ['all', '2027-01-01', 'hen', all],
    ['all', '2027-01-29', 'tree', all],
    ['all', '2027-01-30', 'fish', all],
    ['all', '2027-01-31', 'hen', all],
    ['all', '2027-02-04', 'promise', all],
    ['all', '2027-02-05', 'cracker', all],
    ['all', '2027-02-06', 'gift-back', all],
    ['all', '2027-02-07', 'gift-cond', all],
    ['all', '2027-02-20', 'pay', all],
    ['all without fish', '2027-01-30', 'hen', withoutFish],
    ['all without fish', '2027-01-31', 'deadline', withoutFish],
    ['only tree', '2027-02-06', 'tree', only('tree')],
    ['only fish', '2027-01-10', null, only('fish')],
    ['none', '2027-02-06', null, []],
    ['all', '2026-12-30', null, all],
  ] as const)('with %s found, %s gives %s', (_, date, expected, found) => {
    expect(idOn([...found], date)).toBe(expected);
  });

  it('shows every question between 15/1 and 20/2', () => {
    const shown = new Set<string | null>();
    for (let i = 0; i < 37; i++) {
      const d = new Date(Date.UTC(2027, 0, 15 + i));
      shown.add(lawOfDay(all, d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate())?.law.id ?? null);
    }
    expect([...shown].sort()).toEqual(TET_LAWS.map((l) => l.id).sort());
  });
});
