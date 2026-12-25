const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

/**
 * Formats an ISO date (YYYY-MM-DD) without Intl, so the server-rendered text is
 * byte-identical to the browser text during hydration.
 */
export function formatDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number)
  if (!year || !month || !day || month < 1 || month > 12) return iso
  return `${day} ${MONTHS[month - 1]} ${year}`
}
