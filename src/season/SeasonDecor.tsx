import type { CSSProperties } from 'react';
import { useActiveSeason } from './seasonTheme';
import type { SeasonDecorSlot } from './decorSlots';
import branch from '../assets/season/tet/branch.webp';
import tag from '../assets/season/tet/tag.webp';
import scene from '../assets/season/tet/scene.webp';
import melon from '../assets/season/tet/melon.webp';
import goat from '../assets/season/tet/goat.webp';
import lanternSmall from '../assets/season/tet/lantern-small.webp';
import lanternLarge from '../assets/season/tet/lantern-large.webp';
import books from '../assets/season/tet/books.webp';
import tea from '../assets/season/tet/tea.webp';
import panda from '../assets/season/tet/panda.webp';
import scrollLeft from '../assets/season/tet/scroll-left.webp';
import scrollRight from '../assets/season/tet/scroll-right.webp';
import petals from '../assets/season/tet/petals.webp';
import envelopes from '../assets/season/tet/envelopes.webp';

interface Piece {
  box: CSSProperties;
  className?: string;
  images: Array<{ src: string; style: CSSProperties }>;
}

const FILL: CSSProperties = { width: '100%' };

const BRANCH_ROOTED_BEHIND_SHELF: CSSProperties = {
  width: '100%', transformOrigin: '95.5% 67%', transform: 'translateY(29px) rotate(14deg)',
};

const TET: Record<SeasonDecorSlot, Piece> = {
  shelfBranch: {
    box: { position: 'absolute', right: 60, bottom: -4, width: 150, clipPath: 'inset(-60px -20px 0px)' },
    images: [{ src: branch, style: BRANCH_ROOTED_BEHIND_SHELF }],
  },
  readingTag: { box: { position: 'absolute', top: 30, right: 56, width: 26, zIndex: 4 }, images: [{ src: tag, style: FILL }] },
  searchLanterns: {
    box: { position: 'absolute', top: '100%', right: 4, display: 'flex', alignItems: 'flex-start', gap: 6 },
    images: [{ src: lanternSmall, style: { width: 37 } }, { src: lanternLarge, style: { width: 62 } }],
  },
  searchTable: {
    className: 'gu-decor-tall',
    box: { display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 24 },
    images: [{ src: books, style: { width: '41%' } }, { src: tea, style: { width: '50%' } }],
  },
  addPanda: {
    className: 'gu-decor-tall',
    box: { position: 'relative', width: '100%', maxWidth: 344, aspectRatio: '344 / 350', margin: '24px auto 0' },
    images: [
      { src: petals, style: { position: 'absolute', left: '3.5%', bottom: 0, width: '93%' } },
      { src: scrollLeft, style: { position: 'absolute', left: 0, top: '3%', width: '20%' } },
      { src: scrollRight, style: { position: 'absolute', right: 0, top: '3%', width: '18.6%' } },
      { src: panda, style: { position: 'absolute', left: '22.5%', top: 0, width: '55.8%' } },
    ],
  },
  settingsEnvelopes: { box: { width: 42, flex: '0 0 auto' }, images: [{ src: envelopes, style: FILL }] },
  shelfScene: { box: { width: 158 }, images: [{ src: scene, style: FILL }] },
  shelfMelon: { box: { width: 64 }, images: [{ src: melon, style: FILL }] },
  shelfGoat: { box: { width: 37 }, images: [{ src: goat, style: FILL }] },
};

export default function SeasonDecor({ slot }: { slot: SeasonDecorSlot }) {
  const season = useActiveSeason();
  if (season !== 'tet') return null;
  const { box, className, images } = TET[slot];
  return (
    <div aria-hidden="true" data-decor={slot} className={className} style={{ ...box, pointerEvents: 'none' }}>
      {images.map(({ src, style }) => (
        <img key={src} src={src} alt="" draggable={false} style={{ display: 'block', height: 'auto', ...style }} />
      ))}
    </div>
  );
}
