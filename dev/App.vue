<template>
  <MdAppShell
    v-model:collapsed="navCollapsed"
    title="MD34VUE · 组件预览"
    :nav-items="navItems"
    :active-key="activeNav"
    :rail-mode="railMode"
    collapsible
    @nav="onNavSelect"
  >
    <template #logo>
      <svg width="28" height="28" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#006874" />
        <path d="M16 44 L26 20 L34 36 L42 22 L48 44" fill="none" stroke="#9EEFFD" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="46" cy="18" r="6" fill="#F7B2DF" />
      </svg>
    </template>

    <template #navIcon="{ item, active }">
      <svg v-if="item.key === 'overview'" class="md34-icon" :class="{ 'md34-icon--filled': active }" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="8" height="10" rx="2" /><rect x="13" y="3" width="8" height="6" rx="2" />
        <rect x="13" y="11" width="8" height="10" rx="2" /><rect x="3" y="15" width="8" height="6" rx="2" />
      </svg>
      <svg v-else-if="item.key === 'actions'" class="md34-icon" :class="{ 'md34-icon--filled': active }" viewBox="0 0 24 24" aria-hidden="true">
        <polygon points="13 3 5 13 11 13 10 21 19 11 13 11" />
      </svg>
      <svg v-else-if="item.key === 'forms'" class="md34-icon" :class="{ 'md34-icon--filled': active }" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" /><path d="M7 10h10M7 14h6" />
      </svg>
      <svg v-else-if="item.key === 'containment'" class="md34-icon" :class="{ 'md34-icon--filled': active }" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="4" width="18" height="6" rx="1.5" /><rect x="3" y="14" width="18" height="6" rx="1.5" />
      </svg>
      <svg v-else-if="item.key === 'charts'" class="md34-icon" :class="{ 'md34-icon--filled': active }" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 17l5-5 4 4 7-8" /><path d="M15 8h4v4" />
      </svg>
      <svg v-else class="md34-icon" :class="{ 'md34-icon--filled': active }" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M9 10v10" />
      </svg>
    </template>

    <template #actions>
      <MdBadge variant="primary" class="demo-mono">余额 ¥4,582.62</MdBadge>
      <MdButtonGroup v-model="railMode" :items="railModeItems" size="xs" :show-check="false" aria-label="Rail mode" />
      <MdLanguageSwitcher v-model="locale" :locales="localeOptions" @change="notify(`语言切换：${$event}`)" />
      <MdSwitch v-model="darkMode" label="暗色" @update:model-value="syncTheme" />
      <MdButton variant="tonal" size="xs" @click="notify('已刷新组件预览状态')">刷新</MdButton>
    </template>

    <template #rightRail>
      <MdIconButton aria-label="回到顶部" @click="scrollToSection('overview')">
        <svg class="md34-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z" /></svg>
      </MdIconButton>
      <span class="md34-badge-anchor">
        <MdIconButton aria-label="通知" @click="notify('收到 3 条系统通知')">
          <svg class="md34-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 16h12l-1.5-2.5V10a4.5 4.5 0 0 0-9 0v3.5z" /><path d="M10 19a2 2 0 0 0 4 0" />
          </svg>
        </MdIconButton>
        <MdBadge mode="dot" />
      </span>
      <MdIconButton aria-label="切换明暗主题" @click="toggleDarkMode">
        <svg class="md34-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="8" /><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" stroke="none" />
        </svg>
      </MdIconButton>
    </template>

    <div class="demo-page">
      <!-- Page Header -->
      <section id="sec-overview">
        <MdPageHeader
          eyebrow="MD34VUE · 40 COMPONENTS PREVIEW"
          title="Material Design 3 统一背景双色域组件库预览"
          description="顶栏与侧栏使用 Chrome 青蓝作用域，主工作区使用 Content 洋红作用域；全页面共享统一中性 Surface 层级。"
        >
          <template #actions>
            <div class="demo-row">
              <MdChip
                v-for="range in rangeItems"
                :key="range.key"
                kind="filter"
                :selected="timeRange === range.key"
                @update:selected="timeRange = range.key"
              >
                {{ range.label }}
              </MdChip>
              <MdButton variant="tonal" size="sm" @click="dialogOpen = true">打开 Dialog</MdButton>
              <MdButton variant="outlined" size="sm" @click="sideSheetOpen = true">打开 SideSheet</MdButton>
              <MdButton size="sm" @click="notify('已触发 MdSnackbar 全局提示')">触发 Snackbar</MdButton>
            </div>
          </template>
        </MdPageHeader>

        <!-- StatCards -->
        <div class="demo-grid demo-grid--4">
          <MdStatCard label="API 密钥" value="560" supporting-text="启用率 99.1%" trend="555 启用" trend-tone="positive">
            <template #icon>
              <svg class="md34-icon md34-icon--18 md34-icon--filled" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="8" cy="12" r="3.5" /><path d="M11.5 12H21M18 12v3M15 12v2" stroke="currentColor" fill="none" />
              </svg>
            </template>
          </MdStatCard>
          <MdStatCard label="今日请求" value="1,824" supporting-text="总计 767,187" trend="+12.4%" trend-tone="positive">
            <template #icon>
              <svg class="md34-icon md34-icon--18 md34-icon--filled" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="4" y="12" width="3.5" height="8" rx="1" /><rect x="10.2" y="6" width="3.5" height="14" rx="1" /><rect x="16.5" y="9" width="3.5" height="11" rx="1" />
              </svg>
            </template>
          </MdStatCard>
          <MdStatCard label="今日 Token" value="118.16M" supporting-text="实际 ¥23.78" trend="-3.1%" trend-tone="neutral">
            <template #icon>
              <svg class="md34-icon md34-icon--18 md34-icon--filled" viewBox="0 0 24 24" aria-hidden="true">
                <polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5" />
              </svg>
            </template>
          </MdStatCard>
          <MdStatCard label="平均响应" value="13.63s" supporting-text="10 活跃用户" trend="+0.8s" trend-tone="negative">
            <template #icon>
              <svg class="md34-icon md34-icon--18" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" />
              </svg>
            </template>
          </MdStatCard>
        </div>
      </section>

      <!-- Actions -->
      <section id="sec-actions" class="demo-section">
        <div class="demo-section__heading">
          <h2>Actions（MdButton · MdIconButton · MdButtonGroup · MdSegmentedButton · MdMenu）</h2>
          <p>覆盖 6 种按钮变体、XS–XL 尺寸、Round/Square 形变、Toggle 选中、48dp 热区图标按钮与连接按钮组。</p>
        </div>
        <MdCard variant="elevated">
          <div class="demo-stack">
            <div class="demo-row">
              <MdButton @click="notify('Filled 主按钮')">Filled</MdButton>
              <MdButton variant="tonal" @click="notify('Tonal 次按钮')">Tonal</MdButton>
              <MdButton variant="elevated" @click="notify('Elevated 按钮')">Elevated</MdButton>
              <MdButton variant="outlined" @click="notify('Outlined 按钮')">Outlined</MdButton>
              <MdButton variant="text" @click="notify('Text 按钮')">Text</MdButton>
              <MdButton variant="danger" @click="notify('Danger 按钮')">Danger</MdButton>
              <MdButton size="xs" shape="square">Square XS</MdButton>
              <MdButton size="lg">Large 48dp</MdButton>
              <MdButton loading>Loading</MdButton>
              <MdButton disabled>Disabled</MdButton>
            </div>

            <MdDivider />

            <div class="demo-row">
              <MdButtonGroup v-model="groupPeriod" :items="periodItems" variant="connected" aria-label="周期选择" />
              <MdButtonGroup v-model="groupMulti" :items="multiItems" variant="standard" multi-select size="sm" aria-label="多选能力" />
              <MdSegmentedButton v-model="legacySegment" :items="periodItems" aria-label="Legacy SegmentedButton" />
              <MdMenu label="上下文菜单" :items="menuItems" @select="notify(`菜单选择：${$event.label}`)" />
            </div>

            <div class="demo-row">
              <MdIconButton aria-label="设置" @click="notify('Standard IconButton')">
                <svg class="md34-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 3v2.5M12 18.5V21M4.2 7.5l2.2 1.2M17.6 15.3l2.2 1.2M4.2 16.5l2.2-1.2M17.6 8.7l2.2-1.2" />
                </svg>
              </MdIconButton>
              <MdIconButton variant="filled" aria-label="播放" @click="notify('Filled IconButton')">
                <svg class="md34-icon md34-icon--filled" viewBox="0 0 24 24" aria-hidden="true">
                  <polygon points="7 5 19 12 7 19" />
                </svg>
              </MdIconButton>
              <MdIconButton variant="tonal" width="wide" aria-label="刷新" @click="notify('Wide Tonal IconButton')">
                <svg class="md34-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 11a8 8 0 1 0-2.3 5.7" /><path d="M20 5v6h-6" />
                </svg>
              </MdIconButton>
              <MdIconButton
                variant="outlined"
                toggle
                :selected="starToggled"
                aria-label="收藏切换"
                @click="starToggled = !starToggled"
              >
                <svg class="md34-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <polygon points="12 3 14.9 8.8 21.3 9.7 16.6 14.2 17.7 20.6 12 17.5 6.3 20.6 7.4 14.2 2.7 9.7 9.1 8.8" />
                </svg>
              </MdIconButton>
              <MdIconButton variant="tonal" shape="square" size="xs" aria-label="方形 XS">
                <svg class="md34-icon md34-icon--18" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </MdIconButton>
            </div>
          </div>
        </MdCard>
      </section>

      <!-- Communication & States -->
      <section class="demo-section">
        <div class="demo-section__heading">
          <h2>Communication &amp; States（MdBadge · MdProgress · MdTooltip · MdSkeleton · MdEmptyState）</h2>
          <p>6dp/16dp 角标与状态 Tag、4dp 带 Stop 圆点进度条、Morphing Loading、Plain/Rich Tooltip、骨架屏及空状态。</p>
        </div>
        <div class="demo-grid">
          <MdCard variant="elevated" headline="Badges · Progress · Tooltips">
            <div class="demo-stack">
              <div class="demo-row">
                <span class="md34-badge-anchor">
                  <svg class="md34-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 16h12l-1.5-2.5V10a4.5 4.5 0 0 0-9 0v3.5z" /><path d="M10 19a2 2 0 0 0 4 0" />
                  </svg>
                  <MdBadge mode="dot" />
                </span>
                <span class="md34-badge-anchor">
                  <svg class="md34-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" /><path d="M4 7l8 6 8-6" />
                  </svg>
                  <MdBadge mode="count">99+</MdBadge>
                </span>
                <MdBadge variant="neutral">Idle</MdBadge>
                <MdBadge variant="primary">Primary</MdBadge>
                <MdBadge variant="success">Success</MdBadge>
                <MdBadge variant="warning">Warning</MdBadge>
                <MdBadge variant="danger">Danger</MdBadge>
                <MdBadge variant="info">Info</MdBadge>
              </div>

              <div class="demo-row">
                <MdProgress kind="circular" :value="form.threshold" />
                <MdProgress kind="circular" indeterminate variant="success" />
                <MdProgress loading />
                <MdTooltip text="Plain Tooltip (24dp)" placement="top">
                  <MdButton variant="outlined" size="xs">Plain Tooltip</MdButton>
                </MdTooltip>
                <MdTooltip rich placement="bottom">
                  <MdButton variant="tonal" size="xs">Rich Tooltip</MdButton>
                  <template #content>
                    <strong>Rich Tooltip（Level 2 · 12dp）</strong>
                    <div>使用 surface-container 毛玻璃容器承载标题与诊断说明。</div>
                  </template>
                </MdTooltip>
              </div>

              <MdProgress :value="form.threshold" />
              <MdProgress :value="82" variant="success" />
              <MdProgress indeterminate variant="warning" />
            </div>
          </MdCard>

          <MdCard variant="elevated" headline="Skeleton & EmptyState">
            <div class="demo-stack">
              <MdSkeleton width="72%" />
              <MdSkeleton width="48%" />
              <div class="demo-row">
                <MdSkeleton variant="circle" />
                <MdSkeleton variant="rectangle" height="48px" width="calc(100% - 52px)" />
              </div>
              <MdDivider />
              <MdEmptyState title="暂无告警记录" description="48dp 图标 + Title Medium + Body Medium">
                <template #icon>
                  <svg class="md34-icon md34-icon--48" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 13h4l2 3h4l2-3h4v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
                    <path d="M4 13l2.5-8h11L20 13" />
                  </svg>
                </template>
                <template #actions>
                  <MdButton variant="tonal" size="xs" @click="notify('已重置筛选条件')">重置筛选</MdButton>
                </template>
              </MdEmptyState>
            </div>
          </MdCard>
        </div>
      </section>

      <!-- Containment -->
      <section id="sec-containment" class="demo-section">
        <div class="demo-section__heading">
          <h2>Containment &amp; Navigation（MdCard · MdList · MdDivider · MdTabs · MdDialog · MdSideSheet）</h2>
          <p>12dp 卡片三变体、0dp 列表项与垂直文本栈、1dp Inset 分割线及 Primary/Secondary Tabs。</p>
        </div>
        <div class="demo-grid demo-grid--3">
          <MdCard variant="elevated" headline="Elevated Card" subtitle="Surface Container Low + Level 1" interactive @click="notify('点击 Elevated Card')">
            <p class="demo-muted">默认统计/交互卡片形态，支持 80% 透明毛玻璃。</p>
          </MdCard>
          <MdCard variant="filled" headline="Filled Card" subtitle="Surface Container Highest · 无边框">
            <p class="demo-muted">使用最高层级中性表面色区分内容区域。</p>
          </MdCard>
          <MdCard variant="outlined" headline="Outlined Card" subtitle="Surface + 1px Outline Variant">
            <p class="demo-muted">轻量结构边框，适合配置面板与表单容器。</p>
          </MdCard>
        </div>

        <div class="demo-grid">
          <MdCard variant="outlined" headline="List & Inset Divider">
            <MdList :items="listItems" @select="notify(`点击列表项：${$event.headline}`)">
              <template #leading>
                <svg class="md34-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="6" rx="1.5" /><rect x="3" y="14" width="18" height="6" rx="1.5" />
                </svg>
              </template>
            </MdList>
            <MdDivider inset="inset" />
            <MdList :items="listItemsSecondary" density="compact" @select="notify(`点击紧凑列表：${$event.headline}`)" />
          </MdCard>

          <MdCard variant="outlined" headline="Tabs & Overlays">
            <div class="demo-stack">
              <MdTabs v-model="primaryTab" :items="tabItems" variant="primary" aria-label="Primary Tabs" />
              <MdTabs v-model="secondaryTab" :items="tabItems" variant="secondary" aria-label="Secondary Tabs" />
              <div class="demo-row">
                <MdButton variant="tonal" @click="dialogOpen = true">打开 MdDialog (28dp)</MdButton>
                <MdButton variant="outlined" @click="sideSheetOpen = true">打开 MdSideSheet (400dp)</MdButton>
              </div>
            </div>
          </MdCard>
        </div>
      </section>

      <!-- Forms & Selection -->
      <section id="sec-forms" class="demo-section">
        <div class="demo-section__heading">
          <h2>Forms &amp; Selection（Inputs · Switch · Checkbox · Radio · Slider · Chips · DateRange）</h2>
          <p>56dp 标准高度输入框、支持字数统计的 TextArea、Teleport M3 下拉菜单及 4dp 竖条滑块。</p>
        </div>
        <div class="demo-grid">
          <MdCard variant="outlined" headline="Text Inputs">
            <div class="demo-stack">
              <MdTextField v-model="form.keyword" label="MdTextField Filled (56dp)" placeholder="输入节点 IP 或 Key" hint="默认 Filled 样式" required />
              <MdTextField v-model="form.endpoint" variant="outlined" label="MdTextField Outlined (56dp)" placeholder="https://api.example.com" />
              <MdSelect v-model="form.provider" label="MdSelect (56dp + Level 2 Menu)" :options="providerOptions" />
              <MdTextArea v-model="form.notes" label="MdTextArea (含字数统计)" :rows="2" :maxlength="120" show-count hint="支持 supporting text 与 counter 两端对齐" />
            </div>
          </MdCard>

          <MdCard variant="outlined" headline="Selection Controls & Chips">
            <div class="demo-stack">
              <div class="demo-row demo-row--between">
                <MdSwitch v-model="form.enabled" label="MdSwitch (52×32dp)" />
                <MdCheckbox v-model="form.notify" label="已选/未选" />
                <MdCheckbox v-model="form.partial" :indeterminate="form.indeterminate" label="半选态" @update:model-value="form.indeterminate = false" />
              </div>

              <MdRadioGroup v-model="form.riskMode" :items="riskItems" aria-label="风险策略" />

              <MdSlider v-model="form.threshold" label="MdSlider (M3 4dp 竖条滑块，联动上方进度条)" size="md" />
              <MdSlider v-model="form.threshold" label="MdSlider XL 尺寸" size="xl" />

              <div class="demo-row">
                <MdChip kind="assist" @click="notify('Assist Chip')">Assist</MdChip>
                <MdChip v-model:selected="chipFilter" kind="filter">Filter</MdChip>
                <MdChip v-if="inputChipVisible" kind="input" selected removable @remove="inputChipVisible = false">Input 可移除</MdChip>
                <MdChip v-else kind="assist" @click="inputChipVisible = true">恢复 Input Chip</MdChip>
                <MdChip kind="suggestion" elevated @click="notify('Suggestion Chip')">Suggestion</MdChip>
              </div>
            </div>
          </MdCard>
        </div>
      </section>

      <!-- Charts & Data Visualization -->
      <section id="sec-charts" class="demo-section">
        <div class="demo-section__heading">
          <h2>Charts &amp; Data Visualization（MdChartCard · MdLineChart · MdDonutChart · MdBarChart · MdSegmentedProgress）</h2>
          <p>配套 24 色明暗自适应色板（--md34-chart-series-1..24），统一网格虚线、4px 圆角柱条、80% 预警线与毛玻璃悬浮提示。</p>
        </div>

        <div class="md34-chart-grid">
          <MdChartCard title="折线与面积图 · Token 使用趋势" subtitle="2.25px 圆角描边 + 渐变填充 + 悬停节点读数">
            <template #readout>
              <MdBadge variant="primary" class="demo-mono">{{ lineReadout }}</MdBadge>
            </template>
            <MdLineChart
              :series="lineSeries"
              :labels="lineLabels"
              unit="M"
              @point-click="lineReadout = `${$event.label} · ${$event.value}M`; notify(`图表读数：${$event.label} · ${$event.value}M`)"
            />
          </MdChartCard>

          <MdChartCard title="环形 / 饼图 · 模型请求分布" subtitle="点击扇区或图例切换高亮，中心等宽字体展示汇总">
            <template #readout>
              <MdBadge variant="secondary" class="demo-mono">{{ donutReadout }}</MdBadge>
            </template>
            <MdDonutChart
              :segments="donutSegments"
              total-label="总请求"
              total-value="2,805"
              @select="donutReadout = $event ? `${$event.label} · ${$event.value}` : '全部 · 100%'"
            />
          </MdChartCard>

          <MdChartCard title="柱状图 · 渠道配额与 80% 警戒线" subtitle="4px 圆角柱条 + 语义色预警阈值虚线">
            <template #readout>
              <MdBadge variant="warning" class="demo-mono">80% 阈值</MdBadge>
            </template>
            <MdBarChart :items="barItems" :threshold="80" />
          </MdChartCard>

          <MdChartCard title="多段进度条与状态分布条（Chart Progress）" subtitle="用于缓存命中率、多状态账号占比与实时吞吐进度展示">
            <div class="demo-stack">
              <MdSegmentedProgress
                label="账号健康分布（正常 68% / 警告 20% / 异常 12%）"
                value-label="100%"
                :segments="statusSegments"
                show-legend
              />
              <MdSegmentedProgress
                label="Cache Hit Rate（Series 1 Cyan）"
                value-label="74%"
                :segments="[{ key: 'hit', label: 'Hit', value: 74, color: 'var(--md34-chart-1)' }, { key: 'miss', label: 'Miss', value: 26, color: 'var(--md34-surface-container-highest)' }]"
              />
              <MdSegmentedProgress
                label="内容域预算消耗（Series 2 Magenta）"
                value-label="58%"
                :segments="[{ key: 'used', label: 'Used', value: 58, color: 'var(--md34-chart-2)' }, { key: 'rem', label: 'Remaining', value: 42, color: 'var(--md34-surface-container-highest)' }]"
              />
            </div>
          </MdChartCard>
        </div>

        <MdCard variant="outlined" headline="24 色明暗自适应图表色板（--md34-chart-series-1..24）">
          <div class="demo-palette-grid">
            <div v-for="idx in 24" :key="idx" class="demo-palette-chip">
              <span class="demo-palette-swatch" :style="{ backgroundColor: `var(--md34-chart-series-${idx})` }" />
              <span class="demo-mono">#{{ idx }}</span>
            </div>
          </div>
        </MdCard>
      </section>

      <!-- Admin & Data Table -->
      <section id="sec-admin" class="demo-section">
        <div class="demo-section__heading">
          <h2>Admin Data Operations（MdBulkActionsBar · MdTableToolbar · MdDataTable · MdPagination）</h2>
          <p>支持 56dp 搜索框实时过滤、日期范围选择、批量操作栏、紧凑密度切换、排序与分页。</p>
        </div>

        <MdBulkActionsBar :selected-count="selectedRows.length">
          <template #summary="{ selectedCount }">
            已选中 {{ selectedCount }} 条实例配置
          </template>
          <MdButton size="xs" variant="tonal" @click="notify(`批量编辑 ${selectedRows.length} 项`)">批量编辑</MdButton>
          <MdButton size="xs" variant="outlined" @click="selectedRows = []">取消选择</MdButton>
          <MdButton size="xs" variant="danger" @click="notify('已执行批量删除')">批量删除</MdButton>
        </MdBulkActionsBar>

        <MdDataTable
          v-model:selected-keys="selectedRows"
          :columns="columns"
          :rows="filteredRows"
          :density="compactTable ? 'compact' : 'comfortable'"
          row-key="name"
          selectable
          sticky-header
        >
          <template #toolbar>
            <MdTableToolbar title="节点实例列表">
              <template #filters>
                <div style="width: 240px;">
                  <MdSearchField v-model="form.search" placeholder="搜索实例名或渠道..." />
                </div>
                <div style="width: 170px;">
                  <MdSelect v-model="tableProvider" :options="filterProviderOptions" variant="outlined" />
                </div>
                <MdDateRangeField
                  v-model:start="dateRange.start"
                  v-model:end="dateRange.end"
                  :presets="datePresets"
                  start-label="开始日期"
                  end-label="结束日期"
                  cancel-label="取消"
                  apply-label="应用"
                />
              </template>
              <template #actions>
                <MdSwitch v-model="compactTable" label="紧凑 40dp" />
                <MdButton size="sm" @click="notify('新建实例')">新建实例</MdButton>
                <MdMenu label="更多操作" placement="end" :items="menuItems" @select="notify(`执行：${$event.label}`)" />
              </template>
            </MdTableToolbar>
          </template>

          <template #cell-status="{ value }">
            <MdBadge :variant="value === 'active' ? 'success' : value === 'error' ? 'danger' : 'neutral'">
              {{ value }}
            </MdBadge>
          </template>
          <template #cell-usage="{ value }">
            <div class="demo-usage-cell">
              <span class="demo-mono">{{ value }}%</span>
              <MdProgress :value="Number(value)" :variant="Number(value) > 90 ? 'danger' : Number(value) > 75 ? 'warning' : 'primary'" />
            </div>
          </template>
          <template #pagination>
            <MdPagination v-model:page="page" v-model:page-size="pageSize" :total="128" page-size-label="每页行数" />
          </template>
        </MdDataTable>
      </section>

      <!-- Overlays -->
      <MdDialog v-model="dialogOpen" title="MdDialog · 28dp + 32% Scrim">
        <p>严格使用 Surface Container High + Level 3 投影 + 28dp 圆角，无多余外边框。</p>
        <template #actions>
          <MdButton variant="text" @click="dialogOpen = false">取消</MdButton>
          <MdButton @click="dialogOpen = false; notify('已确认 Dialog 操作')">确认</MdButton>
        </template>
      </MdDialog>

      <MdSideSheet v-model="sideSheetOpen" title="MdSideSheet · 400dp">
        <div class="demo-stack">
          <MdTextField v-model="form.keyword" label="实例名称" />
          <MdSelect v-model="form.provider" label="模型渠道" :options="providerOptions" />
          <MdTextArea v-model="form.notes" label="运维备注" :maxlength="120" show-count />
        </div>
        <template #actions>
          <MdButton variant="text" @click="sideSheetOpen = false">取消</MdButton>
          <MdButton @click="sideSheetOpen = false; notify('已保存 SideSheet 表单')">保存配置</MdButton>
        </template>
      </MdSideSheet>

      <MdSnackbar
        v-model="snackbarOpen"
        :message="snackbarMessage"
        action-label="撤销"
        closable
        :timeout="3500"
        @action="snackbarOpen = false"
      />
    </div>
  </MdAppShell>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import type {
  MdBarChartItem,
  MdChartSegment,
  MdDataTableColumn,
  MdDatePreset,
  MdLineChartSeries,
  MdListItem,
  MdLocaleOption,
  MdNavItem,
  MdSelectOption
} from '../src'

interface DemoRow {
  name: string
  provider: string
  status: string
  usage: number
  group: string
}

const darkMode = ref(true)
const navCollapsed = ref(false)
const activeNav = ref('overview')
const railMode = ref<'standard' | 'mini'>('standard')
const locale = ref('zh')
const timeRange = ref('24h')
const groupPeriod = ref('day')
const groupMulti = ref<string[]>(['tls'])
const legacySegment = ref('day')
const starToggled = ref(false)
const chipFilter = ref(true)
const inputChipVisible = ref(true)
const primaryTab = ref('primary')
const secondaryTab = ref('secondary')
const lineReadout = ref('Now · 42.8M')
const donutReadout = ref('全部 · 100%')
const dialogOpen = ref(false)
const sideSheetOpen = ref(false)
const snackbarOpen = ref(false)
const snackbarMessage = ref('已同步配置')
const selectedRows = ref<Array<string | number>>(['default-key'])
const compactTable = ref(false)
const tableProvider = ref('all')
const page = ref(1)
const pageSize = ref(10)
const dateRange = reactive({ start: '2026-12-01', end: '2026-12-03' })

const form = reactive({
  keyword: '10.144.0.10',
  endpoint: 'https://api.oproxy.internal',
  search: '',
  notes: '严格遵循 Material Design 3 统一中性 Surface 与双色域强调规范。',
  provider: 'openai',
  enabled: true,
  notify: true,
  partial: false,
  indeterminate: true,
  riskMode: 'balanced',
  threshold: 68
})

const navItems: MdNavItem[] = [
  { key: 'overview', label: '仪表盘概览' },
  { key: 'actions', label: 'Actions 操作' },
  { key: 'containment', label: '容器与导航', badge: 6 },
  { key: 'forms', label: '表单与选择' },
  { key: 'charts', label: '图表样式' },
  { key: 'admin', label: '数据管理', badge: 40 }
]

const lineLabels = ['00:00', '06:00', '12:00', '18:00', '21:00', 'Now']

const lineSeries: MdLineChartSeries[] = [
  { key: 'input', label: 'Input (Series 1)', data: [14.2, 22.8, 28.4, 38.1, 34.6, 42.8], area: true },
  { key: 'cache', label: 'Cache Read 虚线 (Series 2)', data: [8.4, 12.1, 16.5, 22.4, 21.0, 26.8], dashed: true }
]

const donutSegments: MdChartSegment[] = [
  { key: 'sol61', label: 'gpt-6.1-sol', value: 1346, color: 'var(--md34-chart-1)' },
  { key: 'sol62', label: 'gpt-6.2-sol', value: 729, color: 'var(--md34-chart-3)' },
  { key: 'astra', label: 'gpt-6-astra', value: 449, color: 'var(--md34-chart-2)' },
  { key: 'other', label: '其他模型', value: 281, color: 'var(--md34-chart-4)' }
]

const barItems: MdBarChartItem[] = [
  { key: 'us', label: 'us-east-01', value: 52, color: 'var(--md34-chart-1)' },
  { key: 'sg', label: 'sg-edge-02', value: 73, color: 'var(--md34-chart-2)' },
  { key: 'jp', label: 'jp-node-03', value: 89, color: 'var(--md34-chart-4)' },
  { key: 'eu', label: 'eu-west-04', value: 34, color: 'var(--md34-chart-3)' }
]

const statusSegments: MdChartSegment[] = [
  { key: 'ok', label: '正常', value: 68, color: 'var(--md34-chart-3)' },
  { key: 'warn', label: '警告', value: 20, color: 'var(--md34-chart-4)' },
  { key: 'err', label: '异常', value: 12, color: 'var(--md34-chart-8)' }
]

const railModeItems = [
  { key: 'standard', label: '标准栏' },
  { key: 'mini', label: 'Mini' }
]

const localeOptions: MdLocaleOption[] = [
  { code: 'zh', label: '简体中文', shortLabel: 'ZH' },
  { code: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'ja', label: '日本語', shortLabel: 'JA' }
]

const rangeItems = [
  { key: '90m', label: '90m' },
  { key: '24h', label: '24h' },
  { key: '7d', label: '7d' }
]

const periodItems = [
  { key: 'day', label: '日' },
  { key: 'week', label: '周' },
  { key: 'month', label: '月' }
]

const multiItems = [
  { key: 'tls', label: 'TLS' },
  { key: 'cache', label: 'Cache' },
  { key: 'audit', label: 'Audit' }
]

const tabItems = [
  { key: 'primary', label: '概览指标', badge: 4 },
  { key: 'secondary', label: '渠道配额' },
  { key: 'logs', label: '审计日志' }
]

const providerOptions: MdSelectOption[] = [
  { label: 'OpenAI', value: 'openai', description: 'Primary model provider' },
  { label: 'Gemini', value: 'gemini', description: 'Multimodal routing pool' },
  { label: 'Claude', value: 'claude', description: 'Long-context reasoning' }
]

const filterProviderOptions: MdSelectOption[] = [
  { label: '全部渠道', value: 'all' },
  { label: 'OpenAI', value: 'OpenAI' },
  { label: 'Gemini', value: 'Gemini' },
  { label: 'Claude', value: 'Claude' }
]

const riskItems = [
  { key: 'loose', label: '宽松模式' },
  { key: 'balanced', label: '均衡模式' },
  { key: 'strict', label: '严格模式' }
]

const menuItems = [
  { key: 'edit', label: '编辑配置' },
  { key: 'copy', label: '复制节点' },
  { key: 'delete', label: '删除实例', danger: true }
]

const datePresets: MdDatePreset[] = [
  { key: 'today', label: '近 24 小时', start: '2026-12-03', end: '2026-12-03' },
  { key: '7d', label: '近 7 天', start: '2026-11-26', end: '2026-12-03' },
  { key: '30d', label: '近 30 天', start: '2026-11-03', end: '2026-12-03' }
]

const columns: MdDataTableColumn<DemoRow>[] = [
  { key: 'name', label: '实例名称', sortable: true, width: '200px' },
  { key: 'provider', label: '渠道', sortable: true },
  { key: 'group', label: '分组' },
  { key: 'status', label: '状态' },
  { key: 'usage', label: '配额使用率', align: 'right', formatter: (value) => String(value) }
]

const rows: DemoRow[] = [
  { name: 'default-key', provider: 'OpenAI', group: 'paid', status: 'active', usage: 89 },
  { name: 'gemini-pool', provider: 'Gemini', group: 'trial', status: 'active', usage: 64 },
  { name: 'fallback-edge', provider: 'Claude', group: 'free', status: 'idle', usage: 12 },
  { name: 'overflow-risk', provider: 'OpenAI', group: 'ops', status: 'error', usage: 98 }
]

const filteredRows = computed(() => {
  const q = form.search.trim().toLowerCase()
  return rows.filter((row) => {
    const matchProvider = tableProvider.value === 'all' || row.provider === tableProvider.value
    const matchQuery = !q || row.name.toLowerCase().includes(q) || row.provider.toLowerCase().includes(q)
    return matchProvider && matchQuery
  })
})

const listItems: MdListItem[] = [
  { key: 'overview', overline: 'OVERLINE', headline: '主节点集群', supportingText: '10.144.0.10 · 运行中', selected: true },
  { key: 'accounts', headline: '账户配额池', supportingText: '560 个 API Key 在线', badge: 12 }
]

const listItemsSecondary: MdListItem[] = [
  { key: 'billing', headline: '账单与结算策略', supportingText: '自动对账已开启' }
]

function notify(message: string) {
  snackbarMessage.value = message
  snackbarOpen.value = true
}

function scrollToSection(key: string) {
  activeNav.value = key
  document.getElementById(`sec-${key}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function onNavSelect(key: string) {
  scrollToSection(key)
}

function syncTheme(value: boolean) {
  document.documentElement.classList.add('md34-theme')
  document.documentElement.classList.toggle('dark', value)
  document.documentElement.setAttribute('data-theme', value ? 'dark' : 'light')
}

function toggleDarkMode() {
  darkMode.value = !darkMode.value
  syncTheme(darkMode.value)
}

onMounted(() => syncTheme(darkMode.value))
</script>

<style>
body {
  margin: 0;
}

.demo-page {
  display: grid;
  gap: 36px;
}

.demo-section {
  display: grid;
  gap: 14px;
}

.demo-section__heading h2,
.demo-section__heading p {
  margin: 0;
}

.demo-section__heading h2 {
  color: var(--md34-on-surface);
  font-size: var(--md34-typescale-title-large-size);
  line-height: var(--md34-typescale-title-large-line-height);
  font-weight: 600;
}

.demo-section__heading p {
  margin-top: 4px;
  color: var(--md34-on-surface-variant);
  font-size: var(--md34-typescale-body-medium-size);
  line-height: var(--md34-typescale-body-medium-line-height);
}

.demo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.demo-grid--3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.demo-grid--4 {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.demo-row--between {
  justify-content: space-between;
}

.demo-stack {
  display: grid;
  gap: 14px;
}

.demo-mono {
  font-family: var(--md34-font-mono);
}

.demo-muted {
  margin: 0;
  font-size: var(--md34-typescale-body-medium-size);
  color: var(--md34-on-surface-variant);
}

.demo-usage-cell {
  display: grid;
  min-width: 120px;
  gap: 6px;
}

.demo-palette-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 8px;
}

.demo-palette-chip {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  border-radius: var(--md34-shape-small);
  background-color: var(--md34-surface-container);
  font-size: 11px;
  color: var(--md34-on-surface-variant);
}

.demo-palette-swatch {
  width: 14px;
  height: 14px;
  border-radius: 4px;
  flex-shrink: 0;
}

@media (max-width: 1080px) {
  .demo-grid--4 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .demo-grid,
  .demo-grid--3,
  .demo-grid--4 {
    grid-template-columns: 1fr;
  }
}
</style>
