import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { h } from 'vue'
import VTooltip from '../src/components/VTooltip.vue'
import { expectNoAxeViolations } from './axe'

function setup(delay = 300) {
  return mount(VTooltip, {
    props: { text: 'Copy link', delay },
    slots: {
      default: ({ triggerProps }: { triggerProps: Record<string, string> }) =>
        h('button', { ...triggerProps, type: 'button', 'aria-label': 'Copy' }, '⧉'),
    },
    attachTo: document.body,
  })
}

const isVisible = (w: ReturnType<typeof setup>) => w.get('[role="tooltip"]').classes().includes('vck-tooltip__bubble--visible')

describe('VTooltip', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('links the trigger to the tooltip with aria-describedby', () => {
    const w = setup()
    const tip = w.get('[role="tooltip"]')
    expect(w.get('button').attributes('aria-describedby')).toBe(tip.attributes('id'))
    w.unmount()
  })

  it('shows immediately on keyboard focus and hides on blur', async () => {
    const w = setup()
    await w.get('button').trigger('focusin')
    expect(isVisible(w)).toBe(true)
    await w.get('button').trigger('focusout')
    expect(isVisible(w)).toBe(false)
    w.unmount()
  })

  it('shows on hover after the delay', async () => {
    const w = setup(300)
    await w.trigger('mouseenter')
    expect(isVisible(w)).toBe(false)
    vi.advanceTimersByTime(300)
    await w.vm.$nextTick()
    expect(isVisible(w)).toBe(true)
    await w.trigger('mouseleave')
    expect(isVisible(w)).toBe(false)
    w.unmount()
  })

  it('can be dismissed with Escape without moving focus (WCAG 1.4.13)', async () => {
    const w = setup()
    const btn = w.get('button').element as HTMLElement
    btn.focus()
    await w.get('button').trigger('focusin')
    expect(isVisible(w)).toBe(true)
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await w.vm.$nextTick()
    expect(isVisible(w)).toBe(false)
    expect(document.activeElement).toBe(btn)
    w.unmount()
  })

  it('has no axe violations', async () => {
    vi.useRealTimers()
    const w = setup()
    await expectNoAxeViolations(w.element)
    w.unmount()
  })
})
