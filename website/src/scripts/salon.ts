import { prefersReducedMotion } from './dom'

/** Previous and next buttons and a progress marker for salon contributions. */

const contributions = [
  ...document.querySelectorAll<HTMLElement>('.salon-contribution'),
]
const dots = [
  ...document.querySelectorAll<HTMLAnchorElement>('.salon-progress-dot'),
]
let activeIndex = 0

function setActive(index: number) {
  activeIndex = index
  for (const dot of dots) {
    if (Number(dot.dataset['salonIndex']) === index)
      dot.setAttribute('aria-current', 'step')
    else dot.removeAttribute('aria-current')
  }
}

function focusContribution(index: number) {
  const bounded = Math.max(0, Math.min(contributions.length - 1, index))
  const target = contributions[bounded]
  if (!target) return
  target.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  })
  target.focus({ preventScroll: true })
  setActive(bounded)
}

for (const button of document.querySelectorAll<HTMLButtonElement>(
  '[data-salon-step]',
)) {
  button.addEventListener('click', () =>
    focusContribution(activeIndex + Number(button.dataset['salonStep'])),
  )
}
for (const dot of dots) {
  dot.addEventListener('click', (event) => {
    event.preventDefault()
    focusContribution(Number(dot.dataset['salonIndex']))
  })
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.target instanceof HTMLElement) {
          setActive(Number(entry.target.dataset['salonIndex']))
        }
      }
    },
    { rootMargin: '-40% 0px -55% 0px' },
  )
  for (const contribution of contributions) observer.observe(contribution)
}
