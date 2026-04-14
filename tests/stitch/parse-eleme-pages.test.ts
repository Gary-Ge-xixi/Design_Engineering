import { describe, expect, it } from "vitest";
import { parseElemeFoundationsHtml } from "../../src/adapters/stitch/parse-eleme-foundations-html.js";
import { parseElemeHomeHtml } from "../../src/adapters/stitch/parse-eleme-home-html.js";
import { parseElemeListHtml } from "../../src/adapters/stitch/parse-eleme-list-html.js";

const foundationsHtml = `
<html>
  <body>
    <main>
      <div>
        <h1>蓝白外卖移动应用</h1>
        <span class="rounded-full">v1</span>
        <span class="rounded-full">mobile</span>
      </div>
      <section>
        <h3>设计愿景</h3>
        <p>打造清爽、高效、可信赖的本地生活体验。</p>
      </section>
      <section>
        <h2>色彩系统</h2>
      </section>
      <div>
        ${["主蓝", "浅蓝", "背景白", "文本黑", "强调橙", "成功绿"]
          .map(
            (name, index) => `
          <div class="group">
            <div class="bg-[#${["005BB2", "EAF2FF", "FFFFFF", "171C20", "FF8A1F", "19B56B"][index]}]"></div>
            <p>${name}</p>
            <p>说明${index + 1}</p>
          </div>`
          )
          .join("")}
      </div>
      <section>
        <h3>排版原则</h3>
        <ul>
          <li><p>标题清晰</p></li>
          <li><p>正文紧凑</p></li>
          <li><p>价格突出</p></li>
        </ul>
      </section>
      <section>
        <h3>布局逻辑</h3>
        <ul>
          <li><p>单列主流</p></li>
          <li><p>底部操作独立</p></li>
          <li><p>商品区闭合</p></li>
        </ul>
      </section>
      <section>
        <h3>组件一致性</h3>
        <h3>性能至上</h3>
      </section>
    </main>
  </body>
</html>
`;

const homeHtml = `
<html>
  <body>
    <header>
      <div class="flex items-center gap-2"><span>📍</span><span>上海市 浦东新区</span></div>
      <div class="flex items-center gap-1"><span>晴</span><span>24°C</span></div>
    </header>
    <input placeholder="搜索美食外卖、奶茶、夜宵" />
    <section>
      <div class="grid grid-cols-5">
        ${["美食", "甜品", "咖啡", "买药", "跑腿", "汉堡", "水果", "超市", "早餐", "更多"]
          .map(
            (label) => `
          <div class="flex flex-col items-center">
            <span class="material-symbols-outlined">restaurant</span>
            <span>${label}</span>
          </div>`
          )
          .join("")}
      </div>
    </section>
    <section>
      <div class="overflow-x-auto">
        <div class="flex-shrink-0"><p>新人专享</p><h3>立减20元</h3></div>
        <div class="flex-shrink-0"><p>会员日</p><h3>满39减18</h3></div>
        <div class="flex-shrink-0"><p>蓝白特惠</p><h3>配送券包</h3></div>
      </div>
    </section>
    <section>
      <img src="https://example.com/hero.jpg" />
      <h2>蓝白特惠专场</h2>
      <p>附近爆款商家限时抢</p>
    </section>
    <section>
      <h2>推荐商家</h2>
      <span class="rounded-full">推荐</span>
      <span class="rounded-full">附近</span>
      <div class="bg-surface-container-lowest rounded-2xl">
        <img src="https://example.com/m1.jpg" />
        <h3>轻食能量碗</h3>
        <div class="text-[11px]"><span class="font-bold">4.8</span><span class="text-on-surface-variant">月售 1200</span><span class="text-on-surface-variant">25 分钟</span></div>
        <span class="rounded-sm">满39减18</span>
        <button>立即下单</button>
      </div>
      <div class="bg-surface-container-lowest rounded-2xl">
        <img src="https://example.com/m2.jpg" />
        <h3>慢火锅物语</h3>
        <div class="text-[11px]"><span class="font-bold">4.7</span><span class="text-on-surface-variant">月售 980</span><span class="text-on-surface-variant">32 分钟</span></div>
        <span class="rounded-sm">夜宵专享</span>
        <button>立即下单</button>
      </div>
      <div class="bg-surface-container-lowest rounded-2xl">
        <img src="https://example.com/m3.jpg" />
        <h3>早安面包房</h3>
        <div class="text-[11px]"><span class="font-bold">4.9</span><span class="text-on-surface-variant">月售 640</span><span class="text-on-surface-variant">18 分钟</span></div>
        <span class="rounded-sm">早餐立减</span>
        <button>立即下单</button>
      </div>
    </section>
    <nav>
      ${["首页", "优惠", "附近", "订单", "我的"]
        .map(
          (label, index) => `
        <a class="${index === 0 ? "text-[#005bb2]" : ""}">
          <span class="material-symbols-outlined">home</span>
          <span>${label}</span>
        </a>`
        )
        .join("")}
    </nav>
  </body>
</html>
`;

const listHtml = `
<html>
  <body>
    <header>
      <div class="flex items-center space-x-1"><span>📍</span><span>浦东新区</span></div>
      <h1>周边商家</h1>
    </header>
    <input placeholder="搜索附近商家" />
    <main>
      <section>
        <button>综合排序</button>
        <button>距离最近</button>
        <button>满减优惠</button>
        <button>品牌商家</button>
      </section>
      <section class="space-y-4">
        ${Array.from({ length: 4 })
          .map(
            (_, index) => `
          <div class="bg-surface-container-lowest">
            <img src="https://example.com/l${index}.jpg" />
            <h3>商家${index + 1}</h3>
            <div class="flex items-center mt-1"><span class="font-bold">4.${8 - index}</span><span class="text-[10px]">月售 ${900 - index * 100}</span></div>
            <div class="flex items-center justify-between mt-2"><div>起送¥20 | 配送¥2</div><div>${20 + index * 5} 分钟</div></div>
            <span class="rounded-sm">满39减18</span>
          </div>`
          )
          .join("")}
      </section>
    </main>
    <nav>
      ${["首页", "会员", "订单", "购物车", "我的"]
        .map(
          (label, index) => `
        <div class="${index === 0 ? "text-[#005bb2]" : ""}">
          <span class="material-symbols-outlined">home</span>
          <span>${label}</span>
        </div>`
        )
        .join("")}
    </nav>
  </body>
</html>
`;

describe("Eleme Stitch HTML parsers", () => {
  it("extracts blue-white design foundations", () => {
    const payload = parseElemeFoundationsHtml(foundationsHtml);

    expect(payload.title).toContain("蓝白外卖移动应用");
    expect(payload.versionLabels.length).toBeGreaterThanOrEqual(2);
    expect(payload.visionTitle).toContain("设计愿景");
    expect(payload.palette.length).toBeGreaterThanOrEqual(6);
    expect(payload.palette[0]?.color).toMatch(/^#/);
    expect(payload.typographyRules.length).toBeGreaterThanOrEqual(3);
    expect(payload.layoutRules.length).toBeGreaterThanOrEqual(3);
  });

  it("extracts eleme-like home content", () => {
    const payload = parseElemeHomeHtml(homeHtml);

    expect(payload.location).toBe("上海市 浦东新区");
    expect(payload.weather).toContain("24");
    expect(payload.searchPlaceholder).toContain("美食");
    expect(payload.categories).toHaveLength(10);
    expect(payload.promoCards.length).toBeGreaterThanOrEqual(3);
    expect(payload.hero.title).toContain("蓝白特惠");
    expect(payload.merchantSectionTitle).toContain("推荐");
    expect(payload.merchantTabs.length).toBeGreaterThanOrEqual(2);
    expect(payload.merchants.length).toBeGreaterThanOrEqual(3);
    expect(payload.bottomNav.length).toBeGreaterThanOrEqual(4);
  });

  it("extracts second-level merchant list content", () => {
    const payload = parseElemeListHtml(listHtml);

    expect(payload.location).toContain("浦东新区");
    expect(payload.title).toContain("周边商家");
    expect(payload.searchPlaceholder).toContain("搜索");
    expect(payload.filters.length).toBeGreaterThanOrEqual(4);
    expect(payload.merchants.length).toBeGreaterThanOrEqual(4);
    expect(payload.bottomNav.length).toBeGreaterThanOrEqual(4);
    expect(payload.merchants[0]?.title).not.toHaveLength(0);
  });
});
