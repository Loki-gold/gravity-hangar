import { useSyncExternalStore } from 'react'

// Режимы слоя пузырей: поверх контента, фоном или полностью выключен.
// Состояние живёт вне React, чтобы шапка и сам слой видели одно значение.
export const BUBBLE_MODES = ['surface', 'back', 'off']

export const BUBBLE_MODE_LABELS = {
  surface: 'Поверх',
  back: 'Фон',
  off: 'Выкл',
}

const STORAGE_KEY = 'gh-bubble-mode'
const DEFAULT_MODE = 'surface'

function readInitialMode() {
  if (typeof window === 'undefined') return DEFAULT_MODE

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (BUBBLE_MODES.includes(stored)) return stored
  } catch (error) {
    // localStorage может быть недоступен в приватном режиме — не критично.
  }

  // На узких экранах пузыри по умолчанию не мешают читать контент.
  return window.matchMedia('(max-width: 767px)').matches ? 'back' : DEFAULT_MODE
}

let mode = readInitialMode()
const listeners = new Set()

if (typeof document !== 'undefined') {
  document.documentElement.setAttribute('data-bubbles', mode)
}

function emit() {
  listeners.forEach((listener) => listener())
}

export function getBubbleMode() {
  return mode
}

export function setBubbleMode(next) {
  if (!BUBBLE_MODES.includes(next) || next === mode) return

  mode = next
  document.documentElement.setAttribute('data-bubbles', mode)

  try {
    window.localStorage.setItem(STORAGE_KEY, mode)
  } catch (error) {
    // Игнорируем ошибки записи в localStorage.
  }

  emit()
}

export function cycleBubbleMode() {
  const index = BUBBLE_MODES.indexOf(mode)
  setBubbleMode(BUBBLE_MODES[(index + 1) % BUBBLE_MODES.length])
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useBubbleMode() {
  return useSyncExternalStore(subscribe, getBubbleMode, () => DEFAULT_MODE)
}
