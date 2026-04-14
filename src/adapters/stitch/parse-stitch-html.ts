import { load } from "cheerio";
import { applyOpacity, normalizeText, parseThemeColors, resolveThemeColor } from "./parse-stitch-utils.js";

export interface StitchTheme {
  colors: Record<string, string>;
}

export interface StitchTopBar {
  location: string;
  title: string;
  actionIcon: string;
}

export interface StitchSearchBar {
  placeholder: string;
}

export interface StitchCategory {
  label: string;
  icon: string;
  bgColor: string;
  iconColor: string;
}

export interface StitchCoupon {
  eyebrow: string;
  title: string;
  background: string;
}

export interface StitchHero {
  tag: string;
  title: string;
  imageUrl: string;
}

export interface StitchMerchantTab {
  label: string;
  active: boolean;
}

export interface StitchMerchant {
  badge?: string;
  title: string;
  distance: string;
  rating: string;
  sold: string;
  price: string;
  originalPrice: string;
  buttonLabel: string;
  imageUrl: string;
}

export interface StitchBottomNavItem {
  label: string;
  icon: string;
  active: boolean;
}

export interface StitchHomePayload {
  theme: StitchTheme;
  topBar: StitchTopBar;
  search: StitchSearchBar;
  categories: StitchCategory[];
  coupons: StitchCoupon[];
  hero: StitchHero;
  merchantSectionTitle: string;
  merchantTabs: StitchMerchantTab[];
  merchants: StitchMerchant[];
  bottomNav: StitchBottomNavItem[];
}

export function parseStitchHomeHtml(html: string): StitchHomePayload {
  const $ = load(html);
  const colors = parseThemeColors(html);

  const topBar = $("header").first();
  const topBarRow = topBar.find("div.flex.items-center.justify-between").first();
  const topLeft = topBarRow.children("div").first();
  const legacyLocationWrap = topBar.find('[data-icon="location_on"]').first().parent();
  const topTextNodes = topLeft.find("span");
  const topLocation =
    normalizeText(topTextNodes.first().text()) ||
    normalizeText(legacyLocationWrap.find("span").last().text());
  const topTitle =
    normalizeText(topBar.find("h1, h2").first().text()) ||
    normalizeText(topTextNodes.eq(1).text());
  const actionIcon = normalizeText(topBarRow.children("div").last().find("[data-icon]").first().attr("data-icon") ?? "search");

  const searchInput = $('section input[placeholder], header input[placeholder]').first();
  const headerSearchText = normalizeText(topBarRow.children("div").eq(1).find("span").last().text());
  const categoryItems = $("section.grid.grid-cols-5 > div").toArray().map((element) => {
    const node = $(element);
    const iconWrap = node.find("div").first();
    const icon = normalizeText(node.find("[data-icon]").attr("data-icon") ?? "circle");
    return {
      label: normalizeText(node.find("span").last().text()),
      icon,
      bgColor: resolveThemeColor(iconWrap.attr("class"), "bg", colors, "#EFEFEF"),
      iconColor: resolveThemeColor(iconWrap.attr("class"), "text", colors, "#666666")
    };
  });

  const couponSection = $("section")
    .filter((_, element) => $(element).find('div[class*="min-w-\\[140px\\]"], div.min-w-\\[140px\\]').length > 0)
    .add(
      $("section").filter(
        (_, element) =>
          ($(element).attr("class")?.includes("grid-cols-3") ?? false) &&
          $(element).children("div").length >= 3 &&
          $(element).find("span").length >= 6
      )
    )
    .first();
  const couponNodes = couponSection.find("div.min-w-\\[140px\\]").length
    ? couponSection.find("div.min-w-\\[140px\\]").toArray()
    : couponSection.children("div").toArray();
  const coupons = couponNodes.map((element) => {
    const node = $(element);
    const textNodes = node.find("p, span");
    return {
      eyebrow: normalizeText(textNodes.first().text()),
      title: normalizeText(textNodes.eq(1).text()),
      background: resolveThemeColor(node.attr("class"), "from", colors, colors.primary ?? "#AB2D00")
    };
  });

  const heroSection = $("section.relative.rounded-2xl").first();
  const resolvedHeroSection =
    heroSection.length > 0
      ? heroSection
      : $("section").filter((_, element) => $(element).attr("class")?.includes("relative h-40") ?? false).first();
  const hero = {
    tag: normalizeText(resolvedHeroSection.find("span").first().text()),
    title: normalizeText(resolvedHeroSection.find("h2, h3").first().text()),
    imageUrl: resolvedHeroSection.find("img").attr("src") ?? ""
  };

  const merchantSection = $("section.space-y-4").first();
  const merchantSectionTitle = normalizeText(merchantSection.find("h2, h3").first().text());
  const merchantTabs = merchantSection
    .find("div.flex.gap-4.text-xs > span")
    .toArray()
    .map((element) => {
      const node = $(element);
      return {
        label: normalizeText(node.text()),
        active: node.attr("class")?.includes("text-primary") ?? false
      };
    });

  const merchants = merchantSection
    .children("div.bg-surface-container-lowest, article")
    .toArray()
    .map((element) => {
      const node = $(element);
      const titleRow = node.find("h4").first();
      const ratingBlock = node.find('[data-icon="star"]').first().parent();
      const metaSpans = ratingBlock.parent().find("> span");
      const priceText = normalizeText(node.find('span.text-lg, span[class*="text-lg"], span[class*="font-black"]').first().text());
      const originalPrice = normalizeText(node.find("span.line-through").first().text());
      return {
        badge: normalizeText(node.find("div.absolute").first().text()) || undefined,
        title: normalizeText(titleRow.text()),
        distance: normalizeText(titleRow.parent().find("span").last().text()),
        rating: normalizeText(ratingBlock.find("span").last().text()),
        sold: normalizeText(metaSpans.first().text()),
        price: priceText,
        originalPrice,
        buttonLabel: normalizeText(node.find("button").first().text()),
        imageUrl: node.find("img").first().attr("src") ?? ""
      };
    });

  const bottomNav = $("nav a")
    .toArray()
    .map((element) => {
      const node = $(element);
      return {
        label: normalizeText(node.find("span").last().text()),
        icon: normalizeText(node.find("[data-icon]").attr("data-icon") ?? "circle"),
        active: node.attr("class")?.includes("bg-[#ffedeb]") ?? false
      };
    });

  return {
    theme: { colors },
    topBar: {
      location: topLocation,
      title: topTitle,
      actionIcon
    },
    search: {
      placeholder: searchInput.attr("placeholder") ?? headerSearchText
    },
    categories: categoryItems,
    coupons,
    hero,
    merchantSectionTitle,
    merchantTabs,
    merchants,
    bottomNav
  };
}
