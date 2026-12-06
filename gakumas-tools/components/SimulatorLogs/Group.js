import { memo } from "react";
import { useTranslations } from "next-intl";
import { PDrinks, PItems, SkillCards } from "gakumas-data";
import gkImg from "gakumas-images";
import Image from "@/components/Image";
import Logs from "./Logs";
import styles from "./SimulatorLogs.module.scss";

function Group({ entity, childLogs, idolId, pendingDecision, onDecision }) {
  const t = useTranslations("stage");

  let resolvedEntity = null;
  if (entity.type == "skillCard" || entity.type == "skillCardEffect" ||
      entity.type == "hifAbility") {
    resolvedEntity = SkillCards.getAtLevel(entity.id, entity.level);
  } else if (entity.type == "pItem" || entity.type == "pItemEffect") {
    resolvedEntity = PItems.getById(entity.id);
  } else if (entity.type == "pDrink" || entity.type == "pDrinkEffect") {
    resolvedEntity = PDrinks.getById(entity.id);
  }

  const { icon } = gkImg(resolvedEntity, idolId);

  return (
    <div className={styles.group}>
      <div className={styles.entity}>
        {entity.type == "default" && (
          <>
            {t("effect")}「{entity.id}」
          </>
        )}
        {entity.type == "stage" && t("stageEffect")}
        {entity.type == "skillCard" && (
          <>
            <Image src={icon} width={24} height={24} alt="" />
            {t("skillCard")}「{resolvedEntity.name}」
          </>
        )}
        {entity.type == "skillCardEffect" && (
          <>
            <div className={styles.effect}>
              <Image src={icon} width={24} height={24} alt="" />
            </div>
            {entity.effectType === "reservation" ? t("reservation") : t("effect")}「{resolvedEntity.name}」
          </>
        )}
        {entity.type == "hifAbility" && (
          <>
            <Image src={icon} width={24} height={24} alt="" />
            {t("hifAbility")}「{resolvedEntity.name}」
          </>
        )}
        {entity.type == "pItem" && (
          <>
            <Image src={icon} width={24} height={24} alt="" />
            {t("pItem")}「{resolvedEntity.name}」
          </>
        )}
        {entity.type == "pItemEffect" && (
          <>
            <div className={styles.effect}>
              <Image src={icon} width={24} height={24} alt="" />
            </div>
            {entity.effectType === "reservation" ? t("reservation") : t("effect")}「{resolvedEntity.name}」
          </>
        )}
        {entity.type == "pDrink" && (
          <>
            <Image src={icon} width={24} height={24} alt="" />
            {t("pDrink")}「{resolvedEntity.name}」
          </>
        )}
        {entity.type == "pDrinkEffect" && (
          <>
            <div className={styles.effect}>
              <Image src={icon} width={24} height={24} alt="" />
            </div>
            {entity.effectType === "reservation" ? t("reservation") : t("effect")}「{resolvedEntity.name}」
          </>
        )}
      </div>
      {!!childLogs.length && (
        <div className={styles.groupLogs}>
          <Logs
            logs={childLogs}
            idolId={idolId}
            pendingDecision={pendingDecision}
            onDecision={onDecision}
          />
        </div>
      )}
    </div>
  );
}

export default memo(Group);
