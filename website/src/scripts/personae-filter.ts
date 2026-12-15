/** Search and circle filter for the Persona directory; `?circle=<id>` preselects a circle. */

const search = document.querySelector<HTMLInputElement>('[data-persona-search]')
const chips = [
  ...document.querySelectorAll<HTMLButtonElement>('[data-circle-chip]'),
]
const rows = [...document.querySelectorAll<HTMLElement>('.persona-row')]
const emptyState = document.querySelector<HTMLElement>('[data-personae-empty]')
const language = document.documentElement.lang

const requestedCircle =
  new URLSearchParams(window.location.search).get('circle') ?? ''
let circle = chips.some(
  (chip) => chip.dataset['circleChip'] === requestedCircle,
)
  ? requestedCircle
  : ''

function render() {
  const query = (search?.value ?? '').trim().toLocaleLowerCase(language)
  let shown = 0
  for (const row of rows) {
    const inCircle =
      !circle || (row.dataset['circles'] ?? '').split(' ').includes(circle)
    const matches = !query || (row.dataset['search'] ?? '').includes(query)
    row.hidden = !(inCircle && matches)
    if (!row.hidden) shown++
  }
  for (const chip of chips) {
    chip.setAttribute(
      'aria-pressed',
      String(chip.dataset['circleChip'] === circle),
    )
  }
  if (emptyState) emptyState.hidden = shown > 0
}

search?.addEventListener('input', render)
for (const chip of chips) {
  chip.addEventListener('click', () => {
    circle = chip.dataset['circleChip'] ?? ''
    const url = circle
      ? `${window.location.pathname}?circle=${circle}`
      : window.location.pathname
    window.history.replaceState(null, '', url)
    render()
  })
}
render()
