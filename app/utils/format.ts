const UNITS = ['B', 'KB', 'MB', 'GB', 'TB', 'PB']

export function prettyBytes (value: number | string | null | undefined): string {
  const bytes = typeof value === 'string' ? Number(value) : value

  if (bytes === null || bytes === undefined || !Number.isFinite(bytes) || bytes <= 0) {
    return '0 B'
  }

  const exponent = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), UNITS.length - 1)
  const num = bytes / Math.pow(1024, exponent)
  const digits = exponent === 0 || num >= 100 ? 0 : (num >= 10 ? 1 : 2)

  return `${num.toFixed(digits)} ${UNITS[exponent]}`
}
