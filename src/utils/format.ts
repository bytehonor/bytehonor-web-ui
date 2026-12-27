/**
 * Local presentation formatter for UI components.
 * Kept inside web-ui so the package stays independent from @bytehonor/web-core;
 * can be replaced by core's touchTime once the private registry dependency is wired.
 */
export function formatDateTime(time: unknown): string {
  if (time === null || time === undefined || time === '') {
    return ''
  }
  let date: Date
  if (time instanceof Date) {
    date = time
  } else {
    let value: any = time
    if (typeof value === 'string' && /^\d+$/.test(value)) {
      value = parseInt(value, 10)
    }
    if (typeof value === 'number' && String(value).length === 10) {
      value *= 1000
    }
    date = new Date(value)
  }
  if (Number.isNaN(date.getTime())) {
    return ''
  }
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}
