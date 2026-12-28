export default defineEventHandler(async event => {
  const body = await readBody<{ link?: unknown, password?: unknown }>(event).catch(() => null)
  const link = typeof body?.link === 'string' ? body.link.trim() : ''
  const password = typeof body?.password === 'string' ? body.password : ''

  if (!link) {
    setResponseStatus(event, 400)
    return {
      success: false,
      data: {
        status: 400,
        message: 'Paste a link to generate.',
        error_category: 'INVALID_INPUT_FORMAT',
      },
    }
  }

  return proxyJson(event, `${backendUrl(event)}/wp-json/api/generate_link`, {
    method: 'POST',
    body: { link, password, async: true },
  })
})
