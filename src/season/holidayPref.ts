import { Preferences } from '@capacitor/preferences';

export const HOLIDAY_PREF_KEY = 'holiday_decor';

type Listener = (on: boolean) => void;
const listeners = new Set<Listener>();

export async function getHolidayEnabled(): Promise<boolean> {
  const { value } = await Preferences.get({ key: HOLIDAY_PREF_KEY });
  return value !== 'off';
}

export async function setHolidayEnabled(on: boolean): Promise<void> {
  if (on) await Preferences.remove({ key: HOLIDAY_PREF_KEY });
  else await Preferences.set({ key: HOLIDAY_PREF_KEY, value: 'off' });
  for (const l of [...listeners]) l(on);
}

export function onHolidayChanged(cb: Listener): () => void {
  listeners.add(cb);
  return () => { listeners.delete(cb); };
}
