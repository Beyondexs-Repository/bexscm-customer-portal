import { useSyncExternalStore } from "react"
import { getCustomerNumber } from "./customer"

const STORAGE_KEY = "crate.reorder-draft"
const CHANGE_EVENT = "crate-reorder-draft-change"

export function normalizeOrderNumber(value) {
  return String(value ?? "").trim().replace(/^ord-(\d+)$/i, "$1")
}

function getSnapshot() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function subscribe(callback) {
  window.addEventListener(CHANGE_EVENT, callback)
  return () => window.removeEventListener(CHANGE_EVENT, callback)
}

export function readReorderDraft(id, snapshot = getSnapshot()) {
  if (!id || !snapshot) return null

  try {
    const draft = JSON.parse(snapshot)
    const customerNumber = getCustomerNumber()
    return draft?.id === id && Array.isArray(draft.items) && customerNumber &&
      draft.customerNumber === customerNumber && draft.userId === window.localStorage.getItem("loggedInUser")
      ? draft
      : null
  } catch {
    return null
  }
}

export function useReorderDraft(id) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, () => null)
  return readReorderDraft(id, snapshot)
}

export function saveReorderDraft(draft) {
  window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft))
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

export function clearReorderDraft(id) {
  if (!readReorderDraft(id)) return
  window.sessionStorage.removeItem(STORAGE_KEY)
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

export function reorderReturnPath(draft, resume = true) {
  const params = new URLSearchParams()
  const orderNumber = normalizeOrderNumber(draft.displayOrderNumber || draft.orderNumber || draft.orderId)
  if (orderNumber) params.set("id", orderNumber)
  if (resume) params.set("reorderDraft", draft.id)
  return params.size ? `/my-orders/?${params}` : "/my-orders/"
}
