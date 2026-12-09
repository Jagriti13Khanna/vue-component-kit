import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, nextTick, ref } from 'vue'
import VModal from '../src/components/VModal.vue'
import { expectNoAxeViolations } from './axe'

const Harness = defineComponent({
  components: { VModal },
  setup() {
    const open = ref(false)
    return { open }
  },
  template: `
    <div>
      <button id="opener" @click="open = true">Open</button>
      <VModal v-model:open="open" title="Delete file" description="This can't be undone.">
        <input id="first" aria-label="Reason" />
        <template #footer="{ close }">
          <button id="cancel" @click="close">Cancel</button>
          <button id="confirm">Delete</button>
        </template>
      </VModal>
    </div>
  `,
})

async function openModal() {
  const w = mount(Harness, { attachTo: document.body })
  const opener = w.get('#opener')
  ;(opener.element as HTMLElement).focus()
  await opener.trigger('click')
  await nextTick()
  await nextTick()
  const dialog = document.querySelector<HTMLElement>('[role="dialog"]')!
  return { w, opener: opener.element as HTMLElement, dialog }
}

const tab = (shift = false) =>
  document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: shift, bubbles: true }))

describe('VModal', () => {
  it('renders a labelled, described modal dialog', async () => {
    const { w, dialog } = await openModal()
    expect(dialog.getAttribute('aria-modal')).toBe('true')
    expect(document.getElementById(dialog.getAttribute('aria-labelledby')!)!.textContent).toBe('Delete file')
    expect(document.getElementById(dialog.getAttribute('aria-describedby')!)!.textContent).toBe("This can't be undone.")
    w.unmount()
  })

  it('moves focus into the dialog on open', async () => {
    const { w } = await openModal()
    expect(document.activeElement?.id).toBe('first')
    w.unmount()
  })

  it('traps Tab and Shift+Tab inside the dialog', async () => {
    const { w, dialog } = await openModal()
    document.getElementById('confirm')!.focus()
    tab()
    expect(dialog.contains(document.activeElement)).toBe(true)
    expect(document.activeElement?.classList.contains('vck-modal__close')).toBe(true)
    tab(true)
    expect(document.activeElement?.id).toBe('confirm')
    w.unmount()
  })

  it('closes on Escape and returns focus to the opener', async () => {
    const { w, opener } = await openModal()
    document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await nextTick()
    await nextTick()
    expect(document.querySelector('[role="dialog"]')).toBeNull()
    expect(document.activeElement).toBe(opener)
    w.unmount()
  })

  it('closes from the close button and from footer slot', async () => {
    const { w } = await openModal()
    document.querySelector<HTMLButtonElement>('.vck-modal__close')!.click()
    await nextTick()
    expect(document.querySelector('[role="dialog"]')).toBeNull()

    await w.get('#opener').trigger('click')
    await nextTick()
    document.querySelector<HTMLButtonElement>('#cancel')!.click()
    await nextTick()
    expect(document.querySelector('[role="dialog"]')).toBeNull()
    w.unmount()
  })

  it('locks page scroll while open', async () => {
    const { w } = await openModal()
    expect(document.body.style.overflow).toBe('hidden')
    document.querySelector<HTMLButtonElement>('.vck-modal__close')!.click()
    await nextTick()
    expect(document.body.style.overflow).toBe('')
    w.unmount()
  })

  it('has no axe violations when open', async () => {
    const { w, dialog } = await openModal()
    await expectNoAxeViolations(dialog)
    w.unmount()
  })
})
