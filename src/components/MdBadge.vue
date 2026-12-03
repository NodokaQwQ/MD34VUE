<template>
  <span
    class="md34-badge"
    :class="[`md34-badge--${mode}`, `md34-badge--${variant}`]"
    :aria-hidden="mode === 'dot' ? 'true' : undefined"
  >
    <slot v-if="mode !== 'dot'" name="leading" />
    <slot v-if="mode !== 'dot'" />
  </span>
</template>

<script setup lang="ts">
import type { MdBadgeMode, MdBadgeVariant } from '@/types'

withDefaults(
  defineProps<{
    mode?: MdBadgeMode
    variant?: MdBadgeVariant
  }>(),
  {
    mode: 'tag',
    variant: 'neutral'
  }
)
</script>
