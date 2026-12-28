interface ApiPayloadShape {
  success?: boolean
  message?: string
  error?: string | { message?: string, category?: string }
  data?: {
    message?: string
    errorMessage?: string
    error_category?: string
    status?: number
  }
}

export function extractApiCategory (payload: unknown): string {
  if (!payload || typeof payload !== 'object') {
    return ''
  }

  const p = payload as ApiPayloadShape
  const candidates: unknown[] = [
    p.data?.error_category,
    typeof p.error === 'object' && p.error !== null ? p.error.category : undefined,
  ]

  for (const candidate of candidates) {
    if (typeof candidate === 'string' && candidate.trim()) {
      return candidate.trim()
    }
  }

  return ''
}

export function extractApiMessage (payload: unknown, fallback = ''): string {
  if (!payload || typeof payload !== 'object') {
    return fallback
  }

  const p = payload as ApiPayloadShape
  const candidates: unknown[] = [
    p.data?.message,
    p.message,
    typeof p.error === 'string' ? p.error : p.error?.message,
    p.data?.errorMessage,
  ]

  for (const candidate of candidates) {
    if (typeof candidate === 'string' && candidate.trim()) {
      return candidate.trim()
    }
  }

  return fallback
}

export function apiErrorMessage (err: unknown, fallback = 'Something went wrong. Please try again.'): string {
  if (!err) {
    return fallback
  }
  if (typeof err === 'string') {
    return err
  }

  const e = err as { data?: unknown, response?: { _data?: unknown }, message?: string }

  const fromData = extractApiMessage(e.data)
  if (fromData) {
    return fromData
  }

  const fromResponse = extractApiMessage(e.response?._data)
  if (fromResponse) {
    return fromResponse
  }

  if (typeof e.message === 'string' && e.message.trim()) {
    return e.message
  }

  return fallback
}
