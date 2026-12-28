<script lang="ts" setup>
  interface DownloadLinkItem {
    name?: string
    dl_link?: string
    filesize?: number | string
    children?: DownloadLinkItem[]
  }

  interface DownloadInfo {
    queue_pos?: string | number
    filename?: string
    progress?: string | number
    eta?: string
    host?: string
    dl_link?: string
    stream_url?: string
    filesize?: number | string
    stream_enabled?: boolean | number | string
    relay?: boolean | number | string
    speed?: string | number
    peers?: string | number
    links?: DownloadLinkItem[]
    errorMessage?: string
  }

  type DownloadState
    = | 'searching'
      | 'preparing'
      | 'queued'
      | 'downloading'
      | 'finishing'
      | 'ready'
      | 'expired'
      | 'invalid'
      | 'region'
      | 'devices'
      | 'failed'

  const POLL_INTERVAL_MS = 6000
  const MAX_CONSECUTIVE_FAILURES = 3
  const TERMINAL_STATES: Set<DownloadState> = new Set(['expired', 'invalid', 'region', 'devices', 'failed'])

  useHead({
    title: 'Download page — PremiumLinkDebrid',
    meta: [{ name: 'robots', content: 'noindex, nofollow' }],
  })

  const route = useRoute()
  const config = useRuntimeConfig()
  const uniqid = computed(() => String(route.params.uniqid || ''))
  const host = computed(() => String(route.params.host || ''))

  const downloadDomain = computed(() => String(config.public.downloadDomain || 'premiumlinkdebrid.xyz')
    .replace(/^https?:\/\//, '')
    .replace(/\/+$/, ''))

  // The seedbox validates the browser that generated the link, so the poll must
  // come from the visitor's browser instead of the Nitro server.
  const pollUrl = computed(() => {
    if (!/^(?:srv[a-z0-9]*|tr-\d+)$/i.test(host.value) || !/^[a-z0-9]{1,64}$/i.test(uniqid.value)) {
      return ''
    }

    return `https://${host.value.toLowerCase()}.${downloadDomain.value}/getDownloadLink2.php?id=${encodeURIComponent(uniqid.value)}`
  })

  const info = ref<DownloadInfo | null>(null)
  const state = ref<DownloadState>('searching')
  const error = ref('')
  const errorTitle = ref('')
  const copied = ref(false)

  const formatBytes = prettyBytes

  const percent = computed<number | null>(() => {
    const raw = String(info.value?.progress ?? '')
    if (['', '1401', '1404', '1405', '1501', '9999', 'finalized', 'error'].includes(raw)) return null

    const value = Number(raw)
    if (!Number.isFinite(value) || value <= 0) return null

    return Math.min(100, Math.round(value / 100))
  })

  const isTerminal = computed(() => TERMINAL_STATES.has(state.value))
  const isBusy = computed(() => ['searching', 'preparing', 'queued', 'downloading', 'finishing'].includes(state.value))

  const subtitle = computed(() => {
    const map: Record<DownloadState, string> = {
      searching: 'Looking up your file…',
      preparing: 'Preparing your link…',
      queued: 'Waiting for a free slot…',
      downloading: 'The server is fetching your file…',
      finishing: 'Almost done…',
      ready: 'Your link is ready.',
      expired: 'This link has already been used.',
      invalid: 'This link is not valid anymore.',
      region: 'Not available in your region.',
      devices: 'Too many devices on this link.',
      failed: 'We could not prepare this link.',
    }
    return map[state.value]
  })

  const queueTitle = computed(() => {
    const map: Partial<Record<DownloadState, string>> = {
      searching: 'Looking up your file',
      preparing: 'Preparing your link',
      queued: 'Waiting for a free slot',
      finishing: 'Finishing up',
    }
    return map[state.value] || 'Working on it'
  })

  const queueHint = computed(() => {
    if (state.value === 'queued') return 'The file host allows one transfer at a time. This page updates itself.'
    if (state.value === 'preparing') return 'This usually takes a few seconds.'
    return 'Hang on, this page updates itself.'
  })

  const TRUTHY_FLAGS = new Set<unknown>([true, 1, '1', 'true'])

  const streamEnabled = computed(() => {
    return TRUTHY_FLAGS.has(info.value?.stream_enabled)
  })

  const isRelay = computed(() => {
    return TRUTHY_FLAGS.has(info.value?.relay)
  })

  let timer: ReturnType<typeof setTimeout> | null = null
  let failures = 0
  let active = true

  function resolveState (payload: DownloadInfo): DownloadState {
    const raw = payload.progress === undefined || payload.progress === null ? '' : String(payload.progress)
    const message = String(payload.errorMessage || '').toLowerCase()

    if (raw === 'finalized') return 'ready'
    if (raw === '9999') return 'finishing'

    if (raw.includes('error') || message !== '') {
      if (message.includes('already been downloaded') || message.includes('already been used')) return 'expired'
      if (message.includes('too many devices')) return 'devices'
      if (message.includes('available in your region')) return 'region'
      if (message.includes('invalid id') || message.includes('invalid link') || message.includes('expired link')) return 'invalid'
      return 'failed'
    }

    if (raw === '1401') return 'preparing'
    if (['1404', '1405', '1501'].includes(raw)) return 'queued'
    if (raw !== '') return 'downloading'

    return 'searching'
  }

  function errorTitleFor (value: DownloadState): string {
    const map: Partial<Record<DownloadState, string>> = {
      expired: 'This link has already been downloaded',
      invalid: 'Invalid or expired link',
      region: 'Not available in your region',
      devices: 'This link reached its device limit',
      failed: 'Something went wrong',
    }
    return map[value] || 'Something went wrong'
  }

  function stopPolling () {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
  }

  function schedule (delay: number) {
    stopPolling()
    if (!active) return
    timer = setTimeout(load, delay)
  }

  async function load () {
    if (!active) return

    if (!pollUrl.value) {
      state.value = 'invalid'
      errorTitle.value = errorTitleFor('invalid')
      error.value = 'Invalid ID or Expired Link'
      stopPolling()
      return
    }

    try {
      const res = await $fetch<DownloadInfo & { success?: boolean }>(
        pollUrl.value,
        { ignoreResponseError: true },
      )

      failures = 0

      if (!res || typeof res !== 'object') {
        throw new Error('Invalid response from the server.')
      }

      if (res.progress === undefined && !res.filename && res.success === false) {
        throw new Error(extractApiMessage(res, 'Could not reach the download server.'))
      }

      const next = resolveState(res)
      state.value = next

      if (TERMINAL_STATES.has(next)) {
        info.value = null
        error.value = res.errorMessage || 'Please generate a new link.'
        errorTitle.value = errorTitleFor(next)
        stopPolling()
        return
      }

      info.value = res
      error.value = ''

      if (next === 'ready') {
        stopPolling()
        return
      }

      schedule(POLL_INTERVAL_MS)
    } catch (error_) {
      failures++

      if (failures >= MAX_CONSECUTIVE_FAILURES) {
        state.value = 'failed'
        errorTitle.value = errorTitleFor('failed')
        error.value = apiErrorMessage(error_, 'Could not reach the server. Please retry or generate a new link.')
        stopPolling()
        return
      }

      schedule(POLL_INTERVAL_MS)
    }
  }

  async function copyLink () {
    const value = info.value?.dl_link
    if (!value) return

    const done = () => {
      copied.value = true
      setTimeout(() => {
        copied.value = false
      }, 2000)
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value)
        done()
        return
      }
    } catch {
      // fall back to the legacy copy path
    }

    const el = document.createElement('textarea')
    el.value = value
    document.body.append(el)
    el.select()

    try {
      document.execCommand('copy')
      done()
    } catch {
      // ignore copy failure
    }

    el.remove()
  }

  onMounted(() => {
    load()
  })

  onBeforeUnmount(() => {
    active = false
    stopPolling()
  })
</script>

<template>
  <v-container
    class="py-8"
    max-width="800"
  >
    <v-card
      :loading="isBusy && !info && state === 'searching'"
      rounded="lg"
      variant="outlined"
    >
      <v-card-item>
        <template #title>
          Download page
        </template>

        <template #subtitle>
          {{ subtitle }}
        </template>
      </v-card-item>

      <v-card-text>
        <v-alert
          v-if="isTerminal"
          class="mb-4"
          :title="errorTitle"
          type="error"
          variant="tonal"
        >
          {{ error }}
        </v-alert>

        <div
          v-if="isTerminal"
          class="d-flex justify-center"
        >
          <v-btn
            color="primary"
            prepend-icon="mdi-link-plus"
            to="/"
            variant="flat"
          >
            Generate a new link
          </v-btn>
        </div>

        <template v-else-if="state === 'ready' && info">
          <div class="d-flex align-center ga-3 mb-2">
            <v-icon
              color="primary"
              icon="mdi-file-download-outline"
              size="40"
            />

            <div class="overflow-hidden">
              <div
                class="text-subtitle-1 font-weight-medium text-truncate"
                :title="info.filename"
              >
                {{ info.filename || 'Your file' }}
              </div>

              <div class="text-caption text-medium-emphasis">
                {{ formatBytes(info.filesize) }}
              </div>
            </div>
          </div>

          <v-alert
            class="my-4"
            density="compact"
            type="warning"
            variant="tonal"
          >
            <strong>This link works once.</strong>
            It is disabled after the first successful download, so start the download now instead of closing this page.
            <template v-if="isRelay">
              <br>
              This transfer runs on a single connection — download managers that open several connections at once will not work here.
            </template>
          </v-alert>

          <div class="d-flex flex-wrap align-center ga-2">
            <v-btn
              v-if="streamEnabled && info.stream_url"
              color="primary"
              :href="info.stream_url"
              prepend-icon="mdi-play"
              rel="noopener noreferrer"
              target="_blank"
              variant="outlined"
            >
              Play
            </v-btn>

            <v-btn
              prepend-icon="mdi-content-copy"
              variant="text"
              @click="copyLink"
            >
              {{ copied ? 'Copied' : 'Copy link' }}
            </v-btn>

            <v-spacer />

            <v-btn
              color="success"
              :href="info.dl_link"
              prepend-icon="mdi-download"
              rel="noopener noreferrer"
              size="large"
              target="_blank"
              variant="flat"
            >
              Download
            </v-btn>
          </div>

          <v-card
            v-if="info.links?.length"
            class="mt-4"
            rounded="lg"
            variant="tonal"
          >
            <v-list
              density="compact"
              lines="one"
            >
              <v-list-item
                v-for="(item, index) in info.links"
                :key="index"
                :href="item.dl_link"
                :subtitle="item.filesize ? formatBytes(item.filesize) : undefined"
                :title="item.name || 'File'"
              />
            </v-list>
          </v-card>
        </template>

        <template v-else-if="state === 'downloading'">
          <div class="text-center py-6">
            <v-progress-circular
              class="mb-3"
              color="primary"
              :model-value="percent || 0"
              :rotate="360"
              :size="96"
              :width="10"
            >
              {{ percent }}%
            </v-progress-circular>

            <div class="text-caption text-medium-emphasis">
              {{ info?.peers }} {{ info?.speed }}
            </div>
          </div>
        </template>

        <template v-else>
          <div class="text-center py-6">
            <v-progress-circular
              class="mb-4"
              color="primary"
              indeterminate
              :size="56"
              :width="5"
            />

            <div class="font-weight-medium">
              {{ queueTitle }}
            </div>

            <div class="text-caption text-medium-emphasis mt-1">
              {{ queueHint }}
            </div>

            <div
              v-if="info?.peers || info?.speed"
              class="text-caption text-medium-emphasis mt-3"
            >
              {{ info?.peers }} {{ info?.speed }}
            </div>
          </div>
        </template>
      </v-card-text>
    </v-card>
  </v-container>
</template>
