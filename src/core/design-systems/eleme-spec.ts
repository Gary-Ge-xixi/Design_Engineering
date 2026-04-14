export type ElemeThemeColors = Record<string, string>;

export interface ElemeDetailProduct {
  name: string;
  description: string;
  price: string;
  sales: string;
  imageUrl: string;
  tag?: string;
}

export interface ElemeDetailSection {
  name: string;
  items: ElemeDetailProduct[];
}

export interface ElemeDetailSpec {
  location: string;
  title: string;
  subtitle: string;
  heroImageUrl: string;
  rating: string;
  monthlySales: string;
  deliveryInfo: string;
  minimumOrder: string;
  notice: string;
  tabs: string[];
  sections: ElemeDetailSection[];
  cartHint: string;
  cartAction: string;
}

export const elemeThemeColors: ElemeThemeColors = {
  primary: "#005BB2",
  "primary-container": "#0073DF",
  "surface-container-lowest": "#FFFFFF",
  surface: "#F8F9FF",
  "surface-container-low": "#EFF4FF",
  "surface-container": "#E6EEFF",
  "on-surface": "#1F2937",
  "on-surface-variant": "#6B7280",
  outline: "#D9E7FF",
  success: "#19B56B",
  accent: "#FF8A1F"
};

export const elemeBottomNav = [
  { label: "首页", icon: "home", active: false },
  { label: "会员", icon: "workspace_premium", active: false },
  { label: "订单", icon: "receipt_long", active: false },
  { label: "购物车", icon: "shopping_cart", active: true },
  { label: "我的", icon: "person", active: false }
] as const;

export const elemeDetailSpec: ElemeDetailSpec = {
  location: "上海市 浦东新区",
  title: "喜茶 HEYTEA",
  subtitle: "人气茶饮 · 新鲜现制",
  heroImageUrl:
    "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=1200&q=80",
  rating: "4.9",
  monthlySales: "月售3000+",
  deliveryInfo: "25分钟 | 配送费¥2",
  minimumOrder: "起送¥20",
  notice: "新客立减 12 元，满 39 减 18，可叠加配送券",
  tabs: ["点餐", "评价", "商家"],
  sections: [
    {
      name: "招牌推荐",
      items: [
        {
          name: "多肉葡萄",
          description: "葡萄果肉 + 清爽茶底，门店经典销量王",
          price: "¥22",
          sales: "月售 1320",
          imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=400&q=80",
          tag: "人气"
        },
        {
          name: "轻芝多肉青提",
          description: "青提果香更轻盈，芝士奶盖顺滑",
          price: "¥24",
          sales: "月售 860",
          imageUrl: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80"
        }
      ]
    },
    {
      name: "热销单品",
      items: [
        {
          name: "芝芝莓莓",
          description: "草莓果香浓郁，酸甜平衡",
          price: "¥26",
          sales: "月售 640",
          imageUrl: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&q=80"
        },
        {
          name: "满杯红柚",
          description: "现切红柚，果肉饱满，清爽解腻",
          price: "¥20",
          sales: "月售 510",
          imageUrl: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=400&q=80"
        }
      ]
    }
  ],
  cartHint: "已选 2 件商品，还差 ¥6 起送",
  cartAction: "去结算"
};
