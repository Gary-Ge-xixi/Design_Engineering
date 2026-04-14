# Design_Engineering

一个面向生产的 Figma Harness 项目。

它解决的不是“如何用一句 Prompt 画页面”，而是：

**如何把 Stitch、已有 Figma 组件、页面上下文、几何规则和截图验收串成一条可复用的页面生产链路。**

## 这个仓库保留了什么

这个公开版本只保留已经验证过、与主线方法相关的内容：

- `src/`
  - CLI 与本机 `figma-use` 适配层
  - Stitch 输入与 HTML 解析能力
  - 现有 Figma 组件优先复用的 Compose 主路径
- `.stitch/`
  - `FIGMA_COMPOSE_META_PROMPT.md`：执行层 meta-prompt
  - `FIGMA_COMPOSE_REQUEST_FORM.md`：用户填表模板
  - `FIGMA_COMPOSE_TEMPLATE.md`：输入模板入口
  - `COMPOSE_RULES.md`：几何、对齐、验收规则
  - `ELEME_DETAIL_SCREEN_CONTEXT.md`：页面级装配上下文示例
- `examples/figma/`
  - Eleme 风格规范页、首页、列表页、详情页和重组版详情页
- `scripts/`
  - 从 Stitch 到 Figma 的 Eleme 示例链路
  - 基于现有组件的 Material 重组示例
- `docs/plans/`
  - 一份对外传播用的项目经验沉淀

## 这个仓库刻意移除了什么

为了让公开版本聚焦在已验证主线上，仓库已经剔除：

- 早期 Material 3 直播页实验
- 团购项目中间态截图与实验脚本
- 历史实施文档和一次性验证产物
- `dist/`、`node_modules/`、`runs/` 等构建或运行输出

## 生产方法的核心结论

### 1. `DESIGN.md` 不够

`DESIGN.md` 适合定义视觉系统，但不适合单独承担页面装配。

要稳定生产页面，还需要：

- 页面上下文：`SCREEN_CONTEXT.md`
- 用户填表：`FIGMA_COMPOSE_REQUEST_FORM.md`
- 执行提示：`FIGMA_COMPOSE_META_PROMPT.md`
- 几何与验收规则：`COMPOSE_RULES.md`

### 2. 主路径应该是 Compose，不是自由出图

推荐路径：

1. 先用 Stitch 或其他来源生成结构参考
2. 再基于已有 Figma 文件中的现成组件进行装配
3. 组件缺失的业务区块才允许 fallback
4. 最后用截图做强验收

### 3. Prompt 只能表达意图，不能天然保证几何

像“按钮右边距 10px”、“底部导航贴底”、“页面高度按最后一个组件收口”这类要求，必须下沉成规则和组件合同，而不是继续交给 Prompt。

### 4. 人工拼版截图是最高优先级上下文

当用户提供自己手工拼好的页面截图时，这张图不是普通参考图，而是当前页面装配的最高优先级上下文。

## 仓库结构

```text
.
├── .stitch/
├── docs/plans/
├── examples/figma/
├── examples/mappings/
├── scripts/
├── src/
└── tests/
```

## 快速开始

### 依赖

- Node.js 22+
- 本机已安装并可连接的 `figma-use`
- 如需 Stitch 路径，需配置可用的 Stitch 凭据/环境

### 安装

```bash
npm install
```

### 构建

```bash
npm run build
```

### 测试

```bash
npm test
```

## 关键文件

- 生产思路沉淀：`docs/plans/2026-04-14-figma-compose-production-lessons.md`
- Compose Meta Prompt：`.stitch/FIGMA_COMPOSE_META_PROMPT.md`
- Compose 用户填表：`.stitch/FIGMA_COMPOSE_REQUEST_FORM.md`
- Compose 规则：`.stitch/COMPOSE_RULES.md`
- 页面上下文示例：`.stitch/ELEME_DETAIL_SCREEN_CONTEXT.md`
- Eleme 详情页重组脚本：`scripts/run-eleme-material-rebuilt.mjs`

## 推荐的对外讲法

如果你要做演示或课件，推荐按这个顺序讲：

1. 一开始以为这是 Prompt 出图问题
2. 后来发现真正的问题是页面装配
3. `DESIGN.md` 解决风格，不解决几何
4. 需要 `SCREEN_CONTEXT + REQUEST_FORM + META_PROMPT + RULES`
5. 主路径应是“已有组件优先复用”
6. 截图验收是生产门槛，不是可选步骤

## 许可证

如需公开分发，请按你的实际开源策略补充许可证文件。
