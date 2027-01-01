import { MARK_STYLE } from '../components/markStyle';
import type { FoundLaw } from './tetLaws';

export default function TetLawCard({ found, onOpen }: { found: FoundLaw; onOpen: () => void }) {
  const { question, lead, quote, at, law } = found.law;
  return (
    <button type="button" className="gu-law" onClick={onOpen}>
      <span className="gu-law-room" aria-hidden="true" />
      <span className="gu-law-question">{question}</span>
      <span className="gu-law-answer">
        {lead && `${lead} `}
        <mark style={MARK_STYLE}>{quote.join(' … ')}</mark>
      </span>
      <span className="gu-law-source">{at} · {law} <span aria-hidden="true">›</span></span>
    </button>
  );
}
