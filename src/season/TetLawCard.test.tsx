import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TetLawCard from './TetLawCard';
import { TET_LAWS, type TetLaw } from './tetLaws';

const byId = (id: string) => TET_LAWS.find((l) => l.id === id)!;

function draw(law: TetLaw, onOpen = () => {}) {
  render(<TetLawCard found={{ law, pdfUri: 'u:a.pdf', page: 3 }} onOpen={onOpen} />);
  const button = screen.getByRole('button');
  const marks = button.querySelectorAll('mark');
  expect(marks).toHaveLength(1);
  return { button, mark: marks[0], answer: marks[0].parentElement! };
}

describe('TetLawCard', () => {
  it('reads as question, lead, marked quote, then the article', () => {
    const maid = byId('maid');
    const { button, mark, answer } = draw(maid);
    const lead = 'Trừ khi nghỉ trước hạn hợp đồng, chủ nhà phải:';
    const parts = [maid.question, lead, maid.quote[0], 'Khoản 6 · Điều 163 · Bộ luật Lao động 2019'];
    const at = parts.map((p) => button.textContent!.indexOf(p));
    expect(at.every((i) => i >= 0)).toBe(true);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
    expect(mark.textContent).toBe(maid.quote[0]);
    expect(answer.textContent).toBe(`${lead} ${maid.quote[0]}`);
  });

  it('starts the answer with the quote when there is no lead', () => {
    const tree = { ...byId('tree'), lead: undefined };
    const { answer } = draw(tree);
    expect(answer.textContent).toBe(tree.quote[0]);
  });

  it('joins two quoted parts inside one mark', () => {
    const { mark } = draw(byId('cracker'));
    expect(mark.textContent).toBe('Cấm các hoạt động đầu tư kinh doanh sau đây … Kinh doanh pháo nổ');
  });

  it('is read by a screen reader, all but the arrow', () => {
    const { button } = draw(byId('maid'));
    expect(screen.getByText('›')).toHaveAttribute('aria-hidden', 'true');
    expect(button.closest('[aria-hidden="true"]')).toBeNull();
  });

  it('opens on a tap', () => {
    const onOpen = vi.fn();
    const { button } = draw(byId('maid'), onOpen);
    fireEvent.click(button);
    expect(onOpen).toHaveBeenCalledTimes(1);
  });
});
