---
designSystem: material_3
platform: mobile
---

# Material Live Mobile Design

## Visual Theme & Atmosphere

这个项目的移动端直播首页应当保持 Material Design 的秩序感，不做夸张的电商式拼贴。
页面首先要像一个手机页面，其次才是直播平台首页。
所有模块必须遵守单列内容流，不允许横向散开。

## Color Palette & Roles

- Primary: `#4F46E5`
- Primary Container: `#E3E0FF`
- Surface: `#F8F6FC`
- Surface Container: `#F0ECF8`
- On Surface: `#17141F`
- On Surface Variant: `#625B71`

## Typography Rules

- 页面标题使用加粗的大号标题，但不超过两行。
- 信息流卡片标题优先保持一到两行。
- 辅助信息使用较低对比度文本，不能与主标题抢层级。

## Component Stylings

- 顶部栏、搜索栏、Chip、卡片、底部导航都遵循 Material 的圆角与表面层级。
- Banner 允许更强的视觉冲击，但文字区域必须有稳定的遮罩和留白。
- 直播卡片默认是纵向列表，不做瀑布流。

## Layout Principles

- 页面是单列滚动流。
- 内容主列宽度固定，依赖外层安全区与水平内边距。
- 模块之间的节奏应该稳定，避免某一段突然横向扩张。

## Responsive Behavior

- 当前只定义移动端。
- 设备宽度基准使用 `393`。
- 底部导航固定为页面最后一个稳定模块。

## Page Contract

```yaml
contentWidth: 345
sectionGap: 22
sectionStack: single_column
disallowHorizontalOverflow: true
bottomNavigation: pinned
```

## Agent Prompt Guide

- 先创建手机画板，再向内填充 section。
- 先验证页面是否像手机页面，再验证视觉细节。
- 如果截图出现横向散开、文字挤压、模块漂移，直接判失败。
