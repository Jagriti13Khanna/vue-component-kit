import { mount, type VueWrapper } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import VTabs from '../src/components/VTabs.vue'
import { expectNoAxeViolations } from './axe'

const tabs = [
  { value: 'one', label: 'One' },
  { value: 'two', label: 'Two' },
  { value: 'three', label: 'Three', disabled: true },
  { value: 'four', label: 'Four' },
]

function setup(activation: 'automatic' | 'manual' = 'automatic') {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const w: VueWrapper<any> = mount(VTabs, {
    props: {
      tabs,
      label: 'Example',
      activation,
      modelValue: 'one',
      'onUpdate:modelValue': (v: string | undefined) => w.setProps({ modelValue: v }),
    },
    slots: { one: 'Panel one', two: 'Panel two', three: 'Panel three', four: 'Panel four' },
    attachTo: document.body,
  })
  const tabEls = () => w.findAll('[role="tab"]')
  ;(tabEls()[0].element as HTMLElement).focus()
  const key = async (k: string) => {
    await (document.activeElement as HTMLElement).dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }))
    await nextTick()
    await nextTick()
  }
  return { w, tabEls, key }
}

describe('VTabs', () => {
  it('wires tablist, tab and tabpanel roles together', () => {
    const { w, tabEls } = setup()
    expect(w.get('[role="tablist"]').attributes('aria-label')).toBe('Example')
    const first = tabEls()[0]
    const panel = w.get(`#${first.attributes('aria-controls')}`)
    expect(panel.attributes('role')).toBe('tabpanel')
    expect(panel.attributes('aria-labelledby')).toBe(first.attributes('id'))
    expect(panel.text()).toBe('Panel one')
    w.unmount()
  })

  it('uses roving tabindex', () => {
    const { w, tabEls } = setup()
    expect(tabEls().map((t) => t.attributes('tabindex'))).toEqual(['0', '-1', '-1', '-1'])
    w.unmount()
  })

  it('ArrowRight/ArrowLeft move and select (automatic), skipping disabled and wrapping', async () => {
    const { w, key } = setup()
    await key('ArrowRight')
    expect(document.activeElement?.textContent?.trim()).toBe('Two')
    expect(w.props('modelValue')).toBe('two')
    await key('ArrowRight') // skips Three
    expect(w.props('modelValue')).toBe('four')
    await key('ArrowRight') // wraps
    expect(w.props('modelValue')).toBe('one')
    await key('ArrowLeft')
    expect(w.props('modelValue')).toBe('four')
    w.unmount()
  })

  it('Home and End jump to the first and last tab', async () => {
    const { w, key } = setup()
    await key('End')
    expect(w.props('modelValue')).toBe('four')
    await key('Home')
    expect(w.props('modelValue')).toBe('one')
    w.unmount()
  })

  it('manual activation: arrows move focus only, Enter selects', async () => {
    const { w, key } = setup('manual')
    await key('ArrowRight')
    expect(document.activeElement?.textContent?.trim()).toBe('Two')
    expect(w.props('modelValue')).toBe('one')
    await key('Enter')
    expect(w.props('modelValue')).toBe('two')
    w.unmount()
  })

  it('shows only the selected panel', async () => {
    const { w, key } = setup()
    await key('ArrowRight')
    const visible = w.findAll('[role="tabpanel"]').filter((p) => (p.element as HTMLElement).style.display !== 'none')
    expect(visible).toHaveLength(1)
    expect(visible[0].text()).toBe('Panel two')
    w.unmount()
  })

  it('has no axe violations', async () => {
    const { w } = setup()
    await expectNoAxeViolations(w.element)
    w.unmount()
  })
})
