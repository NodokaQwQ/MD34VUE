<template>
  <div
    class="md34-button-group"
    :class="[`md34-button-group--${variant}`, size !== 'md' ? `md34-button-group--${size}` : '']"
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
        <svg
          v-if="showCheck && isSelected(item.key)"
          class="md34-icon md34-icon--18"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M5 13l4 4L19 7" />
        </svg>
        <span>{{ item.label }}</span>
      </slot>
    </button>
  </div>
</template>

<script setup lang="ts">
import type { MdButtonGroupVariant, MdSize, MdTabItem } from '../types'

const props = withDefaults(
  defineProps<{
    modelValue: string | string[]
    items: MdTabItem[]
    variant?: MdButtonGroupVariant
    size?: MdSize
    multiSelect?: boolean
    showCheck?: boolean
    ariaLabel?: string
  }>(),
  {
    variant: 'connected',
    size: 'md',
    multiSelect: false,
    showCheck: true,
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
