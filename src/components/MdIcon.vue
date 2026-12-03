<template>
  <svg
    class="md34-icon"
    :class="[sizeClass, filled ? 'md34-icon--filled' : '']"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <template v-if="name === 'menu'">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </template>
    <template v-else-if="name === 'close'">
      <path d="M6 6l12 12M18 6L6 18" />
    </template>
    <template v-else-if="name === 'check'">
      <path d="M5 13l4 4L19 7" />
    </template>
    <template v-else-if="name === 'minus'">
      <path d="M6 12h12" />
    </template>
    <template v-else-if="name === 'chevron-down'">
      <path d="M7 10l5 5 5-5" />
    </template>
    <template v-else-if="name === 'chevron-left'">
      <path d="M15 6l-6 6 6 6" />
    </template>
    <template v-else-if="name === 'chevron-right'">
      <path d="M9 6l6 6-6 6" />
    </template>
    <template v-else-if="name === 'search'">
      <circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" />
    </template>
    <template v-else-if="name === 'calendar'">
      <rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" />
    </template>
    <template v-else-if="name === 'translate'">
      <path d="M5 8h10M10 5v3c0 4-2 7-5 9" /><path d="M7 12c1.5 2 3.5 3.5 5 4.5M14 19l3-8 3 8M15 16h4" />
    </template>
    <template v-else-if="name === 'arrow-up'">
      <path d="M12 19V5M6 11l6-6 6 6" />
    </template>
    <template v-else-if="name === 'arrow-down'">
      <path d="M12 5v14M6 13l6 6 6-6" />
    </template>
    <template v-else-if="name === 'unfold'">
      <path d="M8 9l4-4 4 4M8 15l4 4 4-4" />
    </template>
    <template v-else-if="name === 'dashboard'">
      <rect x="3" y="3" width="8" height="10" rx="2" /><rect x="13" y="3" width="8" height="6" rx="2" />
      <rect x="13" y="11" width="8" height="10" rx="2" /><rect x="3" y="15" width="8" height="6" rx="2" />
    </template>
    <template v-else-if="name === 'bolt'">
      <polygon points="13 3 5 13 11 13 10 21 19 11 13 11" />
    </template>
    <template v-else-if="name === 'layers'">
      <rect x="3" y="4" width="18" height="6" rx="1.5" /><rect x="3" y="14" width="18" height="6" rx="1.5" />
    </template>
    <template v-else-if="name === 'form'">
      <rect x="3" y="5" width="18" height="14" rx="2" /><path d="M7 10h10M7 14h6" />
    </template>
    <template v-else-if="name === 'chart'">
      <path d="M3 17l5-5 4 4 7-8" /><path d="M15 8h4v4" />
    </template>
    <template v-else-if="name === 'table'">
      <rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M9 10v10" />
    </template>
    <template v-else-if="name === 'home'">
      <path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z" />
    </template>
    <template v-else-if="name === 'notifications'">
      <path d="M6 16h12l-1.5-2.5V10a4.5 4.5 0 0 0-9 0v3.5z" /><path d="M10 19a2 2 0 0 0 4 0" />
    </template>
    <template v-else-if="name === 'contrast'">
      <circle cx="12" cy="12" r="8" /><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" stroke="none" />
    </template>
    <template v-else-if="name === 'settings'">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v2.5M12 18.5V21M4.2 7.5l2.2 1.2M17.6 15.3l2.2 1.2M4.2 16.5l2.2-1.2M17.6 8.7l2.2-1.2" />
    </template>
    <template v-else-if="name === 'play'">
      <polygon points="7 5 19 12 7 19" />
    </template>
    <template v-else-if="name === 'refresh'">
      <path d="M20 11a8 8 0 1 0-2.3 5.7" /><path d="M20 5v6h-6" />
    </template>
    <template v-else-if="name === 'star'">
      <polygon points="12 3 14.9 8.8 21.3 9.7 16.6 14.2 17.7 20.6 12 17.5 6.3 20.6 7.4 14.2 2.7 9.7 9.1 8.8" />
    </template>
    <template v-else-if="name === 'add'">
      <path d="M12 5v14M5 12h14" />
    </template>
    <template v-else-if="name === 'inbox'">
      <path d="M4 13h4l2 3h4l2-3h4v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      <path d="M4 13l2.5-8h11L20 13" />
    </template>
    <template v-else-if="name === 'mail'">
      <rect x="3" y="5" width="18" height="14" rx="2" /><path d="M4 7l8 6 8-6" />
    </template>
    <template v-else-if="name === 'key'">
      <circle cx="8" cy="12" r="3.5" /><path d="M11.5 12H21M18 12v3M15 12v2" fill="none" stroke="currentColor" />
    </template>
    <template v-else-if="name === 'bar-chart'">
      <rect x="4" y="12" width="3.5" height="8" rx="1" />
      <rect x="10.2" y="6" width="3.5" height="14" rx="1" />
      <rect x="16.5" y="9" width="3.5" height="11" rx="1" />
    </template>
    <template v-else-if="name === 'token'">
      <polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5" />
    </template>
    <template v-else-if="name === 'schedule'">
      <circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" />
    </template>
    <slot v-else />
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { MdIconName } from '@/types'

const props = withDefaults(
  defineProps<{
    name?: MdIconName
    size?: 18 | 20 | 24 | 48
    filled?: boolean
  }>(),
  {
    size: 20,
    filled: false
  }
)

const sizeClass = computed(() => (props.size === 20 ? '' : `md34-icon--${props.size}`))
</script>
