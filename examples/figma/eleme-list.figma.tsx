import { Frame, Text } from "figma-use/render";
import type { ElemeFoundationsPayload } from "../../src/adapters/stitch/parse-eleme-foundations-html.js";
import type { ElemeListPayload } from "../../src/adapters/stitch/parse-eleme-list-html.js";
import { BottomNav, color, FilterChips, MerchantCard, SearchBar, TopBlueHeader } from "./eleme-shared.js";

export interface ElemeListPageProps {
  foundations: ElemeFoundationsPayload;
  list: ElemeListPayload;
}

export default function ElemeListPage(props: ElemeListPageProps) {
  const colors = props.foundations.theme.colors;
  const surface = color(colors, "surface", "#F8F9FF");

  return (
    <Frame name="Eleme Delivery / Merchant List" style={{ w: 393, minH: 1320, bg: surface, flex: "col", gap: 16 }}>
      <TopBlueHeader colors={colors} location={props.list.location} actionIcon="notifications" title={props.list.title} />
      <Frame style={{ px: 24, mt: -10 }}>
        <SearchBar colors={colors} placeholder={props.list.searchPlaceholder} />
      </Frame>
      <Frame style={{ px: 24 }}>
        <FilterChips colors={colors} filters={props.list.filters} />
      </Frame>
      <Frame style={{ px: 24, flex: "col", gap: 12 }}>
        {props.list.merchants.map((merchant) => (
          <MerchantCard key={merchant.title} colors={colors} merchant={{ ...merchant, actionLabel: merchant.actionLabel || "立即下单" }} />
        ))}
      </Frame>
      <Frame style={{ px: 24, py: 12 }}>
        <BottomNav colors={colors} items={props.list.bottomNav} />
      </Frame>
    </Frame>
  );
}
