import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import VCheckbox from '../src/components/VCheckbox.vue'
import { expectNoAxeViolations } from './axe'

describe('VCheckbox', () => {
  it('renders a native checkbox linked to its label', () => {
    const w = mount(VCheckbox, { props: { label: 'Subscribe' } })
    const input = w.get('input[type="checkbox"]')
    expect(w.get('label').attributes('for')).toBe(input.attributes('id'))
    expect(w.get('label').text()).toBe('Subscribe')
  })

  it('toggles v-model when activated (Space on a native checkbox fires click)', async () => {
    const w = mount(VCheckbox, { props: { label: 'Agree', modelValue: false }, attachTo: document.body })
    const input = w.get('input').element as HTMLInputElement
    input.click()
    await w.vm.$nextTick()
    expect(w.emitted('update:modelValue')).toEqual([[true]])
    w.unmount()
  })

  it('sets the indeterminate DOM property', async () => {
    const w = mount(VCheckbox, { props: { label: 'All', indeterminate: true } })
    expect((w.get('input').element as HTMLInputElement).indeterminate).toBe(true)
    await w.setProps({ indeterminate: false })
    expect((w.get('input').element as HTMLInputElement).indeterminate).toBe(false)
  })

  it('links the description with aria-describedby', () => {
    const w = mount(VCheckbox, { props: { label: 'Emails', description: 'About once a month' } })
    const id = w.get('input').attributes('aria-describedby')!
    expect(w.get(`#${id}`).text()).toBe('About once a month')
  })

  it('has no axe violations', async () => {
    const w = mount(VCheckbox, { props: { label: 'Remember me', description: 'On this device' }, attachTo: document.body })
    await expectNoAxeViolations(w.element)
    w.unmount()
  })
})
