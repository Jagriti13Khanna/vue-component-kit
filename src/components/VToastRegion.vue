<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'
import { useToast, type Toast } from '../composables/useToast'

export interface ToastRegionProps {
  /** Accessible name of the landmark that holds the toasts. */
  label?: string
  /** Screen corner. */
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'
  /** Label for each dismiss button. */
  dismissLabel?: string
}

withDefaults(defineProps<ToastRegionProps>(), {
  label: 'Notifications',
  position: 'bottom-right',
  dismissLabel: 'Dismiss notification',
})

const { toasts, dismiss } = useToast()

// Timers pause while the toast is hovered or focused (WCAG 2.2.1 Timing Adjustable).
const timers = new Map<number, { handle?: ReturnType<typeof setTimeout>; remaining: number; started: number }>()

function start(toast: Toast) {
  if (toast.duration <= 0) return
  const entry = timers.get(toast.id) ?? { remaining: toast.duration, started: 0 }
  entry.started = Date.now()
  entry.handle = setTimeout(() => dismiss(toast.id), entry.remaining)
  timers.set(toast.id, entry)
}

function pause(toast: Toast) {
  const entry = timers.get(toast.id)
  if (!entry?.handle) return
  clearTimeout(entry.handle)
  entry.handle = undefined
  entry.remaining = Math.max(0, entry.remaining - (Date.now() - entry.started))
}

watch(
  () => toasts.map((t) => t.id),
  (ids) => {
    for (const toast of toasts) if (!timers.has(toast.id)) start(toast)
    for (const id of timers.keys()) {
      if (!ids.includes(id)) {
        clearTimeout(timers.get(id)?.handle)
        timers.delete(id)
      }
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => timers.forEach((t) => clearTimeout(t.handle)))
</script>

<template>
  <section class="vck-toast-region" :class="`vck-toast-region--${position}`" :aria-label="label">
    <!-- Two live regions exist from the start, so screen readers pick up new messages. -->
    <div role="status" aria-live="polite" aria-relevant="additions">
      <TransitionGroup name="vck-toast" tag="ol" class="vck-toast-region__list">
        <li
          v-for="toast in toasts.filter((t) => t.tone !== 'error')"
          :key="toast.id"
          class="vck-toast"
          :class="`vck-toast--${toast.tone}`"
          @mouseenter="pause(toast)"
          @mouseleave="start(toast)"
          @focusin="pause(toast)"
          @focusout="start(toast)"
        >
          <div class="vck-toast__content">
            <p v-if="toast.title" class="vck-toast__title">{{ toast.title }}</p>
            <p class="vck-toast__message">{{ toast.message }}</p>
          </div>
          <button type="button" class="vck-toast__dismiss" :aria-label="dismissLabel" @click="dismiss(toast.id)">
            <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
          </button>
        </li>
      </TransitionGroup>
    </div>
    <div role="alert" aria-live="assertive" aria-relevant="additions">
      <TransitionGroup name="vck-toast" tag="ol" class="vck-toast-region__list">
        <li
          v-for="toast in toasts.filter((t) => t.tone === 'error')"
          :key="toast.id"
          class="vck-toast vck-toast--error"
          @mouseenter="pause(toast)"
          @mouseleave="start(toast)"
          @focusin="pause(toast)"
          @focusout="start(toast)"
        >
          <div class="vck-toast__content">
            <p v-if="toast.title" class="vck-toast__title">{{ toast.title }}</p>
            <p class="vck-toast__message">{{ toast.message }}</p>
          </div>
          <button type="button" class="vck-toast__dismiss" :aria-label="dismissLabel" @click="dismiss(toast.id)">
            <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
          </button>
        </li>
      </TransitionGroup>
    </div>
  </section>
</template>

<style>
.vck-toast-region {
  position: fixed;
  z-index: var(--vck-z-toast);
  display: flex;
  flex-direction: column;
  gap: var(--vck-space-2);
  width: min(24rem, calc(100vw - 2 * var(--vck-space-4)));
  font-family: var(--vck-font-family);
  pointer-events: none;
}
.vck-toast-region--top-right { top: var(--vck-space-4); right: var(--vck-space-4); }
.vck-toast-region--top-left { top: var(--vck-space-4); left: var(--vck-space-4); }
.vck-toast-region--bottom-right { bottom: var(--vck-space-4); right: var(--vck-space-4); }
.vck-toast-region--bottom-left { bottom: var(--vck-space-4); left: var(--vck-space-4); }
.vck-toast-region__list {
  display: flex;
  flex-direction: column;
  gap: var(--vck-space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}
.vck-toast {
  display: flex;
  align-items: flex-start;
  gap: var(--vck-space-3);
  padding: var(--vck-space-3) var(--vck-space-3) var(--vck-space-3) var(--vck-space-4);
  border: 1px solid var(--vck-color-border-subtle);
  border-inline-start: 4px solid var(--vck-toast-accent, var(--vck-color-primary));
  border-radius: var(--vck-radius-md);
  background: var(--vck-color-surface-raised);
  color: var(--vck-color-text);
  box-shadow: var(--vck-shadow-raised);
  pointer-events: auto;
}
.vck-toast--success { --vck-toast-accent: var(--vck-color-success); }
.vck-toast--warning { --vck-toast-accent: var(--vck-color-warning); }
.vck-toast--error { --vck-toast-accent: var(--vck-color-danger); }
.vck-toast__content { flex: 1; min-width: 0; }
.vck-toast__title { margin: 0 0 var(--vck-space-1); font-weight: var(--vck-font-weight-bold); }
.vck-toast__message { margin: 0; line-height: var(--vck-line-height-normal); }
.vck-toast__dismiss {
  display: grid;
  place-items: center;
  flex: none;
  width: var(--vck-control-height-sm);
  height: var(--vck-control-height-sm);
  border: 0;
  border-radius: var(--vck-radius-sm);
  background: transparent;
  color: var(--vck-color-text-muted);
  cursor: pointer;
}
.vck-toast__dismiss:hover { background: var(--vck-color-surface); color: var(--vck-color-text); }
.vck-toast__dismiss:focus-visible { outline: var(--vck-focus-ring); outline-offset: 0; }
.vck-toast__dismiss svg { width: 1rem; height: 1rem; }
.vck-toast-enter-active,
.vck-toast-leave-active {
  transition:
    opacity var(--vck-duration-normal) var(--vck-easing),
    transform var(--vck-duration-normal) var(--vck-easing);
}
.vck-toast-enter-from,
.vck-toast-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
