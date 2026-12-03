import { nextTick, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'

export type FloatingPlacement = 'bottom-start' | 'bottom-end' | 'top' | 'bottom' | 'left' | 'right'

export interface UseFloatingOptions {
  open: Ref<boolean>
  anchorRef: Ref<HTMLElement | null>
  floatingRef: Ref<HTMLElement | null>
  placement?: Ref<FloatingPlacement> | FloatingPlacement
  offset?: number
  viewportGap?: number
  matchWidth?: boolean
  minWidth?: number
  maxHeight?: number
  onClose?: () => void
}

export function useFloating(options: UseFloatingOptions) {
  const {
    open,
    anchorRef,
    floatingRef,
    offset = 8,
    viewportGap = 8,
    matchWidth = false,
    minWidth = 0,
    maxHeight = 320,
    onClose
  } = options

  const floatingStyle = ref<Record<string, string>>({})

  function resolvePlacement(): FloatingPlacement {
    if (!options.placement) return 'bottom-start'
    return typeof options.placement === 'string' ? options.placement : options.placement.value
  }

  function updatePosition() {
    if (!open.value || !anchorRef.value) return
    nextTick(() => {
      const anchor = anchorRef.value
      const floating = floatingRef.value
      if (!open.value || !anchor) return

      const rect = anchor.getBoundingClientRect()
      const vw = window.innerWidth
      const vh = window.innerHeight
      const placement = resolvePlacement()

      if (placement === 'top' || placement === 'bottom' || placement === 'left' || placement === 'right') {
        const fw = floating?.offsetWidth ?? 160
        const fh = floating?.offsetHeight ?? 32

        let left = rect.left + rect.width / 2 - fw / 2
        let top = rect.top - fh - offset

        if (placement === 'bottom') {
          top = rect.bottom + offset
        } else if (placement === 'left') {
          left = rect.left - fw - offset
          top = rect.top + rect.height / 2 - fh / 2
        } else if (placement === 'right') {
          left = rect.right + offset
          top = rect.top + rect.height / 2 - fh / 2
        }

        // Flip if clipped vertically
        if (placement === 'top' && top < viewportGap && rect.bottom + offset + fh <= vh - viewportGap) {
          top = rect.bottom + offset
        } else if (placement === 'bottom' && top + fh > vh - viewportGap && rect.top - offset - fh >= viewportGap) {
          top = rect.top - fh - offset
        }

        left = Math.min(Math.max(viewportGap, left), Math.max(viewportGap, vw - fw - viewportGap))
        top = Math.min(Math.max(viewportGap, top), Math.max(viewportGap, vh - fh - viewportGap))

        floatingStyle.value = {
          left: `${Math.round(left)}px`,
          top: `${Math.round(top)}px`
        }
        return
      }

      const desiredWidth = matchWidth
        ? Math.max(rect.width, minWidth)
        : Math.max(floating?.offsetWidth ?? minWidth, minWidth)
      const clampedWidth = Math.min(desiredWidth, vw - viewportGap * 2)
      const contentHeight = Math.min(floating?.scrollHeight ?? 240, maxHeight)

      const spaceBelow = vh - rect.bottom - viewportGap - offset
      const spaceAbove = rect.top - viewportGap - offset
      const openUp = spaceBelow < Math.min(contentHeight, 160) && spaceAbove > spaceBelow

      const availableHeight = Math.max(96, Math.min(maxHeight, Math.floor(openUp ? spaceAbove : spaceBelow)))
      const renderedHeight = Math.min(contentHeight, availableHeight)

      const rawLeft = placement === 'bottom-end' ? rect.right - clampedWidth : rect.left
      const left = Math.min(Math.max(viewportGap, rawLeft), Math.max(viewportGap, vw - clampedWidth - viewportGap))
      const top = openUp
        ? Math.max(viewportGap, rect.top - renderedHeight - offset)
        : Math.min(vh - viewportGap - renderedHeight, rect.bottom + offset)

      const style: Record<string, string> = {
        left: `${Math.round(left)}px`,
        top: `${Math.round(Math.max(viewportGap, top))}px`,
        maxWidth: `calc(100vw - ${viewportGap * 2}px)`,
        maxHeight: `${Math.round(availableHeight)}px`,
        transformOrigin: `${openUp ? 'bottom' : 'top'} ${placement === 'bottom-end' ? 'right' : 'left'}`
      }

      if (matchWidth) {
        style.width = `${Math.round(clampedWidth)}px`
      } else if (minWidth > 0) {
        style.minWidth = `${Math.round(Math.min(minWidth, vw - viewportGap * 2))}px`
      }

      floatingStyle.value = style
    })
  }

  function onDocumentMouseDown(event: MouseEvent) {
    if (!open.value || !onClose) return
    const target = event.target as Node
    if (!anchorRef.value?.contains(target) && !floatingRef.value?.contains(target)) {
      onClose()
    }
  }

  function onDocumentKeyDown(event: KeyboardEvent) {
    if (!open.value || !onClose) return
    if (event.key === 'Escape') {
      event.stopPropagation()
      onClose()
    }
  }

  watch(open, (isOpen) => {
    if (isOpen) updatePosition()
  })

  onMounted(() => {
    document.addEventListener('mousedown', onDocumentMouseDown)
    document.addEventListener('keydown', onDocumentKeyDown)
    window.addEventListener('resize', updatePosition)
    window.addEventListener('scroll', updatePosition, true)
  })

  onBeforeUnmount(() => {
    document.removeEventListener('mousedown', onDocumentMouseDown)
    document.removeEventListener('keydown', onDocumentKeyDown)
    window.removeEventListener('resize', updatePosition)
    window.removeEventListener('scroll', updatePosition, true)
  })

  return {
    floatingStyle,
    updatePosition
  }
}
