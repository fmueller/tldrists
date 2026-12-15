/**
 * Turns the two profile panels into tabs. Without JavaScript both panels stay
 * visible one after the other. `#context` in the URL opens the context tab.
 */

const tabList = document.querySelector<HTMLElement>('[data-profile-tabs]')
const tabs = [
  ...document.querySelectorAll<HTMLButtonElement>(
    '[data-profile-tabs] [role="tab"]',
  ),
]
const panels = [
  ...document.querySelectorAll<HTMLElement>('[data-profile-panel]'),
]

function select(name: string, moveFocus = false) {
  for (const tab of tabs) {
    const isActive =
      tab.getAttribute('aria-controls') === `profile-panel-${name}`
    tab.setAttribute('aria-selected', String(isActive))
    tab.tabIndex = isActive ? 0 : -1
    if (isActive && moveFocus) tab.focus()
  }
  for (const panel of panels)
    panel.hidden = panel.dataset['profilePanel'] !== name
}

function panelName(tab: HTMLButtonElement): string {
  return (tab.getAttribute('aria-controls') ?? '').replace('profile-panel-', '')
}

if (tabList && tabs.length > 0) {
  tabList.hidden = false
  for (const panel of panels) panel.setAttribute('role', 'tabpanel')
  select(window.location.hash === '#context' ? 'context' : 'notae')
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      const name = panelName(tab)
      select(name)
      window.history.replaceState(
        null,
        '',
        name === 'context' ? '#context' : window.location.pathname,
      )
    })
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
      const next =
        tabs[
          (index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) %
            tabs.length
        ]
      if (next) select(panelName(next), true)
    })
  })
}
