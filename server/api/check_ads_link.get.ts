export default defineEventHandler(event => {
  const adsLink = getQuery(event).ads_link

  if (typeof adsLink !== 'string' || !adsLink.trim()) {
    setResponseStatus(event, 400)
    return {
      success: false,
      data: {
        status: 400,
        message: 'Missing ads link.',
        error_category: 'INVALID_ADS_LINK',
      },
    }
  }

  return proxyJson(event, `${backendUrl(event)}/wp-json/api/check_ads_link`, {
    query: { ads_link: adsLink.trim() },
    timeout: 15_000,
  })
})
