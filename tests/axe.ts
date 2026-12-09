import axe from 'axe-core'
import { expect } from 'vitest'

/**
 * Runs axe-core against an element and fails with a readable list of violations.
 * `color-contrast` is off because jsdom has no layout or computed colors;
 * contrast is checked against the token values instead (see README).
 */
export async function expectNoAxeViolations(el: Element) {
  const results = await axe.run(el, {
    rules: {
      'color-contrast': { enabled: false },
      region: { enabled: false },
    },
  })
  const summary = results.violations.map(
    (v) => `${v.id}: ${v.help}\n  ${v.nodes.map((n) => n.html).join('\n  ')}`,
  )
  expect(summary, summary.join('\n\n')).toEqual([])
}
