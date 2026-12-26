import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { MemoryRouter, Route } from 'react-router-dom';
import ContinueReadingCard from './ContinueReadingCard';
import { encodeUriParam } from '../storage/uriParam';
import { readingLocator } from '../storage/folderHeader';
import { useSeasonTheme } from '../season/seasonTheme';

vi.mock('@capacitor/preferences', () => import('../test/fakePreferences'));
vi.mock('@capacitor/app', () => ({ App: { addListener: async () => ({ remove() {} }) } }));

describe('ContinueReadingCard — a labelled button (v1.41.1)', () => {
  it('names the document and the page, and opens it in the Viewer', () => {
    const item = {
      uri: 'content://kho/Hop_dong_Chuong_1_2_4.pdf', path: 'Kimh doanh/Hop_dong_Chuong_1_2_4.pdf',
      name: 'Hop_dong_Chuong_1_2_4', monName: 'Kimh doanh', page: 24, total: 38, lastReadAt: 1,
    };
    let path = '';
    render(
      <MemoryRouter initialEntries={['/home']}>
        <ContinueReadingCard item={item} />
        <Route path="*" render={({ location }) => { path = location.pathname; return null; }} />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Đọc tiếp Hop_dong_Chuong_1_2_4, trang 24 / 38' }));
    expect(path).toBe(`/viewer/${encodeUriParam(item.uri)}`);
  });
});

describe('ContinueReadingCard: the Tet tag on the ribbon', () => {
  const item = {
    uri: 'content://kho/a.pdf', path: 'Logic/Slide/a.pdf', name: 'Bài một', monName: 'Logic', page: 2, total: 8, lastReadAt: 1,
  };
  function Theme() { useSeasonTheme(); return null; }
  afterEach(() => { vi.useRealTimers(); });

  function renderOn(date: Date) {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(date);
    render(<MemoryRouter><Theme /><ContinueReadingCard item={item} /></MemoryRouter>);
    return {
      tag: document.querySelector('[data-decor="readingTag"]'),
      padding: ['Bài một', readingLocator(item.path)].map((text) => screen.getByText(text).style.paddingInlineEnd),
    };
  }

  it('keeps the title and the locator clear of the tag', () => {
    const { tag, padding } = renderOn(new Date(2027, 1, 6, 10));
    expect(tag).not.toBeNull();
    expect(padding).toEqual(['14px', '14px']);
  });

  it('is the ordinary card out of season', () => {
    const { tag, padding } = renderOn(new Date(2027, 2, 1, 10));
    expect(tag).toBeNull();
    expect(padding).toEqual(['', '']);
  });
});
