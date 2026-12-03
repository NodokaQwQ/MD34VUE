<template>
  <component
    :is="tag"
    :class="classes"
    :type="tag === 'button' ? type : undefined"
    :href="tag === 'a' && !isDisabled ? href : undefined"
    :disabled="tag === 'button' ? isDisabled : undefined"
    :aria-disabled="tag !== 'button' && isDisabled ? 'true' : undefined"
    :aria-pressed="toggle ? selected : undefined"
    :tabindex="tag !== 'button' && isDisabled ? -1 : undefined"
  >
    <span v-if="loading" class="md34-button__spinner" aria-hidden="true" />
    <span v-if="$slots.leading" class="md34-button__leading">
      <slot name="leading" />
    </span>
    <span class="md34-button__label">
      <slot />
    </span>
    <span v-if="$slots.trailing" class="md34-button__trailing">
      <slot name="trailing" />
    </span>
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { MdButtonShape, MdButtonTone, MdButtonVariant, MdSize } from '@/types'

const props = withDefaults(
  defineProps<{
    variant?: MdButtonVariant
    size?: MdSize
    shape?: MdButtonShape
    tone?: MdButtonTone
    toggle?: boolean
    selected?: boolean
    type?: 'button' | 'submit' | 'reset'
    href?: string
    disabled?: boolean
    loading?: boolean
    fullWidth?: boolean
  }>(),
  {
    variant: 'filled',
    size: 'md',
    shape: 'round',
    tone: 'default',
    toggle: false,
    selected: false,
    type: 'button',
    disabled: false,
    loading: false,
    fullWidth: false
  }
)

const tag = computed(() => (props.href ? 'a' : 'button'))
const isDisabled = computed(() => props.disabled || props.loading)

const classes = computed(() => [
  'md34-button',
  'md34-state-layer',
  'md34-focus-ring',
  `md34-button--${props.variant}`,
  props.size !== 'md' ? `md34-button--${props.size}` : '',
  props.shape === 'square' ? 'md34-button--square' : '',
  props.tone === 'danger' ? 'md34-button--tone-danger' : '',
  props.toggle && props.selected ? 'md34-button--selected' : '',
  props.fullWidth ? 'md34-button--full-width' : ''
])
</script>
