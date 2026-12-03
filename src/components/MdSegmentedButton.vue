<template>
  <MdButtonGroup
    :model-value="modelValue"
    :items="items"
    variant="connected"
    :appearance="appearance"
    :size="size"
    :show-check="showCheck"
    :aria-label="ariaLabel"
    @change="onChange"
  >
    <template v-if="$slots.item" #item="{ item, selected }">
      <slot name="item" :item="item" :active="selected" />
    </template>
  </MdButtonGroup>
</template>

<script setup lang="ts">
import MdButtonGroup from './MdButtonGroup.vue'
import type { MdSize, MdTabItem } from '@/types'

const props = withDefaults(
  defineProps<{
    modelValue: string
    items: MdTabItem[]
    appearance?: 'tonal' | 'outlined'
    size?: MdSize
    showCheck?: boolean
    ariaLabel?: string
  }>(),
  {
    appearance: 'tonal',
    size: 'md',
    showCheck: true,
    ariaLabel: 'Segmented control'
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string, item: MdTabItem]
}>()

function onChange(value: string | string[], item: MdTabItem) {
  const next = Array.isArray(value) ? value[0] ?? '' : value
  if (next === props.modelValue) return
  emit('update:modelValue', next)
  emit('change', next, item)
}
</script>
