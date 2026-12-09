<script setup>
import { VButton, VTooltip } from 'vue-component-kit'
</script>

# Tooltip

A short text hint shown on hover and keyboard focus.

<Demo>
  <VTooltip text="Copies a link to this page">
    <template #default="{ triggerProps }">
      <VButton variant="secondary" v-bind="triggerProps">Copy link</VButton>
    </template>
  </VTooltip>
  <VTooltip text="Shown below the trigger" placement="bottom">
    <template #default="{ triggerProps }">
      <VButton variant="ghost" v-bind="triggerProps">Bottom placement</VButton>
    </template>
  </VTooltip>
</Demo>

Spread `triggerProps` onto your trigger so it gets `aria-describedby`:

```vue
<VTooltip text="Copies a link to this page">
  <template #default="{ triggerProps }">
    <VButton v-bind="triggerProps">Copy link</VButton>
  </template>
</VTooltip>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | — | **Required.** Tooltip text |
| `placement` | `'top' \| 'bottom'` | `'top'` | Side to show on |
| `delay` | `number` | `300` | Hover delay in ms (focus shows at once) |

**Slots:** `default({ triggerProps })`

## Accessibility

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> to trigger | Shows the tooltip |
| <kbd>Esc</kbd> | Hides it, focus stays put |

- `role="tooltip"`, linked from the trigger with `aria-describedby` — it adds a description, not the name.
- Meets SC 1.4.13: **dismissible** (Esc), **hoverable** (move the pointer onto it), **persistent** (stays until you leave).
- Tooltips can't hold links or buttons. Don't hide essential info in them, and remember touch users may never see them.
