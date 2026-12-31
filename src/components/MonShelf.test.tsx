import { render, screen, act, cleanup } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { prefs } from '../test/fakePreferences';
import { useSeasonTheme } from '../season/seasonTheme';
import { getKhoSnapshot } from '../storage/khoSnapshot';
import { UNFILED } from '../import/prefix';
import type { Mon } from '../storage/types';
import MonShelf from './MonShelf';

vi.mock('@capacitor/preferences', () => import('../test/fakePreferences'));
vi.mock('@capacitor/app', () => ({ App: { addListener: async () => ({ remove() {} }) } }));
vi.mock('../plugins/safNative', () => ({ SafNative: {} }));
vi.mock('../import/inboxRepo', () => ({ listInboxByMon: async () => new Map() }));
vi.mock('../storage/khoSnapshot', () => ({
  getKhoSnapshot: vi.fn(),
  foldSummary: (documents: number) => ({ documents, pending: 0 }),
}));
vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });

const QA_COUNTS = [1, 44, 2, 32, 11, 12, 16, 4, 20, 29, 5];

function kho(counts: number[]): Mon[] {
  const names = [...counts.map((_, i) => `Môn ${i + 1}`), UNFILED];
  const mons = names.map((name) => ({ name, uri: `u:${name}`, meta: {} }) as Mon);
  const monFolders = new Map(mons.map((m, i) => [m.uri, counts[i] ?? 5]));
  vi.mocked(getKhoSnapshot).mockResolvedValue({ monFolders } as never);
  return mons;
}

function Theme() { useSeasonTheme(); return null; }

async function renderShelf(mons: Mon[]) {
  const noop = () => {};
  render(<><Theme /><MonShelf mons={mons} onOpen={noop} onRename={noop} onDelete={noop} onColor={noop} /></>);
  await act(async () => {});
}

const pieces = () => [...document.querySelectorAll<HTMLElement>('[data-decor]')].map((el) => el.dataset.decor);

function booksBeside(slot: string): string[] {
  let el = document.querySelector<HTMLElement>(`[data-decor="${slot}"]`);
  while (el && !el.querySelector('[role="button"]')) el = el.parentElement;
  return [...(el?.querySelectorAll('[role="button"]') ?? [])].map((b) => b.getAttribute('aria-label') ?? '');
}

function bookLayout() {
  return screen.getAllByRole('button').map((b) => {
    const row = b.closest<HTMLElement>('[style*="align-items: flex-end"]');
    const rows = [...document.querySelectorAll('[style*="align-items: flex-end"]')];
    return [b.getAttribute('aria-label'), rows.indexOf(row!), b.parentElement!.style.width, b.style.width];
  });
}

beforeEach(() => {
  prefs.clear();
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2027, 1, 6, 10));
  vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(290);
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('MonShelf during Tet', () => {
  it('puts the goat in the first row and the vase with the melon in the last', async () => {
    await renderShelf(kho(QA_COUNTS));
    expect(pieces().sort()).toEqual(['shelfGoat', 'shelfScene']);
    expect(booksBeside('shelfGoat')[0]).toContain('Môn 1 ');
    expect(booksBeside('shelfScene')[0]).toContain('Môn 11 ');
  });

  it('lays the pieces outside the row flow, so they push no book', async () => {
    await renderShelf(kho(QA_COUNTS));
    const wrappers = [...document.querySelectorAll('[data-decor]')].map((el) => el.parentElement as HTMLElement);
    expect(wrappers).toHaveLength(2);
    for (const wrapper of wrappers) expect(wrapper.style.position).toBe('absolute');
  });

  it('gives way to one more subject: the melon alone', async () => {
    await renderShelf(kho([...QA_COUNTS, 0]));
    expect(pieces().sort()).toEqual(['shelfGoat', 'shelfMelon']);
  });

  it('shows no piece until the documents are counted', async () => {
    const mons = kho(QA_COUNTS);
    let counted: (v: never) => void = () => {};
    const snapshot = await getKhoSnapshot();
    vi.mocked(getKhoSnapshot).mockReturnValue(new Promise((r) => { counted = r; }));
    await renderShelf(mons);
    expect(pieces()).toEqual([]);
    await act(async () => { counted(snapshot as never); });
    expect(pieces()).toHaveLength(2);
  });

  it('leaves every book where it is with the switch off', async () => {
    await renderShelf(kho(QA_COUNTS));
    const decorated = bookLayout();
    expect(new Set(decorated.map((b) => b[1]))).toEqual(new Set([0, 1, 2]));
    cleanup();
    prefs.set('holiday_decor', 'off');
    await renderShelf(kho(QA_COUNTS));
    expect(pieces()).toEqual([]);
    expect(bookLayout()).toEqual(decorated);
  });

  it('is an ordinary shelf out of season', async () => {
    vi.setSystemTime(new Date(2027, 2, 1, 10));
    await renderShelf(kho(QA_COUNTS));
    expect(screen.getAllByRole('button')).toHaveLength(12);
    expect(pieces()).toEqual([]);
  });
});
