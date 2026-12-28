import type { H3Event } from 'h3'
import { isIP } from 'node:net'

export function backendUrl (event: H3Event): string {
  const config = useRuntimeConfig(event)
  return String(config.backendUrl || '').replace(/\/+$/, '')
}

function isPublicIp (value: string): boolean {
  const ip = value.trim()
  const version = isIP(ip)

  if (version === 4) {
    const octets = ip.split('.').map(Number)
    const [a, b] = octets
    if ([0, 10, 127].includes(a)) {
      return false
    }
    if (a === 100 && b >= 64 && b <= 127) {
      return false
    }
    if (a === 169 && b === 254) {
      return false
    }
    if (a === 172 && b >= 16 && b <= 31) {
      return false
    }
    if (a === 192 && b === 168) {
      return false
    }
    if (a >= 224) {
      return false
    }
    return true
  }

  if (version === 6) {
    const lower = ip.toLowerCase()
    if (lower === '::' || lower === '::1') {
      return false
    }
    if (lower.startsWith('fc') || lower.startsWith('fd')) {
      return false
    }
    if (/^fe[89ab]/i.test(lower)) {
      return false
    }
    if (lower.startsWith('::ffff:')) {
      return isPublicIp(lower.slice(7))
    }
    return true
  }

  return false
}

function firstPublicIp (raw: string | undefined): string {
  if (!raw) {
    return ''
  }

  for (const part of raw.split(',')) {
    const candidate = part.trim()
    if (isPublicIp(candidate)) {
      return candidate
    }
  }

  return ''
}

// The backend identifies guests by IP (cf-connecting-ip / x-forwarded-for),
// so the visitor's public IP must reach WordPress through the proxy.
// Private/loopback addresses are dropped: Cloudflare rejects them and they
// would make every local request share the same guest quota.
export function clientIpHeaders (event: H3Event): Record<string, string> {
  const headers: Record<string, string> = {}
  const cf = firstPublicIp(getHeader(event, 'cf-connecting-ip'))
  const peer = firstPublicIp(getRequestIP(event) || '')
  const forwarded = firstPublicIp(getHeader(event, 'x-forwarded-for'))

  const ip = cf || peer || forwarded
  if (!ip) {
    return headers
  }

  headers['cf-connecting-ip'] = ip
  headers['x-forwarded-for'] = ip
  headers['x-real-ip'] = ip

  return headers
}

interface ProxyJsonOptions {
  method?: 'GET' | 'POST'
  query?: Record<string, string>
  body?: unknown
  headers?: Record<string, string>
  timeout?: number
  // Only forward the visitor IP to the WordPress backend. Cloudflare-proxied
  // hosts (e.g. seedbox download servers) reject an inbound CF-Connecting-IP
  // header with error 1000.
  forwardClientIp?: boolean
}

function clientBrowserHeaders (event: H3Event): Record<string, string> {
  const headers: Record<string, string> = {}
  const userAgent = getHeader(event, 'user-agent')
  const acceptLanguage = getHeader(event, 'accept-language')

  if (userAgent) {
    headers['user-agent'] = userAgent
  }

  if (acceptLanguage) {
    headers['accept-language'] = acceptLanguage
  }

  return headers
}

export async function proxyJson (event: H3Event, url: string, options: ProxyJsonOptions = {}) {
  setResponseHeader(event, 'cache-control', 'no-store')

  try {
    const res = await $fetch.raw(url, {
      method: options.method || 'GET',
      query: options.query,
      body: options.body as Record<string, unknown> | undefined,
      headers: {
        accept: 'application/json',
        ...clientBrowserHeaders(event),
        ...(options.forwardClientIp === false ? {} : clientIpHeaders(event)),
        ...options.headers,
      },
      ignoreResponseError: true,
      timeout: options.timeout ?? 20_000,
    })

    setResponseStatus(event, res.status)
    return res._data
  } catch {
    setResponseStatus(event, 502)
    return {
      success: false,
      data: {
        status: 502,
        message: 'The service is temporarily unavailable. Please try again in a moment.',
        error_category: 'BACKEND_UNREACHABLE',
      },
    }
  }
}
