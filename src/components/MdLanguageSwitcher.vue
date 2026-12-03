<template>
  <div ref="rootRef" class="md34-language-switcher">
    <button
      ref="triggerRef"
      class="md34-language-switcher__trigger md34-state-layer md34-focus-ring"
      type="button"
      :disabled="disabled || switching"
      :aria-label="ariaLabel"
      :aria-expanded="open"
      aria-haspopup="menu"
      @click="toggle"
      @keydown.down.prevent="openMenu"
      @keydown.enter.prevent="toggle"
      @keydown.space.prevent="toggle"
    >
      <span class="md34-language-switcher__icon" aria-hidden="true">
        <slot name="icon" :locale="currentLocale">
          <MdIcon name="translate" :size="18" />
        </slot>
      </span>
      <span v-if="showFlag && currentLocale?.flag" class="md34-language-switcher__flag" aria-hidden="true">
        {{ currentLocale.flag }}
      </span>
      <span class="md34-language-switcher__label">
        {{ currentLocale?.shortLabel ?? currentLocale?.code?.toUpperCase() ?? fallbackLabel }}
      </span>
      <span class="md34-language-switcher__chevron" aria-hidden="true">
        <MdIcon name="chevron-down" :size="18" />
      </span>
    </button>

    <Teleport to="body">
      <Transition name="md34-popover">
        <div
          v-if="open"
          ref="menuRef"
          class="md34-language-switcher__menu"
          role="menu"
          :style="floatingStyle"
        >
          <button
            v-for="locale in locales"
            :key="locale.code"
            class="md34-language-switcher__item md34-state-layer"
            :class="locale.code === modelValue ? 'md34-language-switcher__item--active' : ''"
            type="button"
            role="menuitemradio"
            :aria-checked="locale.code === modelValue"
            :disabled="locale.disabled || disabled || switching"
            @click="selectLocale(locale)"
          >
            <span v-if="showFlag && locale.flag" class="md34-language-switcher__item-flag" aria-hidden="true">
              {{ locale.flag }}
            </span>
            <span class="md34-language-switcher__item-label">
              <span>{{ locale.label }}</span>
              <span v-if="locale.shortLabel" class="md34-language-switcher__item-code">
                {{ locale.shortLabel }}
              </span>
            </span>
            <span v-if="locale.code === modelValue" class="md34-language-switcher__check" aria-hidden="true">
              <slot name="checkIcon">
                <MdIcon name="check" :size="18" />
              </slot>
            </span>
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
import type { MdLocaleOption } from '@/types'

const props = withDefaults(
  defineProps<{
    modelValue: string
    locales: MdLocaleOption[]
    ariaLabel?: string
    fallbackLabel?: string
    showFlag?: boolean
    disabled?: boolean
    switching?: boolean
  }>(),
  {
    ariaLabel: 'Switch language',
    fallbackLabel: 'Lang',
    showFlag: false,
    disabled: false,
    switching: false
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string, locale: MdLocaleOption]
}>()

const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLElement | null>(null)
const menuRef = ref<HTMLElement | null>(null)
const open = ref(false)

const currentLocale = computed(() => props.locales.find((locale) => locale.code === props.modelValue) ?? null)

const { floatingStyle } = useFloating({
  open,
  anchorRef: triggerRef,
  floatingRef: menuRef,
  placement: 'bottom-end',
  offset: 8,
  minWidth: 184,
  maxHeight: 320,
  onClose: () => {
    open.value = false
  }
})

function toggle() {
  if (props.disabled || props.switching) return
  open.value = !open.value
}

function openMenu() {
  if (props.disabled || props.switching) return
  open.value = true
}

function selectLocale(locale: MdLocaleOption) {
  if (locale.disabled || props.disabled || props.switching) return
  emit('update:modelValue', locale.code)
  emit('change', locale.code, locale)
  open.value = false
}
</script>
