<script setup lang="ts">
import { computed, ref, useId, watchEffect } from 'vue'

export interface CheckboxProps {
  /** Visible label. You can also use the default slot. */
  label?: string
  /** Extra description, linked with aria-describedby. */
  description?: string
  /** Shows the mixed state (e.g. "some items selected"). */
  indeterminate?: boolean
  /** Disables the checkbox. */
  disabled?: boolean
  /** Marks the checkbox as required. */
  required?: boolean
  /** Native name attribute. */
  name?: string
  /** Native value attribute. */
  value?: string
  /** Custom id. One is generated when omitted. */
  id?: string
}

const props = withDefaults(defineProps<CheckboxProps>(), {
  indeterminate: false,
  disabled: false,
  required: false,
})

const model = defineModel<boolean>({ default: false })

const autoId = useId()
const inputId = computed(() => props.id ?? `vck-checkbox-${autoId}`)
const descId = computed(() => `${inputId.value}-desc`)
const inputEl = ref<HTMLInputElement | null>(null)

// `indeterminate` is a DOM property, not an attribute, so set it directly.
watchEffect(
  () => {
    if (inputEl.value) inputEl.value.indeterminate = props.indeterminate
  },
  { flush: 'post' },
)
</script>

<template>
  <div class="vck-checkbox" :class="{ 'vck-checkbox--disabled': disabled }">
    <input
      :id="inputId"
      ref="inputEl"
      v-model="model"
      class="vck-checkbox__input"
      type="checkbox"
      :name="name"
      :value="value"
      :disabled="disabled"
      :required="required"
      :aria-describedby="description ? descId : undefined"
    />
    <div class="vck-checkbox__text">
      <label class="vck-checkbox__label" :for="inputId"><slot>{{ label }}</slot></label>
      <p v-if="description" :id="descId" class="vck-field__hint">{{ description }}</p>
    </div>
  </div>
</template>

<style>
.vck-checkbox {
  display: flex;
  align-items: flex-start;
  gap: var(--vck-space-2);
  font-family: var(--vck-font-family);
  color: var(--vck-color-text);
}
.vck-checkbox__input {
  appearance: none;
  flex: none;
  display: grid;
  place-content: center;
  width: 1.25rem;
  height: 1.25rem;
  margin: 0.125rem 0 0;
  border: 2px solid var(--vck-color-border);
  border-radius: var(--vck-radius-sm);
  background: var(--vck-color-surface-raised);
  cursor: pointer;
  transition:
    background-color var(--vck-duration-fast) var(--vck-easing),
    border-color var(--vck-duration-fast) var(--vck-easing);
}
.vck-checkbox__input::before {
  content: '';
  width: 0.7rem;
  height: 0.7rem;
  background: var(--vck-color-on-primary);
  clip-path: polygon(14% 44%, 0 65%, 50% 100%, 100% 16%, 80% 0%, 43% 62%);
  transform: scale(0);
  transition: transform var(--vck-duration-fast) var(--vck-easing);
}
.vck-checkbox__input:checked,
.vck-checkbox__input:indeterminate {
  background: var(--vck-color-primary);
  border-color: var(--vck-color-primary);
}
.vck-checkbox__input:checked::before {
  transform: scale(1);
}
.vck-checkbox__input:indeterminate::before {
  clip-path: inset(40% 5% 40% 5%);
  transform: scale(1);
}
.vck-checkbox__input:focus-visible {
  outline: var(--vck-focus-ring);
  outline-offset: var(--vck-focus-offset);
}
.vck-checkbox__label {
  cursor: pointer;
  line-height: var(--vck-line-height-normal);
}
.vck-checkbox--disabled {
  opacity: 0.55;
}
.vck-checkbox--disabled .vck-checkbox__input,
.vck-checkbox--disabled .vck-checkbox__label {
  cursor: not-allowed;
}
@media (forced-colors: active) {
  .vck-checkbox__input::before {
    background: CanvasText;
  }
}
</style>
