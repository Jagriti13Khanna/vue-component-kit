import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import VToastRegion from '../src/components/VToastRegion.vue'
import { useToast } from '../src/composables/useToast'
import { expectNoAxeViolations } from './axe'

describe('VToastRegion + useToast', () => {
  const toast = useToast()
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => {
    toast.clear()
    vi.useRealTimers()
  })

  it('renders live regions before any toast appears', () => {
    const w = mount(VToastRegion)
    expect(w.get('section').attributes('aria-label')).toBe('Notifications')
    expect(w.get('[aria-live="polite"]').attributes('role')).toBe('status')
    expect(w.get('[aria-live="assertive"]').attributes('role')).toBe('alert')
    w.unmount()
  })

  it('puts info toasts in the polite region and errors in the assertive one', async () => {
    const w = mount(VToastRegion)
    toast.show('Saved')
    toast.show({ message: 'Upload failed', tone: 'error' })
    await nextTick()
    expect(w.get('[aria-live="polite"]').text()).toContain('Saved')
    expect(w.get('[aria-live="assertive"]').text()).toContain('Upload failed')
    w.unmount()
  })

  it('auto-dismisses after the duration', async () => {
    const w = mount(VToastRegion)
    toast.show({ message: 'Copied', duration: 1000 })
    await nextTick()
    expect(w.findAll('.vck-toast')).toHaveLength(1)
    vi.advanceTimersByTime(1000)
    await nextTick()
    expect(w.findAll('.vck-toast')).toHaveLength(0)
    w.unmount()
  })

  it('pauses the timer while hovered or focused (WCAG 2.2.1)', async () => {
    const w = mount(VToastRegion)
    toast.show({ message: 'Hold on', duration: 1000 })
    await nextTick()
    await w.get('.vck-toast').trigger('focusin')
    vi.advanceTimersByTime(5000)
    await nextTick()
    expect(w.findAll('.vck-toast')).toHaveLength(1)
    await w.get('.vck-toast').trigger('focusout')
    vi.advanceTimersByTime(1000)
    await nextTick()
    expect(w.findAll('.vck-toast')).toHaveLength(0)
    w.unmount()
  })

  it('keeps error toasts until dismissed, and the dismiss button is keyboard operable', async () => {
    const w = mount(VToastRegion, { attachTo: document.body })
    toast.show({ message: 'Payment failed', tone: 'error' })
    await nextTick()
    vi.advanceTimersByTime(60_000)
    await nextTick()
    const dismiss = w.get('.vck-toast__dismiss')
    expect(dismiss.attributes('aria-label')).toBe('Dismiss notification')
    ;(dismiss.element as HTMLButtonElement).focus()
    expect(document.activeElement).toBe(dismiss.element)
    await dismiss.trigger('click')
    expect(w.findAll('.vck-toast')).toHaveLength(0)
    w.unmount()
  })

  it('has no axe violations with toasts shown', async () => {
    vi.useRealTimers()
    const w = mount(VToastRegion, { attachTo: document.body })
    toast.show({ title: 'Saved', message: 'Your changes are live', tone: 'success' })
    toast.show({ message: 'Could not sync', tone: 'error' })
    await nextTick()
    await expectNoAxeViolations(w.element)
    w.unmount()
  })
})
