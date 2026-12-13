import { PDrinks } from "gakumas-data";
import gkImg from "gakumas-images";
import { iconSrc } from "./iconSrc";
import PreviewIcon from "./PreviewIcon";
import { MAX_DRINKS } from "./previewIcons";
import styles, { ITEM_SIZE } from "./Preview.styles";

export default function PreviewPDrinks({ drinkIds, imageMap }) {
  return (
    <div style={styles.row}>
      {drinkIds
        .slice(0, MAX_DRINKS)
        .map(PDrinks.getById)
        .map((item, index) => (
          <PreviewIcon
            key={index}
            src={item && iconSrc(gkImg(item).icon, imageMap)}
            size={ITEM_SIZE}
          />
        ))}
    </div>
  );
}
