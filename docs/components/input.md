<script setup>
import { ref, computed } from 'vue'
import { VInput } from 'vue-component-kit'
const name = ref('')
const email = ref('not-an-email')
const emailError = computed(() => (/^\S+@\S+\.\S+$/.test(email.value) ? undefined : 'Enter an email like name@example.com'))
</script>

# Input

A labelled text field with hint and error messages.

<Demo>
  <VInput v-model="name" label="Full name" hint="As it appears on your ID" autocomplete="name" />
  <VInput v-model="email" label="Email" type="email" required :error="emailError" autocomplete="email" />
  <VInput label="Disabled" model-value="Can't change this" disabled />
</Demo>

```vue
<VInput
  v-model="email"
  label="Email"
  type="email"
  autocomplete="email"
  hint="We'll never share it"
  :error="emailError"
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `v-model` | `string \| number` | `''` | Field value |
| `label` | `string` | — | **Required.** Visible label |
| `type` | `'text' \| 'email' \| 'password' \| 'search' \| 'tel' \| 'url' \| 'number'` | `'text'` | Input type |
| `hint` | `string` | — | Helper text, linked via `aria-describedby` |
| `error` | `string` | — | Error message; sets `aria-invalid` |
| `placeholder` | `string` | — | Example text (not a label) |
| `required` | `boolean` | `false` | Marks as required |
| `disabled` | `boolean` | `false` | Disables the field |
| `autocomplete` | `string` | — | Autofill token (SC 1.3.5) |
| `id` | `string` | auto | Custom id |

Other attributes (`name`, `inputmode`, `maxlength`…) go straight to the `<input>`.

## Accessibility

- The `<label>` is always visible and linked with `for`/`id`.
- Hint and error are read with the field via `aria-describedby`; the error is listed first.
- Errors use color **and** an icon and text, never color alone (SC 1.4.1).
