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
        <svg v-if="indeterminate" class="md34-icon md34-icon--18 md34-checkbox__mark" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 12h12" />
        </svg>
        <svg v-else-if="modelValue" class="md34-icon md34-icon--18 md34-checkbox__mark" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </span>
    </span>
    <span v-if="label || $slots.default" class="md34-choice__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<script setup lang="ts">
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
