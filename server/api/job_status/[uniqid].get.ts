export default defineEventHandler(event => {
  const uniqid = getRouterParam(event, 'uniqid') || ''

  if (!/^[a-z0-9-]{1,64}$/i.test(uniqid)) {
    setResponseStatus(event, 400)
    return {
      success: false,
      data: {
        status: 400,
        message: 'Invalid job id.',
        error_category: 'INVALID_JOB_ID',
      },
    }
  }

  return proxyJson(event, `${backendUrl(event)}/wp-json/api/job_status/${uniqid}`, {
    timeout: 15_000,
  })
})
