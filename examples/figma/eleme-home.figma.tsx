import { Frame, Text } from "figma-use/render";
import type { ElemeFoundationsPayload } from "../../src/adapters/stitch/parse-eleme-foundations-html.js";
import type { ElemeHomePayload } from "../../src/adapters/stitch/parse-eleme-home-html.js";
import { BottomNav, CategoryGrid, color, HeroBanner, MerchantCard, PromoCards, SearchBar, TopBlueHeader } from "./eleme-shared.js";

export interface ElemeHomePageProps {
  foundations: ElemeFoundationsPayload;
  home: ElemeHomePayload;
}

export default function ElemeHomePage(props: ElemeHomePageProps) {
  const colors = props.foundations.theme.colors;
  const surface = color(colors, "surface", "#F8F9FF");
  const onSurface = color(colors, "on-surface", "#121C2A");

  return (
    <Frame name="Eleme Delivery / Home" style={{ w: 393, minH: 1260, bg: surface, flex: "col", gap: 16 }}>
      <TopBlueHeader colors={colors} location={props.home.location} rightText={props.home.weather} actionIcon="notifications" />
      <Frame style={{ px: 24, mt: -10 }}>
        <SearchBar colors={colors} placeholder={props.home.searchPlaceholder} actionLabel="搜索" />
      </Frame>
      <Frame style={{ px: 24 }}>
        <CategoryGrid colors={colors} items={props.home.categories} />
      </Frame>
      <Frame style={{ px: 24 }}>
        <PromoCards colors={colors} items={props.home.promoCards} />
      </Frame>
      <Frame style={{ px: 24 }}>
        <HeroBanner colors={colors} title={props.home.hero.title} subtitle={props.home.hero.subtitle} imageUrl={props.home.hero.imageUrl} />
      </Frame>
      <Frame style={{ px: 24, flex: "col", gap: 12 }}>
        <Frame style={{ w: 345, flex: "row", items: "center", justify: "space-between" }}>
          <Text style={{ size: 22, weight: "bold", color: onSurface }}>{props.home.merchantSectionTitle || "为你推荐"}</Text>
          <Frame style={{ flex: "row", gap: 8 }}>
            {props.home.merchantTabs.slice(0, 2).map((tab, index) => (
              <Frame key={tab} style={{ px: 10, py: 6, rounded: 999, bg: index === 0 ? "#E9F3FF" : "#FFFFFF" }}>
                <Text style={{ size: 10, weight: "bold", color: index === 0 ? color(colors, "primary", "#005BB2") : color(colors, "on-surface-variant", "#414754") }}>{tab}</Text>
              </Frame>
            ))}
          </Frame>
        </Frame>
        {props.home.merchants.map((merchant) => (
          <MerchantCard key={merchant.title} colors={colors} merchant={merchant} />
        ))}
      </Frame>
      <Frame style={{ px: 24, py: 12 }}>
        <BottomNav colors={colors} items={props.home.bottomNav} />
      </Frame>
    </Frame>
  );
}
