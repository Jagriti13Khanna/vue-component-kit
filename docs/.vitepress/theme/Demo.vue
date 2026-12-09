<script setup lang="ts">
defineProps<{ label?: string }>()
</script>

<template>
  <section class="demo" :aria-label="label ?? 'Live example'">
    <div class="demo__stage"><slot /></div>
  </section>
</template>
