<template>
  <span
    ref="rootRef"
    class="md34-tooltip-root"
    @mouseenter="open = true"
    @mouseleave="open = false"
    @focusin="open = true"
    @focusout="open = false"
  >
    <span :aria-describedby="open ? tooltipId : undefined">
      <slot />
    </span>
    <Teleport to="body">
      <span
        v-if="open"
        :id="tooltipId"
        ref="tooltipRef"
        class="md34-tooltip"
        :class="rich ? 'md34-tooltip--rich' : ''"
        role="tooltip"
        :style="floatingStyle"
      >
        <slot name="content">{{ text }}</slot>
      </span>
    </Teleport>
  </span>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useFloating } from '@/composables/useFloating'

const props = withDefaults(
  defineProps<{
    text?: string
    placement?: 'top' | 'bottom' | 'left' | 'right'
    rich?: boolean
  }>(),
  {
    placement: 'top',
    rich: false
  }
)

const open = ref(false)
const rootRef = ref<HTMLElement | null>(null)
const tooltipRef = ref<HTMLElement | null>(null)
const tooltipId = `md34-tooltip-${Math.random().toString(36).slice(2, 10)}`

const floatingPlacement = computed(() => props.placement)

const { floatingStyle } = useFloating({
  open,
  anchorRef: rootRef,
  floatingRef: tooltipRef,
  placement: floatingPlacement,
  offset: 8
})
</script>
