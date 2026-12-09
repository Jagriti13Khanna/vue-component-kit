// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import * as kit from '../src'

// Every component must render on the server (Nuxt, VitePress) without touching `document`.
describe('server rendering', () => {
  const cases: [string, () => ReturnType<typeof h>][] = [
    ['VButton', () => h(kit.VButton, null, () => 'Go')],
    ['VInput', () => h(kit.VInput, { label: 'Name' })],
    ['VSelect', () => h(kit.VSelect, { label: 'Fruit', options: [{ value: 'a', label: 'A' }] })],
    ['VCheckbox', () => h(kit.VCheckbox, { label: 'Agree' })],
    ['VModal', () => h(kit.VModal, { title: 'Hi', open: false })],
    ['VTabs', () => h(kit.VTabs, { label: 'T', tabs: [{ value: 'a', label: 'A' }] })],
    ['VAccordion', () => h(kit.VAccordion, { items: [{ value: 'a', title: 'A' }] })],
    ['VTooltip', () => h(kit.VTooltip, { text: 'Tip' }, { default: () => h('button', 'x') })],
    ['VToastRegion', () => h(kit.VToastRegion)],
  ]

  it.each(cases)('%s renders to a string', async (_name, render) => {
    const html = await renderToString(createSSRApp({ render }))
    expect(html.length).toBeGreaterThan(0)
  })
})
