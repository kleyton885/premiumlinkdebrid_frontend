// Turns the download page value returned by the API into a path usable by the router.
// Relative values come from the API as `dl/<id>/host/<srv>` and would otherwise resolve
// against the current route.
export function normalizeDlLinkPage (value: string | null | undefined): string {
  if (!value) {
    return ''
  }

  const trimmed = String(value).trim()
  if (!trimmed) {
    return ''
  }
  if (/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(trimmed)) {
    return trimmed
  }

  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`
}

export function isExternalUrl (value: string | null | undefined): boolean {
  return /^(?:https?:)?\/\//i.test(String(value || '').trim())
}
