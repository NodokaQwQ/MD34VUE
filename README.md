# MD34VUE

Material Design 3 Expressive（Material You）Vue 3 组件库与 CSS 令牌体系，专为 Oproxy 前端设计。

- **统一中性 Surface 层级**：整页共享中性灰白 / 深灰 Surface 阶梯，不做分区彩色底色。
- **双色域强调（Dual-Scope）**：应用壳（顶栏 / 侧栏 / 右栏）使用 **Chrome 青蓝作用域**（`#006874` / `#82D3E0`），主工作区使用 **Content 洋红作用域**（`#844C73` / `#F7B2DF`）。
- **全面对齐 M3 Expressive**：`16dp / 20dp / 28dp` 同心圆角层级、Split Button、Segmented List、Tonal ButtonGroup、44dp Morphing Loading、物理弹簧曲线与 24 色明暗自适应图表色板。
- **零重依赖**：仅依赖 `vue`（`^3.4.0 || ^3.5.0`），内置内联矢量图标与 SVG 图表组件。

> **完整前端接入、视觉规范落地与避坑手册请阅读：[前端接入与 M3 Expressive 视觉规范指南](docs/FRONTEND_INTEGRATION_GUIDE.md)**

---

## 快速开始

### 安装

```bash
pnpm add md34vue
```

本地联调可使用 workspace 链接、`file:../MD34VUE` 或 Vite alias（详见 [接入指南](docs/FRONTEND_INTEGRATION_GUIDE.md#2-快速接入与渐进式迁移)）。

### 全局注册

```ts
import { createApp } from 'vue'
import 'md34vue/style.css'
import Md34Vue from 'md34vue'
import App from './App.vue'

createApp(App).use(Md34Vue).mount('#app')
```

### 按需引入

```vue
<script setup lang="ts">
import { MdButton, MdSplitButton, MdCard, MdDataTable } from 'md34vue'
</script>
```

### 挂载主题与切换暗色模式

在 `<html>` 上添加 `.md34-theme` 并通过 `data-theme="light" | "dark"`（或 `.dark`）切换明暗主题：

```html
<html lang="zh-CN" class="md34-theme" data-theme="light">
```

---

## 组件总览（42 个）

- **布局与导航**：`MdAppShell`、`MdPageHeader`、`MdTabs`
- **操作 Actions**：`MdButton`、`MdSplitButton`、`MdIconButton`、`MdButtonGroup`、`MdSegmentedButton`、`MdMenu`
- **容器 Containment**：`MdCard`、`MdStatCard`、`MdList`、`MdDivider`、`MdDialog`、`MdSideSheet`
- **表单与选择**：`MdTextField`、`MdTextArea`、`MdSearchField`、`MdSelect`、`MdDateRangeField`、`MdSwitch`、`MdCheckbox`、`MdRadioGroup`、`MdSlider`、`MdChip`、`MdLanguageSwitcher`
- **状态与反馈**：`MdBadge`、`MdProgress`、`MdSnackbar`、`MdTooltip`、`MdSkeleton`、`MdEmptyState`
- **数据可视化**：`MdChartCard`、`MdLineChart`、`MdDonutChart`、`MdBarChart`、`MdSegmentedProgress`
- **后台数据管理**：`MdDataTable`、`MdTableToolbar`、`MdBulkActionsBar`、`MdPagination`
- **图标**：`MdIcon`

---

## 核心主题令牌速查

```css
/* 统一中性 Surface（Light / Dark 自动切换） */
--md34-surface: #F6F6F8;                  /* Dark: #121216 */
--md34-surface-container-low: #F0F0F4;    /* Dark: #18181D */
--md34-surface-container: #EAEAEF;        /* Dark: #1E1E24 */
--md34-surface-container-high: #E4E4EA;   /* Dark: #26262E */
--md34-surface-container-highest: #DDDDE4;/* Dark: #30303A */

/* 双色域强调（按 .md34-scope-chrome / .md34-scope-content 自动映射至 --md34-primary 等角色） */
--md34-chrome-primary: #006874;           /* Dark: #82D3E0 */
--md34-content-primary: #844C73;          /* Dark: #F7B2DF */

/* 全局语义色 */
--md34-success: #35BD9A;                  /* Dark: #6EE7B7 */
--md34-warning: #E8A11F;                  /* Dark: #FCD34D */
--md34-error: #BA1A1A;                    /* Dark: #FFB4AB */
--md34-info: #006874;                     /* Dark: #82D3E0 */

/* M3 Expressive 圆角阶梯 */
--md34-shape-extra-small: 4px;
--md34-shape-small: 8px;
--md34-shape-medium: 12px;
--md34-shape-large: 16px;
--md34-shape-large-increased: 20px;
--md34-shape-extra-large: 28px;
--md34-shape-full: 9999px;
```

完整令牌规范、Z-Index 阶梯、Tailwind 兼容策略、避坑清单与 PR 自查表请查看 [docs/FRONTEND_INTEGRATION_GUIDE.md](docs/FRONTEND_INTEGRATION_GUIDE.md)。

---

## 本地开发与预览

```bash
pnpm install   # 或 npm install --no-package-lock
pnpm dev       # 启动全量 42 组件实时预览页
pnpm build     # 执行 vue-tsc --noEmit && vite build
```
