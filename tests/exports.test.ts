import { createApp } from 'vue'
import { describe, expect, it } from 'vitest'
import VueComponentKit, * as kit from '../src'

describe('package entry', () => {
  it('exports every component and the toast composable', () => {
    for (const name of ['VAccordion', 'VButton', 'VCheckbox', 'VInput', 'VModal', 'VSelect', 'VTabs', 'VToastRegion', 'VTooltip', 'useToast'])
      expect(kit).toHaveProperty(name)
  })

  it('plugin registers components globally', () => {
    const app = createApp({})
    app.use(VueComponentKit)
    expect(app.component('VButton')).toBeTruthy()
    expect(app.component('VModal')).toBeTruthy()
  })
})
