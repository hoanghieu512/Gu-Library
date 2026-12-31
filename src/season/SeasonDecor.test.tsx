import { render } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { prefs } from '../test/fakePreferences';
import { useSeasonTheme } from './seasonTheme';
import SeasonDecor from './SeasonDecor';
import { SEASON_DECOR_SLOTS } from './decorSlots';

vi.mock('@capacitor/preferences', () => import('../test/fakePreferences'));
vi.mock('@capacitor/app', () => ({ App: { addListener: async () => ({ remove() {} }) } }));

function Theme() { useSeasonTheme(); return null; }

beforeEach(() => {
  prefs.clear();
  vi.useFakeTimers({ toFake: ['Date'] });
});
afterEach(() => { vi.useRealTimers(); });

describe.each(SEASON_DECOR_SLOTS)('SeasonDecor %s', (slot) => {
  it.each([
    ['an ordinary day', new Date(2027, 2, 1, 10)],
    ['Noel', new Date(2026, 11, 24, 10)],
  ])('draws nothing on %s', (_name, date) => {
    vi.setSystemTime(date);
    const { container } = render(<><Theme /><SeasonDecor slot={slot} /></>);
    expect(container.innerHTML).toBe('');
  });

  it('is a hidden, untappable picture during Tet', () => {
    vi.setSystemTime(new Date(2027, 1, 6, 10));
    const { container } = render(<><Theme /><SeasonDecor slot={slot} /></>);
    const root = container.firstElementChild as HTMLElement;
    expect(root.dataset.decor).toBe(slot);
    expect(root.getAttribute('aria-hidden')).toBe('true');
    expect(getComputedStyle(root).pointerEvents).toBe('none');
    const images = [...root.querySelectorAll('img')];
    expect(images.length).toBeGreaterThan(0);
    for (const img of images) expect(img.getAttribute('alt')).toBe('');
    expect(root.textContent).toBe('');
  });
});

describe('SeasonDecor shelfBranch', () => {
  it('grows from behind the bookcase: the cut end sits below its top edge and is clipped there', () => {
    vi.setSystemTime(new Date(2027, 1, 6, 10));
    const { container } = render(<><Theme /><SeasonDecor slot="shelfBranch" /></>);
    const box = container.firstElementChild as HTMLElement;
    const img = box.querySelector('img') as HTMLElement;
    expect(box.style.bottom).toBe('-4px');
    expect(box.style.clipPath).toMatch(/^inset\(-\d+px -\d+px 0(px)?\)$/);
    const drop = Number(/translateY\((\d+)px\)/.exec(img.style.transform)?.[1]);
    const cutEndAboveBoxBottom = 150 * (201 / 450) * (1 - 0.67);
    expect(drop).toBeGreaterThan(cutEndAboveBoxBottom + 5);
  });
});
