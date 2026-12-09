<script setup lang="ts">
import { computed, nextTick, ref, useId } from 'vue'

export interface TabItem {
  value: string
  label: string
  disabled?: boolean
}

export interface TabsProps {
  /** The tabs. Each tab's panel is the slot with the same name as its `value`. */
  tabs: TabItem[]
  /** Accessible name for the tab list. */
  label: string
  /**
   * `automatic`: arrow keys move focus and select.
   * `manual`: arrow keys move focus; Enter or Space selects.
   */
  activation?: 'automatic' | 'manual'
}

const props = withDefaults(defineProps<TabsProps>(), { activation: 'automatic' })

const model = defineModel<string>()
const autoId = useId()
const tabRefs = ref<HTMLElement[]>([])

const selected = computed(
  () => model.value ?? props.tabs.find((t) => !t.disabled)?.value ?? props.tabs[0]?.value,
)
const tabId = (value: string) => `vck-tabs-${autoId}-tab-${value}`
const panelId = (value: string) => `vck-tabs-${autoId}-panel-${value}`

function selectTab(tab: TabItem) {
  if (!tab.disabled) model.value = tab.value
}

function focusTab(index: number) {
  const tab = props.tabs[index]
  tabRefs.value[index]?.focus()
  if (props.activation === 'automatic') selectTab(tab)
}

function move(from: number, dir: 1 | -1) {
  const n = props.tabs.length
  for (let i = 1; i <= n; i++) {
    const next = (from + dir * i + n) % n
    if (!props.tabs[next].disabled) return next
  }
  return from
}

async function onKeydown(event: KeyboardEvent, index: number) {
  let target: number | null = null
  switch (event.key) {
    case 'ArrowRight':
      target = move(index, 1)
      break
    case 'ArrowLeft':
      target = move(index, -1)
      break
    case 'Home':
      target = move(-1, 1)
      break
    case 'End':
      target = move(0, -1)
      break
    case 'Enter':
    case ' ':
      event.preventDefault()
      selectTab(props.tabs[index])
      return
    default:
      return
  }
  event.preventDefault()
  await nextTick()
  focusTab(target)
}
</script>

<template>
  <div class="vck-tabs">
    <div class="vck-tabs__list" role="tablist" :aria-label="label">
      <button
        v-for="(tab, i) in tabs"
        :id="tabId(tab.value)"
        :key="tab.value"
        :ref="(el) => (tabRefs[i] = el as HTMLElement)"
        type="button"
        class="vck-tabs__tab"
        role="tab"
        :aria-selected="tab.value === selected ? 'true' : 'false'"
        :aria-controls="panelId(tab.value)"
        :aria-disabled="tab.disabled ? 'true' : undefined"
        :tabindex="tab.value === selected ? 0 : -1"
        @click="selectTab(tab)"
        @keydown="onKeydown($event, i)"
      >
        {{ tab.label }}
      </button>
    </div>
    <div
      v-for="tab in tabs"
      v-show="tab.value === selected"
      :id="panelId(tab.value)"
      :key="tab.value"
      class="vck-tabs__panel"
      role="tabpanel"
      :aria-labelledby="tabId(tab.value)"
      tabindex="0"
    >
      <slot :name="tab.value" :tab="tab" />
    </div>
  </div>
</template>

<style>
.vck-tabs {
  font-family: var(--vck-font-family);
  color: var(--vck-color-text);
}
.vck-tabs__list {
  display: flex;
  gap: var(--vck-space-1);
  overflow-x: auto;
  border-bottom: 1px solid var(--vck-color-border-subtle);
}
.vck-tabs__tab {
  position: relative;
  min-height: var(--vck-control-height-md);
  padding: 0 var(--vck-space-4);
  border: 0;
  border-radius: var(--vck-radius-md) var(--vck-radius-md) 0 0;
  background: transparent;
  color: var(--vck-color-text-muted);
  font: inherit;
  font-weight: var(--vck-font-weight-medium);
  white-space: nowrap;
  cursor: pointer;
}
.vck-tabs__tab::after {
  content: '';
  position: absolute;
  inset-inline: var(--vck-space-2);
  bottom: -1px;
  height: 3px;
  border-radius: 3px 3px 0 0;
  background: transparent;
  transition: background-color var(--vck-duration-fast) var(--vck-easing);
}
.vck-tabs__tab:hover:not([aria-disabled='true']) {
  color: var(--vck-color-text);
  background: var(--vck-color-surface);
}
.vck-tabs__tab[aria-selected='true'] {
  color: var(--vck-color-text);
}
.vck-tabs__tab[aria-selected='true']::after {
  background: var(--vck-color-primary);
}
.vck-tabs__tab[aria-disabled='true'] {
  opacity: 0.55;
  cursor: not-allowed;
}
.vck-tabs__tab:focus-visible {
  outline: var(--vck-focus-ring);
  outline-offset: calc(-1 * var(--vck-focus-offset));
}
.vck-tabs__panel {
  padding: var(--vck-space-4) 0;
}
.vck-tabs__panel:focus-visible {
  outline: var(--vck-focus-ring);
  outline-offset: var(--vck-focus-offset);
  border-radius: var(--vck-radius-sm);
}
</style>
