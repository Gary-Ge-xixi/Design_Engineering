import { describe, expect, it } from "vitest";
import { parseStitchHomeHtml } from "../../src/adapters/stitch/parse-stitch-html.js";

const englishHtml = `
<html>
  <body>
    <header>
      <div class="flex items-center justify-between">
        <div><span>San Francisco</span><span>The Editorial</span></div>
        <div><span data-icon="search"></span></div>
      </div>
    </header>
    <section><input placeholder="Search food deals" /></section>
    <section class="grid grid-cols-5">
      ${Array.from({ length: 10 })
        .map(
          (_, index) => `
        <div>
          <div class="bg-primary/10 text-primary"></div>
          <span data-icon="restaurant"></span>
          <span>${index === 0 ? "Food" : `Cat ${index + 1}`}</span>
        </div>`
        )
        .join("")}
    </section>
    <section class="grid-cols-3">
      <div><span>Voucher</span><span>$20 OFF</span></div>
      <div><span>Deal</span><span>2 for 1</span></div>
      <div><span>Today</span><span>Free Drink</span></div>
    </section>
    <section class="relative h-40 rounded-2xl">
      <span>HOT DEAL OF THE DAY</span>
      <h2>Summer Gastronomy Fest</h2>
      <img src="https://example.com/hero.jpg" />
    </section>
    <section class="space-y-4">
      <h2>Nearby Offers</h2>
      <div class="flex gap-4 text-xs">
        <span class="text-primary">Recommended</span>
        <span>Closest</span>
        <span>Best Value</span>
      </div>
      ${Array.from({ length: 3 })
        .map(
          (_, index) => `
        <article>
          <div class="absolute">${index === 0 ? "HOT" : ""}</div>
          <h4>${index === 0 ? "The Artisan Grill" : `Shop ${index + 1}`}</h4>
          <span>${index === 0 ? "500m" : "1km"}</span>
          <div><span data-icon="star"></span><span>4.${index + 6}</span></div>
          <div><span>${index === 0 ? "1.2k sold" : "980 sold"}</span><span>25 min</span></div>
          <span class="text-lg">$18</span>
          <span class="line-through">$25</span>
          <button>${index === 0 ? "Get Deal" : "Order"}</button>
          <img src="https://example.com/m-${index}.jpg" />
        </article>`
        )
        .join("")}
    </section>
    <nav>
      ${["Explore", "Deals", "Nearby", "Wallet", "Profile"]
        .map(
          (label, index) => `
        <a class="${index === 0 ? "bg-[#ffedeb]" : ""}">
          <span data-icon="circle"></span>
          <span>${label}</span>
        </a>`
        )
        .join("")}
    </nav>
  </body>
</html>
`;

const chineseHtml = `
<html>
  <body>
    <header>
      <div class="flex items-center justify-between">
        <div><span>上海</span><span>团购首页</span></div>
        <div><span data-icon="search"></span></div>
      </div>
    </header>
    <section><input placeholder="搜索美食、酒店、景点" /></section>
    <section class="grid grid-cols-5">
      ${["美食", "火锅", "酒店", "景点", "休闲", "丽人", "电影", "外卖", "商超", "更多"]
        .map(
          (label) => `
        <div>
          <div class="bg-primary/10 text-primary"></div>
          <span data-icon="restaurant"></span>
          <span>${label}</span>
        </div>`
        )
        .join("")}
    </section>
    <section class="grid-cols-3">
      <div><span>限时折扣</span><span>立减10元</span></div>
      <div><span>到店扫码</span><span>到店专享</span></div>
      <div><span>首次下单</span><span>新客礼包</span></div>
    </section>
    <section class="relative h-40 rounded-2xl">
      <span>今日精选</span>
      <h2>当季必吃</h2>
      <img src="https://example.com/cn-hero.jpg" />
    </section>
    <section class="space-y-4">
      <h2>附近推荐</h2>
      <div class="flex gap-4 text-xs">
        <span class="text-primary">推荐</span>
        <span>附近</span>
        <span>高分</span>
      </div>
      <article>
        <h4>王记老火锅（静安店）</h4>
        <span>800m</span>
        <div><span data-icon="star"></span><span>4.9</span></div>
        <div><span>月售 3200</span><span>28 分钟</span></div>
        <span class="text-lg">¥89</span>
        <span class="line-through">¥120</span>
        <button>立即抢购</button>
        <img src="https://example.com/cn-m.jpg" />
      </article>
      <article>
        <h4>弄堂小馆</h4>
        <span>1.2km</span>
        <div><span data-icon="star"></span><span>4.7</span></div>
        <div><span>月售 980</span><span>35 分钟</span></div>
        <span class="text-lg">¥56</span>
        <span class="line-through">¥80</span>
        <button>去看看</button>
        <img src="https://example.com/cn-m2.jpg" />
      </article>
      <article>
        <h4>咖啡工坊</h4>
        <span>600m</span>
        <div><span data-icon="star"></span><span>4.8</span></div>
        <div><span>月售 640</span><span>18 分钟</span></div>
        <span class="text-lg">¥32</span>
        <span class="line-through">¥45</span>
        <button>去下单</button>
        <img src="https://example.com/cn-m3.jpg" />
      </article>
    </section>
    <nav>
      ${["首页", "优惠", "附近", "订单", "我的"]
        .map(
          (label, index) => `
        <a class="${index === 0 ? "bg-[#ffedeb]" : ""}">
          <span data-icon="circle"></span>
          <span>${label}</span>
        </a>`
        )
        .join("")}
    </nav>
  </body>
</html>
`;

describe("parseStitchHomeHtml", () => {
  it("extracts the main sections from Stitch HTML", () => {
    const payload = parseStitchHomeHtml(englishHtml);

    expect(payload.topBar.location).toBe("San Francisco");
    expect(payload.topBar.title).toBe("The Editorial");
    expect(payload.search.placeholder).toContain("food");
    expect(payload.categories).toHaveLength(10);
    expect(payload.categories[0]).toMatchObject({ label: "Food", icon: "restaurant" });
    expect(payload.coupons).toHaveLength(3);
    expect(payload.coupons[0]?.title).toBe("$20 OFF");
    expect(payload.hero.tag).toBe("HOT DEAL OF THE DAY");
    expect(payload.hero.title).toContain("Summer Gastronomy Fest");
    expect(payload.merchantSectionTitle).toBe("Nearby Offers");
    expect(payload.merchantTabs.map((item) => item.label)).toEqual(["Recommended", "Closest", "Best Value"]);
    expect(payload.merchants).toHaveLength(3);
    expect(payload.merchants[0]).toMatchObject({ title: "The Artisan Grill", buttonLabel: "Get Deal" });
    expect(payload.bottomNav.map((item) => item.label)).toEqual(["Explore", "Deals", "Nearby", "Wallet", "Profile"]);
  });

  it("extracts the main sections from Chinese Stitch HTML", () => {
    const payload = parseStitchHomeHtml(chineseHtml);

    expect(payload.topBar.location).toBe("上海");
    expect(payload.search.placeholder).toContain("搜索美食");
    expect(payload.categories).toHaveLength(10);
    expect(payload.coupons.map((item) => item.title)).toEqual(["立减10元", "到店专享", "新客礼包"]);
    expect(payload.hero.title).toBe("当季必吃");
    expect(payload.merchantSectionTitle).toBe("附近推荐");
    expect(payload.merchants).toHaveLength(3);
    expect(payload.merchants[0]).toMatchObject({ title: "王记老火锅（静安店）", buttonLabel: "立即抢购" });
    expect(payload.bottomNav.map((item) => item.label)).toEqual(["首页", "优惠", "附近", "订单", "我的"]);
  });
});
