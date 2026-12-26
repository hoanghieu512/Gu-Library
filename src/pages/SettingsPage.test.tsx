import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { Preferences } from '@capacitor/preferences';
import { SafNative } from '../plugins/safNative';
import { fakeKho, ROOT, type FakeKho } from '../test/fakeSaf';
import { invalidateKho } from '../storage/khoSnapshot';
import { KHO_UNREADABLE_MESSAGE } from '../plugins/khoUnreadable';
import SettingsPage from './SettingsPage';
import { prefs } from '../test/fakePreferences';
import { useSeasonTheme, useActiveSeason } from '../season/seasonTheme';

vi.mock('@capacitor/preferences', () => import('../test/fakePreferences'));
vi.mock('@capacitor/app', () => ({ App: { addListener: async () => ({ remove: () => {} }) } }));
vi.mock('../plugins/safNative', () => ({ SafNative: {} }));
vi.mock('../sync/useSyncStatus', () => ({ useSyncStatus: () => ({ light: 'unconfigured', refresh: () => {} }) }));
vi.mock('../sync/SyncSettings', () => ({ default: () => null }));
// The toast is how the row reports back, so tests wait on it instead of on a timer.
const toast = vi.hoisted(() => ({ result: vi.fn() }));
vi.mock('../lib/useGuToast', () => ({
  useGuToast: () => ({ toastResult: toast.result, toastLoading: () => {}, node: null }),
}));

let kho: FakeKho;
const open = vi.fn(() => { throw new Error('no IndexedDB in this test'); });
beforeEach(() => {
  prefs.clear();
  prefs.set('saf_root_uri', ROOT);
  kho = fakeKho();
  Object.assign(SafNative, kho.saf);
  kho.mkdir('Logic');
  kho.mkdir('_inbox');
  invalidateKho();
  open.mockClear();
  toast.result.mockClear();
  vi.stubGlobal('indexedDB', { open });
});
afterEach(() => { vi.unstubAllGlobals(); });

describe('SettingsPage: "Hiệu ứng mở cửa"', () => {
  it('shows on by default and turns off on tap', async () => {
    render(<SettingsPage />);
    const row = await screen.findByRole('button', { name: 'Hiệu ứng mở cửa: bật' });
    fireEvent.click(row);
    await screen.findByRole('button', { name: 'Hiệu ứng mở cửa: tắt' });
    expect(prefs.get('opening_doors')).toBe('off');
  });

  it('shows off when stored off, and back on after a tap', async () => {
    prefs.set('opening_doors', 'off');
    render(<SettingsPage />);
    fireEvent.click(await screen.findByRole('button', { name: 'Hiệu ứng mở cửa: tắt' }));
    await screen.findByRole('button', { name: 'Hiệu ứng mở cửa: bật' });
    expect(prefs.has('opening_doors')).toBe(false);
  });
});

describe('SettingsPage: "Trang trí dịp lễ"', () => {
  afterEach(() => { vi.useRealTimers(); });

  it('shows on by default and turns off on tap', async () => {
    render(<SettingsPage />);
    const row = await screen.findByLabelText('Trang trí dịp lễ: bật');
    expect(row).toHaveAttribute('role', 'button');
    fireEvent.click(row);
    await screen.findByLabelText('Trang trí dịp lễ: tắt');
    expect(prefs.get('holiday_decor')).toBe('off');
  });

  it('shows off when stored off, and back on after a tap', async () => {
    prefs.set('holiday_decor', 'off');
    render(<SettingsPage />);
    fireEvent.click(await screen.findByLabelText('Trang trí dịp lễ: tắt'));
    await screen.findByLabelText('Trang trí dịp lễ: bật');
    expect(prefs.has('holiday_decor')).toBe(false);
  });

  it('takes the Tet decoration off at once, without a restart', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2027, 1, 6, 10, 0, 0));
    function Probe() {
      useSeasonTheme();
      return <div data-testid="season">{useActiveSeason() ?? 'none'}</div>;
    }
    render(<><Probe /><SettingsPage /></>);
    expect(screen.getByTestId('season').textContent).toBe('tet');
    fireEvent.click(await screen.findByLabelText('Trang trí dịp lễ: bật'));
    await waitFor(() => expect(screen.getByTestId('season').textContent).toBe('none'));
  });
});

describe('SettingsPage: a holiday switch that will not save', () => {
  afterEach(() => { vi.restoreAllMocks(); });

  const holidayRow = () => screen.getByLabelText(/^Trang trí dịp lễ/);

  it.each([1, 2, 3])('shows the stored value after %i quick taps that all fail', async (taps) => {
    const failed = () => Promise.reject(new Error('disk full'));
    const set = vi.spyOn(Preferences, 'set').mockImplementation(failed);
    const remove = vi.spyOn(Preferences, 'remove').mockImplementation(failed);
    render(<SettingsPage />);
    await screen.findByLabelText('Trang trí dịp lễ: bật');
    for (let i = 0; i < taps; i++) fireEvent.click(holidayRow());
    const writes = [...set.mock.calls, ...remove.mock.calls].filter(([o]) => o.key === 'holiday_decor');
    expect(writes).toHaveLength(taps);
    await act(async () => { await new Promise((r) => setTimeout(r, 20)); });
    expect(prefs.has('holiday_decor')).toBe(false);
    expect(holidayRow()).toHaveAttribute('aria-label', 'Trang trí dịp lễ: bật');
  });

  it('keeps the last tap when only an earlier one fails', async () => {
    render(<SettingsPage />);
    await screen.findByLabelText('Trang trí dịp lễ: bật');
    vi.spyOn(Preferences, 'set').mockImplementationOnce(
      () => new Promise((_, reject) => { setTimeout(() => reject(new Error('disk full')), 5); }),
    );
    for (let i = 0; i < 3; i++) fireEvent.click(holidayRow());
    await act(async () => { await new Promise((r) => setTimeout(r, 30)); });
    expect(prefs.get('holiday_decor')).toBe('off');
    expect(holidayRow()).toHaveAttribute('aria-label', 'Trang trí dịp lễ: tắt');
  });
});

describe('SettingsPage: the Tet envelopes on the holiday row', () => {
  function Theme() { useSeasonTheme(); return null; }
  afterEach(() => { vi.useRealTimers(); });

  it('stand in for the icon until the switch goes off', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2027, 1, 6, 10));
    render(<><Theme /><SettingsPage /></>);
    const row = await screen.findByLabelText('Trang trí dịp lễ: bật');
    expect(row.querySelector('[data-decor="settingsEnvelopes"]')).not.toBeNull();
    expect(row.querySelector('ion-icon')).toBeNull();
    fireEvent.click(row);
    await waitFor(() => expect(row.querySelector('[data-decor]')).toBeNull());
    expect(row.querySelector('ion-icon')).not.toBeNull();
  });
});

describe('SettingsPage: "Dựng lại chỉ mục tìm kiếm"', () => {
  it('clears the index of a kho that lists', async () => {
    render(<SettingsPage />);
    fireEvent.click(screen.getByText('Dựng lại chỉ mục tìm kiếm'));
    await waitFor(() => expect(toast.result).toHaveBeenCalledWith(expect.stringContaining('Đã xoá chỉ mục'), true));
    expect(open).toHaveBeenCalled();
  });

  // Review of 18/10: the check walked the whole kho (every folder, every .display.json), and the
  // next visit to Tìm walked it again; one root listing answers whether Android hides it.
  it('checks the kho with one root listing, not a walk', async () => {
    kho.mkdir('Logic/Slide');
    kho.put('Logic/bai1.pdf');
    kho.put('Logic/bai1.display.json', '{"name":"Bài một"}');
    render(<SettingsPage />);
    const list = vi.spyOn(SafNative, 'listFolder');
    const read = vi.spyOn(SafNative, 'readFile');
    fireEvent.click(screen.getByText('Dựng lại chỉ mục tìm kiếm'));
    await waitFor(() => expect(toast.result).toHaveBeenCalledWith(expect.stringContaining('Đã xoá chỉ mục'), true));
    expect(list.mock.calls.map(([o]) => o.uri)).toEqual([ROOT]);
    expect(read).not.toHaveBeenCalled();
  });

  // A hidden kho reads as empty: clearing the index then leaves nothing to rebuild it from.
  it('keeps the index while Android will not list the kho', async () => {
    kho.state.hideAll = true;
    kho.state.rejectHidden = true;
    render(<SettingsPage />);
    fireEvent.click(screen.getByText('Dựng lại chỉ mục tìm kiếm'));
    await waitFor(() => expect(toast.result).toHaveBeenCalledWith(KHO_UNREADABLE_MESSAGE, false));
    expect(open).not.toHaveBeenCalled();
  });
});
