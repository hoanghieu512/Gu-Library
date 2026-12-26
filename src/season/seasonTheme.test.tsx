import { render, screen, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { Preferences } from '@capacitor/preferences';
import { prefs } from '../test/fakePreferences';
import { useSeasonTheme, useActiveSeason } from './seasonTheme';
import { setHolidayEnabled } from './holidayPref';

vi.mock('@capacitor/preferences', () => import('../test/fakePreferences'));
const app = vi.hoisted(() => ({} as Record<string, () => void>));
vi.mock('@capacitor/app', () => ({
  App: { addListener: async (ev: string, cb: () => void) => { app[ev] = cb; return { remove() { delete app[ev]; } }; } },
}));

function Probe() {
  useSeasonTheme();
  return <div data-testid="season">{useActiveSeason() ?? 'none'}</div>;
}

const season = () => screen.getByTestId('season').textContent;
const at = (y: number, m: number, d: number) => vi.setSystemTime(new Date(y, m - 1, d, 10, 0, 0));

beforeEach(() => {
  prefs.clear();
  vi.useFakeTimers({ toFake: ['Date'] });
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('season theme', () => {
  it('decorates from the first render in the Tet window', () => {
    at(2027, 2, 6);
    render(<Probe />);
    expect(season()).toBe('tet');
  });

  it('takes the decoration off once the switch reads off', async () => {
    at(2027, 2, 6);
    prefs.set('holiday_decor', 'off');
    render(<Probe />);
    await waitFor(() => expect(season()).toBe('none'));
  });

  it('a failed switch read ends with no decoration', async () => {
    at(2027, 2, 6);
    vi.spyOn(Preferences, 'get').mockRejectedValue(new Error('storage'));
    render(<Probe />);
    await waitFor(() => expect(season()).toBe('none'));
  });

  it.each([
    ['Noel', 2026, 12, 24],
    ['Halloween', 2026, 10, 28],
    ['an ordinary day', 2027, 3, 1],
  ])('never decorates on %s', async (_name, y, m, d) => {
    at(y, m, d);
    render(<Probe />);
    expect(season()).toBe('none');
    await act(async () => {});
    expect(season()).toBe('none');
  });

  it('drops the decoration on resume after the last night of Tet', async () => {
    at(2027, 2, 20);
    render(<Probe />);
    await waitFor(() => expect(app.resume).toBeDefined());
    expect(season()).toBe('tet');
    at(2027, 2, 21);
    await act(async () => { app.resume(); });
    expect(season()).toBe('none');
  });

  it('follows the switch without a restart', async () => {
    at(2027, 2, 6);
    render(<Probe />);
    await act(async () => { await setHolidayEnabled(false); });
    expect(season()).toBe('none');
    await act(async () => { await setHolidayEnabled(true); });
    expect(season()).toBe('tet');
  });

  it('a late switch read does not undo a newer change', async () => {
    at(2027, 2, 6);
    let release: (v: { value: string | null }) => void = () => {};
    vi.spyOn(Preferences, 'get').mockReturnValueOnce(new Promise((r) => { release = r; }));
    render(<Probe />);
    await act(async () => { await setHolidayEnabled(false); });
    await act(async () => { release({ value: null }); });
    expect(season()).toBe('none');
  });
});
