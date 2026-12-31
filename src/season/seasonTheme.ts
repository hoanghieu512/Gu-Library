import { useEffect, useState, useSyncExternalStore } from 'react';
import { App } from '@capacitor/app';
import { decoratedSeason, seasonForDate, type DecoratedSeason } from './season';
import { getHolidayEnabled, onHolidayChanged } from './holidayPref';

let active: DecoratedSeason | null = null;
const subscribers = new Set<() => void>();

function setActive(next: DecoratedSeason | null) {
  if (next === active) return;
  active = next;
  for (const s of [...subscribers]) s();
}

function seasonToday(): DecoratedSeason | null {
  const now = new Date();
  return decoratedSeason(seasonForDate(now.getFullYear(), now.getMonth() + 1, now.getDate()));
}

function subscribe(cb: () => void): () => void {
  subscribers.add(cb);
  return () => { subscribers.delete(cb); };
}

export function useActiveSeason(): DecoratedSeason | null {
  return useSyncExternalStore(subscribe, () => active);
}

export function useSeasonTheme(): void {
  useState(() => { setActive(seasonToday()); return null; });

  useEffect(() => {
    let switchOn: boolean | null = null;
    let latestRead = 0;
    let alive = true;

    const apply = () => setActive(switchOn === false ? null : seasonToday());
    const settle = (read: number, on: boolean) => {
      if (!alive || read !== latestRead) return;
      switchOn = on;
      apply();
    };

    apply();
    const firstRead = ++latestRead;
    getHolidayEnabled().then((on) => settle(firstRead, on), () => settle(firstRead, false));
    const offSwitch = onHolidayChanged((on) => { latestRead++; switchOn = on; apply(); });
    const resume = App.addListener('resume', apply);
    return () => {
      alive = false;
      offSwitch();
      resume.then((h) => h.remove()).catch(() => {});
      setActive(null);
    };
  }, []);
}
