<template>
  <button
    class="md34-icon-button md34-state-layer md34-focus-ring"
    :class="[
      `md34-icon-button--${variant}`,
      size !== 'md' ? `md34-icon-button--${size}` : '',
      width !== 'default' ? `md34-icon-button--${width}` : '',
      shape === 'square' ? 'md34-icon-button--square' : '',
      toggle && selected ? 'md34-icon-button--selected' : ''
    ]"
    type="button"
    :disabled="disabled"
    :aria-label="ariaLabel"
    :aria-pressed="toggle ? selected : undefined"
    :title="title || ariaLabel"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import type { MdButtonShape, MdIconButtonVariant, MdIconButtonWidth, MdSize } from '@/types'

withDefaults(
  defineProps<{
    ariaLabel: string
    title?: string
    variant?: MdIconButtonVariant
    size?: MdSize
    width?: MdIconButtonWidth
    shape?: MdButtonShape
    toggle?: boolean
    selected?: boolean
    disabled?: boolean
  }>(),
  {
    variant: 'standard',
    size: 'md',
    width: 'default',
    shape: 'round',
    toggle: false,
    selected: false,
    disabled: false
  }
)
</script>
