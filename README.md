# Vue Component Kit

Accessible, token-driven UI components for **Vue 3 + TypeScript**.

Nine components — Button, Input, Select, Checkbox, Modal, Tabs, Accordion, Tooltip and Toast — built to **WCAG 2.2 AA**, themed with CSS custom properties, and tested with Vitest and axe-core.

![Every component in the light and dark themes](docs/public/screenshots/overview.png)

![A confirmation dialog with focus on the Cancel button](docs/public/screenshots/modal.png)

## Highlights

- **Keyboard first.** Each component follows its [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) pattern: arrow keys, Home/End, Escape, typeahead, roving focus.
- **Design tokens.** Color, spacing, radius, type and motion are `--vck-*` custom properties. Light and dark themes included; re-theme by overriding a handful of values.
- **Small and typed.** About 7 kB of JS gzipped, no runtime dependencies besides Vue, full TypeScript types for every prop.
- **SSR-safe.** Renders on the server (Nuxt, VitePress) without touching `document`.
- **Tested.** 68 tests cover behaviour, keyboard paths, server rendering and axe checks.

## Install

```bash
npm install vue-component-kit
```

## Usage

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
import { VButton, VModal, VSelect, VToastRegion, useToast } from 'vue-component-kit'

const open = ref(false)
const size = ref<string | null>(null)
const { show } = useToast()

function save() {
  open.value = false
  show({ message: 'Saved', tone: 'success' })
}
</script>

<template>
  <VButton @click="open = true">Edit size</VButton>

  <VModal v-model:open="open" title="Choose a size">
    <VSelect
      v-model="size"
      label="Size"
      :options="[
        { value: 's', label: 'Small' },
        { value: 'm', label: 'Medium' },
        { value: 'l', label: 'Large' },
      ]"
    />
    <template #footer="{ close }">
      <VButton variant="secondary" @click="close">Cancel</VButton>
      <VButton @click="save">Save</VButton>
    </template>
  </VModal>

  <VToastRegion />
</template>
```

Prefer global components? `app.use(VueComponentKit)` (the default export) registers them all.

### Theming

The kit follows the OS light/dark setting. Force a theme with `data-theme="light"` or `data-theme="dark"` on any ancestor, and override tokens to match your brand:

```css
:root {
  --vck-color-primary: #0f766e;
  --vck-color-primary-hover: #115e59;
  --vck-radius-md: 4px;
}
```

## Components

| Component | Pattern | Keyboard |
| --- | --- | --- |
| `VButton` | Native `<button>` | Enter, Space |
| `VInput` | Labelled `<input>` with hint/error | Native |
| `VSelect` | [Select-only combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/) | ↑ ↓ Home End Enter Space Esc Tab, typeahead |
| `VCheckbox` | Native checkbox, plus indeterminate | Space |
| `VModal` | [Modal dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) | Tab trapped, Esc closes |
| `VTabs` | [Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/), automatic or manual | ← → Home End |
| `VAccordion` | [Accordion](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/) | Enter Space ↑ ↓ Home End |
| `VTooltip` | [Tooltip](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/) | Shows on focus, Esc hides |
| `VToastRegion` + `useToast()` | Live-region notifications | Dismiss button |

Full props tables and live examples are in the docs.

## Accessibility notes

- **Focus is always visible:** a 2px ring with offset on `:focus-visible`, using a token that meets 3:1 contrast in both themes.
- **Modal** moves focus in on open, traps Tab and Shift+Tab, closes on Escape, locks page scroll, and returns focus to the trigger on close.
- **Select** keeps focus on the combobox and uses `aria-activedescendant`, so screen readers announce the highlighted option without focus jumping around.
- **Tooltip** meets SC 1.4.13: it can be dismissed with Escape, hovered without disappearing, and stays until you leave.
- **Toasts** live in polite (`status`) and assertive (`alert`) regions that exist from page load, so they're announced reliably. Timers pause on hover and focus, and errors never auto-dismiss (SC 2.2.1).
- **Reduced motion:** all durations are tokens that drop to `0ms` under `prefers-reduced-motion`.
- **Contrast:** text tokens meet 4.5:1, borders and focus 3:1, in both themes.
- **Target size:** default controls are 40–44px tall (SC 2.5.8 asks for 24px).

Automated tests run axe-core on every component, but jsdom can't compute colors, so contrast is checked against the token values instead. Automated tools catch only part of the picture. Test with VoiceOver or NVDA before shipping.

## Design decisions

- **Tokens over props for styling.** Components take props for behaviour and meaning (`variant`, `size`, `tone`), not for colors or spacing. Theming happens once, in CSS, so a brand change never touches templates.
- **Native elements first.** Button, Input and Checkbox wrap real form controls rather than rebuilding them, so focus, form submission and assistive tech support come from the browser. Select is the one custom control, because a native `<select>` can't be styled consistently across platforms.
- **Data-driven Tabs and Accordion.** An `items` array plus one named slot per item keeps the ARIA wiring (ids, `aria-controls`, roving `tabindex`) inside the component, so it can't be wired up wrong.
- **Global, unscoped class names (`.vck-*`).** Styles are low-specificity and predictable, so teams can override them without `:deep()` or `!important`.
- **`useToast()` as a tiny module-level store.** No provider or plugin needed. Call it from any component, render `<VToastRegion />` once.
- **Errors are announced and stay.** Error toasts use `role="alert"` and don't time out, and error text on fields is linked with `aria-describedby` and shown with an icon, not color alone.

## Develop

```bash
npm install
npm test            # Vitest + Vue Test Utils + axe-core
npm run build       # Type-check, then build dist/ (ESM, CJS, .d.ts, CSS)
npm run docs:dev    # VitePress docs with live examples
```

Project layout:

```
src/
  components/   One .vue file per component (logic, template, styles)
  composables/  useToast
  tokens/       tokens.css (themes), base.css (shared helpers)
tests/          One test file per component, plus SSR and export checks
docs/           VitePress site; component pages in docs/components
```

## License

MIT © Jagriti Khanna
