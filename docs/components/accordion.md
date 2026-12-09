<script setup>
import { ref } from 'vue'
import { VAccordion } from 'vue-component-kit'
const open = ref(['shipping'])
const many = ref([])
const items = [
  { value: 'shipping', title: 'How long does shipping take?' },
  { value: 'returns', title: 'Can I return an item?' },
  { value: 'warranty', title: 'Is there a warranty?' },
]
</script>

# Accordion

Stacked sections that expand and collapse. Follows the [WAI-ARIA accordion pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/).

<Demo>
  <VAccordion v-model="open" :items="items">
    <template #shipping><p>Most orders arrive in 2–4 working days.</p></template>
    <template #returns><p>Yes — within 30 days, in original condition.</p></template>
    <template #warranty><p>Every product has a one-year warranty.</p></template>
  </VAccordion>
</Demo>

**Multiple** sections open at once:

<Demo>
  <VAccordion v-model="many" :items="items" multiple>
    <template #shipping><p>Most orders arrive in 2–4 working days.</p></template>
    <template #returns><p>Yes — within 30 days, in original condition.</p></template>
    <template #warranty><p>Every product has a one-year warranty.</p></template>
  </VAccordion>
</Demo>

```vue
<VAccordion v-model="open" :items="items" multiple>
  <template #shipping>…</template>
  <template #returns>…</template>
</VAccordion>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `v-model` | `string[]` | `[]` | Values of open sections |
| `items` | `{ value: string; title: string; disabled?: boolean }[]` | — | **Required.** Sections |
| `multiple` | `boolean` | `false` | Allow several open at once |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | `3` | Heading that wraps each trigger |

**Slots:** one per section, named by its `value`; receives `{ item }`.

## Accessibility

| Key | Action |
| --- | --- |
| <kbd>Enter</kbd> / <kbd>Space</kbd> | Toggles the section |
| <kbd>↓</kbd> / <kbd>↑</kbd> | Next / previous header (wraps) |
| <kbd>Home</kbd> / <kbd>End</kbd> | First / last header |

- Each trigger is a `<button>` inside a real heading, so the page outline stays correct; set `headingLevel` to fit.
- `aria-expanded` and `aria-controls` on the trigger; panels are `role="region"` labelled by their trigger.
