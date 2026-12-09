<script setup lang="ts">
import { computed } from 'vue'

export interface ButtonProps {
  /** Visual style. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  /** Control height and padding. */
  size?: 'sm' | 'md' | 'lg'
  /** Native button type. Defaults to `button` so it never submits a form by accident. */
  type?: 'button' | 'submit' | 'reset'
  /** Disables the button. */
  disabled?: boolean
  /** Shows a busy state. The button stays focusable but ignores clicks. */
  loading?: boolean
  /** Stretches the button to the width of its container. */
  block?: boolean
}

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false,
  block: false,
})

const emit = defineEmits<{ click: [event: MouseEvent] }>()

const classes = computed(() => [
  'vck-button',
  `vck-button--${props.variant}`,
  `vck-button--${props.size}`,
  { 'vck-button--block': props.block, 'vck-button--loading': props.loading },
])

function onClick(event: MouseEvent) {
  if (props.loading || props.disabled) {
    event.preventDefault()
    return
  }
  emit('click', event)
}
</script>

<template>
  <button
    :class="classes"
    :type="type"
    :disabled="disabled"
    :aria-disabled="loading || undefined"
    :aria-busy="loading || undefined"
    @click="onClick"
  >
    <span v-if="loading" class="vck-button__spinner" aria-hidden="true" />
    <span class="vck-button__label"><slot /></span>
  </button>
</template>

<style>
.vck-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--vck-space-2);
  min-height: var(--vck-control-height-md);
  padding: 0 var(--vck-space-4);
  border: 1px solid transparent;
  border-radius: var(--vck-radius-md);
  font-family: var(--vck-font-family);
  font-size: var(--vck-font-size-md);
  font-weight: var(--vck-font-weight-medium);
  line-height: var(--vck-line-height-tight);
  cursor: pointer;
  transition:
    background-color var(--vck-duration-fast) var(--vck-easing),
    border-color var(--vck-duration-fast) var(--vck-easing),
    color var(--vck-duration-fast) var(--vck-easing);
}
.vck-button:focus-visible {
  outline: var(--vck-focus-ring);
  outline-offset: var(--vck-focus-offset);
}
.vck-button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}
.vck-button--loading {
  cursor: progress;
}
.vck-button--block {
  display: flex;
  width: 100%;
}
.vck-button--sm {
  min-height: var(--vck-control-height-sm);
  padding: 0 var(--vck-space-3);
  font-size: var(--vck-font-size-sm);
}
.vck-button--lg {
  min-height: var(--vck-control-height-lg);
  padding: 0 var(--vck-space-5);
  font-size: var(--vck-font-size-lg);
}
.vck-button--primary {
  background: var(--vck-color-primary);
  color: var(--vck-color-on-primary);
}
.vck-button--primary:hover:not(:disabled) {
  background: var(--vck-color-primary-hover);
}
.vck-button--secondary {
  background: var(--vck-color-surface-raised);
  color: var(--vck-color-text);
  border-color: var(--vck-color-border);
}
.vck-button--secondary:hover:not(:disabled) {
  background: var(--vck-color-surface);
}
.vck-button--ghost {
  background: transparent;
  color: var(--vck-color-primary);
}
.vck-button--ghost:hover:not(:disabled) {
  background: var(--vck-color-primary-subtle);
}
.vck-button--danger {
  background: var(--vck-color-danger);
  color: var(--vck-color-on-danger);
}
.vck-button--danger:hover:not(:disabled) {
  background: var(--vck-color-danger-hover);
}
.vck-button__spinner {
  width: 1em;
  height: 1em;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: vck-spin 0.8s linear infinite;
}
@keyframes vck-spin {
  to {
    transform: rotate(360deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  .vck-button__spinner {
    animation-duration: 2.4s !important;
  }
}
</style>
