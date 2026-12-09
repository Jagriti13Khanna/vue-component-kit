<script setup>
import { ref } from 'vue'
import { VButton, VInput, VModal, useToast } from 'vue-component-kit'
const open = ref(false)
const confirmOpen = ref(false)
const name = ref('')
const { show } = useToast()
function confirmDelete() {
  confirmOpen.value = false
  show({ message: 'Project deleted', tone: 'success' })
}
</script>

# Modal

A dialog that traps focus, closes with <kbd>Esc</kbd>, and returns focus to whatever opened it.

<Demo>
  <VButton @click="open = true">Rename project</VButton>
  <VButton variant="danger" @click="confirmOpen = true">Delete project</VButton>
</Demo>

<VModal v-model:open="open" title="Rename project" description="This name is shown to everyone on your team.">
  <VInput v-model="name" label="Project name" />
  <template #footer="{ close }">
    <VButton variant="secondary" @click="close">Cancel</VButton>
    <VButton @click="close">Save</VButton>
  </template>
</VModal>

<VModal v-model:open="confirmOpen" role="alertdialog" size="sm" title="Delete project?" description="This can't be undone." initial-focus=".vck-button--secondary">
  <template #footer="{ close }">
    <VButton variant="secondary" @click="close">Cancel</VButton>
    <VButton variant="danger" @click="confirmDelete">Delete</VButton>
  </template>
</VModal>

```vue
<VButton @click="open = true">Rename project</VButton>

<VModal v-model:open="open" title="Rename project">
  <VInput v-model="name" label="Project name" />
  <template #footer="{ close }">
    <VButton variant="secondary" @click="close">Cancel</VButton>
    <VButton @click="save">Save</VButton>
  </template>
</VModal>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `v-model:open` | `boolean` | `false` | Whether it's open |
| `title` | `string` | — | **Required.** Heading and accessible name |
| `description` | `string` | — | Linked via `aria-describedby` |
| `role` | `'dialog' \| 'alertdialog'` | `'dialog'` | Use `alertdialog` for urgent confirmations |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Max width |
| `closeOnBackdrop` | `boolean` | `true` | Close on backdrop click |
| `initialFocus` | `string` | — | Selector of the element to focus first |
| `teleportTo` | `string` | `'body'` | Teleport target |
| `closeLabel` | `string` | `'Close dialog'` | Close button label |

**Events:** `close` · **Slots:** `default({ close })`, `footer({ close })`

## Accessibility

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Cycles through controls inside the dialog only |
| <kbd>Esc</kbd> | Closes |

- `role="dialog"` (or `alertdialog`) with `aria-modal="true"`, named by its title.
- On open, focus moves to `initialFocus`, else the first control, else the dialog itself.
- On close, focus goes back to the element that opened it.
- Page scroll is locked while open.
- For destructive confirms, point `initialFocus` at the safe choice.
