import { useTranslation } from "@/features/i18n";

import {
  CONTRIBUTION_POINTS,
  ROLE,
  UNIVERSE_PRODUCTS,
  UNIVERSE_STACK,
} from "../constants";
import { SitoUniverseDecor } from "../SitoUniverseDecor";
import { SitoUniverseLogo } from "../SitoUniverseLogo";
import { StageContribution } from "../StageContribution";
import { StageIntro } from "../StageIntro";
import { DeckPreview } from "../DeckPreview";
import { FileBrowserPreview } from "../FileBrowserPreview";
import { NotasPreview } from "../NotasPreview";
import { ProductPanel } from "../ProductPanel";
import { WalletPreview } from "../WalletPreview";

/** Last stage: my own products (no period), in my own brand, around the isotype; what I did, then the products. */
export function UniverseStage({ number }: { number: number }) {
  const { t } = useTranslation();
  const name = t("_pages:home.projects.universe.name");

  return (
    <div className="projects-stage">
      <StageIntro
        brand="sitoUniverse"
        label={t("_pages:home.projects.stageLabel", {
          number: String(number).padStart(2, "0"),
        })}
        logo={<SitoUniverseLogo className="stage-intro-logo" label={name} />}
        decor={<SitoUniverseDecor />}
        tagline={t("_pages:home.projects.universe.tagline")}
        about={t("_pages:home.projects.universe.about")}
        facts={[
          { label: t("_pages:home.projects.labels.role"), value: ROLE },
          {
            label: t("_pages:home.projects.labels.kind"),
            value: t("_pages:home.projects.universe.kind"),
          },
          {
            label: t("_pages:home.projects.labels.status"),
            value: t("_pages:home.projects.universe.status"),
          },
        ]}
      />
      <StageContribution
        brand="sitoUniverse"
        label={t("_pages:home.projects.labels.contribution")}
        summary={t("_pages:home.projects.universe.contribution.summary")}
        points={CONTRIBUTION_POINTS.map((point) => ({
          title: t(
            `_pages:home.projects.universe.contribution.points.${point}.title`,
          ),
          text: t(
            `_pages:home.projects.universe.contribution.points.${point}.text`,
          ),
        }))}
        stackLabel={t("_pages:home.projects.labels.stack")}
        stack={UNIVERSE_STACK}
      />
      <div className="projects-panels">
        {UNIVERSE_PRODUCTS.map((product) => {
          const title = t(
            `_pages:home.projects.universe.products.${product.id}.title`,
          );
          const kind = t(
            `_pages:home.projects.universe.products.${product.id}.kind`,
          );
          return (
            <ProductPanel
              key={product.id}
              eyebrow={`${name} · ${kind}`}
              title={title}
              text={t(
                `_pages:home.projects.universe.products.${product.id}.text`,
              )}
              image={product.image}
              brand={product.brand}
              feature={
                product.feature === "deck" ? (
                  <DeckPreview />
                ) : product.feature === "wallet" ? (
                  <WalletPreview />
                ) : product.feature === "notas" ? (
                  <NotasPreview />
                ) : product.feature === "fileBrowser" ? (
                  <FileBrowserPreview />
                ) : null
              }
              alt={title}
              media={product.media}
              link={product.link}
              visitLabel={t("_pages:home.projects.visit")}
              facts={[
                { label: t("_pages:home.projects.labels.role"), value: ROLE },
                { label: t("_pages:home.projects.labels.kind"), value: kind },
                {
                  label: t("_pages:home.projects.labels.status"),
                  value: t("_pages:home.projects.universe.status"),
                },
              ]}
            />
          );
        })}
      </div>
    </div>
  );
}
