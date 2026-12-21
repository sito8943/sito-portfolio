import type { CSSProperties } from "react";

import { useThemeCycle } from "../useThemeCycle";

import {
  PLACE_ACTIVE,
  PLACES,
  SELECTED,
  TAB_ACTIVE,
  TABS,
  TILES,
} from "./constants";

/**
 * Sito File Browser drawn as a skeleton (no real screenshot): a macOS window with its traffic
 * lights, two tabs, a sidebar of places and a grid of folders and files, with a selection box
 * sweeping over a few tiles. Shapes only. Shares `InternalPreview`'s palette, pieces and
 * light/dark cycle. Decorative.
 */
export function FileBrowserPreview() {
  const { ref, theme, onScreen } = useThemeCycle<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className="internal-preview filebrowser-preview"
      data-theme={theme}
      data-on={onScreen}
      aria-hidden="true"
    >
      <div className="internal-preview-card filebrowser-preview-window">
        <span className="internal-preview-bar" />
        <span className="filebrowser-preview-tabs">
          {TABS.map((width, i) => (
            <span
              key={i}
              className="filebrowser-preview-tab"
              data-active={i === TAB_ACTIVE}
              style={{ width: `${width}cqw` }}
            >
              <span className="internal-preview-line" />
            </span>
          ))}
        </span>
        <span className="filebrowser-preview-body">
          <span className="filebrowser-preview-sidebar">
            {PLACES.map((width, i) => (
              <span
                key={i}
                className="filebrowser-preview-place"
                data-active={i === PLACE_ACTIVE}
              >
                <span className="filebrowser-preview-place-dot" />
                <span
                  className="internal-preview-line"
                  style={{ width: `${width}%` }}
                />
              </span>
            ))}
          </span>
          <span className="filebrowser-preview-main">
            <span className="filebrowser-preview-grid">
              {TILES.map((tile, i) => {
                const order = SELECTED.indexOf(i as (typeof SELECTED)[number]);
                return (
                  <span
                    key={i}
                    className="filebrowser-preview-tile"
                    data-selectable={order >= 0}
                    style={
                      order >= 0
                        ? ({ "--sel-i": order } as CSSProperties)
                        : undefined
                    }
                  >
                    <span
                      className="filebrowser-preview-icon"
                      data-kind={tile.kind}
                    />
                    <span
                      className="internal-preview-line internal-preview-line-soft"
                      style={{ width: `${tile.label}%` }}
                    />
                  </span>
                );
              })}
              <span className="filebrowser-preview-box" />
            </span>
          </span>
        </span>
      </div>
    </div>
  );
}
