<template>
  <div class="md34-chart-line">
    <div ref="boxRef" class="md34-chart-box">
      <svg
        class="md34-chart-svg"
        :viewBox="`0 0 ${viewWidth} ${height}`"
        :height="height"
        role="img"
        :aria-label="ariaLabel"
      >
        <defs>
          <linearGradient
            v-for="(item, idx) in computedSeries"
            :id="`${uid}-grad-${idx}`"
            :key="item.key"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" :stop-color="item.color" stop-opacity="0.28" />
            <stop offset="100%" :stop-color="item.color" stop-opacity="0" />
          </linearGradient>
        </defs>

        <!-- Dashed Grid Lines -->
        <template v-if="showGrid">
          <line
            v-for="gy in gridLines"
            :key="gy"
            :x1="padX"
            :y1="gy"
            :x2="viewWidth - padX"
            :y2="gy"
            stroke="var(--md34-chart-grid)"
            stroke-dasharray="4 4"
          />
        </template>
        <line
          :x1="padX"
          :y1="baselineY"
          :x2="viewWidth - padX"
          :y2="baselineY"
          stroke="var(--md34-chart-axis)"
        />

        <!-- Area Fills -->
        <path
          v-for="(item, idx) in computedSeries"
          v-show="item.area"
          :key="`${item.key}-area`"
          :d="item.areaPath"
          :fill="`url(#${uid}-grad-${idx})`"
        />

        <!-- Lines -->
        <path
          v-for="item in computedSeries"
          :key="`${item.key}-line`"
          :d="item.linePath"
          fill="none"
          :stroke="item.color"
          stroke-width="2.25"
          stroke-linecap="round"
          stroke-linejoin="round"
          :stroke-dasharray="item.dashed ? '5 4' : undefined"
        />

        <!-- Interactive Points -->
        <template v-if="showPoints">
          <template v-for="item in computedSeries" :key="`${item.key}-pts`">
            <circle
              v-for="(pt, pIdx) in item.points"
              :key="`${item.key}-pt-${pIdx}`"
              class="md34-chart-point"
              :cx="pt.x"
              :cy="pt.y"
              :r="hovered?.seriesKey === item.key && hovered?.index === pIdx ? 6 : 4.2"
              :fill="item.color"
              stroke="var(--md34-surface)"
              stroke-width="1.5"
              @mouseenter="onHover(item, pt, pIdx)"
              @mouseleave="hovered = null"
              @click="onPointClick(item, pt, pIdx)"
            />
          </template>
        </template>

        <!-- X Axis Labels -->
        <template v-if="labels?.length">
          <text
            v-for="(lbl, idx) in labels"
            :key="`${lbl}-${idx}`"
            :x="pointX(idx, labels.length)"
            :y="height - 4"
            text-anchor="middle"
            fill="var(--md34-chart-text)"
            font-size="11"
            font-family="var(--md34-font-mono)"
          >
            {{ lbl }}
          </text>
        </template>
      </svg>

      <div v-if="hovered" class="md34-chart-tooltip" :style="tooltipStyle">
        {{ hovered.label }} · {{ hovered.value }}{{ unit }}
      </div>
    </div>

    <div v-if="showLegend && computedSeries.length" class="md34-chart-legend" style="margin-top: 10px;">
      <span v-for="item in computedSeries" :key="`${item.key}-leg`" class="md34-chart-legend__item">
        <i class="md34-chart-dot" :style="{ background: item.color }" />
        <span>{{ item.label }}</span>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { MdLineChartSeries } from '@/types'

const props = withDefaults(
  defineProps<{
    series: MdLineChartSeries[]
    labels?: string[]
    height?: number
    showGrid?: boolean
    showPoints?: boolean
    showLegend?: boolean
    unit?: string
    ariaLabel?: string
  }>(),
  {
    height: 165,
    showGrid: true,
    showPoints: true,
    showLegend: true,
    unit: '',
    ariaLabel: 'Line chart'
  }
)

const emit = defineEmits<{
  pointClick: [payload: { seriesKey: string; label: string; value: number; index: number }]
}>()

const uid = `md34-lc-${Math.random().toString(36).slice(2, 9)}`
const viewWidth = 420
const padX = 20
const padTop = 18
const padBottom = computed(() => (props.labels?.length ? 26 : 16))
const baselineY = computed(() => props.height - padBottom.value)
const plotHeight = computed(() => Math.max(40, baselineY.value - padTop))

const gridLines = computed(() => [
  Math.round(padTop),
  Math.round(padTop + plotHeight.value * 0.45),
  Math.round(padTop + plotHeight.value * 0.85)
])

const maxVal = computed(() => {
  const all = props.series.flatMap((s) => s.data)
  const m = Math.max(1, ...all)
  return m
})

const minVal = computed(() => {
  const all = props.series.flatMap((s) => s.data)
  const m = Math.min(0, ...all)
  return m
})

function pointX(index: number, total: number) {
  if (total <= 1) return viewWidth / 2
  return padX + (index / (total - 1)) * (viewWidth - padX * 2)
}

function pointY(value: number) {
  const span = maxVal.value - minVal.value || 1
  const ratio = (value - minVal.value) / span
  return baselineY.value - ratio * plotHeight.value
}

function buildSmoothPath(points: Array<{ x: number; y: number }>) {
  if (!points.length) return ''
  if (points.length === 1) return `M${points[0].x},${points[0].y}`
  let d = `M${points[0].x.toFixed(1)},${points[0].y.toFixed(1)}`
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i]
    const p1 = points[i + 1]
    const cx = ((p0.x + p1.x) / 2).toFixed(1)
    d += ` C${cx},${p0.y.toFixed(1)} ${cx},${p1.y.toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)}`
  }
  return d
}

const computedSeries = computed(() =>
  props.series.map((s, idx) => {
    const color = s.color ?? `var(--md34-chart-series-${(idx % 24) + 1})`
    const points = s.data.map((val, pIdx) => ({
      x: pointX(pIdx, s.data.length),
      y: pointY(val),
      value: val
    }))
    const linePath = buildSmoothPath(points)
    const areaPath = points.length
      ? `${linePath} L${points[points.length - 1].x.toFixed(1)},${baselineY.value} L${points[0].x.toFixed(1)},${baselineY.value} Z`
      : ''
    return { ...s, color, points, linePath, areaPath }
  })
)

const hovered = ref<{
  seriesKey: string
  label: string
  value: number
  index: number
  xPct: number
  yPx: number
} | null>(null)

const tooltipStyle = computed(() => {
  if (!hovered.value) return {}
  return {
    left: `${hovered.value.xPct}%`,
    top: `${hovered.value.yPx}px`
  }
})

function onHover(
  item: { key: string; label: string },
  pt: { x: number; y: number; value: number },
  index: number
) {
  const xLabel = props.labels?.[index] ?? item.label
  hovered.value = {
    seriesKey: item.key,
    label: xLabel,
    value: pt.value,
    index,
    xPct: (pt.x / viewWidth) * 100,
    yPx: pt.y + 14
  }
}

function onPointClick(
  item: { key: string; label: string },
  pt: { value: number },
  index: number
) {
  const xLabel = props.labels?.[index] ?? item.label
  emit('pointClick', { seriesKey: item.key, label: xLabel, value: pt.value, index })
}
</script>
