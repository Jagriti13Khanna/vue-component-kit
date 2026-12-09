<script setup lang="ts">
// A single static page used to take the README screenshots (`/showcase`, `/showcase?modal`).
import { onMounted, ref } from 'vue'
import { VAccordion, VButton, VCheckbox, VInput, VModal, VSelect, VTabs, VToastRegion, useToast } from 'vue-component-kit'

const fruits = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
]
const tabs = [
  { value: 'overview', label: 'Overview' },
  { value: 'specs', label: 'Specs' },
  { value: 'faq', label: 'FAQ' },
]
const items = [
  { value: 'a', title: 'How long does shipping take?' },
  { value: 'b', title: 'Can I return an item?' },
]
const themes = ['light', 'dark'] as const
const showModal = ref(false)
const { show, clear } = useToast()

onMounted(() => {
  showModal.value = location.search.includes('modal')
  clear()
  if (!showModal.value) show({ title: 'Saved', message: 'Your changes are live.', tone: 'success', duration: 0 })
})
</script>

<template>
  <div class="showcase">
    <section v-for="theme in themes" :key="theme" :data-theme="theme" class="showcase__panel" :aria-label="`${theme} theme`">
      <div class="showcase__row">
        <VButton>Primary</VButton>
        <VButton variant="secondary">Secondary</VButton>
        <VButton variant="ghost">Ghost</VButton>
        <VButton variant="danger">Delete</VButton>
      </div>
      <VInput label="Email" model-value="ada@" error="Enter a full email address" />
      <VSelect label="Fruit" :options="fruits" model-value="banana" />
      <div class="showcase__row">
        <VCheckbox label="Email updates" :model-value="true" />
        <VCheckbox label="Select all" indeterminate />
      </div>
      <VTabs label="Details" :tabs="tabs" model-value="overview">
        <template #overview><p class="showcase__text">A lightweight backpack for day hikes.</p></template>
      </VTabs>
      <VAccordion :items="items" :model-value="['a']">
        <template #a><p class="showcase__text">Most orders arrive in 2–4 working days.</p></template>
      </VAccordion>
      <VToastRegion v-if="theme === 'dark'" />
      <VModal v-if="theme === 'light'" v-model:open="showModal" title="Delete project?" description="This can't be undone." size="sm">
        <template #footer="{ close }">
          <VButton variant="secondary" @click="close">Cancel</VButton>
          <VButton variant="danger">Delete</VButton>
        </template>
      </VModal>
    </section>
  </div>
</template>

<style>
.showcase {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100vh;
}
.showcase__panel {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 40px;
  background: var(--vck-color-bg);
  color: var(--vck-color-text);
  font-family: var(--vck-font-family);
}
.showcase__row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.showcase__text {
  margin: 0;
}
</style>
