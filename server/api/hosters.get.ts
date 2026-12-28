export default defineEventHandler(event => {
  return proxyJson(event, `${backendUrl(event)}/wp-json/api/get_all_supported_hosters`, {
    timeout: 15_000,
  })
})
