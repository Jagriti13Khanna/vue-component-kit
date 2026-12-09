import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import VInput from '../src/components/VInput.vue'
import { expectNoAxeViolations } from './axe'

describe('VInput', () => {
  it('links the label to the input', () => {
    const w = mount(VInput, { props: { label: 'Email' } })
    const id = w.get('input').attributes('id')
    expect(id).toBeTruthy()
    expect(w.get('label').attributes('for')).toBe(id)
  })

  it('supports v-model', async () => {
    const w = mount(VInput, {
      props: { label: 'Name', modelValue: 'Ada', 'onUpdate:modelValue': (v: string | number) => w.setProps({ modelValue: v }) },
    })
    expect((w.get('input').element as HTMLInputElement).value).toBe('Ada')
    await w.get('input').setValue('Grace')
    expect(w.props('modelValue')).toBe('Grace')
  })

  it('describes the input with hint and error, and marks it invalid', () => {
    const w = mount(VInput, { props: { label: 'Email', hint: 'We never share it', error: 'Enter a valid email' } })
    const input = w.get('input')
    const ids = input.attributes('aria-describedby')!.split(' ')
    expect(ids).toHaveLength(2)
    for (const id of ids) expect(w.find(`#${id}`).exists()).toBe(true)
    expect(input.attributes('aria-invalid')).toBe('true')
  })

  it('passes extra attributes to the input, not the wrapper', () => {
    const w = mount(VInput, { props: { label: 'Email' }, attrs: { name: 'email', inputmode: 'email' } })
    expect(w.get('input').attributes('name')).toBe('email')
    expect(w.element.getAttribute('name')).toBeNull()
  })

  it('is focusable with the keyboard', () => {
    const w = mount(VInput, { props: { label: 'Search' }, attachTo: document.body })
    ;(w.get('input').element as HTMLInputElement).focus()
    expect(document.activeElement).toBe(w.get('input').element)
    w.unmount()
  })

  it('has no axe violations (with error state)', async () => {
    const w = mount(VInput, {
      props: { label: 'Email', hint: 'Work email', error: 'Required', required: true },
      attachTo: document.body,
    })
    await expectNoAxeViolations(w.element)
    w.unmount()
  })
})
