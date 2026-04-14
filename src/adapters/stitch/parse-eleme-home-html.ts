import { load } from "cheerio";
import { normalizeText, parseThemeColors } from "./parse-stitch-utils.js";

export interface ElemeCategory {
  label: string;
  icon: string;
}

export interface ElemePromoCard {
  eyebrow: string;
  title: string;
  amount?: string;
}

export interface ElemeHeroBanner {
  title: string;
  subtitle: string;
  imageUrl: string;
}

export interface ElemeMerchant {
  title: string;
  badge?: string;
  rating: string;
  monthlySales: string;
  deliveryInfo: string;
  distanceOrTime?: string;
  offers: string[];
  tagline?: string;
  actionLabel: string;
  imageUrl: string;
}

export interface ElemeBottomNav {
  label: string;
  icon: string;
  active: boolean;
}

export interface ElemeHomePayload {
  theme: { colors: Record<string, string> };
  location: string;
  weather: string;
  searchPlaceholder: string;
  categories: ElemeCategory[];
  promoCards: ElemePromoCard[];
  hero: ElemeHeroBanner;
  merchantSectionTitle: string;
  merchantTabs: string[];
  merchants: ElemeMerchant[];
  bottomNav: ElemeBottomNav[];
}

export function parseElemeHomeHtml(html: string): ElemeHomePayload {
  const $ = load(html);
  const colors = parseThemeColors(html);
  const header = $("header").first();
  const location = normalizeText(header.find("div.flex.items-center.gap-2 span").eq(1).text());
  const weather = normalizeText(header.find("div.flex.items-center.gap-1 span").last().text());
  const searchPlaceholder = $('input[placeholder]').first().attr("placeholder") ?? "";

  const categories = $("section")
    .filter((_, element) => $(element).find(".grid.grid-cols-5").length > 0)
    .first()
    .find(".flex.flex-col.items-center")
    .toArray()
    .map((element) => {
      const node = $(element);
      return {
        label: normalizeText(node.find("span").last().text()),
        icon: normalizeText(node.find(".material-symbols-outlined").first().text())
      };
    })
    .filter((item) => item.label);

  const promoCards = $("section")
    .filter((_, element) => $(element).find(".overflow-x-auto").length > 0)
    .first()
    .find(".flex-shrink-0")
    .toArray()
    .map((element) => {
      const node = $(element);
      const texts = node.find("p, h3, span");
      return {
        eyebrow: normalizeText(texts.eq(0).text()),
        title: normalizeText(texts.eq(1).text()),
        amount: normalizeText(node.find(".text-xl, .text-2xl").first().text()) || undefined
      };
    })
    .filter((item) => item.title);

  const heroSection = $("section")
    .filter((_, element) => $(element).find("img").length > 0 && $(element).find("h2").length > 0)
    .first();
  const hero = {
    title: normalizeText(heroSection.find("h2").first().text()),
    subtitle: normalizeText(heroSection.find("p").first().text()),
    imageUrl: heroSection.find("img").attr("src") ?? ""
  };

  const merchantSection = $("section").filter((_, element) => normalizeText($(element).find("h2").first().text()).includes("推荐")).first();
  const merchantSectionTitle = normalizeText(merchantSection.find("h2").first().text());
  const merchantTabs = merchantSection
    .find("span.rounded-full")
    .toArray()
    .map((element) => normalizeText($(element).text()))
    .filter(Boolean);

  const merchants = merchantSection
    .find("div.bg-surface-container-lowest.rounded-2xl")
    .toArray()
    .map((element) => {
      const node = $(element);
      const stats = node.find("div.text-\\[11px\\], div.text-\\[10px\\]").first();
      return {
        title: normalizeText(node.find("h3").first().text()),
        badge: normalizeText(node.find("span").filter((_, el) => normalizeText($(el).text()) === "广告").first().text()) || undefined,
        rating: normalizeText(stats.find(".font-bold").first().text()),
        monthlySales: normalizeText(stats.find(".text-on-surface-variant").eq(0).text()),
        deliveryInfo: normalizeText(stats.find(".text-on-surface-variant").eq(1).text()),
        offers: node
          .find("span.rounded-sm")
          .toArray()
          .map((chip) => normalizeText($(chip).text()))
          .filter(Boolean),
        tagline: normalizeText(node.find(".text-\\[10px\\].text-outline").first().text()) || undefined,
        actionLabel: normalizeText(node.find("button").first().text()),
        imageUrl: node.find("img").first().attr("src") ?? ""
      };
    });

  const bottomNav = $("nav a")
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
    weather,
    searchPlaceholder,
    categories,
    promoCards,
    hero,
    merchantSectionTitle,
    merchantTabs,
    merchants,
    bottomNav
  };
}
