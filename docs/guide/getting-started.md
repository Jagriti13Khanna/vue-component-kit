# Getting started

## Install

```bash
npm install vue-component-kit
```

`vue` 3.4 or newer is a peer dependency.

## Use

Import the stylesheet once, then import components where you need them:

```ts
// main.ts
import { createApp } from 'vue'
import 'vue-component-kit/style.css'
import App from './App.vue'

createApp(App).mount('#app')
```

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { VButton, VInput } from 'vue-component-kit'

const email = ref('')
</script>

<template>
  <VInput v-model="email" label="Email" type="email" autocomplete="email" />
  <VButton @click="console.log(email)">Subscribe</VButton>
</template>
```

Prefer global registration? Use the plugin:

```ts
import VueComponentKit from 'vue-component-kit'
app.use(VueComponentKit) // registers <VButton>, <VModal>, …
```

## Themes

The kit follows the operating system's light/dark setting. To force one, set `data-theme` on any ancestor (usually `<html>`):

```html
<html data-theme="dark">
```

See [Design tokens](./tokens) to customise colors, spacing and type.
