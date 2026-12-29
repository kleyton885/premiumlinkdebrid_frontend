interface ApiHoster {
  primary_domain?: string
  domain?: string
}

function escapeXml (value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function isTorrent (value: string): boolean {
  const v = value.toLowerCase()
  return v === 'torrent' || v.includes('torrent') || v === 'magnet:?'
}

export default defineEventHandler(async event => {
  const config = useRuntimeConfig(event)
  const siteUrl = String(config.public.siteUrl || 'https://www.premiumlinkdebrid.xyz').replace(/\/+$/, '')
  const paths = new Set<string>(['/', '/about', '/contact', '/terms', '/privacy'])

  try {
    const res = await $fetch<{ data?: ApiHoster[] }>(
      `${backendUrl(event)}/wp-json/api/get_all_supported_hosters`,
      { timeout: 10_000, ignoreResponseError: true },
    )

    for (const row of res?.data || []) {
      const primary = (row.primary_domain || '').trim().toLowerCase()
      const domain = (row.domain || primary).trim().toLowerCase()

      if (!domain || isTorrent(primary) || isTorrent(domain)) {
        continue
      }

      paths.add(`/generator/${domain}`)
    }
  } catch {
    // Sitemap still lists the homepage if the hosters API is unavailable.
  }

  const urls = [...paths]
    .map(path => `  <url>\n    <loc>${escapeXml(siteUrl + path)}</loc>\n  </url>`)
    .join('\n')

  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')
  setResponseHeader(event, 'cache-control', 'public, max-age=3600')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
})
