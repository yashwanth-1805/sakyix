// Date helpers so sample dates always stay in the future, relative to today.
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

export function daysFromToday(n: number): Date {
  const d = new Date()
  d.setHours(12, 0, 0, 0)
  d.setDate(d.getDate() + n)
  return d
}
export const monthShort = (d: Date) => MONTHS[d.getMonth()].slice(0, 3).toUpperCase()
export const longDate = (d: Date) => `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`
export const monthYear = (d: Date) => `${MONTHS[d.getMonth()]} ${d.getFullYear()}`
export const todayEyebrow = (d = new Date()) => `${WEEKDAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}`.toUpperCase()

/** Monday-first month grid: weekday letters, then blanks, then the days of the month containing `d`. */
export function calendarCells(d: Date): (string | number)[] {
  const first = new Date(d.getFullYear(), d.getMonth(), 1)
  const offset = (first.getDay() + 6) % 7
  const length = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()
  return ["M", "T", "W", "T", "F", "S", "S", ...Array.from({ length: offset }, () => ""), ...Array.from({ length }, (_, i) => i + 1)]
}

/** Local YYYY-MM-DD, for <input type="date" min=...>. */
export const isoDate = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
