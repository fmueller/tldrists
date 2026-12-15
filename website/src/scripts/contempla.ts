/**
 * Keyboard control and random jumps for Contempla. Leaving returns to the
 * page the reader came from when it is on this site.
 */

const sequence = JSON.parse(
  document.getElementById('contempla-sequence')?.textContent ?? '[]',
) as string[]
const closeLink = document.querySelector<HTMLAnchorElement>(
  '[data-contempla-close]',
)
const RETURN_KEY = 'tldrists:contempla-return'

function sessionGet(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key)
  } catch {
    return null
  }
}

function sessionSet(key: string, value: string) {
  try {
    window.sessionStorage.setItem(key, value)
  } catch {
    // Without storage, leaving goes to the feed.
  }
}

// Remember where the reader entered Contempla from; stepping inside does not count.
const referrer = document.referrer ? new URL(document.referrer) : undefined
if (
  referrer &&
  referrer.origin === window.location.origin &&
  !referrer.pathname.includes('/contempla/')
) {
  sessionSet(RETURN_KEY, referrer.pathname + referrer.search)
}
const returnPath = sessionGet(RETURN_KEY)
if (closeLink && returnPath) closeLink.href = returnPath

function goToRandom() {
  const current = sequence.indexOf(window.location.pathname)
  if (sequence.length < 2) return
  let next = current
  while (next === current) next = Math.floor(Math.random() * sequence.length)
  const path = sequence[next]
  if (path) window.location.href = path
}

function follow(selector: string) {
  const link = document.querySelector<HTMLAnchorElement>(selector)
  if (link) window.location.href = link.href
}

document
  .querySelector('[data-contempla-random]')
  ?.addEventListener('click', goToRandom)
document.addEventListener('keydown', (event) => {
  if (
    event.target instanceof Element &&
    event.target.closest('input, select, textarea')
  )
    return
  if (event.metaKey || event.ctrlKey || event.altKey) return
  if (event.key === 'ArrowRight') follow('[data-contempla-next]')
  else if (event.key === 'ArrowLeft') follow('[data-contempla-previous]')
  else if (event.key === 'r' || event.key === 'R') goToRandom()
  else if (event.key === 'Escape') follow('[data-contempla-close]')
})
