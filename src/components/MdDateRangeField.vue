<template>
  <div ref="rootRef" class="md34-date-range">
    <button
      class="md34-date-range__trigger md34-state-layer md34-focus-ring"
      type="button"
      :aria-expanded="open"
      aria-haspopup="dialog"
      @click="toggle"
    >
      <span class="md34-date-range__icon" aria-hidden="true">
        <slot name="leading">
          <svg class="md34-icon md34-icon--18" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 10h18M8 3v4M16 3v4" />
          </svg>
        </slot>
      </span>
      <span class="md34-date-range__label">{{ displayValue }}</span>
      <svg class="md34-icon md34-icon--18" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 10l5 5 5-5" />
      </svg>
    </button>

    <Teleport to="body">
      <div
        v-if="open"
        ref="panelRef"
        class="md34-date-range__panel"
        role="dialog"
        :aria-label="panelLabel"
        :style="panelStyle"
        @keydown.esc="open = false"
      >
        <div v-if="presets.length" class="md34-date-range__presets">
          <button
            v-for="preset in presets"
            :key="preset.key"
            class="md34-date-range__preset md34-state-layer"
            :class="isPresetActive(preset) ? 'md34-date-range__preset--active' : ''"
            type="button"
            @click="selectPreset(preset)"
          >
            {{ preset.label }}
          </button>
        </div>
        <MdDivider v-if="presets.length" />
        <div class="md34-date-range__fields">
          <MdTextField v-model="localStart" :label="startLabel" type="date" />
          <MdTextField v-model="localEnd" :label="endLabel" type="date" />
        </div>
        <div class="md34-date-range__actions">
          <MdButton variant="text" @click="open = false">{{ cancelLabel }}</MdButton>
          <MdButton @click="apply()">{{ applyLabel }}</MdButton>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import MdButton from './MdButton.vue'
import MdDivider from './MdDivider.vue'
import MdTextField from './MdTextField.vue'
import type { MdDatePreset } from '@/types'

const props = withDefaults(
  defineProps<{
    start: string
    end: string
    presets?: MdDatePreset[]
    placeholder?: string
    panelLabel?: string
    startLabel?: string
    endLabel?: string
    cancelLabel?: string
    applyLabel?: string
  }>(),
  {
    presets: () => [],
    placeholder: 'Select date range',
    panelLabel: 'Date range',
    startLabel: 'Start',
    endLabel: 'End',
    cancelLabel: 'Cancel',
    applyLabel: 'Apply'
  }
)

const emit = defineEmits<{
  'update:start': [value: string]
  'update:end': [value: string]
  change: [range: { start: string; end: string; preset: string | null }]
}>()

const rootRef = ref<HTMLElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)
const open = ref(false)
const localStart = ref(props.start)
const localEnd = ref(props.end)
const panelStyle = ref<Record<string, string>>({})

const displayValue = computed(() => {
  if (!props.start && !props.end) return props.placeholder
  return `${props.start || '...'} - ${props.end || '...'}`
})

watch(
  () => [props.start, props.end],
  ([start, end]) => {
    localStart.value = start
    localEnd.value = end
  }
)

function toggle() {
  open.value = !open.value
  if (open.value) updatePanelPosition()
}

function updatePanelPosition() {
  nextTick(() => {
    if (!open.value || !rootRef.value) return
    const rect = rootRef.value.getBoundingClientRect()
    const gap = 8
    const panelWidth = Math.min(panelRef.value?.offsetWidth ?? 360, window.innerWidth - gap * 2)
    const panelHeight = panelRef.value?.offsetHeight ?? 240
    const spaceBelow = window.innerHeight - rect.bottom - gap
    const spaceAbove = rect.top - gap
    const openUp = spaceBelow < panelHeight && spaceAbove > spaceBelow
    const left = Math.min(Math.max(gap, rect.left), Math.max(gap, window.innerWidth - panelWidth - gap))
    const top = openUp
      ? Math.max(gap, rect.top - panelHeight - 6)
      : Math.min(window.innerHeight - gap - panelHeight, rect.bottom + 6)

    panelStyle.value = {
      left: `${Math.round(left)}px`,
      top: `${Math.round(Math.max(gap, top))}px`
    }
  })
}

function isPresetActive(preset: MdDatePreset) {
  return preset.start === localStart.value && preset.end === localEnd.value
}

function selectPreset(preset: MdDatePreset) {
  localStart.value = preset.start
  localEnd.value = preset.end
  apply(preset.key)
}

function apply(preset: string | null = null) {
  emit('update:start', localStart.value)
  emit('update:end', localEnd.value)
  emit('change', { start: localStart.value, end: localEnd.value, preset })
  open.value = false
}

function onDocumentClick(event: MouseEvent) {
  const target = event.target as Node
  if (!rootRef.value?.contains(target) && !panelRef.value?.contains(target)) {
    open.value = false
  }
}

onMounted(() => {
  document.addEventListener('mousedown', onDocumentClick)
  window.addEventListener('resize', updatePanelPosition)
  window.addEventListener('scroll', updatePanelPosition, true)
})

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', onDocumentClick)
  window.removeEventListener('resize', updatePanelPosition)
  window.removeEventListener('scroll', updatePanelPosition, true)
})
</script>
