import { Footer, Page } from "@/components/OgImage/parts";
import { SITE_HOST } from "@/components/OgImage/theme";
import { Raised } from "@/components/OgImage/parts";
import { COLORS } from "@/components/OgImage/theme";
import PreviewPItems from "./PreviewPItems";
import PreviewSkillCardGroup from "./PreviewSkillCardGroup";
import PreviewPDrinks from "./PreviewPDrinks";
import { MAX_GROUPS } from "./previewIcons";
import styles, { FOOTER_SIZE } from "./Preview.styles";

// Vo, Da, Vi and 体力 in the order the share URL's params carry them, each
// in its parameter's colour. Bare numbers, as the simulator's inputs show
// them, so four fit beside four P-items.
const PARAM_KEYS = ["vocal", "dance", "visual", "stamina"];

export default function Preview({
  stage,
  itemIds,
  skillCardIdGroups,
  customizationGroups,
  drinkIds,
  idolId,
  isEmpty,
  imageMap,
  layout,
  stageName,
  params,
  score,
  costLabel,
}) {
  return stage?.type !== "exam" ? (
    <Page style={styles.page}>
      <div
        style={{
          ...styles.preview,
          width: layout.width,
          height: layout.height,
          transform: `scale(${layout.scale})`,
        }}
      >
        <div style={styles.card}>
          {stageName && (
            <div style={styles.stageRow}>
              <div style={styles.stageName}>{stageName}</div>
              {score && (
                <div style={styles.runScore}>
                  <span style={styles.runScoreLabel}>{score.label}</span>
                  <span>{score.value}</span>
                </div>
              )}
            </div>
          )}
          <div style={styles.itemsRow}>
            <PreviewPItems itemIds={itemIds} imageMap={imageMap}/>
            {params && (
              <div style={styles.params}>
                {PARAM_KEYS.map((key, i) => (
                  <div key={key} style={{ ...styles.param, ...styles[key] }}>
                    {Math.round(params[i] ?? 0)}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div style={styles.groups}>
            {skillCardIdGroups.slice(0, MAX_GROUPS).map((cards, groupIndex) => (
              <PreviewSkillCardGroup
                key={groupIndex}
                cards={cards}
                customizationGroup={customizationGroups?.[groupIndex]}
                idolId={idolId}
                isEmpty={isEmpty}
                imageMap={imageMap}
                costLabel={costLabel}
                showCost={true}
            />
            ))}
          </div>
        </div>
        <Footer size={FOOTER_SIZE} host={SITE_HOST} style={styles.footer} />
      </div>
    </Page>
  ) : (
    <Page style={styles.page}>
      <div
        style={{
          ...styles.preview,
          width: layout.width,
          height: layout.height,
          transform: `scale(${layout.scale})`,
        }}
      >
        <div style={styles.card}>
          {stageName && (
            <div style={styles.stageRow}>
              <div style={styles.stageName}>{stageName}</div>
              {score && (
                <div style={styles.runScore}>
                  <span style={styles.runScoreLabel}>{score.label}</span>
                  <span>{score.value}</span>
                </div>
              )}
            </div>
          )}
          <div style={styles.itemsRow}>
            <PreviewPItems itemIds={itemIds} imageMap={imageMap} />
          </div>
          <div style={styles.groups}>
            {[...Array(Math.min(MAX_GROUPS, Math.ceil(skillCardIdGroups[0].length/6)))].map((_, i) => (
              <PreviewSkillCardGroup
                key={i}
                cards={skillCardIdGroups[0].slice(i*6, i*6+6)}
                customizationGroup={customizationGroups?.[0].slice(i*6, i*6+6)}
                idolId={idolId}
                isEmpty={isEmpty}
                imageMap={imageMap}
                showCost={false}
              />
            ))}
          </div>
          <div style={styles.row}>
            <Raised radius={999} edge={COLORS.edge} style={styles.costChip}>
              <span>Card Count</span>
              <span style={styles.costValue}>
                {skillCardIdGroups[0].filter((id) => id).length}
              </span>
            </Raised>
          </div>
          <div style={styles.drinksRow}>
            <PreviewPDrinks drinkIds={drinkIds} imageMap={imageMap}/>
            {params && (
              <div style={styles.params}>
                {PARAM_KEYS.map((key, i) => (
                  <div key={key} style={{ ...styles.param, ...styles[key] }}>
                    {Math.round(params[i] ?? 0)}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <Footer size={FOOTER_SIZE} host={SITE_HOST} style={styles.footer} />
      </div>
    </Page>
  );
}
