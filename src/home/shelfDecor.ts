export type ShelfPiece = 'scene' | 'melon' | 'goat';

const ROOM_NEEDED: Record<ShelfPiece, number> = { scene: 165, melon: 70, goat: 45 };

export function rowFreeWidths(
  rows: number[][], widths: number[], shelfWidth: number, gap: number, lastRowExtra: number,
): number[] {
  return rows.map((row, i) => {
    const books = row.reduce((sum, book) => sum + widths[book], 0) + gap * Math.max(0, row.length - 1);
    const extra = i === rows.length - 1 ? lastRowExtra : 0;
    return Math.max(0, shelfWidth - books - extra);
  });
}

export function placeShelfDecor(free: number[]): Array<ShelfPiece | null> {
  const placed: Array<ShelfPiece | null> = free.map(() => null);
  const lowestRowFor = (piece: ShelfPiece) =>
    free.reduce((lowest, room, i) => (room >= ROOM_NEEDED[piece] ? i : lowest), -1);

  const sceneRow = lowestRowFor('scene');
  const melonRow = sceneRow < 0 ? lowestRowFor('melon') : -1;
  if (sceneRow >= 0) placed[sceneRow] = 'scene';
  if (melonRow >= 0) placed[melonRow] = 'melon';

  const goatRow = free.findIndex((room, i) => placed[i] === null && room >= ROOM_NEEDED.goat);
  if (goatRow >= 0) placed[goatRow] = 'goat';
  return placed;
}
