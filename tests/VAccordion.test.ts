import { mount, type VueWrapper } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import VAccordion from '../src/components/VAccordion.vue'
import { expectNoAxeViolations } from './axe'

const items = [
  { value: 'a', title: 'Shipping' },
  { value: 'b', title: 'Returns' },
  { value: 'c', title: 'Warranty' },
]

function setup(multiple = false, modelValue: string[] = []) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const w: VueWrapper<any> = mount(VAccordion, {
    props: { items, multiple, modelValue, 'onUpdate:modelValue': (v: string[]) => w.setProps({ modelValue: v }) },
    slots: { a: 'Ships in 2 days', b: '30-day returns', c: 'One year' },
    attachTo: document.body,
  })
  return { w, triggers: () => w.findAll('button') }
}

describe('VAccordion', () => {
  it('wraps triggers in headings and links them to regions', () => {
    const { w, triggers } = setup()
    expect(w.findAll('h3')).toHaveLength(3)
    const t = triggers()[0]
    expect(t.attributes('aria-expanded')).toBe('false')
    const panel = w.get(`#${t.attributes('aria-controls')}`)
    expect(panel.attributes('role')).toBe('region')
    expect(panel.attributes('aria-labelledby')).toBe(t.attributes('id'))
    w.unmount()
  })

  it('toggles a section and updates aria-expanded (single mode closes others)', async () => {
    const { w, triggers } = setup()
    await triggers()[0].trigger('click')
    expect(w.props('modelValue')).toEqual(['a'])
    expect(triggers()[0].attributes('aria-expanded')).toBe('true')
    await triggers()[1].trigger('click')
    expect(w.props('modelValue')).toEqual(['b'])
    await triggers()[1].trigger('click')
    expect(w.props('modelValue')).toEqual([])
    w.unmount()
  })

  it('keeps several open in multiple mode', async () => {
    const { w, triggers } = setup(true)
    await triggers()[0].trigger('click')
    await triggers()[2].trigger('click')
    expect(w.props('modelValue')).toEqual(['a', 'c'])
    w.unmount()
  })

  it('moves focus with ArrowDown, ArrowUp, Home and End', async () => {
    const { w, triggers } = setup()
    const els = triggers().map((t) => t.element as HTMLElement)
    els[0].focus()
    await triggers()[0].trigger('keydown', { key: 'ArrowDown' })
    expect(document.activeElement).toBe(els[1])
    await triggers()[1].trigger('keydown', { key: 'End' })
    expect(document.activeElement).toBe(els[2])
    await triggers()[2].trigger('keydown', { key: 'ArrowDown' })
    expect(document.activeElement).toBe(els[0])
    await triggers()[0].trigger('keydown', { key: 'ArrowUp' })
    expect(document.activeElement).toBe(els[2])
    await triggers()[2].trigger('keydown', { key: 'Home' })
    expect(document.activeElement).toBe(els[0])
    w.unmount()
  })

  it('respects headingLevel', () => {
    const w = mount(VAccordion, { props: { items, headingLevel: 2 } })
    expect(w.findAll('h2')).toHaveLength(3)
  })

  it('has no axe violations with a section open', async () => {
    const { w } = setup(false, ['a'])
    await expectNoAxeViolations(w.element)
    w.unmount()
  })
})
