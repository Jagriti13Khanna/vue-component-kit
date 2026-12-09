# Accessibility

The kit targets **WCAG 2.2 level AA**. Each component page lists its keyboard support. This page covers what applies everywhere.

## What every component does

- **Keyboard:** everything that works with a pointer works with a keyboard, following the [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) patterns.
- **Visible focus:** a 2px ring in `--vck-color-focus` with a 2px offset, shown on `:focus-visible` (SC 2.4.7, 2.4.11).
- **Names and states:** labels are real `<label>` elements or `aria-labelledby`; states like `aria-expanded`, `aria-selected` and `aria-invalid` stay in sync.
- **Target size:** default controls are 40–44px tall, above the 24px minimum (SC 2.5.8).
- **Reduced motion:** all transitions use duration tokens that become `0ms` under `prefers-reduced-motion: reduce`.
- **Contrast:** token pairs meet 4.5:1 for text and 3:1 for UI parts in both themes.

## How it's tested

- Unit tests drive each component with the keyboard (arrows, Home/End, Escape, Tab, typeahead).
- [axe-core](https://github.com/dequelabs/axe-core) runs on each component in its interesting states (open, invalid, with toasts).
- jsdom can't compute colors, so axe's color-contrast rule is off in tests; contrast is checked against the token values instead.

Automated checks catch roughly a third of issues. Test with a real screen reader (VoiceOver, NVDA) before shipping.

## What's on you

- Give every `VInput`, `VSelect` and `VTabs` a meaningful `label`.
- Give icon-only buttons an `aria-label`.
- Keep tooltip text short and non-essential; put anything important in the page itself.
- Use `tone: 'error'` toasts sparingly — they interrupt screen reader users.
