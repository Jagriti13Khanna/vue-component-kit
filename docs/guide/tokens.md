# Design tokens

All styling comes from CSS custom properties prefixed with `--vck-`. Override them on `:root` (or any container) to re-theme.

```css
:root {
  --vck-color-primary: #0f766e;
  --vck-color-primary-hover: #115e59;
  --vck-radius-md: 4px;
}
```

## Color

| Token | Light | Dark | Used for |
| --- | --- | --- | --- |
| `--vck-color-bg` | `#ffffff` | `#0f1115` | Page background |
| `--vck-color-surface` | `#f6f7f9` | `#181b21` | Hover fills, subtle areas |
| `--vck-color-surface-raised` | `#ffffff` | `#20242b` | Controls, dialogs, menus |
| `--vck-color-text` | `#1b1f24` | `#e6e8eb` | Body text |
| `--vck-color-text-muted` | `#545d68` | `#a3abb5` | Hints, placeholders |
| `--vck-color-border` | `#6e7781` | `#8b949e` | Control borders (≥ 3:1) |
| `--vck-color-border-subtle` | `#d0d7de` | `#30363d` | Dividers (decorative) |
| `--vck-color-primary` | `#4338ca` | `#a5b4fc` | Primary actions, selection |
| `--vck-color-on-primary` | `#ffffff` | `#1e1b4b` | Text on primary |
| `--vck-color-danger` | `#b42318` | `#fda29b` | Errors, destructive actions |
| `--vck-color-success` | `#067647` | `#75e0a7` | Success toasts |
| `--vck-color-warning` | `#8a4b00` | `#fec84b` | Warning toasts |
| `--vck-color-focus` | `#1d4ed8` | `#93c5fd` | Focus ring |

Text pairs meet WCAG AA (4.5:1). Borders, focus rings and selected states meet the 3:1 non-text contrast rule (SC 1.4.11).

## Spacing

A 4px-based scale: `--vck-space-1` (4px) · `-2` (8px) · `-3` (12px) · `-4` (16px) · `-5` (24px) · `-6` (32px) · `-7` (48px).

## Radius

`--vck-radius-sm` (4px) · `--vck-radius-md` (8px) · `--vck-radius-lg` (12px) · `--vck-radius-full`.

## Typography

| Token | Value |
| --- | --- |
| `--vck-font-family` | System UI stack |
| `--vck-font-size-sm / md / lg / xl` | 14 / 16 / 18 / 22px |
| `--vck-font-weight-regular / medium / bold` | 400 / 500 / 650 |
| `--vck-line-height-tight / normal` | 1.25 / 1.5 |

## Motion

`--vck-duration-fast` (120ms), `--vck-duration-normal` (200ms) and `--vck-easing`. Both durations drop to `0ms` when the user has **reduce motion** turned on.
