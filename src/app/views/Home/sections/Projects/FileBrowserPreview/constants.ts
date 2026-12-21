/** Tabs in the tab row: width of each one (cqw); the first one is active. */
export const TABS = [13, 11] as const;
export const TAB_ACTIVE = 0;

/** Places in the sidebar: width of each label (%); the first one is the open one. */
export const PLACES = [58, 70, 48, 64] as const;
export const PLACE_ACTIVE = 0;

/** Tiles in the grid, row by row, four per row: a folder or a file, and the width of its label (%). */
export const TILES = [
  { kind: "folder", label: 62 },
  { kind: "folder", label: 54 },
  { kind: "file", label: 70 },
  { kind: "folder", label: 48 },
  { kind: "file", label: 58 },
  { kind: "folder", label: 66 },
  { kind: "file", label: 50 },
  { kind: "folder", label: 60 },
  { kind: "folder", label: 52 },
  { kind: "file", label: 68 },
  { kind: "folder", label: 56 },
  { kind: "file", label: 46 },
] as const;

export const TILE_COLUMNS = 4;

/** Tiles the selection box sweeps over (indexes in `TILES`), in the order it reaches them. */
export const SELECTED = [1, 2, 3, 5, 6, 7] as const;
