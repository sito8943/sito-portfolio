export type ContributionPoint = { title: string; text: string };

/** Why a stage shows no products (work under NDA). */
export type ContributionNote = { badge: string; text: string };

export type StageContributionProps = {
  /** Brand whose accent marks the numbers (`data-brand`). */
  brand: string;
  /** "What I did" */
  label: string;
  /** One line on what I was in charge of. */
  summary: string;
  points: ContributionPoint[];
  stackLabel: string;
  /** Tools used in the stage: names, the same in every language. */
  stack: string[];
  note?: ContributionNote | undefined;
};
