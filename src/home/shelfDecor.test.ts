import { describe, it, expect } from 'vitest';
import { packShelves } from './shelf';
import { placeShelfDecor, rowFreeWidths, type ShelfPiece } from './shelfDecor';

const CASES: Array<[number[], Array<ShelfPiece | null>]> = [
  [[45, 23, 171], ['goat', null, 'scene']],
  [[45, 23, 144], ['goat', null, 'melon']],
  [[165], ['scene']],
  [[164], ['melon']],
  [[70], ['melon']],
  [[69], ['goat']],
  [[45], ['goat']],
  [[44], [null]],
  [[171, 171], ['goat', 'scene']],
  [[171, 50, 10], ['scene', 'goat', null]],
  [[100, 80], ['goat', 'melon']],
  [[10, 23, 0], [null, null, null]],
  [[45, 23, 5, 240], ['goat', null, null, 'scene']],
  [[], []],
];

describe('placeShelfDecor', () => {
  it.each(CASES)('free %j gives %j', (free, expected) => {
    expect(placeShelfDecor(free)).toEqual(expected);
  });
});

describe('rowFreeWidths', () => {
  const widths = [26, 68, 28, 68, 43, 45, 52, 31, 59, 68, 33, 83];

  it('measures what the books leave on each row', () => {
    const rows = [[0, 1, 2, 3, 4], [5, 6, 7, 8, 9], [10, 11]];
    expect(packShelves(widths, 290, 3)).toEqual(rows);
    expect(rowFreeWidths(rows, widths, 290, 3, 0)).toEqual([45, 23, 171]);
  });

  it('takes the bookend off the last row only', () => {
    expect(rowFreeWidths([[0]], [33], 290, 3, 19)).toEqual([238]);
    expect(rowFreeWidths([[0], [1]], [33, 33], 290, 3, 19)).toEqual([257, 238]);
  });

  it('never reports negative room for a book wider than the shelf', () => {
    expect(rowFreeWidths([[0]], [80], 70, 2, 0)).toEqual([0]);
  });
});
