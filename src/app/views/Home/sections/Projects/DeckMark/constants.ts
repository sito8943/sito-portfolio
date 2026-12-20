/**
 * Each square's top-left corner (its line's centre, 72 wide, 8-unit line) in a 160 box with a
 * half-line margin, in painting order: left, top, right, then bottom in front.
 */
export const DECK_MARK_SQUARES = [
  { x: 8, y: 44 },
  { x: 44, y: 8 },
  { x: 80, y: 44 },
  { x: 44, y: 80 },
] as const;
