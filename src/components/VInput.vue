<script setup lang="ts">
import { computed, useId } from 'vue'

export interface InputProps {
  /** Visible label. Required — placeholders are not labels. */
  label: string
  /** Input type. */
  type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number'
  /** Helper text shown under the field and linked with aria-describedby. */
  hint?: string
  /** Error message. Sets aria-invalid and is announced with the field. */
  error?: string
  /** Placeholder text (use for examples, not instructions). */
  placeholder?: string
  /** Marks the field as required. */
  required?: boolean
  /** Disables the field. */
  disabled?: boolean
  /** HTML autocomplete token, e.g. `email` (helps WCAG 1.3.5). */
  autocomplete?: string
  /** Custom id. One is generated when omitted. */
  id?: string
}

const props = withDefaults(defineProps<InputProps>(), {
  type: 'text',
  required: false,
  disabled: false,
})

defineOptions({ inheritAttrs: false })

const model = defineModel<string | number>({ default: '' })

const autoId = useId()
const inputId = computed(() => props.id ?? `vck-input-${autoId}`)
const hintId = computed(() => `${inputId.value}-hint`)
const errorId = computed(() => `${inputId.value}-error`)
const describedBy = computed(
  () =>
    [props.error ? errorId.value : null, props.hint ? hintId.value : null]
      .filter(Boolean)
      .join(' ') || undefined,
)
</script>

<template>
  <div class="vck-field vck-input" :class="{ 'vck-input--invalid': !!error }">
    <label class="vck-field__label" :for="inputId">
      {{ label }}<span v-if="required" class="vck-field__required" aria-hidden="true">*</span>
    </label>
    <input
      v-bind="$attrs"
      :id="inputId"
      v-model="model"
      class="vck-input__control"
      :type="type"
      :placeholder="placeholder"
      :required="required"
      :disabled="disabled"
      :autocomplete="autocomplete"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="describedBy"
    />
    <p v-if="hint" :id="hintId" class="vck-field__hint">{{ hint }}</p>
    <p v-if="error" :id="errorId" class="vck-field__error">
      <span aria-hidden="true">⚠</span>{{ error }}
    </p>
  </div>
</template>

<style>
.vck-input__control {
  min-height: var(--vck-control-height-md);
  padding: 0 var(--vck-space-3);
  border: 1px solid var(--vck-color-border);
  border-radius: var(--vck-radius-md);
  background: var(--vck-color-surface-raised);
  color: var(--vck-color-text);
  font: inherit;
  font-size: var(--vck-font-size-md);
  transition: border-color var(--vck-duration-fast) var(--vck-easing);
}
.vck-input__control::placeholder {
  color: var(--vck-color-text-muted);
}
.vck-input__control:focus-visible {
  outline: var(--vck-focus-ring);
  outline-offset: var(--vck-focus-offset);
}
.vck-input__control:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.vck-input--invalid .vck-input__control {
  border-color: var(--vck-color-danger);
  border-width: 2px;
}
</style>
