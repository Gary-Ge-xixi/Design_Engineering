import { Frame, Image, Text } from "figma-use/render";
import { BottomNav, color, ElemeIcon, SearchBar, TopBlueHeader } from "./eleme-shared.js";
import { elemeBottomNav, elemeDetailSpec, elemeThemeColors } from "../../src/core/design-systems/eleme-spec.js";

function MerchantHero() {
  const colors = elemeThemeColors;
  const surface = color(colors, "surface-container-lowest", "#FFFFFF");
  const onSurface = color(colors, "on-surface", "#1F2937");
  const onSurfaceVariant = color(colors, "on-surface-variant", "#6B7280");
  const success = color(colors, "success", "#19B56B");

  return (
    <Frame style={{ w: 345, rounded: 24, bg: surface, flex: "col", gap: 14, p: 14 }}>
      <Frame style={{ w: 317, h: 144, rounded: 20, overflow: "hidden" }}>
        <Image src={elemeDetailSpec.heroImageUrl} w={317} h={144} />
      </Frame>
      <Frame style={{ flex: "col", gap: 8 }}>
        <Text style={{ size: 22, weight: "bold", color: onSurface }}>{elemeDetailSpec.title}</Text>
        <Text style={{ size: 12, color: onSurfaceVariant }}>{elemeDetailSpec.subtitle}</Text>
        <Frame style={{ flex: "row", items: "center", gap: 8 }}>
          <ElemeIcon name="star" color="#FF8A1F" size={14} />
          <Text style={{ size: 11, weight: "bold", color: onSurface }}>{elemeDetailSpec.rating}</Text>
          <Text style={{ size: 10, color: onSurfaceVariant }}>{elemeDetailSpec.monthlySales}</Text>
        </Frame>
        <Text style={{ size: 10, color: onSurfaceVariant }}>{elemeDetailSpec.deliveryInfo}</Text>
        <Text style={{ size: 10, color: onSurfaceVariant }}>{elemeDetailSpec.minimumOrder}</Text>
        <Frame style={{ px: 10, py: 6, rounded: 999, bg: "#E8F8F0", items: "center", justify: "center" }}>
          <Text style={{ size: 10, weight: "bold", color: success }}>{elemeDetailSpec.notice}</Text>
        </Frame>
      </Frame>
    </Frame>
  );
}

function DetailTabs() {
  const colors = elemeThemeColors;
  const primary = color(colors, "primary", "#005BB2");
  const onSurfaceVariant = color(colors, "on-surface-variant", "#6B7280");
  const surface = color(colors, "surface-container-lowest", "#FFFFFF");

  return (
    <Frame style={{ w: 345, rounded: 22, bg: surface, flex: "row", items: "center", justify: "between", px: 16, py: 10 }}>
      {elemeDetailSpec.tabs.map((tab, index) => (
        <Frame key={tab} style={{ w: 96, flex: "col", items: "center", gap: 6 }}>
          <Text style={{ size: 13, weight: index === 0 ? "bold" : "medium", color: index === 0 ? primary : onSurfaceVariant }}>{tab}</Text>
          <Frame style={{ w: 36, h: 3, rounded: 999, bg: index === 0 ? primary : "transparent" }} />
        </Frame>
      ))}
    </Frame>
  );
}

function MenuRail() {
  const colors = elemeThemeColors;
  const surface = color(colors, "surface-container-lowest", "#FFFFFF");
  const surfaceAlt = color(colors, "surface-container-low", "#EFF4FF");
  const primary = color(colors, "primary", "#005BB2");
  const onSurfaceVariant = color(colors, "on-surface-variant", "#6B7280");

  return (
    <Frame style={{ w: 92, rounded: 20, bg: surface, flex: "col", gap: 8, p: 10 }}>
      {elemeDetailSpec.sections.map((section, index) => (
        <Frame key={section.name} style={{ w: 72, rounded: 16, bg: index === 0 ? surfaceAlt : "transparent", px: 10, py: 12 }}>
          <Text style={{ size: 11, weight: index === 0 ? "bold" : "medium", color: index === 0 ? primary : onSurfaceVariant }}>{section.name}</Text>
        </Frame>
      ))}
    </Frame>
  );
}

function ProductCard(props: { item: (typeof elemeDetailSpec.sections)[number]["items"][number] }) {
  const colors = elemeThemeColors;
  const surface = color(colors, "surface-container-lowest", "#FFFFFF");
  const onSurface = color(colors, "on-surface", "#1F2937");
  const onSurfaceVariant = color(colors, "on-surface-variant", "#6B7280");
  const primary = color(colors, "primary", "#005BB2");
  const accent = color(colors, "accent", "#FF8A1F");

  return (
    <Frame style={{ w: 221, h: 88, rounded: 18, bg: surface, flex: "row", gap: 8, p: 10 }}>
      <Frame style={{ w: 56, h: 56, rounded: 14, overflow: "hidden" }}>
        <Image src={props.item.imageUrl} w={56} h={56} />
      </Frame>
      <Frame style={{ w: 101, flex: "col", gap: 4 }}>
        <Text style={{ size: 13, weight: "bold", color: onSurface }}>{props.item.name}</Text>
        <Text style={{ size: 10, color: onSurfaceVariant }}>{props.item.description}</Text>
        <Text style={{ size: 10, color: onSurfaceVariant }}>{props.item.sales}</Text>
        <Text style={{ size: 16, weight: "bold", color: accent }}>{props.item.price}</Text>
      </Frame>
      <Frame style={{ w: 36, h: 68, flex: "col", items: "end", justify: "space-between" }}>
        {props.item.tag ? (
          <Frame style={{ px: 6, py: 3, rounded: 999, bg: "#E9F3FF" }}>
            <Text style={{ size: 9, weight: "bold", color: primary }}>{props.item.tag}</Text>
          </Frame>
        ) : (
          <Frame style={{ h: 15 }} />
        )}
        <Frame style={{ w: 26, h: 26, rounded: 13, bg: primary, items: "center", justify: "center" }}>
          <Text style={{ size: 14, weight: "bold", color: "#FFFFFF" }}>+</Text>
        </Frame>
      </Frame>
    </Frame>
  );
}

function CartBar() {
  const colors = elemeThemeColors;
  const primary = color(colors, "primary", "#005BB2");
  const surface = color(colors, "surface-container-lowest", "#FFFFFF");
  const onSurface = color(colors, "on-surface", "#1F2937");
  const onSurfaceVariant = color(colors, "on-surface-variant", "#6B7280");

  return (
    <Frame style={{ w: 345, rounded: 24, bg: surface, px: 10, py: 12 }}>
      <Frame style={{ w: 325, flex: "row", items: "center" }}>
        <Frame style={{ w: 223, flex: "row", items: "center", gap: 10 }}>
          <Frame style={{ w: 36, h: 36, rounded: 18, bg: "#E9F3FF", items: "center", justify: "center" }}>
            <ElemeIcon name="shopping_cart" color={primary} size={18} />
          </Frame>
          <Frame style={{ flex: "col", gap: 2 }}>
            <Text style={{ size: 12, weight: "bold", color: onSurface }}>¥34</Text>
            <Text style={{ size: 10, color: onSurfaceVariant }}>{elemeDetailSpec.cartHint}</Text>
          </Frame>
        </Frame>
        <Frame style={{ w: 102, items: "end", justify: "center" }}>
          <Frame style={{ w: 102, px: 16, py: 10, rounded: 999, bg: primary, items: "center", justify: "center" }}>
            <Text style={{ size: 11, weight: "bold", color: "#FFFFFF" }}>{elemeDetailSpec.cartAction}</Text>
          </Frame>
        </Frame>
      </Frame>
    </Frame>
  );
}

export default function ElemeDetailPage() {
  const colors = elemeThemeColors;
  const surface = color(colors, "surface", "#F8F9FF");
  const surfaceAlt = color(colors, "surface-container-low", "#EFF4FF");

  return (
    <Frame name="Eleme Delivery / Detail" style={{ w: 393, minH: 1420, bg: surface, flex: "col", gap: 16 }}>
      <TopBlueHeader colors={colors} location={elemeDetailSpec.location} actionIcon="notifications" title="商家详情" />
      <Frame style={{ px: 24, mt: -10 }}>
        <SearchBar colors={colors} placeholder="搜索店内商品、奶茶、小食" />
      </Frame>
      <Frame style={{ px: 24 }}>
        <MerchantHero />
      </Frame>
      <Frame style={{ px: 24 }}>
        <DetailTabs />
      </Frame>
      <Frame style={{ px: 24 }}>
        <Frame style={{ w: 345, rounded: 22, bg: surfaceAlt, flex: "row", gap: 12, p: 10 }}>
          <MenuRail />
          <Frame style={{ w: 221, flex: "col", gap: 10 }}>
            {elemeDetailSpec.sections.flatMap((section) => section.items).slice(0, 4).map((item) => (
              <ProductCard key={item.name} item={item} />
            ))}
          </Frame>
        </Frame>
      </Frame>
      <Frame style={{ px: 24 }}>
        <CartBar />
      </Frame>
      <Frame style={{ px: 24, py: 12 }}>
        <BottomNav colors={colors} items={elemeBottomNav as Array<{ label: string; icon: string; active: boolean }>} />
      </Frame>
    </Frame>
  );
}
