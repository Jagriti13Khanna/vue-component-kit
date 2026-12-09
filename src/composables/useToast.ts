import { readonly, shallowReactive } from 'vue'

export type ToastTone = 'info' | 'success' | 'warning' | 'error'

export interface ToastOptions {
  /** Main message. */
  message: string
  /** Optional bold title above the message. */
  title?: string
  /** Visual tone. `error` toasts are announced assertively (role="alert"). */
  tone?: ToastTone
  /** Auto-dismiss after this many ms. `0` keeps it until dismissed. Default 6000. */
  duration?: number
}

export interface Toast extends Required<Omit<ToastOptions, 'title'>> {
  id: number
  title?: string
}

const toasts = shallowReactive<Toast[]>([])
let nextId = 1

/** Show and dismiss toasts from anywhere. Render one `<VToastRegion />` near the root of your app. */
export function useToast() {
  function show(options: ToastOptions | string): number {
    const opts = typeof options === 'string' ? { message: options } : options
    const toast: Toast = {
      id: nextId++,
      tone: 'info',
      // Errors stay until dismissed so nobody misses them (WCAG 2.2.1 timing).
      duration: opts.tone === 'error' ? 0 : 6000,
      ...opts,
    }
    toasts.push(toast)
    return toast.id
  }

  function dismiss(id: number) {
    const i = toasts.findIndex((t) => t.id === id)
    if (i !== -1) toasts.splice(i, 1)
  }

  function clear() {
    toasts.splice(0, toasts.length)
  }

  return { toasts: readonly(toasts), show, dismiss, clear }
}
