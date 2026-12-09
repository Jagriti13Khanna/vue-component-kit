<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import { onMounted, watch } from 'vue'
import { VToastRegion } from 'vue-component-kit'

// Keep the kit's theme in step with the docs' light/dark switch.
const { isDark } = useData()
onMounted(() => {
  watch(isDark, (dark) => (document.documentElement.dataset.theme = dark ? 'dark' : 'light'), { immediate: true })
})
</script>

<template>
  <DefaultTheme.Layout>
    <template #layout-bottom>
      <ClientOnly><VToastRegion /></ClientOnly>
    </template>
  </DefaultTheme.Layout>
</template>
