import { load } from "cheerio";
import { normalizeText, parseThemeColors } from "./parse-stitch-utils.js";
import type { ElemeBottomNav, ElemeMerchant } from "./parse-eleme-home-html.js";

export interface ElemeListPayload {
  theme: { colors: Record<string, string> };
  location: string;
  title: string;
  searchPlaceholder: string;
  filters: string[];
  merchants: ElemeMerchant[];
  bottomNav: ElemeBottomNav[];
}

export function parseElemeListHtml(html: string): ElemeListPayload {
  const $ = load(html);
  const colors = parseThemeColors(html);
  const header = $("header").first();
  const location = normalizeText(header.find("div.flex.items-center.space-x-1 span").eq(1).text());
  const title = normalizeText(header.find("h1").first().text());
  const searchPlaceholder = $('input[placeholder]').first().attr("placeholder") ?? "";

  const filters = $("main section")
    .first()
    .find("button")
    .toArray()
    .map((button) => normalizeText($(button).text()))
    .filter(Boolean);

  const merchants = $("main section.space-y-4 > div.bg-surface-container-lowest")
    .toArray()
    .map((element) => {
      const node = $(element);
      const ratingRow = node.find("div.flex.items-center.mt-1").first();
      const metaRow = node.find("div.flex.items-center.justify-between.mt-2").first();
      return {
        title: normalizeText(node.find("h3").first().text()),
        rating: normalizeText(ratingRow.find(".font-bold").first().text()),
        monthlySales: normalizeText(ratingRow.find(".text-\\[10px\\]").first().text()),
        deliveryInfo: normalizeText(metaRow.find("div").first().text()),
        distanceOrTime: normalizeText(metaRow.find("div").last().text()),
        offers: node
          .find("span.rounded-sm")
          .toArray()
          .map((chip) => normalizeText($(chip).text()))
          .filter(Boolean),
        actionLabel: "立即下单",
        imageUrl: node.find("img").first().attr("src") ?? ""
      };
    });

  const bottomNav = $("nav > div")
    .toArray()
    .map((element) => {
      const node = $(element);
      return {
        label: normalizeText(node.find("span").last().text()),
        icon: normalizeText(node.find(".material-symbols-outlined").first().text()),
        active: node.attr("class")?.includes("text-[#005bb2]") ?? false
      };
    });

  return {
    theme: { colors },
    location,
    title,
    searchPlaceholder,
    filters,
    merchants,
    bottomNav
  };
}
