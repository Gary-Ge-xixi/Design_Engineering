import { Frame, Image, Text } from "figma-use/render";
import { ElemeIcon } from "./eleme-shared.js";
import { elemeDetailSpec } from "../../src/core/design-systems/eleme-spec.js";

function HeaderBand() {
  return (
    <Frame name="Rebuilt / Header Band" style={{ w: 393, bg: "#EDF3FF", flex: "col", gap: 10, px: 24, pt: 24, pb: 18 }}>
      <Text style={{ size: 11, weight: "medium", color: "#5F6C84" }}>Material 重组版</Text>
      <Text style={{ size: 28, weight: "bold", color: "#111827" }}>商家详情</Text>
      <Text style={{ size: 12, color: "#5F6C84" }}>基于 marterail组件 从空白页面重新组装</Text>
    </Frame>
  );
}

function MerchantSummaryCard() {
  return (
    <Frame
      name="Rebuilt / Merchant Summary"
      style={{ w: 345, rounded: 28, bg: "#FFFFFF", stroke: "#C8D5EA", strokeWidth: 1, flex: "row", gap: 16, p: 16 }}
    >
      <Frame style={{ w: 92, h: 92, rounded: 22, overflow: "hidden" }}>
        <Image src={elemeDetailSpec.heroImageUrl} w={92} h={92} />
      </Frame>
      <Frame style={{ w: 221, flex: "col", gap: 8 }}>
        <Text style={{ size: 21, weight: "bold", color: "#171C20" }}>{elemeDetailSpec.title}</Text>
        <Text style={{ size: 12, color: "#5F6C84" }}>{elemeDetailSpec.subtitle}</Text>
        <Frame style={{ flex: "row", items: "center", gap: 6 }}>
          <ElemeIcon name="star" color="#0F62FE" size={14} />
          <Text style={{ size: 11, weight: "bold", color: "#171C20" }}>{elemeDetailSpec.rating}</Text>
          <Text style={{ size: 10, color: "#5F6C84" }}>{elemeDetailSpec.monthlySales}</Text>
        </Frame>
        <Text style={{ size: 10, color: "#5F6C84" }}>{elemeDetailSpec.deliveryInfo}</Text>
        <Text style={{ size: 10, color: "#5F6C84" }}>{elemeDetailSpec.minimumOrder}</Text>
      </Frame>
    </Frame>
  );
}

function PromoNotice() {
  return (
    <Frame name="Rebuilt / Promo Notice" style={{ w: 345, rounded: 20, bg: "#EAF2FF", stroke: "#D5E4FF", strokeWidth: 1, px: 14, py: 12 }}>
      <Text style={{ size: 11, weight: "bold", color: "#0F62FE" }}>{elemeDetailSpec.notice}</Text>
    </Frame>
  );
}

function ProductRow(props: { item: (typeof elemeDetailSpec.sections)[number]["items"][number] }) {
  return (
    <Frame
      name="Rebuilt / Product Row"
      style={{ w: 313, rounded: 22, bg: "#FFFFFF", stroke: "#D6E2F6", strokeWidth: 1, flex: "row", gap: 12, p: 12 }}
    >
      <Frame style={{ w: 72, h: 72, rounded: 18, overflow: "hidden" }}>
        <Image src={props.item.imageUrl} w={72} h={72} />
      </Frame>
      <Frame style={{ w: 169, flex: "col", gap: 6 }}>
        <Text style={{ size: 14, weight: "bold", color: "#171C20" }}>{props.item.name}</Text>
        <Text style={{ size: 10, color: "#5F6C84" }}>{props.item.description}</Text>
        <Text style={{ size: 10, color: "#5F6C84" }}>{props.item.sales}</Text>
      </Frame>
      <Frame name="Rebuilt / Price And Action" style={{ w: 36, h: 72, flex: "col", items: "center", justify: "space-between" }}>
        <Text style={{ size: 16, weight: "bold", color: "#F97316" }}>{props.item.price}</Text>
        <Frame style={{ w: 28, h: 28, rounded: 14, bg: "#0F62FE", items: "center", justify: "center" }}>
          <Text style={{ size: 14, weight: "bold", color: "#FFFFFF" }}>+</Text>
        </Frame>
      </Frame>
    </Frame>
  );
}

function ProductSurface() {
  const products = elemeDetailSpec.sections.flatMap((section) => section.items).slice(0, 4);
  return (
    <Frame name="Rebuilt / Product Surface" style={{ w: 345, rounded: 28, bg: "#F2F7FF", stroke: "#DCE8FA", strokeWidth: 1, flex: "col", gap: 12, p: 16 }}>
      <Frame name="Rebuilt / Section Header Slot" style={{ w: 313, h: 56, rounded: 28, bg: "#FFFFFF", stroke: "#C7D4EC", strokeWidth: 1 }} />
      <Frame style={{ w: 313, flex: "col", gap: 12 }}>
        {products.map((item) => (
          <ProductRow key={item.name} item={item} />
        ))}
      </Frame>
    </Frame>
  );
}

function CartSummary() {
  return (
    <Frame
      name="Rebuilt / Cart Summary"
      style={{ w: 345, rounded: 26, bg: "#FFFFFF", stroke: "#C8D5EA", strokeWidth: 1, px: 10, py: 12, flex: "row", items: "center" }}
    >
      <Frame style={{ w: 223, flex: "row", items: "center", gap: 10 }}>
        <Frame style={{ w: 40, h: 40, rounded: 20, bg: "#EAF2FF", items: "center", justify: "center" }}>
          <ElemeIcon name="shopping_cart" color="#0F62FE" size={20} />
        </Frame>
        <Frame style={{ flex: "col", gap: 2 }}>
          <Text style={{ size: 13, weight: "bold", color: "#171C20" }}>¥34</Text>
          <Text style={{ size: 10, color: "#5F6C84" }}>{elemeDetailSpec.cartHint}</Text>
        </Frame>
      </Frame>
      <Frame style={{ w: 102, items: "end", justify: "center" }}>
        <Frame style={{ w: 102, h: 40, rounded: 20, bg: "#0F62FE", items: "center", justify: "center" }}>
          <Text style={{ size: 12, weight: "bold", color: "#FFFFFF" }}>{elemeDetailSpec.cartAction}</Text>
        </Frame>
      </Frame>
    </Frame>
  );
}

export default function ElemeDetailMaterialRebuilt() {
  return (
    <Frame name="Eleme Detail / Material Rebuilt" style={{ w: 393, bg: "#F8FAFE", flex: "col", gap: 16, pb: 20 }}>
      <HeaderBand />
      <Frame name="Rebuilt / Search Slot" style={{ px: 24 }}>
        <Frame style={{ w: 345, h: 56, rounded: 28, bg: "#ECE6F0", stroke: "#D0C7DA", strokeWidth: 1 }} />
      </Frame>
      <Frame style={{ px: 24 }}>
        <MerchantSummaryCard />
      </Frame>
      <Frame style={{ px: 24 }}>
        <PromoNotice />
      </Frame>
      <Frame name="Rebuilt / Tabs Slot" style={{ px: 24 }}>
        <Frame style={{ w: 345, h: 64, rounded: 32, bg: "#F3EDF7", stroke: "#D0C7DA", strokeWidth: 1 }} />
      </Frame>
      <Frame style={{ px: 24 }}>
        <ProductSurface />
      </Frame>
      <Frame style={{ px: 24 }}>
        <CartSummary />
      </Frame>
      <Frame name="Rebuilt / Bottom Nav Slot" style={{ px: 24, py: 8 }}>
        <Frame style={{ w: 345, h: 64, rounded: 32, bg: "#F3EDF7", stroke: "#D0C7DA", strokeWidth: 1 }} />
      </Frame>
    </Frame>
  );
}
