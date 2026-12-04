# MD34VUE 前端接入与 M3 Expressive 视觉规范指南

本指南面向所有接入 **MD34VUE** 的前端开发者（如 Oproxy 业务前端及管理后台），提供从安装配置、主题与骨架接入、视觉规范落地、M3 Expressive 对齐到高频避坑与 PR 验收的完整实施手册。

---

## 目录

1. [核心设计架构](#1-核心设计架构)
2. [快速接入与渐进式迁移](#2-快速接入与渐进式迁移)
3. [组件全景与业务封装边界（42 个组件）](#3-组件全景与业务封装边界42-个组件)
4. [如何确保符合我们的视觉规范](#4-如何确保符合我们的视觉规范)
5. [如何确保符合 M3 Expressive / Material You 规范](#5-如何确保符合-m3-expressive--material-you-规范)
6. [特别注意事项与高频避坑清单](#6-特别注意事项与高频避坑清单)
7. [PR 上线前自查清单（Checklist）](#7-pr-上线前自查清单checklist)

---

## 1. 核心设计架构

MD34VUE 采用 **「统一中性 Surface + 双色域强调 + M3 Expressive 形态动效」** 三位一体的设计体系：

| 维度 | 规范要求 |
| --- | --- |
| **统一中性 Surface** | 整页（顶栏、侧栏、主内容区、卡片、弹层）共享同一套中性灰白/深灰 Surface 阶梯，**禁止给侧栏或主区强行分区上彩色底色**。 |
| **双色域强调（Dual-Scope）** | **Chrome 作用域**（顶栏/侧栏/右栏/全局导航）使用青蓝强调色（浅 `#006874` / 深 `#82D3E0`）；**Content 作用域**（主工作区/表单/数据操作）使用洋红强调色（浅 `#844C73` / 深 `#F7B2DF`）。 |
| **M3 Expressive / Material You** | 全面采用大圆角同心层级（`16dp / 20dp / 28dp`）、状态形变（Shape Morphing）、Tonal 填充优先、物理弹簧曲线（Expressive Spatial/Effects）与无障碍触控安全区（`48×48dp`）。 |
| **零重依赖** | 唯一 peer 依赖为 `vue`（`^3.4.0 || ^3.5.0`），内置矢量图标与 SVG 图表，无额外字体/图标/图表库强制依赖。 |

---

## 2. 快速接入与渐进式迁移

### 2.1 安装与本地联调

**方式 A：正式包或 Workspace 依赖（推荐）**

```bash
pnpm add md34vue
# Monorepo Workspace
pnpm add md34vue@workspace:*
```

**方式 B：本地跨仓库联调**

先在 `MD34VUE` 仓库构建产物：

```bash
npm run build   # 或 pnpm build（执行 vue-tsc --noEmit && vite build）
```

然后在业务前端 `package.json` 中使用本地路径引用：

```json
{
  "dependencies": {
    "md34vue": "file:../MD34VUE"
  }
}
```

或在业务前端的 `vite.config.ts` 中直接映射源码以获得即时 HMR（适合频繁联调阶段）：

```ts
import path from 'node:path'

export default defineConfig({
  resolve: {
    alias: {
      'md34vue/style.css': path.resolve(__dirname, '../MD34VUE/src/styles/index.css'),
      md34vue: path.resolve(__dirname, '../MD34VUE/src/index.ts')
    }
  }
})
```

### 2.2 注册组件与样式引入顺序

**全量注册（推荐用于中后台应用）：**

```ts
// src/main.ts
import { createApp } from 'vue'
// 1. 若宿主有 Tailwind / Reset CSS，请放在 md34vue/style.css 之前
import './styles/tailwind-or-reset.css'
// 2. 引入 MD34VUE 全量令牌与组件样式
import 'md34vue/style.css'
// 3. 引入业务局部样式（确保仅写布局与业务扩展，不覆盖 md34 内部令牌）
import './styles/app.css'

import Md34Vue from 'md34vue'
import App from './App.vue'

createApp(App).use(Md34Vue).mount('#app')
```

**自定义前缀（当老系统存在同名组件冲突时）：**

```ts
import { createMd34Vue } from 'md34vue'

app.use(createMd34Vue({ componentPrefix: 'Oproxy' }))
// 注册为 <OproxyMdButton /> 等
```

**按需引入（Tree-shaking 友好）：**

```vue
<script setup lang="ts">
import { MdButton, MdSplitButton, MdCard, MdDataTable } from 'md34vue'
import type { MdDataTableColumn } from 'md34vue'
</script>
```

> 即使按需引入组件，入口文件仍需引入一次 `import 'md34vue/style.css'`。

### 2.3 根主题挂载与明暗模式切换

1. 在 `index.html` 的 `<html>`（或 `<body>`）上挂载 `.md34-theme` 与 `data-theme`，获得标准背景、双色环境光晕、字体与文本色：

```html
<!doctype html>
<html lang="zh-CN" class="md34-theme" data-theme="light">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  </head>
  <body>
    <div id="app"></div>
  </body>
</html>
```

> 注意：`viewport-fit=cover` 配合组件内置的 `env(safe-area-inset-*)` 可确保移动端刘海屏/底部手势条安全区生效。

2. 明暗主题切换（同时兼容 `.dark` 与 `data-theme="dark"`，无缝适配 Tailwind `darkMode: 'class'`）：

```ts
export function applyTheme(theme: 'light' | 'dark') {
  const root = document.documentElement
  root.classList.add('md34-theme')
  root.dataset.theme = theme
  root.classList.toggle('dark', theme === 'dark')
  root.classList.toggle('light', theme === 'light')
  localStorage.setItem('theme', theme)
}
```

### 2.4 接入应用骨架（`MdAppShell`）

`MdAppShell` 已自动完成桌面端无边框顶栏 + 全高侧栏 + 主内容区 + 可选右栏布局，并自动绑定双色域作用域（顶栏/侧栏/右栏为 `.md34-scope-chrome`，主内容区为 `.md34-scope-content`）：

```vue
<template>
  <MdAppShell
    v-model:collapsed="collapsed"
    title="Oproxy Console"
    :nav-items="navItems"
    :active-key="activeKey"
    :rail-mode="railMode"
    collapsible
    @nav="onNavigate"
  >
    <template #logo>
      <img src="/logo.svg" alt="Oproxy" width="28" height="28" />
    </template>

    <template #navIcon="{ item, active }">
      <MdIcon :name="item.icon" :filled="active" />
    </template>

    <template #actions>
      <MdLanguageSwitcher v-model="locale" :locales="locales" />
      <MdSwitch v-model="isDark" label="暗色" />
    </template>

    <!-- 默认插槽自动处于 .md34-scope-content（洋红作用域） -->
    <RouterView />
  </MdAppShell>
</template>
```

### 2.5 老前端渐进式逐页迁移策略

若现有前端（如 `Oproxy.sub2api/frontend`）无法一次性全量替换，可按以下四阶段平滑演进：

1. **阶段 1（零破坏引入）**：入口引入 `md34vue/style.css` 并在根节点挂载 `.md34-theme` + `data-theme`，先统一 Surface 色阶与字体。
2. **阶段 2（替换 Shell）**：用 `MdAppShell` 替代旧版 `AppLayout / AppHeader / AppSidebar`，老页面作为 `<RouterView />` 嵌入主插槽，立刻获得双色域隔离。
3. **阶段 3（先高频后低频逐页迁移）**：优先迁移 **Dashboard（StatCard + Charts）→ 列表管理页（DataTable + Toolbar + Pagination + BulkActionsBar）→ 表单与弹窗（TextField / Select / Dialog / SideSheet）**。
4. **阶段 4（清理旧样式）**：移除旧 UI 库的覆盖样式、自定义阴影和硬编码颜色，回归纯 `--md34-*` 语义令牌。

---

## 3. 组件全景与业务封装边界（42 个组件）

### 3.1 全部导出组件一览

| 分类 | 组件清单 | 说明 |
| --- | --- | --- |
| **布局与导航** | `MdAppShell`、`MdPageHeader`、`MdTabs` | 无边框应用壳（支持 Standard / Mini Rail / 折叠 / 右栏）、页面抬头、Primary/Secondary 标签页 |
| **操作 Actions** | `MdButton`、`MdSplitButton`、`MdIconButton`、`MdButtonGroup`、`MdSegmentedButton`、`MdMenu` | 6 种按钮变体 + XS–XL 尺寸 + Toggle 形变；M3 Expressive Split Button；Connected/Standard 按钮组；视口自适应 16dp 菜单 |
| **容器 Containment** | `MdCard`、`MdStatCard`、`MdList`、`MdDivider`、`MdDialog`、`MdSideSheet` | 16dp 三变体卡片、指标卡、M3 Expressive 分段列表（`segmented` / `plain`）、Inset 分割线、28dp 弹窗与 400dp 侧边抽屉 |
| **表单与选择** | `MdTextField`、`MdTextArea`、`MdSearchField`、`MdSelect`、`MdDateRangeField`、`MdSwitch`、`MdCheckbox`、`MdRadioGroup`、`MdSlider`、`MdChip`、`MdLanguageSwitcher` | 56dp 零抖动输入框、外框齐平 16dp 下拉、28dp 日期范围面板、内置勾选图标 Switch、真透明 Gap 滑块、4 类 Chip |
| **状态与反馈** | `MdBadge`、`MdProgress`、`MdSnackbar`、`MdTooltip`、`MdSkeleton`、`MdEmptyState` | Dot/Count/Tag 角标、线性/环形/44dp Morphing 进度、12dp Snackbar、Plain(8dp)/Rich(16dp) Tooltip、骨架屏、空状态 |
| **数据可视化** | `MdChartCard`、`MdLineChart`、`MdDonutChart`、`MdBarChart`、`MdSegmentedProgress` | 20dp 图表卡片 + 24 色明暗自适应色板（折线/面积、环形、柱状含预警线、多段进度条） |
| **后台数据管理** | `MdDataTable`、`MdTableToolbar`、`MdBulkActionsBar`、`MdPagination` | 16dp 表格容器、排序、行选、紧凑/舒适密度、粘性表头、批量操作条、分页器 |
| **基础图标** | `MdIcon` | 内联 SVG（Material Symbols Rounded 风格，支持 `filled` 与 `size`） |

### 3.2 通用组件 vs 业务封装边界

- **放进 MD34VUE 的**：无业务状态、与具体后端协议无关的通用原语。
- **留在宿主前端封装的**：如 `PaymentMethodCard`、`ProviderSelector`、`GroupSelector`、`ModelWhitelistPicker`、`QrPaymentDialog`、`LocaleSwitcher`（封装 `MdLanguageSwitcher` 并接入 `vue-i18n`）。这些组件应当**组合 MD34VUE 原语 + 消费 `--md34-*` 令牌**，不要直接复制或重写底层样式。

---

## 4. 如何确保符合我们的视觉规范

### 4.1 严格遵守双色域作用域（Chrome vs Content）

- **自动作用域**：放在 `MdAppShell` 顶栏/侧栏/右栏的组件自动获得青蓝（`.md34-scope-chrome`）；放在主内容区的组件自动获得洋红（`.md34-scope-content`）。
- **自定义区域**：若某独立页面（例如登录页、全屏弹窗页）未包裹 `MdAppShell`，请按区域显式添加 `.md34-scope-chrome`（或 `data-scope="chrome"`）与 `.md34-scope-content`（或 `data-scope="content"`）。
- **禁止跨色域硬编码**：不要在主内容区强行把按钮写成青色 `#006874`，也不要在顶栏导航中把激活态写成洋红 `#844C73`。唯一例外是全局语义色（`--md34-info` 在主内容区表达信息提示时允许使用青蓝语义令牌）。

### 4.2 使用统一中性 Surface 层级建立视觉深度

请按「从底层背景到顶层浮窗」顺序选用 Surface 令牌，**禁止使用纯黑 `#000` 或纯白 `#fff` 以外的自定义灰值**：

| 令牌 | 浅色值 | 深色值 | 推荐用途 |
| --- | --- | --- | --- |
| `--md34-surface` | `#F6F6F8` | `#121216` | 页面主背景底色 |
| `--md34-surface-container-lowest` | `#FFFFFF` | `#0B0B0F` | 嵌入式图表盒、极高对比内部卡片 |
| `--md34-surface-container-low` | `#F0F0F4` | `#18181D` | Elevated Card、Segmented List 单项、DataTable 面板 |
| `--md34-surface-container` | `#EAEAEF` | `#1E1E24` | Menu/Select 浮层、Rich Tooltip、表头 |
| `--md34-surface-container-high` | `#E4E4EA` | `#26262E` | Dialog、SideSheet、SearchField |
| `--md34-surface-container-highest` | `#DDDDE4` | `#30303A` | Filled Card、Filled TextField、进度条底轨 |

### 4.3 语义色与文字对比度成对使用

永远成对使用 **背景色 + 前景色**，确保 WCAG AA 对比度在浅色与深色模式下都自动达标：

- 主强调：`--md34-primary` 配 `--md34-on-primary`；容器版 `--md34-primary-container` 配 `--md34-on-primary-container`
- 成功 / 正向余额 / 正常状态：`--md34-success`（`#35BD9A` / `#6EE7B7`）或 `--md34-success-container` + `--md34-on-success-container`
- 价格 / 警告 / 配额预警：`--md34-warning`（`#E8A11F` / `#FCD34D`）或 `--md34-warning-container` + `--md34-on-warning-container`
- 错误 / 危险操作：`--md34-error`（`#BA1A1A` / `#FFB4AB`）或 `--md34-error-container` + `--md34-on-error-container`
- 文本层级：主正文 `--md34-on-surface`、次要说明 `--md34-on-surface-variant`、边框 `--md34-outline`、轻量分割线 `--md34-outline-variant`

### 4.4 图表与数据可视化规范

1. **优先使用内置图表组件**：`MdChartCard` + `MdLineChart` / `MdDonutChart` / `MdBarChart` / `MdSegmentedProgress`，开箱符合网格虚线、4px 圆角柱条、80% 预警虚线与毛玻璃读数规范。
2. **第三方图表（如 ECharts / Chart.js）接入规范**：严禁写死色值数组！请动态读取 24 色令牌并监听主题变化重绘：

```ts
export function getMd34ChartPalette(count = 24): string[] {
  const styles = getComputedStyle(document.documentElement)
  return Array.from({ length: count }, (_, idx) =>
    styles.getPropertyValue(`--md34-chart-series-${idx + 1}`).trim()
  )
}

export function getMd34ChartChrome() {
  const styles = getComputedStyle(document.documentElement)
  return {
    grid: styles.getPropertyValue('--md34-chart-grid').trim(),
    axis: styles.getPropertyValue('--md34-chart-axis').trim(),
    text: styles.getPropertyValue('--md34-chart-text').trim(),
    surface: styles.getPropertyValue('--md34-surface-container').trim()
  }
}
```

### 4.5 排版与等宽数字规范

- 标题与正文直接消费 `--md34-typescale-*`（15 档字号/行高/字重 + 15 档 Expressive 强调字重）。
- **所有指标数字、金额、配额百分比、Token 数、延迟、分页统计** 必须使用等宽字体防止跳动：

```css
.metric-value {
  font-family: var(--md34-font-mono);
  font-variant-numeric: tabular-nums;
}
```

---

## 5. 如何确保符合 M3 Expressive / Material You 规范

### 5.1 圆角阶梯与同心圆角法则（Concentric Corners）

M3 Expressive 强调柔和且有层次的大圆角。自定义容器时必须遵循 **同心圆角公式**：

> **内层圆角 = 外层圆角 − 内边距（Padding）**

标准圆角对照表：

| 场景 | 令牌 | 数值 |
| --- | --- | --- |
| Segmented List 内侧相邻角 / ButtonGroup 内角 | `--md34-shape-extra-small` / `--md34-shape-small` | `4px` / `8px` |
| Plain Tooltip / 小型 Tag | `--md34-shape-small` | `8px` |
| TextField / TextArea / Menu 选项 / Snackbar / 选中态 Chip / 内部图表盒 | `--md34-shape-medium` | `12px` |
| Card / Menu 容器 / Select 下拉 / Segmented List 外角 / DataTable / BulkActionsBar / Rich Tooltip / 矩形 Skeleton | `--md34-shape-large` | `16px` |
| ChartCard（外 20dp，内边距 8px，内盒 12dp） | `--md34-shape-large-increased` | `20px` |
| Dialog / DateRangeField 弹层 | `--md34-shape-extra-large` | `28px` |
| Button / SplitButton / Badge / SearchField / Switch / 文本 Skeleton | 精确半高或 `--md34-shape-full` | 胶囊 / 正圆 |

### 5.2 M3 Expressive 组件选型建议

| 业务场景 | 推荐用法（M3 Expressive） | 避免用法（旧版风格） |
| --- | --- | --- |
| 主操作 + 同类次要操作（如“部署实例”+“导出/复制”） | 使用 `MdSplitButton`（默认 `filled` 或 `tonal`） | 放一个按钮再紧挨着放一个孤立的 `...` 下拉框 |
| 视图/周期/模式切换 | 使用 `MdButtonGroup`（默认 Tonal 填充，`secondary-container` → `primary`） | 强行用无底色灰线框（仅极简工具栏可设 `appearance="outlined"`） |
| 信息列表/设置项列表 | 使用 `MdList` 默认 `variant="segmented"`（分段卡片感） | 全部塞在一条条灰线分割的平面白框里（仅高密日志行用 `plain`） |
| 表单输入 | 默认 `variant="filled"`（12px 顶圆角 + 56dp 零抖动聚焦） | 全站强行用老式 4px 直角边框输入框 |
| 异步加载反馈 | `MdProgress loading`（44dp 几何形变）或 `MdSkeleton` | 简陋的细线旋转圈满屏乱转 |
| 二态开关 | `MdSwitch`（默认开启态自带勾选图标） | 无图标无对比度的扁平开关 |

### 5.3 状态层（State Layer）、触控区与动效物理

1. **交互状态层**：凡是业务侧自写的可点击元素（自定义卡片、列表行、快捷按钮），请直接复用 `.md34-state-layer .md34-focus-ring`（小于等于 40dp 时追加 `.md34-touch-target`），不要手写 `opacity: 0.8` 替代 Hover 反馈。
2. **弹簧动效曲线**：
   - 位移、缩放、圆角形变（空间变化）使用 `--md34-motion-expr-spatial-fast-*`（350ms）或 `default`（500ms）。
   - 颜色、透明度变化（无过冲）使用 `--md34-motion-expr-effects-fast-*`（150ms）或 `default`（200ms）。
3. **减动效无障碍**：所有业务自定义动画都必须添加：

```css
@media (prefers-reduced-motion: reduce) {
  .my-animated-el {
    animation: none;
    transition: none;
  }
}
```

---

## 6. 特别注意事项与高频避坑清单

以下每一条都对应实际重构和联调中容易踩中的真实问题，请务必留意：

### 坑 1：严禁在同一条 `border-radius` 里混写 `9999px` 与小圆角

**错误写法：**

```css
/* CSS 规范会按比例缩放所有圆角，导致 8px 被压缩成 ~0.03px（视觉上变成尖直角！） */
border-radius: 9999px 8px 8px 9999px;
```

**正确写法：**

```css
/* 使用控件高度的精确一半，例如高度 40px 时写 20px，或使用 CSS 变量计算 */
border-radius: calc(var(--my-btn-h) / 2) 8px 8px calc(var(--my-btn-h) / 2);
```

### 坑 2：绝对不要给 `.md34-state-layer` 或 `.md34-touch-target` 加 `overflow: hidden`

`.md34-touch-target::after` 会向元素外部延伸出 `48×48dp` 点击热区，`MdSwitch` 与 `MdSlider` 的滑块状态层（`40×40dp`）也会超出轨道边界。一旦父级或自身强加 `overflow: hidden`，会导致热区被裁切、状态层被削平。

### 坑 3：浮层被 `MdCard` / `MdDataTable` 裁切的问题

`MdCard` 和 `MdDataTable` 带有 `overflow: hidden` 和 `backdrop-filter: blur(...)`（会创建新的 Containing Block）。
- MD34VUE 内置的 `MdMenu`、`MdSelect`、`MdLanguageSwitcher`、`MdDateRangeField`、`MdTooltip`、`MdSplitButton` 已全部通过 `<Teleport to="body">` + `position: fixed` + 视口自适应翻转解决裁切问题。
- **业务侧如果自写下拉框/气泡浮层**：必须同样 `<Teleport to="body">` 并使用 `position: fixed`，且下拉宽度与左边界应锚定在**外层边框容器**上，避免内缩或压住底边框。

### 坑 4：Teleport 浮层的色域作用域继承（Chrome 顶栏特别注意！）

组件 `<Teleport to="body">` 后，DOM 节点会脱离原父容器，因此其默认继承 `:root` 的 **Content 洋红作用域**。
- 如果业务侧在**顶栏（`.md34-scope-chrome`）**里自定义了 Teleport 弹层，并希望弹层内的选中态保持青蓝色，请在 Teleport 出来的根节点上显式挂上 `class="md34-scope-chrome"`。
- 对于主内容区触发的浮层，默认即是洋红作用域，无需额外处理。

### 坑 5：严禁随意写 `z-index: 9999`，必须遵守层级阶梯

MD34VUE 定义了严格的无重叠层级阶梯，确保「Dialog / SideSheet 内部再打开 Select / Menu / Tooltip」永远不会被遮挡：

| 令牌 | 默认值 | 对应层级 |
| --- | --- | --- |
| `--md34-z-sticky` | `10` | 表格粘性表头 |
| `--md34-z-topbar` | `100` | 应用顶栏与侧栏 |
| `--md34-z-sheet-standard` | `200` | 非模态标准侧边栏 |
| `--md34-z-modal` | `1100` | `MdDialog`、`MdSideSheet` 遮罩与本体 |
| `--md34-z-popover` | `1250` | `MdMenu`、`MdSelect`、`MdSplitButton`、`MdDateRangeField`、`MdLanguageSwitcher` |
| `--md34-z-tooltip` | `1280` | `MdTooltip` |
| `--md34-z-snackbar` | `1300` | `MdSnackbar` 全局提示 |

业务自定义的遮罩、抽屉、浮层请直接使用对应 `var(--md34-z-*)` 变量，切勿硬编码 `999` 或 `9999`。

### 坑 6：与 Tailwind CSS / 旧样式表的冲突防控

1. **引入顺序**：Tailwind（尤其是 `@tailwind base` Preflight）必须先于 `md34vue/style.css` 引入，防止 Preflight 覆盖按钮/表单重置样式。
2. **禁止覆写原子视觉属性**：不要在 `<MdCard class="rounded-md bg-white border-gray-200">` 或 `<MdButton class="rounded bg-blue-500">` 上叠写 Tailwind 颜色/圆角/边框类；仅将 Tailwind 用于**外层布局**（`grid`、`flex`、`gap-*`、`w-*`、`mt-*`）。
3. **禁止全局通配符重置**：不要在业务 CSS 中写 `* { margin: 0; padding: 0; }`（`md34vue` 已在内部通过 `[class*="md34-"]` 安全处理了 `box-sizing`）。

### 坑 7：禁止在可点击组件内部嵌套原生 `<button>` / `<a>`

例如在 `MdCard interactive`、`MdList` 可点项或 `MdChip` 插槽中，避免把 `<button>` 嵌套进 `<button>`（违反 HTML 规范且导致焦点与事件冒泡异常）。若卡片或表格行内有独立操作按钮，请为该按钮事件添加 `@click.stop`。

### 坑 8：国际化（i18n）由宿主负责

MD34VUE 不内置翻译字典。接入多语言前端时，请通过 Props / Slots 注入当前语言文案，重点留意以下组件的默认中文/英文兜底文案：
- `MdDateRangeField`：`start-label`、`end-label`、`cancel-label`、`apply-label`、`placeholder`
- `MdPagination`：`page-size-label` 及 `#summary` 插槽
- `MdAppShell`：`collapse-label`、`expand-label`
- `MdDataTable`：`#empty`、`#loading` 插槽

### 坑 9：图标风格统一

全站优先使用 `MdIcon`（Material Symbols Rounded 几何语言）；在导航激活态、收藏切换、选中态卡片图标上配合 `:filled="active"` 实现 M3 标准线框↔实心切换，避免同一界面混用粗细与圆角风格迥异的多套图标库。

---

## 7. PR 上线前自查清单（Checklist）

提交接入或改版 PR 前，请逐项核对：

- [ ] **明暗双主题验证**：浅色（`data-theme="light"`）与深色（`data-theme="dark"` / `.dark`）均已目视检查，无文字发虚、白底刺眼或对比度不足。
- [ ] **双色域准确**：顶栏/侧栏/右栏交互态为青蓝（Chrome），主工作区按钮/表单/高亮为洋红（Content），无混色与硬编码 Hex。
- [ ] **统一中性背景**：页面各区域未额外涂彩色背景，层次完全由 `--md34-surface-container-*` 与 Elevation 建立。
- [ ] **M3 Expressive 圆角与组件选型**：卡片/表格/菜单/分段列表使用 `16dp`、`MdChartCard` 使用 `20dp`、弹窗使用 `28dp`；未出现混写 `9999px` 导致的尖直角。
- [ ] **浮层与层级无遮挡**：在 `MdCard`、`MdDataTable`、`MdDialog`、`MdSideSheet` 内部打开 `MdSelect` / `MdMenu` / `MdSplitButton` / `MdDateRangeField` / `MdTooltip` 均不被裁切、不偏位、不掉到遮罩后面。
- [ ] **状态层与触控区**：小尺寸按钮/开关点击热区达 `48×48dp`，未因 `overflow: hidden` 截断状态层。
- [ ] **键盘与无障碍**：`Tab` 焦点环清晰可见，`Esc` 可正常关闭所有弹窗、抽屉与下拉菜单，`prefers-reduced-motion: reduce` 下无异常卡死。
- [ ] **图表与数值排版**：业务图表色板随明暗模式自动切换，所有金额/百分比/统计数值均应用 `--md34-font-mono` 与 `tabular-nums`。
- [ ] **构建与类型检查**：宿主前端 `vue-tsc --noEmit` 与生产构建零报错。
