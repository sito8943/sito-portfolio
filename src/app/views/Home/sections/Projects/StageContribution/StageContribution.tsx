import type { CSSProperties } from "react";
import { faLock } from "@fortawesome/free-solid-svg-icons";

import { useInViewOnce } from "@/shared/hooks";
import { Icon } from "@/shared/ui/atoms";

import { REVEAL_THRESHOLD } from "./constants";
import type { StageContributionProps } from "./types";

/** Stagger slot for the reveal (`--contribution-i`), see animations.css. */
const step = (i: number) => ({ "--contribution-i": i }) as CSSProperties;

/**
 * What I did in a stage, right after its intro and before its products: one summary line, the
 * points that matter to whoever hires, and the stack. A flat list, no cards: nothing to click.
 */
export function StageContribution({
  brand,
  label,
  summary,
  points,
  stackLabel,
  stack,
  note,
}: StageContributionProps) {
  const { ref, inView } = useInViewOnce<HTMLElement>(REVEAL_THRESHOLD);

  return (
    <section
      ref={ref}
      className="stage-contribution"
      data-brand={brand}
      data-shown={inView}
    >
      <div className="stage-contribution-head">
        <p
          className="stage-contribution-label contribution-reveal"
          style={step(0)}
        >
          {label}
        </p>
        <p
          className="stage-contribution-summary contribution-reveal"
          style={step(1)}
        >
          {summary}
        </p>
        {note && (
          <p
            className="stage-contribution-note contribution-reveal"
            style={step(2)}
          >
            <span className="stage-contribution-badge">
              <Icon icon={faLock} />
              {note.badge}
            </span>
            {note.text}
          </p>
        )}
        <div
          className="stage-contribution-stack contribution-reveal"
          style={step(note ? 3 : 2)}
        >
          <p className="stage-contribution-stack-label">{stackLabel}</p>
          <ul className="stage-contribution-stack-list">
            {stack.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </div>
      <ol className="stage-contribution-points">
        {points.map((point, i) => (
          <li
            key={point.title}
            className="stage-contribution-point contribution-reveal"
            style={step(i + 1)}
          >
            <span className="stage-contribution-number" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h4 className="stage-contribution-title">{point.title}</h4>
              <p className="stage-contribution-text">{point.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
