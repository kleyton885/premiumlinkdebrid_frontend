export default defineEventHandler(event => {
  const host = getRouterParam(event, 'host') || ''
  const uniqid = getRouterParam(event, 'uniqid') || ''

  if (!/^(?:srv[a-z0-9]*|tr-\d+)$/i.test(host) || !/^[a-z0-9]{1,64}$/i.test(uniqid)) {
    setResponseStatus(event, 400)
    return { progress: 'error', errorMessage: 'Invalid ID or Expired Link' }
  }

  const config = useRuntimeConfig(event)
  const domain = String(config.public.downloadDomain || 'premiumlinkdebrid.xyz')
    .replace(/^https?:\/\//, '')
    .replace(/\/+$/, '')

  const url = `https://${host.toLowerCase()}.${domain}/getDownloadLink2.php?id=${encodeURIComponent(uniqid)}`

  return proxyJson(event, url, { timeout: 15_000, forwardClientIp: false })
})
