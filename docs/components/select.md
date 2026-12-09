<script setup>
import { ref } from 'vue'
import { VSelect } from 'vue-component-kit'
const fruit = ref(null)
const size = ref('m')
const fruits = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry (out of season)', disabled: true },
  { value: 'date', label: 'Date' },
  { value: 'elderberry', label: 'Elderberry' },
  { value: 'fig', label: 'Fig' },
]
const sizes = [
  { value: 's', label: 'Small' },
  { value: 'm', label: 'Medium' },
  { value: 'l', label: 'Large' },
]
</script>

# Select

A custom single-select built on the WAI-ARIA [select-only combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/) pattern.

<Demo>
  <VSelect v-model="fruit" label="Favourite fruit" :options="fruits" hint="Try typing a letter" />
  <VSelect v-model="size" label="Size" :options="sizes" />
</Demo>

<p>Selected fruit: <code>{{ fruit ?? 'none' }}</code></p>

```vue
<VSelect v-model="fruit" label="Favourite fruit" :options="fruits" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `v-model` | `string \| null` | `null` | Selected value |
| `label` | `string` | — | **Required.** Visible label |
| `options` | `{ value: string; label: string; disabled?: boolean }[]` | — | **Required.** Choices |
| `placeholder` | `string` | `'Select an option'` | Shown when empty |
| `hint` | `string` | — | Helper text |
| `error` | `string` | — | Error message; sets `aria-invalid` |
| `required` | `boolean` | `false` | Marks as required |
| `disabled` | `boolean` | `false` | Disables the field |
| `id` | `string` | auto | Custom id |

## Accessibility

| Key | Closed | Open |
| --- | --- | --- |
| <kbd>↓</kbd> / <kbd>↑</kbd> | Opens | Moves the highlight (skips disabled) |
| <kbd>Enter</kbd> / <kbd>Space</kbd> | Opens | Selects and closes |
| <kbd>Home</kbd> / <kbd>End</kbd> | Opens on first / last | First / last option |
| <kbd>Esc</kbd> | — | Closes without changing |
| <kbd>Tab</kbd> | Moves on | Selects highlighted option and moves on |
| Letters | Jumps to a match | Jumps to a match |

- Focus stays on the combobox; the highlighted option is exposed with `aria-activedescendant`.
- Options use `role="option"` with `aria-selected`; disabled ones use `aria-disabled`.
- Need search or multi-select? Use a native `<select multiple>` or a filterable combobox instead.
