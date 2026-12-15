import {
  hasActiveFilters,
  matchesFilters,
  readFilters,
  writeFilters,
  type FeedFilters,
} from '../domain/feed'
import { fillTemplate } from '../domain/state'
import { strings } from './dom'
import { getState, onStateChange } from './store'

const form = document.querySelector<HTMLFormElement>('[data-feed-filters]')
const personaSelect = form?.querySelector<HTMLSelectElement>(
  'select[name="persona"]',
)
const themeSelect = form?.querySelector<HTMLSelectElement>(
  'select[name="theme"]',
)
const followingChip = form?.querySelector<HTMLButtonElement>(
  '[data-following-only]',
)
const clearButton = form?.querySelector<HTMLButtonElement>(
  '[data-clear-filters]',
)
const countLabel = form?.querySelector<HTMLElement>('[data-feed-count]')
const emptyState = document.querySelector<HTMLElement>('[data-feed-empty]')
const entries = [...document.querySelectorAll<HTMLElement>('[data-feed-entry]')]

let filters: FeedFilters = readFilters(window.location.search)

function knownOption(
  select: HTMLSelectElement | null | undefined,
  value: string,
): string {
  return select && [...select.options].some((option) => option.value === value)
    ? value
    : ''
}

function render() {
  filters = {
    ...filters,
    persona: knownOption(personaSelect, filters.persona),
    theme: knownOption(themeSelect, filters.theme),
  }
  if (personaSelect) personaSelect.value = filters.persona
  if (themeSelect) themeSelect.value = filters.theme
  followingChip?.setAttribute('aria-pressed', String(filters.followingOnly))
  if (clearButton) clearButton.hidden = !hasActiveFilters(filters)

  const follows = getState().follows
  let shown = 0
  for (const entry of entries) {
    const card = entry.querySelector<HTMLElement>('.nota-card')
    const facts = {
      author: card?.dataset['author'] ?? '',
      themes: (card?.dataset['themes'] ?? '').split(' ').filter(Boolean),
    }
    const visible = matchesFilters(facts, filters, follows)
    entry.hidden = !visible
    if (visible) shown++
  }
  if (countLabel) {
    countLabel.textContent = fillTemplate(strings().showingCount, {
      shown,
      total: entries.length,
    })
  }
  if (emptyState) emptyState.hidden = shown > 0
}

function update(change: Partial<FeedFilters>) {
  filters = { ...filters, ...change }
  const url = `${window.location.pathname}${writeFilters(filters)}`
  window.history.replaceState(null, '', url)
  render()
}

personaSelect?.addEventListener('change', () =>
  update({ persona: personaSelect.value }),
)
themeSelect?.addEventListener('change', () =>
  update({ theme: themeSelect.value }),
)
followingChip?.addEventListener('click', () =>
  update({ followingOnly: !filters.followingOnly }),
)
clearButton?.addEventListener('click', () =>
  update({ persona: '', theme: '', followingOnly: false }),
)
form?.addEventListener('submit', (event) => event.preventDefault())
onStateChange(render)
render()
