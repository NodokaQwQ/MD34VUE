<template>
  <section class="md34-chart-card">
    <header v-if="title || subtitle || $slots.header || $slots.readout" class="md34-chart-card__header">
      <slot name="header">
        <div>
          <h3 v-if="title" class="md34-chart-card__title">{{ title }}</h3>
          <p v-if="subtitle" class="md34-chart-card__subtitle">{{ subtitle }}</p>
        </div>
      </slot>
      <div v-if="$slots.readout" class="md34-chart-card__readout">
        <slot name="readout" />
      </div>
    </header>

    <slot />

    <div v-if="$slots.legend" class="md34-chart-legend">
      <slot name="legend" />
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title?: string
  subtitle?: string
}>()
</script>
