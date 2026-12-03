<template>
  <label class="md34-choice" :class="disabled ? 'md34-choice--disabled' : ''">
    <span class="md34-checkbox md34-state-layer">
      <input
        class="md34-sr-only"
        type="checkbox"
        :checked="modelValue"
        :indeterminate="indeterminate"
        :disabled="disabled"
        :aria-label="ariaLabel || label"
        @change="emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
      />
      <span
        class="md34-checkbox__box"
        :class="{
          'md34-checkbox__box--checked': modelValue && !indeterminate,
          'md34-checkbox__box--indeterminate': indeterminate
        }"
        aria-hidden="true"
      >
        <MdIcon v-if="indeterminate" name="minus" :size="18" class="md34-checkbox__mark" />
        <MdIcon v-else-if="modelValue" name="check" :size="18" class="md34-checkbox__mark" />
      </span>
    </span>
    <span v-if="label || $slots.default" class="md34-choice__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<script setup lang="ts">
import MdIcon from './MdIcon.vue'

withDefaults(
  defineProps<{
    modelValue: boolean
    indeterminate?: boolean
    label?: string
    ariaLabel?: string
    disabled?: boolean
  }>(),
  {
    indeterminate: false,
    disabled: false
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()
</script>
