<template>
  <div class="md34-chart-box md34-chart-box--donut">
    <svg
      :width="size"
      :height="size"
      viewBox="0 0 160 160"
      role="img"
      :aria-label="ariaLabel"
    >
      <circle
        cx="80"
        cy="80"
        :r="radius"
        fill="none"
        stroke="var(--md34-surface-container-highest)"
        :stroke-width="thickness"
      />
      <circle
        v-for="seg in computedSegments"
        :key="seg.key"
        class="md34-chart-segment"
        cx="80"
        cy="80"
        :r="radius"
        fill="none"
        :stroke="seg.color"
        :stroke-width="activeKey === seg.key ? thickness + 4 : thickness"
        :stroke-dasharray="`${seg.arcLength} ${circumference}`"
        :stroke-dashoffset="seg.offset"
        :opacity="activeKey && activeKey !== seg.key ? 0.35 : 1"
        transform="rotate(-90 80 80)"
        @click="toggleSegment(seg)"
      />
      <text
        x="80"
        y="76"
        text-anchor="middle"
        fill="var(--md34-on-surface)"
        font-size="18"
        font-weight="700"
        font-family="var(--md34-font-mono)"
      >
        {{ centerValue }}
      </text>
      <text
        x="80"
        y="95"
        text-anchor="middle"
        fill="var(--md34-on-surface-variant)"
        font-size="11"
      >
        {{ centerLabel }}
      </text>
    </svg>

    <div class="md34-chart-legend md34-chart-legend--column">
      <button
        v-for="seg in computedSegments"
        :key="`${seg.key}-leg`"
        type="button"
        class="md34-chart-legend__item md34-chart-legend__item--interactive"
        :class="activeKey && activeKey !== seg.key ? 'md34-chart-legend__item--dimmed' : ''"
        @click="toggleSegment(seg)"
      >
        <i class="md34-chart-dot" :style="{ background: seg.color }" />
        <span>{{ seg.label }} ({{ seg.pct }}%)</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { MdChartSegment } from '@/types'

const props = withDefaults(
  defineProps<{
    segments: MdChartSegment[]
    totalLabel?: string
    totalValue?: string | number
    size?: number
    thickness?: number
    ariaLabel?: string
  }>(),
  {
    totalLabel: '总计',
    size: 148,
    thickness: 18,
    ariaLabel: 'Donut chart'
  }
)

const emit = defineEmits<{
  select: [segment: MdChartSegment | null]
}>()

const radius = 58
const circumference = 2 * Math.PI * radius
const activeKey = ref<string | null>(null)

const total = computed(() => {
  const sum = props.segments.reduce((acc, s) => acc + Math.max(0, s.value), 0)
  return sum > 0 ? sum : 1
})

const computedSegments = computed(() => {
  let cursor = 0
  const gap = props.segments.length > 1 ? 2.5 : 0
  return props.segments.map((seg, idx) => {
    const color = seg.color ?? `var(--md34-chart-series-${(idx % 24) + 1})`
    const pct = Math.round((seg.value / total.value) * 100)
    const rawArc = (seg.value / total.value) * circumference
    const arcLength = Math.max(0, rawArc - gap)
    const offset = -cursor
    cursor += rawArc
    return { ...seg, color, pct, arcLength, offset }
  })
})

const activeSegment = computed(() => computedSegments.value.find((s) => s.key === activeKey.value) ?? null)

const centerValue = computed(() => {
  if (activeSegment.value) return `${activeSegment.value.pct}%`
  return props.totalValue ?? total.value.toLocaleString()
})

const centerLabel = computed(() => activeSegment.value?.label ?? props.totalLabel)

function toggleSegment(seg: MdChartSegment) {
  activeKey.value = activeKey.value === seg.key ? null : seg.key
  emit('select', activeKey.value ? seg : null)
}
</script>
