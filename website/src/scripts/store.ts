import {
  STORAGE_KEY,
  createEmptyState,
  deserializeState,
  serializeState,
  type ReaderState,
} from '../domain/state'
import { showToast, strings } from './dom'

/** localStorage access that survives blocked storage: state then lives until the page is left. */

type Listener = (state: ReaderState) => void

let storageAvailable = true
let warned = false
let current: ReaderState = load()
const listeners: Listener[] = []

function load(): ReaderState {
  try {
    return deserializeState(window.localStorage.getItem(STORAGE_KEY))
  } catch {
    storageAvailable = false
    return createEmptyState()
  }
}

function persist() {
  if (storageAvailable) {
    try {
      window.localStorage.setItem(STORAGE_KEY, serializeState(current))
      return
    } catch {
      storageAvailable = false
    }
  }
  if (!warned) {
    warned = true
    showToast(strings().storageFailed)
  }
}

export function getState(): ReaderState {
  return current
}

export function updateState(change: (state: ReaderState) => ReaderState) {
  current = change(current)
  persist()
  for (const listener of listeners) listener(current)
}

export function onStateChange(listener: Listener) {
  listeners.push(listener)
}
