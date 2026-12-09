<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useId, watch } from 'vue'

export interface TooltipProps {
  /** Tooltip text. Keep it short; tooltips can't hold interactive content. */
  text: string
  /** Side of the trigger to show on. */
  placement?: 'top' | 'bottom'
  /** Delay before showing on hover, in ms. Focus shows it immediately. */
  delay?: number
}

/*
 * WCAG 1.4.13 (content on hover or focus):
 *  - dismissible: Escape hides it without moving focus,
 *  - hoverable: the tooltip lives inside the wrapper, so moving the pointer onto it keeps it open,
 *  - persistent: it stays until hover/focus ends or it's dismissed.
 */
const props = withDefaults(defineProps<TooltipProps>(), { placement: 'top', delay: 300 })

const autoId = useId()
const tooltipId = `vck-tooltip-${autoId}`
const visible = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

const triggerProps = computed(() => ({ 'aria-describedby': tooltipId }))

function show(immediate = false) {
  clearTimeout(timer)
  if (immediate || props.delay <= 0) visible.value = true
  else timer = setTimeout(() => (visible.value = true), props.delay)
}
function hide() {
  clearTimeout(timer)
  visible.value = false
}
function onDocumentKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') hide()
}

watch(visible, (v) => {
  if (v) document.addEventListener('keydown', onDocumentKeydown)
  else document.removeEventListener('keydown', onDocumentKeydown)
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  document.removeEventListener('keydown', onDocumentKeydown)
})
</script>

<template>
  <span
    class="vck-tooltip"
    @mouseenter="show()"
    @mouseleave="hide"
    @focusin="show(true)"
    @focusout="hide"
  >
    <slot :trigger-props="triggerProps" />
    <span
      :id="tooltipId"
      role="tooltip"
      class="vck-tooltip__bubble"
      :class="[`vck-tooltip__bubble--${placement}`, { 'vck-tooltip__bubble--visible': visible }]"
    >
      {{ text }}
    </span>
  </span>
</template>

<style>
.vck-tooltip {
  position: relative;
  display: inline-flex;
}
.vck-tooltip__bubble {
  position: absolute;
  z-index: var(--vck-z-tooltip);
  left: 50%;
  width: max-content;
  max-width: 16rem;
  padding: var(--vck-space-1) var(--vck-space-2);
  border-radius: var(--vck-radius-sm);
  background: var(--vck-color-tooltip-bg);
  color: var(--vck-color-tooltip-text);
  font-family: var(--vck-font-family);
  font-size: var(--vck-font-size-sm);
  line-height: var(--vck-line-height-tight);
  pointer-events: auto;
  /* Hidden visually but still in the accessibility tree for aria-describedby. */
  opacity: 0;
  visibility: hidden;
  transform: translate(-50%, 4px);
  transition:
    opacity var(--vck-duration-fast) var(--vck-easing),
    transform var(--vck-duration-fast) var(--vck-easing),
    visibility var(--vck-duration-fast);
}
.vck-tooltip__bubble--top {
  bottom: calc(100% + var(--vck-space-2));
}
.vck-tooltip__bubble--bottom {
  top: calc(100% + var(--vck-space-2));
  transform: translate(-50%, -4px);
}
/* Invisible bridge so the pointer can travel from trigger to bubble. */
.vck-tooltip__bubble::before {
  content: '';
  position: absolute;
  inset-inline: 0;
  height: var(--vck-space-2);
}
.vck-tooltip__bubble--top::before { top: 100%; }
.vck-tooltip__bubble--bottom::before { bottom: 100%; }
.vck-tooltip__bubble--visible {
  opacity: 1;
  visibility: visible;
  transform: translate(-50%, 0);
}
</style>
