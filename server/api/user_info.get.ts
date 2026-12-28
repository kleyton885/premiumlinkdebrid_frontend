export default defineEventHandler(event => {
  return proxyJson(event, `${backendUrl(event)}/wp-json/api/get_all_user_info`, {
    timeout: 15_000,
  })
})
