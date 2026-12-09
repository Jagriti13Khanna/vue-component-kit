<script setup>
import { VButton, useToast } from 'vue-component-kit'
const { show, clear } = useToast()
</script>

# Toast

Brief, non-blocking messages. Call `useToast().show()` from anywhere; one `<VToastRegion />` renders them.

<Demo>
  <VButton @click="show('Link copied')">Info</VButton>
  <VButton variant="secondary" @click="show({ title: 'Saved', message: 'Your changes are live.', tone: 'success' })">Success</VButton>
  <VButton variant="secondary" @click="show({ message: 'Your trial ends in 3 days.', tone: 'warning' })">Warning</VButton>
  <VButton variant="danger" @click="show({ title: 'Upload failed', message: 'Check your connection and try again.', tone: 'error' })">Error</VButton>
  <VButton variant="ghost" @click="clear()">Clear all</VButton>
</Demo>

```vue
<!-- App.vue: render the region once -->
<VToastRegion />
```

```ts
import { useToast } from 'vue-component-kit'

const { show, dismiss, clear } = useToast()
show('Link copied')
show({ title: 'Saved', message: 'Your changes are live.', tone: 'success' })
show({ message: 'Upload failed', tone: 'error' }) // stays until dismissed
```

## `useToast()`

| Member | Type | Description |
| --- | --- | --- |
| `show` | `(options \| string) => number` | Adds a toast, returns its id |
| `dismiss` | `(id: number) => void` | Removes one |
| `clear` | `() => void` | Removes all |
| `toasts` | `readonly Toast[]` | Current toasts |

### Toast options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `message` | `string` | — | **Required.** Body text |
| `title` | `string` | — | Bold heading |
| `tone` | `'info' \| 'success' \| 'warning' \| 'error'` | `'info'` | Style and urgency |
| `duration` | `number` | `6000` (`0` for errors) | Auto-dismiss ms; `0` = stay |

## `VToastRegion` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `'Notifications'` | Landmark name |
| `position` | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left'` | `'bottom-right'` | Corner |
| `dismissLabel` | `string` | `'Dismiss notification'` | Dismiss button label |

## Accessibility

- Live regions are in the page from the start, so screen readers reliably announce new toasts.
- Info, success and warning toasts are **polite** (`role="status"`); errors are **assertive** (`role="alert"`).
- Timers pause while a toast is hovered or focused, and errors never auto-dismiss (SC 2.2.1).
- Toasts never take focus. Don't put the only copy of important info or actions in a toast.
