<template>
  <div
    class="md34-button-group"
    :class="`md34-button-group--${variant}`"
    role="group"
    :aria-label="ariaLabel"
  >
    <button
      v-for="item in items"
      :key="item.key"
      type="button"
      class="md34-button-group__item md34-state-layer md34-focus-ring"
      :class="{ 'md34-button-group__item--active': isSelected(item.key) }"
      :disabled="item.disabled"
      :aria-pressed="isSelected(item.key)"
      @click="onSelect(item)"
    >
      <slot name="item" :item="item" :selected="isSelected(item.key)">
        <span>{{ item.label }}</span>
      </slot>
    </button>
  </div>
</template>

<script setup lang="ts">
import type { MdButtonGroupVariant, MdTabItem } from '../types'

const props = withDefaults(
  defineProps<{
    modelValue: string | string[]
    items: MdTabItem[]
    variant?: MdButtonGroupVariant
    multiSelect?: boolean
    ariaLabel?: string
  }>(),
  {
    variant: 'connected',
    multiSelect: false,
    ariaLabel: 'Button group'
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string | string[]]
  change: [value: string | string[], item: MdTabItem]
}>()

function isSelected(key: string): boolean {
  return Array.isArray(props.modelValue)
    ? props.modelValue.includes(key)
    : props.modelValue === key
}

function onSelect(item: MdTabItem) {
  if (item.disabled) return
  if (props.multiSelect) {
    const current = Array.isArray(props.modelValue)
      ? [...props.modelValue]
      : props.modelValue
        ? [props.modelValue]
        : []
    const idx = current.indexOf(item.key)
    if (idx >= 0) current.splice(idx, 1)
    else current.push(item.key)
    emit('update:modelValue', current)
    emit('change', current, item)
    return
  }
  emit('update:modelValue', item.key)
  emit('change', item.key, item)
}
</script>
