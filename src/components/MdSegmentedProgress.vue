<template>
  <div class="md34-seg-progress-block">
    <div v-if="label || valueLabel" class="md34-seg-progress-block__meta">
      <span>{{ label }}</span>
      <span v-if="valueLabel" class="md34-seg-progress-block__value">{{ valueLabel }}</span>
    </div>

    <div class="md34-seg-progress" role="progressbar" :aria-label="label || 'Segmented progress'">
      <span
        v-for="seg in computedSegments"
        :key="seg.key"
        class="md34-seg-progress__item"
        :style="{ width: `${seg.pct}%`, backgroundColor: seg.color }"
        :title="`${seg.label}: ${seg.value}`"
      />
    </div>

    <div v-if="showLegend" class="md34-chart-legend">
      <span v-for="seg in computedSegments" :key="`${seg.key}-leg`" class="md34-chart-legend__item">
        <i class="md34-chart-dot" :style="{ background: seg.color }" />
        <span>{{ seg.label }} ({{ seg.pctLabel }}%)</span>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { MdChartSegment } from '@/types'

const props = withDefaults(
  defineProps<{
    segments: MdChartSegment[]
    label?: string
    valueLabel?: string
    showLegend?: boolean
  }>(),
  {
    showLegend: false
  }
)

const total = computed(() => {
  const sum = props.segments.reduce((acc, s) => acc + Math.max(0, s.value), 0)
  return sum > 0 ? sum : 1
})

const computedSegments = computed(() =>
  props.segments.map((seg, idx) => {
    const pct = (Math.max(0, seg.value) / total.value) * 100
    const color = seg.color ?? `var(--md34-chart-series-${(idx % 24) + 1})`
    return {
      ...seg,
      color,
      pct,
      pctLabel: Math.round(pct)
    }
  })
)
</script>
