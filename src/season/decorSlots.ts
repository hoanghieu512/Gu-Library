export const SEASON_DECOR_SLOTS = [
  'shelfBranch', 'readingTag', 'searchLanterns', 'searchTable', 'addPanda', 'settingsEnvelopes',
  'shelfScene', 'shelfMelon', 'shelfGoat',
] as const;
export type SeasonDecorSlot = typeof SEASON_DECOR_SLOTS[number];
