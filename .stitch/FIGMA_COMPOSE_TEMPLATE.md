# Figma Compose Input Template

这份文件不是给 Stitch 看的，而是给 Harness 的组装阶段看的。
当页面要优先复用现有 Figma 文件中的组件时，用户需要补这份信息。

推荐搭配：
- 执行提示：`FIGMA_COMPOSE_META_PROMPT.md`
- 用户填表：`FIGMA_COMPOSE_REQUEST_FORM.md`
- 页面上下文：具体页面的 `SCREEN_CONTEXT.md`

## 1. Target File
- Figma 文件链接或 file key
- 目标页面名称
- 组件所在页面名称，例如 `组件`

## 2. Reusable Components
- 顶部搜索组件：页面名 + 组件名
- 分类入口组件：页面名 + 组件名
- 优惠卡组件：页面名 + 组件名
- 商户卡组件：页面名 + 组件名
- 底部导航组件：页面名 + 组件名

## 3. Variant Rules
- 哪些组件有变体
- 默认变体是什么
- 哪些状态需要切换，例如选中、默认、高亮

## 4. Text Slots
- 每个组件的文案槽位名称
- 是否支持图标替换
- 是否支持图片替换

## 5. Composition Rule
- 优先实例化现有组件
- 只有组件缺失的模块才允许 fallback 为 frame/text/image 组合
- 不允许重新手画已经存在的基础组件

## 6. Example
- `Top Location Search Bar` -> `组件 / Top Location Search Bar`
- `Category Entry` -> `组件 / Category Entry`
- `Merchant Card` -> `组件 / Merchant Card`
- `Bottom Navigation` -> `组件 / Bottom Navigation`
