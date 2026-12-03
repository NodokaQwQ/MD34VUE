<template>
  <Teleport to="body">
    <Transition name="md34-snackbar">
      <div
        v-if="modelValue"
        class="md34-snackbar"
        :class="[`md34-snackbar--${placement}`]"
        role="status"
        aria-live="polite"
      >
        <div class="md34-snackbar__message">
          <slot>{{ message }}</slot>
        </div>
        <button
          v-if="actionLabel"
          class="md34-snackbar__action md34-state-layer md34-focus-ring md34-touch-target"
          type="button"
          @click="emit('action')"
        >
          {{ actionLabel }}
        </button>
        <button
          v-if="closable"
          class="md34-snackbar__close md34-state-layer md34-focus-ring md34-touch-target"
          type="button"
          :aria-label="closeLabel"
          @click="emit('update:modelValue', false)"
        >
          <MdIcon name="close" :size="18" />
        </button>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'
import MdIcon from './MdIcon.vue'

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    message?: string
    actionLabel?: string
    closeLabel?: string
    closable?: boolean
    timeout?: number
    placement?: 'start' | 'center' | 'end'
  }>(),
  {
    closeLabel: 'Close',
    closable: false,
    timeout: 0,
    placement: 'center'
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  action: []
}>()

let timer: number | undefined

watch(
  () => props.modelValue,
  (open) => {
    window.clearTimeout(timer)
    if (open && props.timeout > 0) {
      timer = window.setTimeout(() => emit('update:modelValue', false), props.timeout)
    }
  }
)

onBeforeUnmount(() => window.clearTimeout(timer))
</script>
