import { useCallback, useEffect, useState } from "react"

// Keeps small UI state (connections, saved items, toggles...) in this browser's localStorage,
// so the demo behaves consistently after a refresh. Replace with API calls when the backend exists.
export function usePersistentState<T>(key: string, initial: T) {
  const storageKey = `sakyix.${key}`
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      return raw === null ? initial : (JSON.parse(raw) as T)
    } catch {
      return initial
    }
  })
  const set = useCallback((next: T | ((previous: T) => T)) => {
    setValue((previous) => {
      const resolved = typeof next === "function" ? (next as (previous: T) => T)(previous) : next
      try { localStorage.setItem(storageKey, JSON.stringify(resolved)) } catch { /* storage unavailable */ }
      return resolved
    })
  }, [storageKey])
  return [value, set] as const
}

// Re-renders the screen when the calendar day changes (even if the tab stays open past midnight),
// so dates built from "today" stay correct without a refresh.
export function useToday() {
  const [day, setDay] = useState(() => new Date().toDateString())
  useEffect(() => {
    const check = () => setDay((previous) => { const now = new Date().toDateString(); return now === previous ? previous : now })
    const id = window.setInterval(check, 60_000)
    document.addEventListener("visibilitychange", check)
    window.addEventListener("focus", check)
    return () => { window.clearInterval(id); document.removeEventListener("visibilitychange", check); window.removeEventListener("focus", check) }
  }, [])
  return day
}
