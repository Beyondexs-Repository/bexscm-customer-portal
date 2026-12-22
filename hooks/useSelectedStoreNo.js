"use client"

import { useSyncExternalStore } from "react"

function subscribe(onChange) {
  window.addEventListener("crate-location-change", onChange)
  return () => window.removeEventListener("crate-location-change", onChange)
}

function readStoreNo() {
  try {
    const location = JSON.parse(window.localStorage.getItem("selectedLocation") || "null")
    return String(location?.storeNo ?? "").trim() || undefined
  } catch {
    return undefined
  }
}

// null means hydration is pending. undefined preserves the existing no-store behavior.
export function useSelectedStoreNo() {
  return useSyncExternalStore(subscribe, readStoreNo, () => null)
}
