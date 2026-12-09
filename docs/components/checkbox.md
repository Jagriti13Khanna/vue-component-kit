<script setup>
import { ref, computed } from 'vue'
import { VCheckbox } from 'vue-component-kit'
const items = ref({ email: true, sms: false, push: false })
const all = computed({
  get: () => Object.values(items.value).every(Boolean),
  set: (v) => Object.keys(items.value).forEach((k) => (items.value[k] = v)),
})
const some = computed(() => !all.value && Object.values(items.value).some(Boolean))
</script>

# Checkbox

A styled native checkbox, with an indeterminate state for "select all".

<Demo>
  <div class="demo-stack">
    <VCheckbox v-model="all" :indeterminate="some" label="All notifications" />
    <div class="demo-stack" style="padding-inline-start: 28px">
      <VCheckbox v-model="items.email" label="Email" description="About once a week" />
      <VCheckbox v-model="items.sms" label="Text message" />
      <VCheckbox v-model="items.push" label="Push" />
    </div>
    <VCheckbox label="Disabled option" disabled />
  </div>
</Demo>

```vue
<VCheckbox v-model="all" :indeterminate="some" label="All notifications" />
<VCheckbox v-model="email" label="Email" description="About once a week" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `v-model` | `boolean` | `false` | Checked state |
| `label` | `string` | — | Label (or use the default slot) |
| `description` | `string` | — | Extra text, linked via `aria-describedby` |
| `indeterminate` | `boolean` | `false` | Mixed state |
| `disabled` | `boolean` | `false` | Disables it |
| `required` | `boolean` | `false` | Marks as required |
| `name` / `value` | `string` | — | Native form attributes |
| `id` | `string` | auto | Custom id |

## Accessibility

| Key | Action |
| --- | --- |
| <kbd>Space</kbd> | Toggles |

- A real `<input type="checkbox">`, so screen readers announce checked, unchecked and mixed correctly.
- The whole label is clickable, giving a larger target.
- Works in Windows High Contrast (forced colors) mode.
