import type { App, Plugin } from 'vue'
import './tokens/tokens.css'
import './tokens/base.css'

import VAccordion from './components/VAccordion.vue'
import VButton from './components/VButton.vue'
import VCheckbox from './components/VCheckbox.vue'
import VInput from './components/VInput.vue'
import VModal from './components/VModal.vue'
import VSelect from './components/VSelect.vue'
import VTabs from './components/VTabs.vue'
import VToastRegion from './components/VToastRegion.vue'
import VTooltip from './components/VTooltip.vue'

export { VAccordion, VButton, VCheckbox, VInput, VModal, VSelect, VTabs, VToastRegion, VTooltip }
export { useToast } from './composables/useToast'

export type { AccordionItem, AccordionProps } from './components/VAccordion.vue'
export type { ButtonProps } from './components/VButton.vue'
export type { CheckboxProps } from './components/VCheckbox.vue'
export type { InputProps } from './components/VInput.vue'
export type { ModalProps } from './components/VModal.vue'
export type { SelectOption, SelectProps } from './components/VSelect.vue'
export type { TabItem, TabsProps } from './components/VTabs.vue'
export type { ToastRegionProps } from './components/VToastRegion.vue'
export type { TooltipProps } from './components/VTooltip.vue'
export type { Toast, ToastOptions, ToastTone } from './composables/useToast'

const components = { VAccordion, VButton, VCheckbox, VInput, VModal, VSelect, VTabs, VToastRegion, VTooltip }

/** Optional plugin: `app.use(VueComponentKit)` registers every component globally. */
const VueComponentKit: Plugin = {
  install(app: App) {
    for (const [name, component] of Object.entries(components)) app.component(name, component)
  },
}

export default VueComponentKit
