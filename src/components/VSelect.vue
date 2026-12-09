<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, useId, watch } from 'vue'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectProps {
  /** Visible label. */
  label: string
  /** The choices. */
  options: SelectOption[]
  /** Text shown when nothing is selected. */
  placeholder?: string
  /** Helper text, linked with aria-describedby. */
  hint?: string
  /** Error message. Sets aria-invalid. */
  error?: string
  /** Marks the field as required. */
  required?: boolean
  /** Disables the field. */
  disabled?: boolean
  /** Custom id. One is generated when omitted. */
  id?: string
}

/*
 * Follows the WAI-ARIA APG "select-only combobox" pattern:
 * the trigger has role="combobox", focus stays on it, and the active option
 * is exposed with aria-activedescendant.
 */
const props = withDefaults(defineProps<SelectProps>(), {
  placeholder: 'Select an option',
  required: false,
  disabled: false,
})

const model = defineModel<string | null>({ default: null })

const autoId = useId()
const baseId = computed(() => props.id ?? `vck-select-${autoId}`)
const labelId = computed(() => `${baseId.value}-label`)
const listId = computed(() => `${baseId.value}-listbox`)
const hintId = computed(() => `${baseId.value}-hint`)
const errorId = computed(() => `${baseId.value}-error`)
const optionId = (i: number) => `${baseId.value}-option-${i}`

const open = ref(false)
const activeIndex = ref(-1)
const root = ref<HTMLElement | null>(null)
const trigger = ref<HTMLElement | null>(null)
const listbox = ref<HTMLElement | null>(null)

const selectedIndex = computed(() => props.options.findIndex((o) => o.value === model.value))
const selectedLabel = computed(() => props.options[selectedIndex.value]?.label)
const describedBy = computed(
  () =>
    [props.error ? errorId.value : null, props.hint ? hintId.value : null]
      .filter(Boolean)
      .join(' ') || undefined,
)

function enabledIndexes() {
  return props.options.flatMap((o, i) => (o.disabled ? [] : [i]))
}

function firstEnabled() {
  return enabledIndexes()[0] ?? -1
}
function lastEnabled() {
  const all = enabledIndexes()
  return all[all.length - 1] ?? -1
}

function step(from: number, dir: 1 | -1) {
  const all = enabledIndexes()
  if (!all.length) return -1
  if (from < 0) return dir === 1 ? all[0] : all[all.length - 1]
  const next = dir === 1 ? all.find((i) => i > from) : [...all].reverse().find((i) => i < from)
  return next ?? from
}

function openList(focus: 'selected' | 'first' | 'last' = 'selected') {
  if (props.disabled) return
  open.value = true
  if (focus === 'first') activeIndex.value = firstEnabled()
  else if (focus === 'last') activeIndex.value = lastEnabled()
  else activeIndex.value = selectedIndex.value >= 0 ? selectedIndex.value : firstEnabled()
}

function closeList() {
  open.value = false
}

function select(index: number) {
  const option = props.options[index]
  if (!option || option.disabled) return
  model.value = option.value
  closeList()
  trigger.value?.focus()
}

// Typeahead: typing letters jumps to the next matching option.
let typed = ''
let typeTimer: ReturnType<typeof setTimeout> | undefined
function typeahead(char: string) {
  typed += char.toLowerCase()
  clearTimeout(typeTimer)
  typeTimer = setTimeout(() => (typed = ''), 500)
  const start = activeIndex.value >= 0 ? activeIndex.value : 0
  const ordered = [...props.options.slice(start + (typed.length === 1 ? 1 : 0)), ...props.options.slice(0, start + 1)]
  const match = ordered.find((o) => !o.disabled && o.label.toLowerCase().startsWith(typed))
  if (match) {
    const index = props.options.indexOf(match)
    if (!open.value) openList()
    activeIndex.value = index
  }
}

function onKeydown(event: KeyboardEvent) {
  if (props.disabled) return
  const { key } = event

  if (!open.value) {
    if (['ArrowDown', 'Enter', ' '].includes(key)) {
      event.preventDefault()
      openList()
    } else if (key === 'ArrowUp') {
      event.preventDefault()
      openList()
    } else if (key === 'Home') {
      event.preventDefault()
      openList('first')
    } else if (key === 'End') {
      event.preventDefault()
      openList('last')
    } else if (key.length === 1 && /\S/.test(key)) {
      typeahead(key)
    }
    return
  }

  switch (key) {
    case 'ArrowDown':
      event.preventDefault()
      activeIndex.value = step(activeIndex.value, 1)
      break
    case 'ArrowUp':
      event.preventDefault()
      if (event.altKey) select(activeIndex.value)
      else activeIndex.value = step(activeIndex.value, -1)
      break
    case 'Home':
      event.preventDefault()
      activeIndex.value = firstEnabled()
      break
    case 'End':
      event.preventDefault()
      activeIndex.value = lastEnabled()
      break
    case 'Enter':
    case ' ':
      event.preventDefault()
      select(activeIndex.value)
      break
    case 'Escape':
      event.preventDefault()
      closeList()
      break
    case 'Tab':
      // APG: Tab commits the active option and moves on.
      if (activeIndex.value >= 0) select(activeIndex.value)
      closeList()
      break
    default:
      if (key.length === 1 && /\S/.test(key)) typeahead(key)
  }
}

// Keep the active option scrolled into view.
watch(activeIndex, async (i) => {
  await nextTick()
  if (!open.value || i < 0) return
  const el = listbox.value?.querySelector<HTMLElement>(`#${CSS.escape(optionId(i))}`)
  el?.scrollIntoView?.({ block: 'nearest' })
})

function onDocumentPointerDown(event: PointerEvent | MouseEvent) {
  if (root.value && !root.value.contains(event.target as Node)) closeList()
}
watch(open, (isOpen) => {
  if (isOpen) document.addEventListener('mousedown', onDocumentPointerDown)
  else document.removeEventListener('mousedown', onDocumentPointerDown)
})
onBeforeUnmount(() => {
  document.removeEventListener('mousedown', onDocumentPointerDown)
  clearTimeout(typeTimer)
})
</script>

<template>
  <div ref="root" class="vck-field vck-select" :class="{ 'vck-select--invalid': !!error, 'vck-select--open': open }">
    <span :id="labelId" class="vck-field__label">
      {{ label }}<span v-if="required" class="vck-field__required" aria-hidden="true">*</span>
    </span>
    <div class="vck-select__wrap">
      <div
        :id="baseId"
        ref="trigger"
        class="vck-select__trigger"
        role="combobox"
        :tabindex="disabled ? -1 : 0"
        aria-haspopup="listbox"
        :aria-expanded="open ? 'true' : 'false'"
        :aria-controls="listId"
        :aria-labelledby="labelId"
        :aria-activedescendant="open && activeIndex >= 0 ? optionId(activeIndex) : undefined"
        :aria-describedby="describedBy"
        :aria-invalid="error ? 'true' : undefined"
        :aria-required="required ? 'true' : undefined"
        :aria-disabled="disabled ? 'true' : undefined"
        @click="open ? closeList() : openList()"
        @keydown="onKeydown"
        @blur="closeList"
      >
        <span :class="{ 'vck-select__placeholder': !selectedLabel }">{{ selectedLabel ?? placeholder }}</span>
        <svg class="vck-select__chevron" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
      </div>
      <ul
        v-show="open"
        :id="listId"
        ref="listbox"
        class="vck-select__listbox"
        role="listbox"
        :aria-labelledby="labelId"
        tabindex="-1"
        @mousedown.prevent
      >
        <li
          v-for="(option, i) in options"
          :id="optionId(i)"
          :key="option.value"
          class="vck-select__option"
          :class="{ 'vck-select__option--active': i === activeIndex }"
          role="option"
          :aria-selected="option.value === model ? 'true' : 'false'"
          :aria-disabled="option.disabled ? 'true' : undefined"
          @mouseenter="!option.disabled && (activeIndex = i)"
          @click="select(i)"
        >
          {{ option.label }}
          <svg v-if="option.value === model" class="vck-select__check" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
        </li>
      </ul>
    </div>
    <p v-if="hint" :id="hintId" class="vck-field__hint">{{ hint }}</p>
    <p v-if="error" :id="errorId" class="vck-field__error"><span aria-hidden="true">⚠</span>{{ error }}</p>
  </div>
</template>

<style>
.vck-select__wrap {
  position: relative;
}
.vck-select__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--vck-space-2);
  min-height: var(--vck-control-height-md);
  padding: 0 var(--vck-space-3);
  border: 1px solid var(--vck-color-border);
  border-radius: var(--vck-radius-md);
  background: var(--vck-color-surface-raised);
  color: var(--vck-color-text);
  cursor: pointer;
  user-select: none;
}
.vck-select__trigger:focus-visible {
  outline: var(--vck-focus-ring);
  outline-offset: var(--vck-focus-offset);
}
.vck-select__trigger[aria-disabled='true'] {
  opacity: 0.55;
  cursor: not-allowed;
}
.vck-select--invalid .vck-select__trigger {
  border-color: var(--vck-color-danger);
  border-width: 2px;
}
.vck-select__placeholder {
  color: var(--vck-color-text-muted);
}
.vck-select__chevron {
  width: 1rem;
  height: 1rem;
  flex: none;
  transition: transform var(--vck-duration-fast) var(--vck-easing);
}
.vck-select--open .vck-select__chevron {
  transform: rotate(180deg);
}
.vck-select__listbox {
  position: absolute;
  z-index: 10;
  inset-inline: 0;
  top: calc(100% + var(--vck-space-1));
  max-height: 16rem;
  overflow-y: auto;
  margin: 0;
  padding: var(--vck-space-1);
  list-style: none;
  border: 1px solid var(--vck-color-border-subtle);
  border-radius: var(--vck-radius-md);
  background: var(--vck-color-surface-raised);
  box-shadow: var(--vck-shadow-raised);
}
.vck-select__option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: var(--vck-control-height-sm);
  padding: var(--vck-space-1) var(--vck-space-3);
  border-radius: var(--vck-radius-sm);
  cursor: pointer;
}
.vck-select__option--active {
  background: var(--vck-color-primary-subtle);
  outline: 2px solid var(--vck-color-primary);
  outline-offset: -2px;
}
.vck-select__option[aria-selected='true'] {
  font-weight: var(--vck-font-weight-bold);
}
.vck-select__option[aria-disabled='true'] {
  color: var(--vck-color-text-muted);
  cursor: not-allowed;
  text-decoration: line-through;
}
.vck-select__check {
  width: 1rem;
  height: 1rem;
  color: var(--vck-color-primary);
}
</style>
