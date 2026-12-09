import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import VButton from '../src/components/VButton.vue'
import { expectNoAxeViolations } from './axe'

describe('VButton', () => {
  it('renders a native button with type="button" by default', () => {
    const w = mount(VButton, { slots: { default: 'Save' } })
    const btn = w.get('button')
    expect(btn.text()).toBe('Save')
    expect(btn.attributes('type')).toBe('button')
    expect(btn.classes()).toContain('vck-button--primary')
  })

  it('emits click, and is reachable/activatable by keyboard as a native button', async () => {
    const w = mount(VButton, { slots: { default: 'Go' }, attachTo: document.body })
    const btn = w.get('button')
    ;(btn.element as HTMLButtonElement).focus()
    expect(document.activeElement).toBe(btn.element)
    await btn.trigger('click')
    expect(w.emitted('click')).toHaveLength(1)
    w.unmount()
  })

  it('does not emit click when disabled', async () => {
    const w = mount(VButton, { props: { disabled: true }, slots: { default: 'Go' } })
    await w.get('button').trigger('click')
    expect(w.emitted('click')).toBeUndefined()
    expect(w.get('button').attributes()).toHaveProperty('disabled')
  })

  it('stays focusable but inert while loading, and exposes aria-busy', async () => {
    const w = mount(VButton, { props: { loading: true }, slots: { default: 'Saving' } })
    const btn = w.get('button')
    expect(btn.attributes('aria-busy')).toBe('true')
    expect(btn.attributes('aria-disabled')).toBe('true')
    expect(btn.attributes()).not.toHaveProperty('disabled')
    await btn.trigger('click')
    expect(w.emitted('click')).toBeUndefined()
  })

  it('has no axe violations', async () => {
    const w = mount(VButton, { slots: { default: 'Accessible' }, attachTo: document.body })
    await expectNoAxeViolations(w.element)
    w.unmount()
  })
})
