import { fillTemplate, toggleId, type ThemeChoice } from '../domain/state'
import { relativeTimeParts } from '../domain/time'
import { showToast, strings } from './dom'
import { getState, onStateChange, updateState } from './store'

/**
 * Behaviour shared by every page: appearance, the settings sheet, follow and
 * bookmark buttons, citations, relative timestamps and clickable cards.
 * Pages render complete HTML; this script only enhances it.
 */

const language = document.documentElement.lang === 'de' ? 'de' : 'en'

function applyTheme(theme: ThemeChoice) {
  if (theme === 'system') delete document.documentElement.dataset['appearance']
  else document.documentElement.dataset['appearance'] = theme
  for (const button of document.querySelectorAll<HTMLButtonElement>(
    '[data-theme-choice]',
  )) {
    button.setAttribute(
      'aria-pressed',
      String(button.dataset['themeChoice'] === theme),
    )
  }
}

function refreshFollowButtons() {
  const follows = getState().follows
  const text = strings()
  for (const button of document.querySelectorAll<HTMLButtonElement>(
    '[data-follow-slug]',
  )) {
    const isFollowing = follows.includes(button.dataset['followSlug'] ?? '')
    const name = button.dataset['name'] ?? ''
    button.setAttribute('aria-pressed', String(isFollowing))
    button.setAttribute(
      'aria-label',
      fillTemplate(isFollowing ? text.unfollowAria : text.followAria, { name }),
    )
    button.textContent = isFollowing ? text.following : text.follow
  }
}

function refreshBookmarkButtons() {
  const bookmarks = getState().bookmarks
  const text = strings()
  for (const button of document.querySelectorAll<HTMLButtonElement>(
    '[data-bookmark-id]',
  )) {
    const isSaved = bookmarks.includes(button.dataset['bookmarkId'] ?? '')
    const label = isSaved ? text.unbookmarkAria : text.bookmarkAria
    button.setAttribute('aria-pressed', String(isSaved))
    button.setAttribute('aria-label', label)
    button.setAttribute('title', label)
    button.querySelector('.icon')?.classList.toggle('is-filled', isSaved)
  }
}

/** Shows up to three Personae the reader does not follow yet, spread over time. */
function refreshSuggestions() {
  const follows = getState().follows
  const items = [
    ...document.querySelectorAll<HTMLElement>(
      '[data-suggestions] [data-persona-slug]',
    ),
  ]
  const candidates = items.filter(
    (item) => !follows.includes(item.dataset['personaSlug'] ?? ''),
  )
  const step = Math.max(1, Math.floor(candidates.length / 3))
  const visible = new Set(
    candidates.filter((_, index) => index % step === 0).slice(0, 3),
  )
  for (const item of items) item.hidden = !visible.has(item)
  const block = document.querySelector<HTMLElement>('[data-suggestions]')
  if (block) block.hidden = visible.size === 0
}

function refreshRelativeTimes() {
  const format = new Intl.RelativeTimeFormat(language, {
    numeric: 'auto',
    style: 'short',
  })
  const now = Date.now()
  for (const element of document.querySelectorAll<HTMLTimeElement>(
    'time[data-relative]',
  )) {
    const parts = relativeTimeParts(element.dateTime, now)
    element.textContent = format.format(parts.value, parts.unit)
  }
}

async function copyCitation(button: HTMLButtonElement) {
  const text = strings()
  const card = button.closest('.nota-card')
  const notaText = card
    ?.querySelector('[data-nota-text]')
    ?.textContent?.replace(/\s+/g, ' ')
    .trim()
  const suffix = fillTemplate(text.citationSuffix, {
    name: button.dataset['authorName'] ?? '',
  })
  const citation = `“${notaText ?? ''}”\n${suffix}\n${button.dataset['permalink'] ?? ''}`
  try {
    await navigator.clipboard.writeText(citation)
    showToast(text.copied)
  } catch {
    showToast(text.copyFailed)
  }
}

function onClick(event: MouseEvent) {
  const target = event.target
  if (!(target instanceof Element)) return
  const text = strings()

  const followButton = target.closest<HTMLButtonElement>('[data-follow-slug]')
  if (followButton) {
    const slug = followButton.dataset['followSlug'] ?? ''
    updateState((state) => ({
      ...state,
      follows: toggleId(state.follows, slug),
    }))
    const isFollowing = getState().follows.includes(slug)
    const name = followButton.dataset['name'] ?? ''
    showToast(
      fillTemplate(isFollowing ? text.followedToast : text.unfollowedToast, {
        name,
      }),
    )
    return
  }

  const bookmarkButton = target.closest<HTMLButtonElement>('[data-bookmark-id]')
  if (bookmarkButton) {
    const id = bookmarkButton.dataset['bookmarkId'] ?? ''
    updateState((state) => ({
      ...state,
      bookmarks: toggleId(state.bookmarks, id),
    }))
    showToast(
      getState().bookmarks.includes(id) ? text.savedToast : text.unsavedToast,
    )
    return
  }

  const copyButton = target.closest<HTMLButtonElement>('[data-copy-citation]')
  if (copyButton) {
    void copyCitation(copyButton)
    return
  }

  const themeButton = target.closest<HTMLButtonElement>('[data-theme-choice]')
  if (themeButton) {
    const theme = themeButton.dataset['themeChoice'] as ThemeChoice
    updateState((state) => ({ ...state, theme }))
    return
  }

  const languageLink = target.closest<HTMLAnchorElement>('[data-language-link]')
  if (languageLink) {
    // Keep filters and anchors when switching language.
    languageLink.href = `${languageLink.pathname}${window.location.search}${window.location.hash}`
    return
  }

  if (target.closest('[data-offline-retry]')) {
    event.preventDefault()
    window.location.reload()
    return
  }

  const backLink = target.closest<HTMLAnchorElement>('[data-back-link]')
  if (
    backLink &&
    document.referrer.startsWith(window.location.origin) &&
    window.history.length > 1
  ) {
    event.preventDefault()
    window.history.back()
    return
  }

  if (target.closest('a, button, input, select, textarea, label')) return
  const card = target.closest<HTMLElement>('[data-card-href]')
  if (card && String(window.getSelection() ?? '').length === 0) {
    window.location.href = card.dataset['cardHref'] ?? '/'
  }
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key !== 'Enter') return
  const target = event.target
  if (
    target instanceof HTMLElement &&
    target.matches('.nota-quote[data-card-href]')
  ) {
    window.location.href = target.dataset['cardHref'] ?? '/'
  }
}

function setUpSettingsSheet() {
  const sheet = document.getElementById('settings-sheet')
  if (!(sheet instanceof HTMLDialogElement)) return
  document
    .querySelector('[data-open-settings]')
    ?.addEventListener('click', () => sheet.showModal())
  sheet
    .querySelector('[data-close-settings]')
    ?.addEventListener('click', () => sheet.close())
  sheet.addEventListener('click', (event) => {
    if (event.target === sheet) sheet.close()
  })
}

function refreshAll() {
  applyTheme(getState().theme)
  refreshFollowButtons()
  refreshBookmarkButtons()
  refreshSuggestions()
}

refreshAll()
refreshRelativeTimes()
setUpSettingsSheet()
onStateChange(refreshAll)
document.addEventListener('click', onClick)
document.addEventListener('keydown', onKeyDown)
window.setInterval(refreshRelativeTimes, 60_000)

// The installable app (public/sw.js). Only where a service worker can run
// for the whole site: https or localhost, at the site's root.
if (
  'serviceWorker' in navigator &&
  (window.location.protocol === 'https:' ||
    window.location.hostname === 'localhost') &&
  document.querySelector('link[rel="manifest"][href="/manifest.webmanifest"]')
) {
  navigator.serviceWorker.register('/sw.js').catch(() => {
    // Hosts that forbid service workers (previews, sandboxes) keep working.
  })
}
