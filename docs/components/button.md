<script setup>
import { ref } from 'vue'
import { VButton } from 'vue-component-kit'
const saving = ref(false)
function save() {
  saving.value = true
  setTimeout(() => (saving.value = false), 1500)
}
</script>

# Button

A native `<button>` with variants, sizes and a loading state.

<Demo>
  <VButton>Primary</VButton>
  <VButton variant="secondary">Secondary</VButton>
  <VButton variant="ghost">Ghost</VButton>
  <VButton variant="danger">Delete</VButton>
  <VButton disabled>Disabled</VButton>
  <VButton :loading="saving" @click="save">{{ saving ? 'Saving…' : 'Save (loading demo)' }}</VButton>
</Demo>

<Demo label="Sizes">
  <VButton size="sm">Small</VButton>
  <VButton>Medium</VButton>
  <VButton size="lg">Large</VButton>
</Demo>

```vue
<VButton variant="secondary" @click="cancel">Cancel</VButton>
<VButton :loading="saving" @click="save">Save</VButton>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'danger'` | `'primary'` | Visual style |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Height and padding |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Native type; never submits by accident |
| `disabled` | `boolean` | `false` | Disables the button |
| `loading` | `boolean` | `false` | Busy state; stays focusable, ignores clicks |
| `block` | `boolean` | `false` | Full width |

**Events:** `click(event: MouseEvent)` · **Slots:** `default`

## Accessibility

| Key | Action |
| --- | --- |
| <kbd>Enter</kbd> / <kbd>Space</kbd> | Activates the button |

- Uses a native `<button>`, so focus and activation come for free.
- `loading` sets `aria-busy` and `aria-disabled` instead of `disabled`, so focus isn't lost mid-action.
- Icon-only buttons need an `aria-label`.
