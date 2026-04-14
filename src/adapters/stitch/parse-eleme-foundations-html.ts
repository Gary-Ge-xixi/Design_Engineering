import { load } from "cheerio";
import { extractInlineHex, normalizeText, parseThemeColors } from "./parse-stitch-utils.js";

export interface ElemePaletteItem {
  name: string;
  description: string;
  color: string;
}

export interface ElemeFoundationsPayload {
  title: string;
  versionLabels: string[];
  visionTitle: string;
  visionText: string;
  palette: ElemePaletteItem[];
  typographyRules: string[];
  layoutRules: string[];
  capabilityCards: string[];
  theme: {
    colors: Record<string, string>;
  };
}

export function parseElemeFoundationsHtml(html: string): ElemeFoundationsPayload {
  const $ = load(html);
  const colors = parseThemeColors(html);
  const title = normalizeText($("main h1").first().text());
  const versionLabels = $("main h1")
    .first()
    .parent()
    .find("span.rounded-full")
    .toArray()
    .map((element) => normalizeText($(element).text()))
    .filter(Boolean);

  const visionCard = $("main h3").filter((_, element) => normalizeText($(element).text()).includes("设计愿景")).first();
  const visionTitle = normalizeText(visionCard.text());
  const visionText = normalizeText(visionCard.parent().find("p").first().text());

  const palette = $("h2")
    .filter((_, element) => normalizeText($(element).text()).includes("色彩系统"))
    .first()
    .parent()
    .next()
    .find("div.group")
    .toArray()
    .map((element) => {
      const node = $(element);
      return {
        name: normalizeText(node.find("p").eq(0).text()),
        description: normalizeText(node.find("p").eq(1).text()),
        color: extractInlineHex(node.find("div").first().attr("class"), "#FFFFFF")
      };
    })
    .filter((item) => item.name);

  const cards = $("h3")
    .toArray()
    .map((element) => normalizeText($(element).text()))
    .filter(Boolean);

  const typographyCard = $("h3").filter((_, element) => normalizeText($(element).text()).includes("排版原则")).first().parent();
  const layoutCard = $("h3").filter((_, element) => normalizeText($(element).text()).includes("布局逻辑")).first().parent();

  const typographyRules = typographyCard
    .find("li p")
    .toArray()
    .map((element) => normalizeText($(element).text()))
    .filter(Boolean);

  const layoutRules = layoutCard
    .find("li p")
    .toArray()
    .map((element) => normalizeText($(element).text()))
    .filter(Boolean);

  const capabilityCards = cards.filter((text) => ["组件一致性", "性能至上"].includes(text));

  return {
    title,
    versionLabels,
    visionTitle,
    visionText,
    palette,
    typographyRules,
    layoutRules,
    capabilityCards,
    theme: { colors }
  };
}
