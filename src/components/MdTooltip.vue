<template>
  <span
    ref="rootRef"
    class="md34-tooltip-root"
    @mouseenter="show"
    @mouseleave="hide"
    @focusin="show"
    @focusout="hide"
  >
    <span :aria-describedby="open ? tooltipId : undefined">
      <slot />
    </span>
    <Teleport to="body">
      <span
        v-if="open"
        :id="tooltipId"
        class="md34-tooltip"
        :class="[`md34-tooltip--${placement}`, rich ? 'md34-tooltip--rich' : '']"
        role="tooltip"
        :style="tooltipStyle"
      >
        <slot name="content">{{ text }}</slot>
      </span>
    </Teleport>
  </span>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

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
const tooltipStyle = ref<Record<string, string>>({})
const tooltipId = `md34-tooltip-${Math.random().toString(36).slice(2, 10)}`

function show() {
  open.value = true
  updatePosition()
}

function hide() {
  open.value = false
}

function updatePosition() {
  nextTick(() => {
    if (!open.value || !rootRef.value) return
    const rect = rootRef.value.getBoundingClientRect()
    const offset = 8

    if (props.placement === 'bottom') {
      tooltipStyle.value = {
        left: `${Math.round(rect.left + rect.width / 2)}px`,
        top: `${Math.round(rect.bottom + offset)}px`,
        transform: 'translateX(-50%)'
      }
      return
    }
    if (props.placement === 'left') {
      tooltipStyle.value = {
        left: `${Math.round(rect.left - offset)}px`,
        top: `${Math.round(rect.top + rect.height / 2)}px`,
        transform: 'translate(-100%, -50%)'
      }
      return
    }
    if (props.placement === 'right') {
      tooltipStyle.value = {
        left: `${Math.round(rect.right + offset)}px`,
        top: `${Math.round(rect.top + rect.height / 2)}px`,
        transform: 'translateY(-50%)'
      }
      return
    }
    tooltipStyle.value = {
      left: `${Math.round(rect.left + rect.width / 2)}px`,
      top: `${Math.round(rect.top - offset)}px`,
      transform: 'translate(-50%, -100%)'
    }
  })
}

onMounted(() => {
  window.addEventListener('resize', updatePosition)
  window.addEventListener('scroll', updatePosition, true)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updatePosition)
  window.removeEventListener('scroll', updatePosition, true)
})
</script>
