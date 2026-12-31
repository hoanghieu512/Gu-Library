import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { prefs } from '../test/fakePreferences';
import { useSeasonTheme } from '../season/seasonTheme';
import AddPage from './AddPage';

vi.mock('@capacitor/preferences', () => import('../test/fakePreferences'));
vi.mock('@capacitor/app', () => ({ App: { addListener: async () => ({ remove() {} }) } }));
vi.mock('../plugins/safNative', () => ({ SafNative: {} }));
vi.mock('../import/ImportDestinationFlow', () => ({ default: () => null }));

function Theme() { useSeasonTheme(); return null; }
const panda = () => document.querySelector('[data-decor="addPanda"]');

beforeEach(() => {
  prefs.clear();
  vi.useFakeTimers({ toFake: ['Date'] });
});
afterEach(() => { vi.useRealTimers(); });

describe('AddPage', () => {
  it('has the panda under the share hint during Tet', () => {
    vi.setSystemTime(new Date(2027, 1, 6, 10));
    render(<><Theme /><AddPage /></>);
    const hint = screen.getByText(/Hoặc chia sẻ file từ app khác/);
    expect(hint.compareDocumentPosition(panda()!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('has no panda out of season, and says how to add a file', () => {
    vi.setSystemTime(new Date(2027, 2, 1, 10));
    render(<><Theme /><AddPage /></>);
    expect(panda()).toBeNull();
    expect(screen.getByText('Chọn file từ máy (PDF / Word / PowerPoint), rồi chọn môn và thư mục để lưu.')).toBeInTheDocument();
  });
});
