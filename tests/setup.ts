import { config } from '@vue/test-utils'
import { afterEach } from 'vitest'
import { Fragment, defineComponent, h } from 'vue'

// Vue Test Utils stubs <TransitionGroup> with a wrapper element, which would break the
// list markup that axe checks. This stub renders the real tag without animating.
config.global.stubs = {
  transition: true,
  'transition-group': defineComponent({
    inheritAttrs: false,
    props: { tag: String },
    setup(props, { slots, attrs }) {
      return () => (props.tag ? h(props.tag, { class: attrs.class }, slots.default?.()) : h(Fragment, slots.default?.()))
    },
  }),
}

// jsdom gaps used by the components.
if (typeof Element !== 'undefined' && !Element.prototype.scrollIntoView) Element.prototype.scrollIntoView = () => {}

afterEach(() => {
  if (typeof document === 'undefined') return
  document.body.innerHTML = ''
  document.body.removeAttribute('style')
})
