import { useSyncExternalStore } from "react"
import { subscribeToSession } from "@/lib/auth"
import { getCustomerNumber } from "@/lib/customer"

export const notificationPreferenceKeys = ["orderTracking", "confirmation", "newChatMessage"] as const
export type NotificationPreference = typeof notificationPreferenceKeys[number]

const changeEvent = "crate-notification-preferences-change"

function storageKey() {
  if (typeof window === "undefined") return null

  const customerNumber = getCustomerNumber()
  const userId = window.localStorage.getItem("loggedInUser")
  if (!customerNumber || !userId) return null

  return `crate.notification-preferences:${encodeURIComponent(customerNumber)}:${encodeURIComponent(userId)}`
}

function readStoredPreferences() {
  const key = storageKey()
  return key ? window.localStorage.getItem(key) : null
}

function parsePreferences(value: string | null) {
  let stored: Partial<Record<NotificationPreference, boolean>> | null = null
  try {
    stored = value ? JSON.parse(value) : null
  } catch {
    // An invalid saved value falls back to the default settings.
  }

  return {
    orderTracking: stored?.orderTracking !== false,
    confirmation: stored?.confirmation !== false,
    newChatMessage: stored?.newChatMessage !== false,
  }
}

function subscribe(listener: () => void) {
  const unsubscribe = subscribeToSession(listener)
  window.addEventListener(changeEvent, listener)
  return () => {
    unsubscribe()
    window.removeEventListener(changeEvent, listener)
  }
}

export function getNotificationPreferences() {
  return parsePreferences(readStoredPreferences())
}

export function useNotificationPreferences() {
  const stored = useSyncExternalStore(subscribe, readStoredPreferences, () => null)
  return parsePreferences(stored)
}

export function setNotificationPreference(preference: NotificationPreference, enabled: boolean) {
  const key = storageKey()
  if (!key) return

  const current = parsePreferences(window.localStorage.getItem(key))
  window.localStorage.setItem(key, JSON.stringify({ ...current, [preference]: enabled }))
  window.dispatchEvent(new Event(changeEvent))
}
