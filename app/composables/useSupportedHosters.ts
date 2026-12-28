interface ApiHoster {
  primary_domain?: string
  domain?: string
  status?: string
  status_text?: string
}

export interface HosterView {
  id: string
  primary_domain: string
  domain: string
  status: string
  status_text: string
}

function isTorrent (value: string): boolean {
  const v = value.toLowerCase()
  return v === 'torrent' || v.includes('torrent') || v === 'magnet:?'
}

function mapHosters (rows: ApiHoster[]): HosterView[] {
  return rows
    .filter(row => !isTorrent(row.primary_domain || '') && !isTorrent(row.domain || ''))
    .map(row => {
      const primary = (row.primary_domain || '').toLowerCase()
      const domain = (row.domain || primary).toLowerCase()

      return {
        id: `${primary}|${domain}`,
        primary_domain: primary,
        domain,
        status: row.status || 'unknown',
        status_text: row.status_text || '',
      }
    })
    .toSorted((a, b) => {
      if (a.status !== b.status) {
        return a.status === 'online' ? -1 : 1
      }

      const byPrimary = a.primary_domain.localeCompare(b.primary_domain)
      return byPrimary === 0 ? a.domain.localeCompare(b.domain) : byPrimary
    })
}

export function useSupportedHosters () {
  return useAsyncData('supported-hosters', async () => {
    const response = await $fetch<{ data?: ApiHoster[] }>('/api/hosters', {
      ignoreResponseError: true,
    })

    return mapHosters(Array.isArray(response?.data) ? response.data : [])
  }, {
    default: () => [],
  })
}
