export interface GeneratedLinkResult {
  status?: string
  pname?: string
  psize?: number | string
  dl_link_page?: string
  hostDomain?: string
  adsLink?: string
  adsCount?: number | string
  ads?: number | string
  u?: string
  errorMessage?: string
}

interface JobError {
  message?: string
  category?: string
}

interface JobStatusPayload {
  job_id?: string
  status?: string
  result?: GeneratedLinkResult
  error?: JobError
}

export type GeneratorPhase = 'idle' | 'submitting' | 'pending' | 'processing' | 'done' | 'error'

const POLL_INTERVAL_MS = 2000
const POLL_TIMEOUT_MS = 180_000
const POLL_MAX_FAILURES = 3

class GenerationError extends Error {
  category?: string

  constructor (message: string, category?: string) {
    super(message)
    this.name = 'GenerationError'
    this.category = category
  }
}

function isAbortError (err: unknown): boolean {
  return !!err && typeof err === 'object' && (err as { name?: string }).name === 'AbortError'
}

function sleep (ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException('Aborted', 'AbortError'))
      return
    }

    const onAbort = () => {
      clearTimeout(timer)
      reject(new DOMException('Aborted', 'AbortError'))
    }

    const timer = setTimeout(() => {
      signal.removeEventListener('abort', onAbort)
      resolve()
    }, ms)

    signal.addEventListener('abort', onAbort, { once: true })
  })
}

export function useLinkGenerator () {
  const phase = ref<GeneratorPhase>('idle')
  const result = ref<GeneratedLinkResult | null>(null)
  const errorMessage = ref('')
  const errorCategory = ref('')
  const elapsedMs = ref(0)

  let controller: AbortController | null = null
  let ticker: ReturnType<typeof setInterval> | null = null

  const busy = computed(() => ['submitting', 'pending', 'processing'].includes(phase.value))

  function stopTicker () {
    if (ticker) {
      clearInterval(ticker)
      ticker = null
    }
  }

  function startTicker () {
    stopTicker()
    elapsedMs.value = 0
    const start = Date.now()
    ticker = setInterval(() => {
      elapsedMs.value = Date.now() - start
    }, 1000)
  }

  function abort () {
    controller?.abort()
    controller = null
    stopTicker()
  }

  function reset () {
    abort()
    phase.value = 'idle'
    result.value = null
    errorMessage.value = ''
    errorCategory.value = ''
    elapsedMs.value = 0
  }

  function applyResult (payload: GeneratedLinkResult) {
    if (payload.status && payload.status !== 'success') {
      throw new GenerationError(payload.errorMessage || 'Failed to generate your link.')
    }

    result.value = payload
    phase.value = 'done'
  }

  async function pollJob (jobId: string, signal: AbortSignal): Promise<JobStatusPayload> {
    const started = Date.now()
    let failures = 0

    while (Date.now() - started < POLL_TIMEOUT_MS) {
      await sleep(POLL_INTERVAL_MS, signal)

      try {
        const res = await $fetch<{ success?: boolean, data?: JobStatusPayload }>(
          `/api/job_status/${encodeURIComponent(jobId)}`,
          { signal, ignoreResponseError: true },
        )
        failures = 0

        if (!res || res.success === false || !res.data) {
          return { status: 'failed', error: { message: extractApiMessage(res, 'Job not found.') } }
        }

        const payload = res.data

        if (payload.status === 'pending' || payload.status === 'processing') {
          phase.value = payload.status
          continue
        }

        if (payload.status === 'done' || payload.status === 'failed') {
          return payload
        }
      } catch (error) {
        if (isAbortError(error)) {
          throw error
        }

        failures++
        if (failures >= POLL_MAX_FAILURES) {
          return { status: 'failed', error: { message: 'Could not check the job status. Please try again.' } }
        }
      }
    }

    return {
      status: 'failed',
      error: { message: 'Generating your link is taking too long. Please try again in a moment.', category: 'TIMEOUT' },
    }
  }

  async function generate (link: string, password = '') {
    reset()
    phase.value = 'submitting'
    controller = new AbortController()
    const { signal } = controller
    startTicker()

    try {
      const res = await $fetch<{ success?: boolean, data?: Record<string, unknown> }>(
        '/api/generate_link',
        {
          method: 'POST',
          body: { link, password, async: true },
          signal,
          ignoreResponseError: true,
        },
      )

      if (!res || res.success === false || !res.data) {
        throw new GenerationError(
          extractApiMessage(res, 'Invalid response from the server.'),
          extractApiCategory(res),
        )
      }

      const data = res.data

      // Synchronous (cached) response that already contains the final link.
      if (!data.job_id && (data.dl_link_page || data.filename)) {
        applyResult({
          status: 'success',
          pname: data.filename as string,
          psize: data.filesize as number | string,
          dl_link_page: data.dl_link_page as string,
          hostDomain: data.hostDomain as string,
          adsCount: data.ads as number | string,
        })
        return
      }

      if (typeof data.job_id !== 'string' || !data.job_id) {
        throw new GenerationError('The server did not return a job id.')
      }

      if (data.status === 'done' && data.result) {
        applyResult(data.result as GeneratedLinkResult)
        return
      }

      phase.value = data.status === 'processing' ? 'processing' : 'pending'

      const final = await pollJob(data.job_id, signal)

      if (final.status === 'done') {
        applyResult(final.result || {})
        return
      }

      throw new GenerationError(final.error?.message || 'Failed to generate your link.', final.error?.category)
    } catch (error) {
      if (isAbortError(error)) {
        phase.value = 'idle'
        return
      }

      errorMessage.value = apiErrorMessage(error, 'Failed to generate your link. Please try again.')
      errorCategory.value = error instanceof GenerationError ? (error.category || '') : ''
      phase.value = 'error'
    } finally {
      stopTicker()
    }
  }

  onScopeDispose(abort)

  return { phase, result, errorMessage, errorCategory, elapsedMs, busy, generate, reset, abort }
}
