export function formatStatus(status) {
  if (!status) return 'unknown'
  return String(status).toUpperCase()
}
