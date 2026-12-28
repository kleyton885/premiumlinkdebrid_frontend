export default defineEventHandler(event => {
  const domain = encodeURIComponent(getRouterParam(event, 'domain') || '')
  return sendRedirect(event, `/generator/${domain}`, 301)
})
