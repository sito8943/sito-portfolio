import { useId } from "react";

import { DECK_MARK_SQUARES } from "./constants";

/**
 * Sito Deck's mark (from apps/sito-presentation-deck's `AppMark`): four rounded squares in a
 * cross, each over the one before, top and bottom sharing the middle line (an S), in
 * `currentColor`. A mask paints them in order, so it works on any surface. Decorative.
 */
export function DeckMark({ className }: { className?: string }) {
  const maskId = useId();
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
      <mask
        id={maskId}
        maskUnits="userSpaceOnUse"
        x={0}
        y={0}
        width={160}
        height={160}
      >
        <g fill="#000" stroke="#fff" strokeWidth={8}>
          {DECK_MARK_SQUARES.map(({ x, y }) => (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={72}
              height={72}
              rx={12}
            />
          ))}
        </g>
      </mask>
      <rect
        width={160}
        height={160}
        fill="currentColor"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}
