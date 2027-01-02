import { deserializeEffectSequence } from "gakumas-data";
import { STARTING_EFFECTS } from "gakumas-engine/constants";

function countTurnTypes(turnTypes) {
  const counts = { vocal: 0, dance: 0, visual: 0 };
  for (const type of turnTypes) {
    if (!(type in counts)) throw new Error(`Unknown turn type: ${type}`);
    counts[type]++;
  }
  return counts;
}

export default class StageConfig {
  constructor(stage, startingEffects = []) {
    const {
      id,
      type,
      plan,
      season,
      defaultCardSet,
      turnCounts,
      firstTurns,
      criteria,
      effects,
      linkTurnCounts = [],
      turnTypes,
      passScore,
      scenario,
    } = stage;
    this.id = id;
    this.type = type;
    this.plan = plan;
    this.defaultCardSet = defaultCardSet;
    this.season = season;
    // A produce exam's turn order is shown in game before it starts and
    // varies between runs, so it comes in as given rather than drawn.
    this.turnTypes = turnTypes ? [...turnTypes] : null;
    this.turnCounts = this.turnTypes
      ? countTurnTypes(this.turnTypes)
      : turnCounts;
    this.firstTurns = firstTurns;
    this.criteria = criteria;
    this.effects = effects;
    this.turnCount =
      this.turnCounts.vocal + this.turnCounts.dance + this.turnCounts.visual;
    this.linkTurnCounts = linkTurnCounts;
    // The score the stage stops and ends at (a produce exam's 合格条件,
    // a lesson's CLEAR or Perfect), or none.
    this.passScore = passScore;
    // 体力 a turn ended with SKIP restores. TOPS exams restore none: in
    // game a SKIP at 体力 6 with 眼力 playable left 6 (TOPS run 3, turn 5).
    this.skipStamina = scenario === "tops" ? 0 : 2;
    this.linkPhaseChangeTurns = this.calculateLinkPhaseChangeTurns();
    if (stage.type === "exam") {
      this.effects = effects.concat(
        this.getStartingEffects(startingEffects, plan).map(deserializeEffectSequence)
      ).flat();
    }
  }

  calculateLinkPhaseChangeTurns() {
    let cumulativeTurns = 0;
    return this.linkTurnCounts.map((turnCount) => {
      cumulativeTurns += turnCount;
      return cumulativeTurns;
    });
  }

  getStartingEffects(startingEffects, plan) {
    const targetPlan = ["free", plan];
    let effects = [];
    for (let i = 0; i < startingEffects.length; i++) {
      if (startingEffects[i] && targetPlan.includes(STARTING_EFFECTS[i].plan)) {
        switch (STARTING_EFFECTS[i].type) {
          case "replace":
            effects.push(STARTING_EFFECTS[i].pattern.replace("{0}", startingEffects[i]));
            break;
          case "replacePercent":
            effects.push(STARTING_EFFECTS[i].pattern.replace("{0}", startingEffects[i]/100));
            break;
          case "repeat":
            for (let j = 0; j < Math.min(startingEffects[i], 2); j++) {
              effects.push(STARTING_EFFECTS[i].pattern);
            }
            break;
          default:
            console.error("Unknown starting effect type:", STARTING_EFFECTS[i].type);
        }
      }
    }
    return effects;
  }
}
