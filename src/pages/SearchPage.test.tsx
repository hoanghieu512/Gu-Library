import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { IonApp, IonRouterOutlet } from '@ionic/react';
import { IonReactMemoryRouter } from '@ionic/react-router';
import { createMemoryHistory } from 'history';
import { Route } from 'react-router-dom';
import { clearIndex, loadIndex, refreshIndex } from '../search/store';
import { HOLD_MS } from '../search/indexHold';
import { indexDoc, mergeShards } from '../search/invertedIndex';
import SearchPage from './SearchPage';
import { useSeasonTheme } from '../season/seasonTheme';
import { readViewerParams, viewerUrl } from '../nav/viewerUrl';
import { prefs } from '../test/fakePreferences';
import { setHolidayEnabled } from '../season/holidayPref';

// In jsdom Ionic does not fire useIonViewDidLeave when another page is pushed (only late, on the way
// back), so the test fires the page's lifecycle and the app's pause/resume itself. That Ionic and
// Capacitor really fire them is checked on the phones.
const life = vi.hoisted(() => ({ enter: () => {}, leave: () => {} }));
const app = vi.hoisted(() => ({} as Record<string, () => void>));
vi.mock('@ionic/react', async (orig) => ({
  ...(await orig<typeof import('@ionic/react')>()),
  useIonViewWillEnter: (cb: () => void) => { life.enter = cb; },
  useIonViewDidLeave: (cb: () => void) => { life.leave = cb; },
}));
vi.mock('@capacitor/app', () => ({
  App: { addListener: async (ev: string, cb: () => void) => {
    const earlier = app[ev];
    app[ev] = () => { earlier?.(); cb(); };
    return { remove() {} };
  } },
}));
vi.mock('@capacitor/preferences', () => import('../test/fakePreferences'));
vi.mock('../plugins/safNative', () => ({ SafNative: {} }));
// The real clearIndex and onIndexCleared; only the loads are under the test's control.
vi.mock('../search/store', async (orig) => ({
  ...(await orig<typeof import('../search/store')>()),
  loadIndex: vi.fn(),
  refreshIndex: vi.fn(),
}));

type Load = Awaited<ReturnType<typeof loadIndex>>;
type Refresh = Awaited<ReturnType<typeof refreshIndex>>;

const DOC = { pdfUri: 'u:a.pdf', name: 'Luật Đất đai', mon: 'Đất Đai' };
const index = mergeShards([indexDoc(DOC, {
  units: [{ label: 'Điều 5', page: 3, text: 'Người sử dụng đất được cấp giấy chứng nhận.' }],
})]);
const cached: NonNullable<Load> = { index, builtAt: 1, stamps: new Map([['u:a.json', '1:1']]) };
const unchanged: Refresh = { changed: false, names: new Map(), read: 0, reused: 1, total: 1, ms: 0 };

beforeEach(() => {
  // A callback left by the previous test's page must never stand in for this one's.
  life.enter = () => {};
  life.leave = () => {};
  for (const k of Object.keys(app)) delete app[k];
  prefs.clear();
  vi.mocked(loadIndex).mockReset().mockImplementation(async () => cached);
  vi.mocked(refreshIndex).mockReset().mockImplementation(async () => unchanged);
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

/** The next loadIndex waits until the test resolves it. */
function holdNextLoad() {
  let resolve!: (v: Load) => void;
  vi.mocked(loadIndex).mockImplementationOnce(() => new Promise((r) => { resolve = r; }));
  return (v: Load) => act(async () => { resolve(v); });
}

async function searchFor(q: string) {
  render(
    <IonApp>
      <IonReactMemoryRouter history={createMemoryHistory({ initialEntries: ['/search'] })}>
        <IonRouterOutlet>
          <Route exact path="/search" component={SearchPage} />
        </IonRouterOutlet>
      </IonReactMemoryRouter>
    </IonApp>,
  );
  await waitFor(() => expect(refreshIndex).toHaveBeenCalled());
  fireEvent.change(screen.getByLabelText('Tìm trong tài liệu'), { target: { value: q } });
  await screen.findByText('Luật Đất đai');
}

function leaveFor(ms: number) {
  vi.useFakeTimers();
  act(() => { life.leave(); vi.advanceTimersByTime(ms); });
  vi.useRealTimers();
}

describe('SearchPage: releasing the index', () => {
  it('coming back after three minutes reloads under the old results', async () => {
    await searchFor('dat');
    leaveFor(HOLD_MS);
    const resolve = holdNextLoad();
    act(() => life.enter());
    expect(screen.getByText('đang cập nhật chỉ mục…')).toBeInTheDocument();
    expect(screen.getByText('Luật Đất đai')).toBeInTheDocument();
    await waitFor(() => expect(loadIndex).toHaveBeenCalledTimes(2));
    await resolve(cached);
    expect(await screen.findByText('1 đoạn · 1 tài liệu')).toBeInTheDocument();
  });

  it('coming back within three minutes keeps the index', async () => {
    await searchFor('dat');
    leaveFor(HOLD_MS - 1);
    act(() => life.enter());
    await act(async () => { await new Promise((r) => setTimeout(r, 0)); });
    expect(loadIndex).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('đang cập nhật chỉ mục…')).toBeNull();
  });

  it('pause on Search releases at once and resume reloads', async () => {
    await searchFor('dat');
    act(() => app.pause());
    act(() => app.resume());
    await waitFor(() => expect(loadIndex).toHaveBeenCalledTimes(2));
    expect(screen.getByText('Luật Đất đai')).toBeInTheDocument();
  });

  it('a new query typed while reloading hides the old results', async () => {
    await searchFor('dat');
    leaveFor(HOLD_MS);
    const resolve = holdNextLoad();
    act(() => life.enter());
    fireEvent.change(screen.getByLabelText('Tìm trong tài liệu'), { target: { value: 'nguoi su dung' } });
    expect(screen.queryByText('Luật Đất đai')).toBeNull();
    expect(screen.queryByText('Không tìm thấy đoạn nào')).toBeNull();
    await waitFor(() => expect(loadIndex).toHaveBeenCalledTimes(2));
    await resolve(cached);
    expect(await screen.findByText('Luật Đất đai')).toBeInTheDocument();
  });

  // Copy approved by huynh on 21/10: a colon replaces the em dash the app no longer uses.
  it('no match: suggests fewer words or no accents, without an em dash', async () => {
    await searchFor('dat');
    fireEvent.change(screen.getByLabelText('Tìm trong tài liệu'), { target: { value: 'xyzzy' } });
    expect(await screen.findByText('Không tìm thấy đoạn nào')).toBeInTheDocument();
    expect(screen.getByText('Thử bớt chữ, hoặc gõ không dấu cũng được: “to tung” ra “Tố tụng”.')).toBeInTheDocument();
  });

  it('clearing the index makes the next entry build', async () => {
    await searchFor('dat');
    act(() => life.leave());
    await act(async () => { await clearIndex(); });
    vi.mocked(loadIndex).mockImplementationOnce(async () => null);
    vi.mocked(refreshIndex).mockImplementationOnce(() => new Promise(() => {}));
    act(() => life.enter());
    expect(await screen.findByText('Đang đọc kho lần đầu nha dợ iu')).toBeInTheDocument();
    expect(vi.mocked(refreshIndex).mock.lastCall).toEqual([undefined, expect.any(Function)]);
  });
});

describe('SearchPage: the Tet lanterns and table', () => {
  function Theme() { useSeasonTheme(); return null; }
  const decor = () => [...document.querySelectorAll<HTMLElement>('[data-decor]')].map((el) => el.dataset.decor);

  function renderDuringTet() {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2027, 1, 6, 10));
    render(<IonApp><Theme /><SearchPage /></IonApp>);
  }

  it('shows them over an empty field, clear of the status line, and drops them at the first letter', async () => {
    renderDuringTet();
    const status = await screen.findByText(/đã đọc 1 tài liệu/);
    expect(decor()).toEqual(['searchLanterns', 'searchTable']);
    expect(status.style.paddingInlineEnd).toBe('118px');
    expect(status.style.height).toBe('16px');
    const field = screen.getByLabelText('Tìm trong tài liệu');
    fireEvent.change(field, { target: { value: 'đ' } });
    expect(decor()).toEqual([]);
    expect(status.style.paddingInlineEnd).toBe('');
    expect(status.style.height).toBe('');
    expect(screen.getByLabelText('Tìm trong tài liệu')).toBe(field);
  });

  it('waits for the index to be built', async () => {
    vi.mocked(loadIndex).mockImplementation(async () => null);
    vi.mocked(refreshIndex).mockImplementation(() => new Promise(() => {}));
    renderDuringTet();
    expect(await screen.findByText(/Đang đọc kho lần đầu/)).toBeInTheDocument();
    expect(decor()).toEqual([]);
    expect(document.querySelector('.gu-law')).toBeNull();
  });

  it('is the ordinary page out of season', async () => {
    render(<IonApp><SearchPage /></IonApp>);
    const status = await screen.findByText(/đã đọc 1 tài liệu/);
    expect(decor()).toEqual([]);
    expect(status.style.paddingInlineEnd).toBe('');
  });
});

describe('SearchPage: the Tet law question', () => {
  const GIFT_BACK = 'Lì xì rồi có đòi lại được không?';
  const TREE = 'Cành mai nhà bên chìa sang, ai phải cắt?';
  const ORDINARY = 'Gõ để tìm trong toàn bộ kho';
  const lawIndex = mergeShards([indexDoc(DOC, {
    units: [
      {
        label: 'Khoản 1 · Điều 458', page: 99,
        text: 'Việc tặng cho có hiệu lực kể từ thời điểm bên được tặng cho nhận tài sản.',
      },
      { label: 'Khoản 2 · Điều 175', page: 43, text: 'Nhà có cây phải xén rễ, cắt, tỉa cành phần vượt quá.' },
    ],
  })]);
  const withLaws: NonNullable<Load> = { ...cached, index: lawIndex };

  function Theme() { useSeasonTheme(); return null; }
  const card = () => document.querySelector<HTMLElement>('.gu-law');

  beforeEach(() => {
    vi.mocked(loadIndex).mockImplementation(async () => withLaws);
  });

  function renderOn(month: number, day: number) {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2027, month - 1, day, 10));
    const history = createMemoryHistory({ initialEntries: ['/search'] });
    render(
      <IonApp>
        <Theme />
        <IonReactMemoryRouter history={history}>
          <IonRouterOutlet>
            <Route exact path="/search" component={SearchPage} />
            <Route path="/viewer/:uri" render={() => null} />
          </IonRouterOutlet>
        </IonReactMemoryRouter>
      </IonApp>,
    );
    return history;
  }

  async function expectOrdinary() {
    expect(await screen.findByText(ORDINARY)).toBeInTheDocument();
    await act(async () => { await new Promise((r) => setTimeout(r, 0)); });
    expect(screen.getByText(ORDINARY)).toBeInTheDocument();
    expect(card()).toBeNull();
  }

  it('shows the question of the day in place of the ordinary block', async () => {
    renderOn(2, 6);
    expect(await screen.findByText(GIFT_BACK)).toBeInTheDocument();
    expect(screen.queryByText(ORDINARY)).toBeNull();
  });

  it('opens the page of the passage on a tap', async () => {
    const history = renderOn(2, 6);
    await screen.findByText(GIFT_BACK);
    fireEvent.click(card()!);
    expect(history.location.pathname).toBe(viewerUrl(DOC.pdfUri, { page: 99 }).split('?')[0]);
    expect(readViewerParams(history.location.search).page).toBe(99);
  });

  it('hides at the first letter and comes back when the field is cleared', async () => {
    renderOn(2, 6);
    await screen.findByText(GIFT_BACK);
    const field = screen.getByLabelText('Tìm trong tài liệu');
    fireEvent.change(field, { target: { value: 'l' } });
    expect(card()).toBeNull();
    fireEvent.change(field, { target: { value: '' } });
    expect(screen.getByText(GIFT_BACK)).toBeInTheDocument();
  });

  it('is not drawn with the holiday switch off', async () => {
    prefs.set('holiday_decor', 'off');
    renderOn(2, 6);
    await expectOrdinary();
  });

  it('is not drawn out of season', async () => {
    renderOn(3, 1);
    await expectOrdinary();
  });

  it('gives way to the ordinary block when the kho holds none of the laws', async () => {
    vi.mocked(loadIndex).mockImplementation(async () => cached);
    renderOn(2, 6);
    await expectOrdinary();
  });

  it('gives way to the ordinary block when the first build fails', async () => {
    vi.mocked(loadIndex).mockImplementation(async () => null);
    vi.mocked(refreshIndex).mockImplementation(async () => { throw new Error('unreadable'); });
    renderOn(2, 6);
    await expectOrdinary();
  });

  it('stays while the index is released and reloaded', async () => {
    renderOn(2, 6);
    await screen.findByText(GIFT_BACK);
    let ordinaryDrawn = false;
    const watch = new MutationObserver(() => { ordinaryDrawn ||= !!screen.queryByText(ORDINARY); });
    watch.observe(document.body, { subtree: true, childList: true, characterData: true });
    const resolve = holdNextLoad();
    act(() => app.pause());
    expect(screen.getByText(GIFT_BACK)).toBeInTheDocument();
    act(() => app.resume());
    await waitFor(() => expect(loadIndex).toHaveBeenCalledTimes(2));
    expect(screen.getByText(GIFT_BACK)).toBeInTheDocument();
    await resolve(withLaws);
    await act(async () => { await new Promise((r) => setTimeout(r, 0)); });
    watch.disconnect();
    expect(screen.getByText(GIFT_BACK)).toBeInTheDocument();
    expect(ordinaryDrawn).toBe(false);
  });

  it('draws neither block before the lookup has finished', async () => {
    const frames: { ready: boolean; ordinary: boolean; law: boolean }[] = [];
    const watch = new MutationObserver(() => frames.push({
      ready: !!screen.queryByText(/đã đọc 1 tài liệu/),
      ordinary: !!screen.queryByText(ORDINARY),
      law: !!card(),
    }));
    watch.observe(document.body, { subtree: true, childList: true, characterData: true });
    renderOn(2, 6);
    await screen.findByText(GIFT_BACK);
    watch.disconnect();
    expect(frames.filter((f) => f.ordinary)).toEqual([]);
    expect(frames).toContainEqual({ ready: true, ordinary: false, law: false });
  });

  it.each([
    ['the app resumes', () => app.resume()],
    ['Search is entered again', () => life.enter()],
  ])('changes with the day when %s', async (_, comeBack) => {
    renderOn(2, 5);
    expect(await screen.findByText(TREE)).toBeInTheDocument();
    vi.setSystemTime(new Date(2027, 1, 6, 0, 5));
    act(() => comeBack());
    expect(await screen.findByText(GIFT_BACK)).toBeInTheDocument();
    expect(screen.queryByText(TREE)).toBeNull();
  });

  it('gives way when a background refresh no longer finds the law', async () => {
    let finish!: (r: Refresh) => void;
    vi.mocked(refreshIndex).mockImplementation(() => new Promise((r) => { finish = r; }));
    renderOn(2, 6);
    await screen.findByText(GIFT_BACK);
    await act(async () => { finish({ ...unchanged, changed: true, index, stamps: new Map() } as Refresh); });
    await expectOrdinary();
  });

  it('follows the holiday switch while the index is held', async () => {
    prefs.set('holiday_decor', 'off');
    renderOn(2, 6);
    await expectOrdinary();
    await act(async () => { await setHolidayEnabled(true); });
    expect(await screen.findByText(GIFT_BACK)).toBeInTheDocument();
    await act(async () => { await setHolidayEnabled(false); });
    await expectOrdinary();
    expect(loadIndex).toHaveBeenCalledTimes(1);
  });

  it('is gone when the app wakes up after the last day of the season', async () => {
    renderOn(2, 20);
    await waitFor(() => expect(card()).not.toBeNull());
    act(() => app.pause());
    vi.setSystemTime(new Date(2027, 1, 21, 8));
    act(() => app.resume());
    await expectOrdinary();
  });
});
