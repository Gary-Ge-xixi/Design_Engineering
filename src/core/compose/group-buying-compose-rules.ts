import rules from "./group-buying-compose-rules.json" with { type: "json" };

export const groupBuyingComposeRules = rules;

export function getCategoryInnerWidth() {
  return rules.category.sectionWidth - rules.category.sectionPaddingX * 2;
}

export function getCategoryRowWidth() {
  return rules.category.columns * rules.category.cellWidth + (rules.category.columns - 1) * rules.category.columnGap;
}

export function isCategoryRowClosed() {
  return getCategoryRowWidth() <= getCategoryInnerWidth();
}

export function getCategoryHorizontalOffset() {
  return Math.floor((getCategoryInnerWidth() - getCategoryRowWidth()) / 2);
}
