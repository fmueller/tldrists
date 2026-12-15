import type { ClientStrings } from '../i18n/ui'

let cachedStrings: ClientStrings | undefined

/** Interface copy for client scripts, rendered into the page as JSON by the layout. */
export function strings(): ClientStrings {
  if (cachedStrings) return cachedStrings
  const element = document.getElementById('client-strings')
  cachedStrings = JSON.parse(element?.textContent ?? '{}') as ClientStrings
  return cachedStrings
}

let toastTimer: number | undefined

export function showToast(message: string) {
  const region = document.getElementById('toast-region')
  if (!region) return
  const toast = document.createElement('div')
  toast.className = 'toast'
  toast.textContent = message
  region.replaceChildren(toast)
  window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => region.replaceChildren(), 2600)
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
