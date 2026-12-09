<script setup>
import { ref } from 'vue'
import { VTabs } from 'vue-component-kit'
const tab = ref('overview')
const manual = ref('a')
const tabs = [
  { value: 'overview', label: 'Overview' },
  { value: 'specs', label: 'Specs' },
  { value: 'reviews', label: 'Reviews', disabled: true },
  { value: 'faq', label: 'FAQ' },
]
</script>

# Tabs

Switch between panels of related content. Follows the [WAI-ARIA tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/).

<Demo>
  <VTabs v-model="tab" :tabs="tabs" label="Product details">
    <template #overview><p>A lightweight backpack for day hikes.</p></template>
    <template #specs><p>22 litres · 640 g · Recycled nylon.</p></template>
    <template #reviews><p>No reviews yet.</p></template>
    <template #faq><p>Yes, it fits a 15-inch laptop.</p></template>
  </VTabs>
</Demo>

**Manual activation** — arrows move focus; <kbd>Enter</kbd> selects:

<Demo>
  <VTabs v-model="manual" activation="manual" label="Manual example" :tabs="[{ value: 'a', label: 'First' }, { value: 'b', label: 'Second' }, { value: 'c', label: 'Third' }]">
    <template #a><p>First panel</p></template>
    <template #b><p>Second panel</p></template>
    <template #c><p>Third panel</p></template>
  </VTabs>
</Demo>

```vue
<VTabs v-model="tab" :tabs="tabs" label="Product details">
  <template #overview>…</template>
  <template #specs>…</template>
</VTabs>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `v-model` | `string` | first enabled tab | Selected tab value |
| `tabs` | `{ value: string; label: string; disabled?: boolean }[]` | — | **Required.** Tabs |
| `label` | `string` | — | **Required.** Accessible name for the tab list |
| `activation` | `'automatic' \| 'manual'` | `'automatic'` | Whether arrows also select |

**Slots:** one per tab, named by its `value`; receives `{ tab }`.

## Accessibility

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Into the tab list (selected tab), then into the panel |
| <kbd>←</kbd> / <kbd>→</kbd> | Previous / next tab (wraps, skips disabled) |
| <kbd>Home</kbd> / <kbd>End</kbd> | First / last tab |
| <kbd>Enter</kbd> / <kbd>Space</kbd> | Selects (manual mode) |

- `tablist`, `tab` and `tabpanel` roles with `aria-selected`, `aria-controls` and `aria-labelledby`.
- Roving `tabindex`: only the selected tab is in the Tab order.
- Panels are focusable so keyboard users can reach text-only content.
