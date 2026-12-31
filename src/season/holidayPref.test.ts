import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { Preferences } from '@capacitor/preferences';
import { prefs } from '../test/fakePreferences';
import { getHolidayEnabled, setHolidayEnabled, onHolidayChanged, HOLIDAY_PREF_KEY } from './holidayPref';

vi.mock('@capacitor/preferences', () => import('../test/fakePreferences'));

beforeEach(() => prefs.clear());
afterEach(() => vi.restoreAllMocks());

describe('holidayPref', () => {
  it('is on when nothing is stored', async () => {
    expect(await getHolidayEnabled()).toBe(true);
  });

  it('turning it off stores "off" under holiday_decor (the key the Android clip reads)', async () => {
    await setHolidayEnabled(false);
    expect(HOLIDAY_PREF_KEY).toBe('holiday_decor');
    expect(prefs.get('holiday_decor')).toBe('off');
    expect(await getHolidayEnabled()).toBe(false);
  });

  it('turning it back on removes the key', async () => {
    prefs.set('holiday_decor', 'off');
    await setHolidayEnabled(true);
    expect(prefs.has('holiday_decor')).toBe(false);
    expect(await getHolidayEnabled()).toBe(true);
  });

  it('a failed read rejects instead of guessing', async () => {
    vi.spyOn(Preferences, 'get').mockRejectedValue(new Error('storage'));
    await expect(getHolidayEnabled()).rejects.toThrow('storage');
  });

  it('tells listeners after each write, until they unsubscribe', async () => {
    const seen: boolean[] = [];
    const off = onHolidayChanged((on) => seen.push(on));
    await setHolidayEnabled(false);
    await setHolidayEnabled(true);
    off();
    await setHolidayEnabled(false);
    expect(seen).toEqual([false, true]);
  });
});
