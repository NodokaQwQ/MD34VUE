<template>
  <div ref="rootRef" class="md34-menu-root">
    <button
      ref="triggerRef"
      class="md34-menu-trigger md34-state-layer md34-focus-ring"
      type="button"
      :aria-expanded="open"
      aria-haspopup="menu"
      @click="open = !open"
      @keydown.down.prevent="open = true"
    >
      <slot name="trigger">
        <span>{{ label }}</span>
        <MdIcon name="chevron-down" :size="18" />
      </slot>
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
            <slot name="item" :item="item">
              {{ item.label }}
            </slot>
          </button>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useFloating } from '@/composables/useFloating'
import MdIcon from './MdIcon.vue'
import type { MdMenuItem } from '@/types'

const props = withDefaults(
  defineProps<{
    label?: string
    items: MdMenuItem[]
    placement?: 'start' | 'end'
  }>(),
  {
    label: 'Menu',
    placement: 'start'
  }
)

const emit = defineEmits<{
  select: [item: MdMenuItem]
}>()

const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLElement | null>(null)
const menuRef = ref<HTMLElement | null>(null)
const open = ref(false)

const floatingPlacement = computed(() => (props.placement === 'end' ? 'bottom-end' : 'bottom-start'))

const { floatingStyle } = useFloating({
  open,
  anchorRef: triggerRef,
  floatingRef: menuRef,
  placement: floatingPlacement,
  offset: 8,
  minWidth: 196,
  maxHeight: 320,
  onClose: () => {
    open.value = false
  }
})

function select(item: MdMenuItem) {
  if (item.disabled) return
  emit('select', item)
  open.value = false
}
</script>
