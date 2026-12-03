<template>
  <div ref="rootRef" class="md34-menu-root">
    <button
      class="md34-menu-trigger md34-state-layer md34-focus-ring"
      type="button"
      :aria-expanded="open"
      aria-haspopup="menu"
      @click="toggle"
      @keydown.down.prevent="openMenu"
      @keydown.esc="closeMenu"
    >
      <slot name="trigger">
        <span>{{ label }}</span>
        <svg class="md34-icon md34-icon--18" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 10l5 5 5-5" />
        </svg>
      </slot>
    </button>

    <Teleport to="body">
      <div
        v-if="open"
        ref="menuRef"
        class="md34-menu"
        :class="`md34-menu--${placement}`"
        role="menu"
        :style="menuStyle"
        @keydown.esc="closeMenu"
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
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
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
const menuRef = ref<HTMLElement | null>(null)
const open = ref(false)
const menuStyle = ref<Record<string, string>>({})

function toggle() {
  if (open.value) closeMenu()
  else openMenu()
}

function openMenu() {
  open.value = true
  updateMenuPosition()
}

function closeMenu() {
  open.value = false
}

function select(item: MdMenuItem) {
  if (item.disabled) return
  emit('select', item)
  closeMenu()
}

function updateMenuPosition() {
  nextTick(() => {
    if (!open.value || !rootRef.value) return
    const rect = rootRef.value.getBoundingClientRect()
    const gap = 8
    const menuWidth = Math.max(196, menuRef.value?.offsetWidth ?? 196)
    const menuHeight = Math.min(menuRef.value?.scrollHeight ?? props.items.length * 48 + 16, 320)
    const spaceBelow = window.innerHeight - rect.bottom - gap
    const spaceAbove = rect.top - gap
    const openUp = spaceBelow < Math.min(menuHeight, 160) && spaceAbove > spaceBelow
    const rawLeft = props.placement === 'end' ? rect.right - menuWidth : rect.left
    const left = Math.min(Math.max(gap, rawLeft), Math.max(gap, window.innerWidth - menuWidth - gap))
    const maxHeight = Math.max(96, Math.min(320, Math.floor((openUp ? spaceAbove : spaceBelow) - 4)))
    const top = openUp
      ? Math.max(gap, rect.top - Math.min(menuHeight, maxHeight) - 4)
      : Math.min(window.innerHeight - gap, rect.bottom + 4)

    menuStyle.value = {
      left: `${Math.round(left)}px`,
      top: `${Math.round(top)}px`,
      maxHeight: `${Math.round(maxHeight)}px`,
      transformOrigin: `${openUp ? 'bottom' : 'top'} ${props.placement === 'end' ? 'right' : 'left'}`
    }
  })
}

function onDocumentClick(event: MouseEvent) {
  const target = event.target as Node
  if (!rootRef.value?.contains(target) && !menuRef.value?.contains(target)) {
    closeMenu()
  }
}

onMounted(() => {
  document.addEventListener('mousedown', onDocumentClick)
  window.addEventListener('resize', updateMenuPosition)
  window.addEventListener('scroll', updateMenuPosition, true)
})

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', onDocumentClick)
  window.removeEventListener('resize', updateMenuPosition)
  window.removeEventListener('scroll', updateMenuPosition, true)
})
</script>
