import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { IonApp, IonRouterOutlet } from '@ionic/react';
import { IonReactMemoryRouter } from '@ionic/react-router';
import { createMemoryHistory } from 'history';
import { Route } from 'react-router-dom';
import { SafNative } from '../plugins/safNative';
import { fakeKho, ROOT, type FakeKho } from '../test/fakeSaf';
import { invalidateKho } from '../storage/khoSnapshot';
import HomePage from './HomePage';
import { prefs } from '../test/fakePreferences';
import { markHomeReady } from '../opening/homeReady';
import { useSeasonTheme } from '../season/seasonTheme';

vi.mock('@capacitor/preferences', () => import('../test/fakePreferences'));
vi.mock('@capacitor/app', () => ({ App: { addListener: async () => ({ remove: () => {} }) } }));
vi.mock('../plugins/safNative', () => ({ SafNative: {} }));
vi.mock('../opening/homeReady', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../opening/homeReady')>()),
  markHomeReady: vi.fn(),
}));
vi.mock('../sync/useSyncStatus', () => ({ useSyncStatus: () => ({ light: 'unconfigured', refresh: () => {} }) }));

// MonShelf measures the shelf; jsdom has no ResizeObserver.
vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });

let kho: FakeKho;
beforeEach(() => {
  prefs.clear();
  prefs.set('saf_root_uri', ROOT);
  prefs.set('device_id', 'test-device');
  kho = fakeKho();
  Object.assign(SafNative, kho.saf);
  kho.mkdir('Logic');
  kho.mkdir('_inbox');
  invalidateKho();
  vi.mocked(markHomeReady).mockClear();
});

function Theme() { useSeasonTheme(); return null; }

function renderHome() {
  render(
    <IonApp>
      <Theme />
      <IonReactMemoryRouter history={createMemoryHistory({ initialEntries: ['/home'] })}>
        <IonRouterOutlet>
          <Route exact path="/home" component={HomePage} />
        </IonRouterOutlet>
      </IonReactMemoryRouter>
    </IonApp>,
  );
}

describe('HomePage: a kho Android will not list', () => {
  it('shows the subjects of a kho that lists', async () => {
    renderHome();
    expect(await screen.findByText('Môn học')).toBeInTheDocument();
    expect(screen.queryByText(/Khởi động lại máy/)).not.toBeInTheDocument();
  });

  // dGen1, 2026-10-17: the shelf came up empty as if the kho had no subjects at all.
  it('tells Gú to restart the phone and offers no way to write', async () => {
    kho.state.hideAll = true;
    kho.state.rejectHidden = true;
    renderHome();
    expect(await screen.findByText(/Khởi động lại máy/)).toBeInTheDocument();
    expect(screen.queryByLabelText('Tạo môn mới')).not.toBeInTheDocument();
    expect(screen.queryByText('Chưa có môn nào trong kho.')).not.toBeInTheDocument();
  });
});

describe('HomePage: tells the opening doors it has drawn', () => {
  it('marks Home ready after the first load', async () => {
    renderHome();
    await waitFor(() => expect(markHomeReady).toHaveBeenCalled());
  });

  it('marks Home ready with no kho chosen', async () => {
    // A fresh install opens the doors onto "Chưa chọn folder kho".
    prefs.delete('saf_root_uri');
    renderHome();
    await waitFor(() => expect(markHomeReady).toHaveBeenCalled());
  });
});

describe('HomePage: the Tet branch over the shelf', () => {
  const branch = () => document.querySelector('[data-decor="shelfBranch"]');

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2027, 1, 6, 10));
  });
  afterEach(() => { vi.useRealTimers(); });

  it('lies on a shelf that has a subject', async () => {
    renderHome();
    await waitFor(() => expect(branch()).not.toBeNull());
    expect(branch()!.parentElement).toContainElement(screen.getByText('Môn học'));
  });

  it('is not there without a subject', async () => {
    kho = fakeKho();
    Object.assign(SafNative, kho.saf);
    kho.mkdir('_inbox');
    renderHome();
    expect(await screen.findByText('Chưa có môn nào trong kho.')).toBeInTheDocument();
    expect(branch()).toBeNull();
  });

  it('is not there while Android hides the kho', async () => {
    kho.state.hideAll = true;
    kho.state.rejectHidden = true;
    renderHome();
    expect(await screen.findByText(/Khởi động lại máy/)).toBeInTheDocument();
    expect(branch()).toBeNull();
  });
});
