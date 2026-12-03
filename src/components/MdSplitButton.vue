<template>
  <div
    ref="rootRef"
    class="md34-split-button"
    :class="[
      `md34-split-button--${variant}`,
      size !== 'md' ? `md34-split-button--${size}` : '',
      open ? 'md34-split-button--open' : ''
    ]"
  >
    <button
      class="md34-split-button__leading md34-state-layer md34-focus-ring"
      type="button"
      :disabled="disabled"
      @click="emit('click', $event)"
    >
      <slot name="leading" />
      <span><slot>{{ label }}</slot></span>
    </button>

    <button
      ref="trailingRef"
      class="md34-split-button__trailing md34-state-layer md34-focus-ring"
      type="button"
      :disabled="disabled"
      :aria-label="menuLabel"
      :aria-expanded="open"
      aria-haspopup="menu"
      @click="open = !open"
      @keydown.down.prevent="open = true"
    >
      <MdIcon name="chevron-down" :size="18" class="md34-split-button__chevron" />
    </button>

    <Teleport to="body">
      <Transition name="md34-popover">
        <div
          v-if="open"
          ref="menuRef"
          class="md34-menu"
          role="menu"
          :style="floatingStyle"
        >
          <button
            v-for="item in items"
            :key="item.key"
            class="md34-menu__item md34-state-layer"
            :class="item.danger ? 'md34-menu__item--danger' : ''"
            type="button"
            role="menuitem"
            :disabled="item.disabled"
            @click="select(item)"
          >
            <slot name="item" :item="item">{{ item.label }}</slot>
          </button>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useFloating } from '@/composables/useFloating'
import MdIcon from './MdIcon.vue'
import type { MdMenuItem, MdSize } from '@/types'

const props = withDefaults(
  defineProps<{
    label?: string
    items: MdMenuItem[]
    variant?: 'filled' | 'tonal' | 'outlined' | 'elevated'
    size?: MdSize
    disabled?: boolean
    menuLabel?: string
  }>(),
  {
    label: 'Action',
    variant: 'filled',
    size: 'md',
    disabled: false,
    menuLabel: 'More options'
  }
)

const emit = defineEmits<{
  click: [event: MouseEvent]
  select: [item: MdMenuItem]
}>()

const rootRef = ref<HTMLElement | null>(null)
const trailingRef = ref<HTMLElement | null>(null)
const menuRef = ref<HTMLElement | null>(null)
const open = ref(false)

const { floatingStyle } = useFloating({
  open,
  anchorRef: rootRef,
  floatingRef: menuRef,
  placement: 'bottom-end',
  offset: 8,
  minWidth: 196,
  maxHeight: 320,
  onClose: () => {
    open.value = false
  }
})

function select(item: MdMenuItem) {
  if (item.disabled || props.disabled) return
  emit('select', item)
  open.value = false
}
</script>
