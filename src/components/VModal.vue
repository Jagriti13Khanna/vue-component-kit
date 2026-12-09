<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import { getFocusable } from '../utils/focus'

export interface ModalProps {
  /** Dialog heading. Also used as its accessible name. */
  title: string
  /** Optional supporting text, linked with aria-describedby. */
  description?: string
  /** Close when the backdrop is clicked. */
  closeOnBackdrop?: boolean
  /** Use `alertdialog` for urgent confirmations that need a response. */
  role?: 'dialog' | 'alertdialog'
  /** Width preset. */
  size?: 'sm' | 'md' | 'lg'
  /** CSS selector of the element to focus first. Defaults to the first focusable element. */
  initialFocus?: string
  /** Where to teleport the dialog. */
  teleportTo?: string
  /** Label for the close button. */
  closeLabel?: string
}

const props = withDefaults(defineProps<ModalProps>(), {
  closeOnBackdrop: true,
  role: 'dialog',
  size: 'md',
  teleportTo: 'body',
  closeLabel: 'Close dialog',
})

const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ close: [] }>()

const autoId = useId()
const titleId = `vck-modal-${autoId}-title`
const descId = `vck-modal-${autoId}-desc`
const panel = ref<HTMLElement | null>(null)
let returnFocusTo: HTMLElement | null = null
let previousOverflow = ''

const describedBy = computed(() => (props.description ? descId : undefined))

function close() {
  open.value = false
  emit('close')
}

async function onOpen() {
  returnFocusTo = document.activeElement as HTMLElement | null
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  await nextTick()
  const el = panel.value
  if (!el) return
  const preferred = props.initialFocus ? el.querySelector<HTMLElement>(props.initialFocus) : null
  const target = preferred ?? getFocusable(el).find((n) => !n.classList.contains('vck-modal__close')) ?? el
  target.focus()
}

function onClose() {
  document.body.style.overflow = previousOverflow
  // Return focus to whatever opened the dialog (WCAG 2.4.3 focus order).
  if (returnFocusTo && document.contains(returnFocusTo)) returnFocusTo.focus()
  returnFocusTo = null
}

// Only touch the DOM on the client, so the component is safe to server-render.
watch(open, (isOpen, wasOpen) => {
  if (isOpen) onOpen()
  else if (wasOpen) onClose()
})
onMounted(() => {
  if (open.value) onOpen()
})
onBeforeUnmount(() => {
  if (open.value) onClose()
})

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.stopPropagation()
    close()
    return
  }
  if (event.key !== 'Tab' || !panel.value) return
  // Trap focus: wrap from last to first and first to last.
  const items = getFocusable(panel.value)
  if (!items.length) {
    event.preventDefault()
    panel.value.focus()
    return
  }
  const first = items[0]
  const last = items[items.length - 1]
  const active = document.activeElement
  if (event.shiftKey && (active === first || active === panel.value)) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && active === last) {
    event.preventDefault()
    first.focus()
  }
}

function onBackdrop(event: MouseEvent) {
  if (props.closeOnBackdrop && event.target === event.currentTarget) close()
}
</script>

<template>
  <Teleport :to="teleportTo">
    <Transition name="vck-modal">
      <div v-if="open" class="vck-modal" @mousedown="onBackdrop" @keydown="onKeydown">
        <div
          ref="panel"
          class="vck-modal__panel"
          :class="`vck-modal__panel--${size}`"
          :role="role"
          aria-modal="true"
          :aria-labelledby="titleId"
          :aria-describedby="describedBy"
          tabindex="-1"
        >
          <header class="vck-modal__header">
            <h2 :id="titleId" class="vck-modal__title">{{ title }}</h2>
            <button type="button" class="vck-modal__close" :aria-label="closeLabel" @click="close">
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
            </button>
          </header>
          <p v-if="description" :id="descId" class="vck-modal__description">{{ description }}</p>
          <div class="vck-modal__body"><slot :close="close" /></div>
          <footer v-if="$slots.footer" class="vck-modal__footer"><slot name="footer" :close="close" /></footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style>
.vck-modal {
  position: fixed;
  inset: 0;
  z-index: var(--vck-z-modal);
  display: grid;
  place-items: center;
  padding: var(--vck-space-4);
  background: var(--vck-color-overlay);
  font-family: var(--vck-font-family);
}
.vck-modal__panel {
  width: 100%;
  max-height: calc(100vh - 2 * var(--vck-space-4));
  overflow: auto;
  padding: var(--vck-space-5);
  border-radius: var(--vck-radius-lg);
  background: var(--vck-color-surface-raised);
  color: var(--vck-color-text);
  box-shadow: var(--vck-shadow-raised);
}
.vck-modal__panel:focus-visible {
  outline: var(--vck-focus-ring);
  outline-offset: var(--vck-focus-offset);
}
.vck-modal__panel--sm { max-width: 24rem; }
.vck-modal__panel--md { max-width: 32rem; }
.vck-modal__panel--lg { max-width: 48rem; }
.vck-modal__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--vck-space-4);
}
.vck-modal__title {
  margin: 0;
  font-size: var(--vck-font-size-xl);
  font-weight: var(--vck-font-weight-bold);
  line-height: var(--vck-line-height-tight);
}
.vck-modal__close {
  display: grid;
  place-items: center;
  flex: none;
  width: var(--vck-control-height-md);
  height: var(--vck-control-height-md);
  margin: calc(-1 * var(--vck-space-2)) calc(-1 * var(--vck-space-2)) 0 0;
  border: 0;
  border-radius: var(--vck-radius-md);
  background: transparent;
  color: var(--vck-color-text-muted);
  cursor: pointer;
}
.vck-modal__close:hover { background: var(--vck-color-surface); color: var(--vck-color-text); }
.vck-modal__close:focus-visible { outline: var(--vck-focus-ring); outline-offset: 0; }
.vck-modal__close svg { width: 1rem; height: 1rem; }
.vck-modal__description {
  margin: var(--vck-space-2) 0 0;
  color: var(--vck-color-text-muted);
}
.vck-modal__body { margin-top: var(--vck-space-4); }
.vck-modal__footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--vck-space-2);
  margin-top: var(--vck-space-5);
}
.vck-modal-enter-active,
.vck-modal-leave-active {
  transition: opacity var(--vck-duration-normal) var(--vck-easing);
}
.vck-modal-enter-active .vck-modal__panel,
.vck-modal-leave-active .vck-modal__panel {
  transition: transform var(--vck-duration-normal) var(--vck-easing);
}
.vck-modal-enter-from,
.vck-modal-leave-to { opacity: 0; }
.vck-modal-enter-from .vck-modal__panel,
.vck-modal-leave-to .vck-modal__panel { transform: translateY(8px) scale(0.98); }
</style>
