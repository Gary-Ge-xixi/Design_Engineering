import { Frame, Icon, Image, Text } from "figma-use/render";

export type ElemeThemeColors = Record<string, string>;

const iconMap: Record<string, string> = {
  location_on: "mdi:map-marker",
  wb_sunny: "mdi:white-balance-sunny",
  notifications: "mdi:bell-outline",
  search: "mdi:magnify",
  restaurant: "mdi:silverware-fork-knife",
  bakery_dining: "mdi:baguette",
  local_cafe: "mdi:coffee",
  nutrition: "mdi:fruit-cherries",
  storefront: "mdi:storefront-outline",
  medical_services: "mdi:medical-bag",
  moped: "mdi:moped",
  cake: "mdi:cake-variant",
  lunch_dining: "mdi:hamburger",
  apps: "mdi:apps",
  grid_view: "mdi:view-grid-outline",
  star: "mdi:star",
  home: "mdi:home",
  workspace_premium: "mdi:crown-outline",
  receipt_long: "mdi:receipt-text-outline",
  shopping_cart: "mdi:cart-outline",
  person: "mdi:account-outline",
  explore: "mdi:compass-outline",
  chat_bubble: "mdi:message-outline"
};

export function color(colors: ElemeThemeColors, key: string, fallback: string) {
  return colors[key] ?? fallback;
}

export function ElemeIcon(props: { name: string; color: string; size?: number }) {
  return <Icon icon={iconMap[props.name] ?? "mdi:circle-outline"} color={props.color} size={props.size ?? 20} />;
}

export function TopBlueHeader(props: { colors: ElemeThemeColors; location: string; rightText?: string; actionIcon?: string; title?: string }) {
  const primary = color(props.colors, "primary", "#005BB2");
  const onPrimary = color(props.colors, "on-primary", "#FFFFFF");

  return (
    <Frame name="Eleme / Top Header" style={{ w: 393, bg: primary, flex: "col", gap: 10, px: 20, pt: 18, pb: 16 }}>
      <Frame style={{ w: 353, flex: "row", items: "center", justify: "space-between" }}>
        <Frame style={{ flex: "row", items: "center", gap: 6 }}>
          <ElemeIcon name="location_on" color={onPrimary} size={16} />
          <Text style={{ size: 13, weight: "bold", color: onPrimary }}>{props.location}</Text>
        </Frame>
        <Frame style={{ flex: "row", items: "center", gap: 10 }}>
          {props.rightText ? <Text style={{ size: 11, weight: "bold", color: onPrimary }}>{props.rightText}</Text> : null}
          <ElemeIcon name={props.actionIcon ?? "notifications"} color={onPrimary} size={18} />
        </Frame>
      </Frame>
      {props.title ? <Text style={{ size: 22, weight: "bold", color: onPrimary }}>{props.title}</Text> : null}
    </Frame>
  );
}

export function SearchBar(props: { colors: ElemeThemeColors; placeholder: string; actionLabel?: string }) {
  const surface = color(props.colors, "surface-container-lowest", "#FFFFFF");
  const outline = color(props.colors, "outline", "#717785");
  const primary = color(props.colors, "primary", "#005BB2");

  return (
    <Frame
      name="Eleme / Search"
      style={{ w: 345, h: 48, rounded: 24, bg: surface, flex: "row", items: "center", justify: "between", px: 14 }}
    >
      <Frame style={{ flex: "row", items: "center", gap: 8 }}>
        <ElemeIcon name="search" color={outline} size={18} />
        <Text style={{ size: 12, color: outline }}>{props.placeholder}</Text>
      </Frame>
      {props.actionLabel ? (
        <Frame style={{ px: 16, py: 8, rounded: 999, bg: primary }}>
          <Text style={{ size: 11, weight: "bold", color: "#FFFFFF" }}>{props.actionLabel}</Text>
        </Frame>
      ) : null}
    </Frame>
  );
}

export function CategoryGrid(props: { colors: ElemeThemeColors; items: Array<{ label: string; icon: string }> }) {
  const surface = color(props.colors, "surface-container-lowest", "#FFFFFF");
  const surfaceAlt = color(props.colors, "surface-container-low", "#EFF4FF");
  const onSurfaceVariant = color(props.colors, "on-surface-variant", "#414754");
  const primary = color(props.colors, "primary", "#005BB2");

  return (
    <Frame name="Eleme / Category Grid" style={{ w: 345, rounded: 20, bg: surface, flex: "col", gap: 18, px: 16, py: 16 }}>
      <Frame style={{ w: 313, flex: "row", gap: 8 }}>
        {props.items.slice(0, 5).map((item) => (
          <Frame key={item.label} style={{ w: 56, flex: "col", items: "center", gap: 8 }}>
            <Frame style={{ w: 48, h: 48, rounded: 16, bg: surfaceAlt, items: "center", justify: "center" }}>
              <ElemeIcon name={item.icon} color={primary} size={22} />
            </Frame>
            <Frame style={{ w: 56, h: 16, items: "center", justify: "center" }}>
              <Text style={{ size: 11, weight: "medium", color: onSurfaceVariant }}>{item.label}</Text>
            </Frame>
          </Frame>
        ))}
      </Frame>
      <Frame style={{ w: 313, flex: "row", gap: 8 }}>
        {props.items.slice(5, 10).map((item) => (
          <Frame key={item.label} style={{ w: 56, flex: "col", items: "center", gap: 8 }}>
            <Frame style={{ w: 48, h: 48, rounded: 16, bg: surfaceAlt, items: "center", justify: "center" }}>
              <ElemeIcon name={item.icon} color={primary} size={22} />
            </Frame>
            <Frame style={{ w: 56, h: 16, items: "center", justify: "center" }}>
              <Text style={{ size: 11, weight: "medium", color: onSurfaceVariant }}>{item.label}</Text>
            </Frame>
          </Frame>
        ))}
      </Frame>
    </Frame>
  );
}

export function FilterChips(props: { colors: ElemeThemeColors; filters: string[] }) {
  const primary = color(props.colors, "primary", "#005BB2");
  const surfaceAlt = color(props.colors, "surface-container", "#EAEFF4");
  const onSurfaceVariant = color(props.colors, "on-surface-variant", "#414754");
  return (
    <Frame style={{ w: 345, flex: "row", gap: 8 }}>
      {props.filters.map((filter, index) => (
        <Frame key={filter} style={{ px: 14, py: 8, rounded: 999, bg: index === 0 ? primary : surfaceAlt }}>
          <Text style={{ size: 11, weight: "bold", color: index === 0 ? "#FFFFFF" : onSurfaceVariant }}>{filter}</Text>
        </Frame>
      ))}
    </Frame>
  );
}

export function PromoCards(props: { colors: ElemeThemeColors; items: Array<{ eyebrow: string; title: string; amount?: string }> }) {
  const primary = color(props.colors, "primary", "#005BB2");
  const primaryContainer = color(props.colors, "primary-container", "#0073DF");
  const accent = "#FF8A1F";
  const green = "#19B56B";
  const fills = [accent, primaryContainer, green];
  return (
    <Frame style={{ w: 345, flex: "row", gap: 10 }}>
      {props.items.slice(0, 3).map((item, index) => (
        <Frame key={item.title} style={{ w: 108, h: 82, rounded: 18, bg: fills[index] ?? primary, flex: "col", gap: 6, p: 12 }}>
          <Text style={{ size: 10, color: "#FFFFFFCC" }}>{item.eyebrow}</Text>
          <Text style={{ size: 18, weight: "bold", color: "#FFFFFF" }}>{item.amount || item.title}</Text>
          {!item.amount ? <Text style={{ size: 11, weight: "bold", color: "#FFFFFF" }}>{item.title}</Text> : null}
        </Frame>
      ))}
    </Frame>
  );
}

export function HeroBanner(props: { colors: ElemeThemeColors; title: string; subtitle: string; imageUrl: string }) {
  const primary = color(props.colors, "primary", "#005BB2");
  return (
    <Frame style={{ w: 345, h: 144, rounded: 24, overflow: "hidden" }}>
      <Image src={props.imageUrl} w={345} h={144} />
      <Frame style={{ w: 345, h: 144, bg: `${primary}CC`, flex: "col", justify: "end", gap: 6, p: 16 }}>
        <Text style={{ size: 22, weight: "bold", color: "#FFFFFF" }}>{props.title}</Text>
        <Text style={{ size: 11, color: "#FFFFFFCC" }}>{props.subtitle}</Text>
      </Frame>
    </Frame>
  );
}

export function MerchantCard(props: {
  colors: ElemeThemeColors;
  merchant: {
    title: string;
    rating: string;
    monthlySales: string;
    deliveryInfo: string;
    distanceOrTime?: string;
    offers: string[];
    actionLabel: string;
    imageUrl: string;
  };
}) {
  const onSurface = color(props.colors, "on-surface", "#171C20");
  const outline = color(props.colors, "outline", "#717785");
  const primary = color(props.colors, "primary", "#005BB2");
  const surface = color(props.colors, "surface-container-lowest", "#FFFFFF");
  return (
    <Frame style={{ w: 345, rounded: 20, bg: surface, flex: "row", gap: 12, p: 12 }}>
      <Frame style={{ w: 84, h: 84, rounded: 16, overflow: "hidden" }}>
        <Image src={props.merchant.imageUrl} w={84} h={84} />
      </Frame>
      <Frame style={{ w: 237, flex: "col", gap: 6 }}>
        <Text style={{ size: 15, weight: "bold", color: onSurface }}>{props.merchant.title}</Text>
        <Frame style={{ flex: "row", items: "center", gap: 6 }}>
          <ElemeIcon name="star" color="#FF8A1F" size={14} />
          <Text style={{ size: 11, weight: "bold", color: onSurface }}>{props.merchant.rating}</Text>
          <Text style={{ size: 10, color: outline }}>{props.merchant.monthlySales}</Text>
        </Frame>
        <Text style={{ size: 10, color: outline }}>{props.merchant.deliveryInfo}</Text>
        {props.merchant.distanceOrTime ? <Text style={{ size: 10, color: outline }}>{props.merchant.distanceOrTime}</Text> : null}
        <Frame style={{ flex: "row", gap: 6 }}>
          {props.merchant.offers.slice(0, 2).map((offer) => (
            <Frame key={offer} style={{ px: 8, py: 4, rounded: 999, bg: "#E9F3FF" }}>
              <Text style={{ size: 9, weight: "bold", color: primary }}>{offer}</Text>
            </Frame>
          ))}
        </Frame>
        <Frame style={{ flex: "row", justify: "end" }}>
          <Frame style={{ px: 12, py: 8, rounded: 999, bg: primary }}>
            <Text style={{ size: 10, weight: "bold", color: "#FFFFFF" }}>{props.merchant.actionLabel}</Text>
          </Frame>
        </Frame>
      </Frame>
    </Frame>
  );
}

export function BottomNav(props: { colors: ElemeThemeColors; items: Array<{ label: string; icon: string; active: boolean }> }) {
  const primary = color(props.colors, "primary", "#005BB2");
  const surface = color(props.colors, "surface-container-lowest", "#FFFFFF");
  const onSurfaceVariant = color(props.colors, "on-surface-variant", "#414754");
  return (
    <Frame style={{ w: 345, rounded: 22, bg: surface, flex: "row", items: "center", py: 10 }}>
      {props.items.slice(0, 5).map((item) => (
        <Frame key={item.label} style={{ w: 69, flex: "col", items: "center", justify: "center", gap: 4, py: 4 }}>
          <Frame style={{ w: 32, h: 32, rounded: 16, bg: item.active ? "#E9F3FF" : "transparent", items: "center", justify: "center" }}>
            <ElemeIcon name={item.icon} color={item.active ? primary : onSurfaceVariant} size={18} />
          </Frame>
          <Frame style={{ w: 69, items: "center", justify: "center" }}>
            <Text style={{ size: 10, weight: item.active ? "bold" : "medium", color: item.active ? primary : onSurfaceVariant }}>{item.label}</Text>
          </Frame>
        </Frame>
      ))}
    </Frame>
  );
}
