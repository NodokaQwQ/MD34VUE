<template>
  <div class="md34-chart-box">
    <svg
      class="md34-chart-svg"
      :viewBox="`0 0 ${viewWidth} ${svgHeight}`"
      :height="svgHeight"
      role="img"
      :aria-label="ariaLabel"
    >
      <line
        v-if="threshold !== undefined"
        :x1="thresholdX"
        y1="6"
        :x2="thresholdX"
        :y2="svgHeight - 8"
        stroke="var(--md34-warning)"
        stroke-width="1.5"
        stroke-dasharray="4 4"
      />

      <g v-for="(item, idx) in computedItems" :key="item.key">
        <text
          x="6"
          :y="item.y + 12"
          fill="var(--md34-on-surface)"
          font-size="12"
          font-family="var(--md34-font-mono)"
        >
          {{ item.label }}
        </text>
        <rect
          :x="trackX"
          :y="item.y"
          :width="trackWidth"
          height="14"
          rx="4"
          fill="var(--md34-surface-container-highest)"
        />
        <rect
          :x="trackX"
          :y="item.y"
          :width="item.barWidth"
          height="14"
          rx="4"
          :fill="item.color"
        />
        <text
          :x="viewWidth - 6"
          :y="item.y + 11"
          text-anchor="end"
          :fill="item.isOverThreshold ? 'var(--md34-warning)' : 'var(--md34-on-surface-variant)'"
          font-size="11"
          font-family="var(--md34-font-mono)"
        >
          {{ item.value }}{{ unit }}
        </text>
      </g>
    </svg>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { MdBarChartItem } from '@/types'

const props = withDefaults(
  defineProps<{
    items: MdBarChartItem[]
    threshold?: number
    max?: number
    unit?: string
    ariaLabel?: string
  }>(),
  {
    max: 100,
    unit: '%',
    ariaLabel: 'Bar chart'
  }
)

const viewWidth = 420
const trackX = 108
const trackWidth = 266
const rowPitch = 34

const svgHeight = computed(() => Math.max(72, props.items.length * rowPitch + 10))

const thresholdX = computed(() => {
  if (props.threshold === undefined) return 0
  const ratio = Math.min(1, Math.max(0, props.threshold / (props.max || 1)))
  return trackX + ratio * trackWidth
})

const computedItems = computed(() =>
  props.items.map((item, idx) => {
    const itemMax = item.max ?? props.max
    const ratio = itemMax > 0 ? Math.min(1, Math.max(0, item.value / itemMax)) : 0
    const color = item.color ?? `var(--md34-chart-series-${(idx % 24) + 1})`
    const isOverThreshold = props.threshold !== undefined && item.value >= props.threshold
    return {
      ...item,
      y: 16 + idx * rowPitch,
      barWidth: ratio * trackWidth,
      color,
      isOverThreshold
    }
  })
)
</script>
