import { mount, type VueWrapper } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import VSelect from '../src/components/VSelect.vue'
import { expectNoAxeViolations } from './axe'

const options = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry', disabled: true },
  { value: 'date', label: 'Date' },
]

function setup(modelValue: string | null = null) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const w: VueWrapper<any> = mount(VSelect, {
    props: {
      label: 'Fruit',
      options,
      modelValue,
      'onUpdate:modelValue': (v: string | null) => w.setProps({ modelValue: v }),
    },
    attachTo: document.body,
  })
  const combo = w.get('[role="combobox"]')
  ;(combo.element as HTMLElement).focus()
  return { w, combo, key: (key: string, init: KeyboardEventInit = {}) => combo.trigger('keydown', { key, ...init }) }
}

const activeLabel = (w: VueWrapper<any>) => {
  const id = w.get('[role="combobox"]').attributes('aria-activedescendant')
  return id ? w.get(`#${id}`).text() : undefined
}

describe('VSelect', () => {
  it('exposes combobox/listbox roles and is labelled', () => {
    const { w, combo } = setup()
    expect(combo.attributes('aria-expanded')).toBe('false')
    expect(combo.attributes('aria-haspopup')).toBe('listbox')
    const label = w.get(`#${combo.attributes('aria-labelledby')}`)
    expect(label.text()).toBe('Fruit')
    expect(w.get(`#${combo.attributes('aria-controls')}`).attributes('role')).toBe('listbox')
    w.unmount()
  })

  it('opens with ArrowDown and highlights the first option', async () => {
    const { w, combo, key } = setup()
    await key('ArrowDown')
    expect(combo.attributes('aria-expanded')).toBe('true')
    expect(activeLabel(w)).toBe('Apple')
    w.unmount()
  })

  it('opens on the selected option', async () => {
    const { w, key } = setup('date')
    await key('Enter')
    expect(activeLabel(w)).toBe('Date')
    w.unmount()
  })

  it('moves with arrows, skips disabled options, and selects with Enter', async () => {
    const { w, combo, key } = setup()
    await key('ArrowDown') // open → Apple
    await key('ArrowDown') // Banana
    await key('ArrowDown') // Cherry is disabled → Date
    expect(activeLabel(w)).toBe('Date')
    await key('Enter')
    expect(w.props('modelValue')).toBe('date')
    expect(combo.attributes('aria-expanded')).toBe('false')
    expect(combo.text()).toContain('Date')
    expect(document.activeElement).toBe(combo.element)
    w.unmount()
  })

  it('supports Home, End and Space', async () => {
    const { w, key } = setup()
    await key('End')
    expect(activeLabel(w)).toBe('Date')
    await key('Home')
    expect(activeLabel(w)).toBe('Apple')
    await key(' ')
    expect(w.props('modelValue')).toBe('apple')
    w.unmount()
  })

  it('closes with Escape without changing the value', async () => {
    const { w, combo, key } = setup('banana')
    await key('ArrowDown')
    await key('ArrowDown')
    await key('Escape')
    expect(combo.attributes('aria-expanded')).toBe('false')
    expect(w.props('modelValue')).toBe('banana')
    w.unmount()
  })

  it('jumps to an option by typing its first letter', async () => {
    const { w, key } = setup()
    await key('ArrowDown')
    await key('d')
    expect(activeLabel(w)).toBe('Date')
    w.unmount()
  })

  it('marks the selected option with aria-selected', async () => {
    const { w, key } = setup('banana')
    await key('ArrowDown')
    const selected = w.findAll('[role="option"][aria-selected="true"]')
    expect(selected).toHaveLength(1)
    expect(selected[0].text()).toBe('Banana')
    w.unmount()
  })

  it('selects with a pointer click', async () => {
    const { w, combo } = setup()
    await combo.trigger('click')
    await w.findAll('[role="option"]')[1].trigger('click')
    expect(w.props('modelValue')).toBe('banana')
    w.unmount()
  })

  it('has no axe violations when open', async () => {
    const { w, key } = setup('apple')
    await key('ArrowDown')
    await expectNoAxeViolations(w.element)
    w.unmount()
  })
})
