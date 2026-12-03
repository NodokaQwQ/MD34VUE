<template>
  <label
    class="md34-slider"
    :class="[`md34-slider--${size}`, disabled ? 'md34-slider--disabled' : '']"
  >
    <span v-if="label || $slots.label" class="md34-slider__label">
      <slot name="label">{{ label }}</slot>
      <span class="md34-slider__value">{{ modelValue }}</span>
    </span>
    <span class="md34-slider__control">
      <span class="md34-slider__track-inactive" aria-hidden="true" />
      <span class="md34-slider__track-active" :style="{ width: activeWidth }" aria-hidden="true" />
      <span class="md34-slider__handle" :style="{ left: `${percentage}%` }" aria-hidden="true" />
      <input
        class="md34-slider__input"
        type="range"
        :min="min"
        :max="max"
        :step="step"
        :value="modelValue"
        :disabled="disabled"
        :aria-label="ariaLabel || label"
        @input="emit('update:modelValue', Number(($event.target as HTMLInputElement).value))"
        @change="emit('change', Number(($event.target as HTMLInputElement).value))"
      />
    </span>
  </label>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { MdSize } from '@/types'

const props = withDefaults(
  defineProps<{
    modelValue: number
    min?: number
    max?: number
    step?: number
    size?: MdSize
    label?: string
    ariaLabel?: string
    disabled?: boolean
  }>(),
  {
    min: 0,
    max: 100,
    step: 1,
    size: 'md',
    disabled: false
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: number]
  change: [value: number]
}>()

const percentage = computed(() => {
  const span = props.max - props.min
  if (span <= 0) return 0
  return Math.min(100, Math.max(0, ((props.modelValue - props.min) / span) * 100))
})

const activeWidth = computed(() => `calc(${percentage.value}% - 6px)`)
</script>
