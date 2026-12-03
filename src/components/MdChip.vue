<template>
  <component
    :is="tag"
    class="md34-chip md34-state-layer md34-focus-ring"
    :class="[
      `md34-chip--${kind}`,
      selected ? 'md34-chip--selected' : '',
      elevated ? 'md34-chip--elevated' : '',
      disabled ? 'md34-chip--disabled' : '',
      $slots.leading || selected ? 'md34-chip--has-leading' : '',
      removable ? 'md34-chip--removable' : ''
    ]"
    :type="tag === 'button' ? 'button' : undefined"
    :role="tag === 'div' ? 'button' : undefined"
    :tabindex="tag === 'div' ? (disabled ? -1 : 0) : undefined"
    :href="href"
    :disabled="tag === 'button' ? disabled : undefined"
    :aria-disabled="tag !== 'button' && disabled ? 'true' : undefined"
    :aria-pressed="kind === 'filter' ? selected : undefined"
    @click="onClick"
    @keydown.enter="tag === 'div' && onClick($event)"
    @keydown.space.prevent="tag === 'div' && onClick($event)"
  >
    <span v-if="$slots.leading || selected" class="md34-chip__leading" aria-hidden="true">
      <slot name="leading">
        <svg v-if="selected" class="md34-icon md34-icon--18" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 13l4 4L19 7" />
        </svg>
      </slot>
    </span>
    <span class="md34-chip__label">
      <slot>{{ label }}</slot>
    </span>
    <button
      v-if="removable"
      class="md34-chip__remove md34-state-layer md34-focus-ring"
      type="button"
      :disabled="disabled"
      :aria-label="removeLabel"
      @click.stop="emit('remove')"
    >
      <svg class="md34-icon md34-icon--18" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    </button>
    <span v-else-if="$slots.trailing" class="md34-chip__trailing" aria-hidden="true">
      <slot name="trailing" />
    </span>
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { MdChipKind } from '@/types'

const props = withDefaults(
  defineProps<{
    label?: string
    kind?: MdChipKind
    selected?: boolean
    elevated?: boolean
    disabled?: boolean
    removable?: boolean
    removeLabel?: string
    href?: string
  }>(),
  {
    kind: 'assist',
    selected: false,
    elevated: false,
    disabled: false,
    removable: false,
    removeLabel: 'Remove'
  }
)

const emit = defineEmits<{
  click: [event: Event]
  remove: []
  'update:selected': [value: boolean]
}>()

const tag = computed(() => {
  if (props.href) return 'a'
  if (props.removable) return 'div'
  return 'button'
})

function onClick(event: Event) {
  if (props.disabled) {
    event.preventDefault()
    return
  }
  if (props.kind === 'filter') emit('update:selected', !props.selected)
  emit('click', event)
}
</script>
