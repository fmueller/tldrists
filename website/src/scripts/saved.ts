import { getState, onStateChange } from './store'

/**
 * The saved page renders every Nota and Persona hidden and shows the ones in
 * this browser's state, in the order they were saved. Fine for the current
 * cast; a larger archive will need a data endpoint instead.
 */

const notaList = document.querySelector<HTMLElement>('[data-saved-notae]')
const personaList = document.querySelector<HTMLElement>('[data-saved-personae]')
const savedEmpty = document.querySelector<HTMLElement>('[data-saved-empty]')
const followingEmpty = document.querySelector<HTMLElement>(
  '[data-following-empty]',
)
const shownOnLoad = new Set(getState().bookmarks)

function render() {
  const { bookmarks, follows } = getState()
  // Notae unsaved on this page stay visible until reload, so the reader can save them again.
  const visibleNotae = [...shownOnLoad, ...bookmarks]
  const items = new Map(
    [
      ...(notaList?.querySelectorAll<HTMLElement>('[data-saved-nota]') ?? []),
    ].map((item) => [item.dataset['savedNota'] ?? '', item]),
  )
  let notaCount = 0
  for (const item of items.values()) item.hidden = true
  for (const id of [...new Set(visibleNotae)]) {
    const item = items.get(id)
    if (!item || !notaList) continue
    item.hidden = false
    notaList.append(item)
    notaCount++
  }
  if (savedEmpty) savedEmpty.hidden = notaCount > 0

  let personaCount = 0
  for (const item of personaList?.querySelectorAll<HTMLElement>(
    '[data-persona-slug]',
  ) ?? []) {
    item.hidden = !follows.includes(item.dataset['personaSlug'] ?? '')
    if (!item.hidden) personaCount++
  }
  if (followingEmpty) followingEmpty.hidden = personaCount > 0
}

onStateChange(render)
render()
