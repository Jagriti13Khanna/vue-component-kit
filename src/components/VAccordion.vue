<script setup lang="ts">
import { computed, ref, useId } from 'vue'

export interface AccordionItem {
  value: string
  title: string
  disabled?: boolean
}

export interface AccordionProps {
  /** The sections. Each section's content is the slot with the same name as its `value`. */
  items: AccordionItem[]
  /** Allow more than one section open at a time. */
  multiple?: boolean
  /** Heading level that wraps each trigger, so the page outline stays correct. */
  headingLevel?: 2 | 3 | 4 | 5 | 6
}

const props = withDefaults(defineProps<AccordionProps>(), { multiple: false, headingLevel: 3 })

/** Values of the open sections. */
const model = defineModel<string[]>({ default: () => [] })
const autoId = useId()
const triggers = ref<HTMLElement[]>([])

const headingTag = computed(() => `h${props.headingLevel}`)
const triggerId = (v: string) => `vck-accordion-${autoId}-trigger-${v}`
const panelId = (v: string) => `vck-accordion-${autoId}-panel-${v}`
const isOpen = (v: string) => model.value.includes(v)

function toggle(item: AccordionItem) {
  if (item.disabled) return
  if (isOpen(item.value)) model.value = model.value.filter((v) => v !== item.value)
  else model.value = props.multiple ? [...model.value, item.value] : [item.value]
}

// Optional APG keys: arrows, Home and End move between headers.
function onKeydown(event: KeyboardEvent, index: number) {
  const n = props.items.length
  const map: Record<string, number> = {
    ArrowDown: (index + 1) % n,
    ArrowUp: (index - 1 + n) % n,
    Home: 0,
    End: n - 1,
  }
  if (!(event.key in map)) return
  event.preventDefault()
  triggers.value[map[event.key]]?.focus()
}
</script>

<template>
  <div class="vck-accordion">
    <div
      v-for="(item, i) in items"
      :key="item.value"
      class="vck-accordion__item"
      :class="{ 'vck-accordion__item--open': isOpen(item.value) }"
    >
      <component :is="headingTag" class="vck-accordion__heading">
        <button
          :id="triggerId(item.value)"
          :ref="(el) => (triggers[i] = el as HTMLElement)"
          type="button"
          class="vck-accordion__trigger"
          :aria-expanded="isOpen(item.value) ? 'true' : 'false'"
          :aria-controls="panelId(item.value)"
          :aria-disabled="item.disabled ? 'true' : undefined"
          @click="toggle(item)"
          @keydown="onKeydown($event, i)"
        >
          <span>{{ item.title }}</span>
          <svg class="vck-accordion__icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
        </button>
      </component>
      <div
        v-show="isOpen(item.value)"
        :id="panelId(item.value)"
        class="vck-accordion__panel"
        role="region"
        :aria-labelledby="triggerId(item.value)"
      >
        <slot :name="item.value" :item="item" />
      </div>
    </div>
  </div>
</template>

<style>
.vck-accordion {
  font-family: var(--vck-font-family);
  color: var(--vck-color-text);
  border: 1px solid var(--vck-color-border-subtle);
  border-radius: var(--vck-radius-lg);
  overflow: hidden;
}
.vck-accordion__item + .vck-accordion__item {
  border-top: 1px solid var(--vck-color-border-subtle);
}
.vck-accordion__heading {
  margin: 0;
  font-size: var(--vck-font-size-md);
  font-weight: var(--vck-font-weight-medium);
}
.vck-accordion__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--vck-space-3);
  width: 100%;
  min-height: var(--vck-control-height-lg);
  padding: var(--vck-space-3) var(--vck-space-4);
  border: 0;
  background: var(--vck-color-surface-raised);
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;
}
.vck-accordion__trigger:hover:not([aria-disabled='true']) {
  background: var(--vck-color-surface);
}
.vck-accordion__trigger:focus-visible {
  outline: var(--vck-focus-ring);
  outline-offset: calc(-1 * var(--vck-focus-offset) - 2px);
}
.vck-accordion__trigger[aria-disabled='true'] {
  opacity: 0.55;
  cursor: not-allowed;
}
.vck-accordion__icon {
  width: 1rem;
  height: 1rem;
  flex: none;
  transition: transform var(--vck-duration-normal) var(--vck-easing);
}
.vck-accordion__item--open .vck-accordion__icon {
  transform: rotate(180deg);
}
.vck-accordion__panel {
  padding: 0 var(--vck-space-4) var(--vck-space-4);
  background: var(--vck-color-surface-raised);
  line-height: var(--vck-line-height-normal);
}
</style>
