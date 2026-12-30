<script lang="ts" setup>
  interface AdsLinkInfo {
    step?: number
    total?: number
    total_steps?: number
    totalSteps?: number
    ads_count?: number
    adsCount?: number
    steps?: number
    filename?: string
    filesize?: number | string
    original_link?: string
    host?: string
    timestamp?: string
    errorMessage?: string
    update_result?: number
  }

  const REDIRECT_SECONDS = 20

  useHead({
    title: 'Redirecting — PremiumLinkDebrid',
    meta: [{ name: 'robots', content: 'noindex, nofollow' }],
  })

  const route = useRoute()
  const target = ref('')
  const info = ref<AdsLinkInfo | null>(null)
  const error = ref('')
  const warning = ref('')
  const loading = ref(true)
  const countdown = ref(REDIRECT_SECONDS)
  const redirecting = ref(false)
  let timer: ReturnType<typeof setInterval> | null = null

  const formatBytes = prettyBytes

  const currentStep = computed(() => {
    const step = Number(info.value?.step)
    return Number.isFinite(step) && step > 0 ? step : 0
  })

  // The backend may expose the total number of ad steps under different keys.
  // When it is not available, no total is shown instead of a guessed "/ 5".
  const totalSteps = computed<number | null>(() => {
    const candidates = [
      route.query.total,
      route.query.steps,
      info.value?.total,
      info.value?.total_steps,
      info.value?.totalSteps,
      info.value?.ads_count,
      info.value?.adsCount,
      info.value?.steps,
    ]

    for (const candidate of candidates) {
      const value = Number(candidate)
      if (Number.isFinite(value) && value > 0 && value >= currentStep.value) {
        return value
      }
    }

    return null
  })

  // The decoded target is the page we send the visitor to after the countdown.
  // If it is our own /dl/{uniqid}/host/{srv} page, this is the final step.
  const isFinalTarget = computed(() => /\/dl\/[a-z0-9]+\/host\/[a-z0-9]+\/?$/i.test(target.value))

  const subtitle = computed(() => {
    if (isFinalTarget.value) return 'Ready to download'
    if (currentStep.value <= 0) return 'Preparing your redirect…'
    return totalSteps.value
      ? `Step ${currentStep.value} / ${totalSteps.value}`
      : `Step ${currentStep.value}`
  })

  const nextActionLabel = computed(() => {
    return isFinalTarget.value ? 'Continue to download' : 'Continue to next step'
  })

  function decodeTarget (raw: string): string {
    let value = raw.trim()
    try {
      value = decodeURIComponent(value)
    } catch {
      // keep the raw value
    }

    const base64 = value.replace(/-/g, '+').replace(/_/g, '/').replace(/[^A-Z0-9+/=]/gi, '')
    if (!base64) return ''

    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4)

    let decoded = ''
    try {
      decoded = atob(padded)
    } catch {
      return ''
    }

    try {
      decoded = decodeURIComponent(decoded)
    } catch {
      // keep the decoded value
    }

    const match = decoded.match(/https?:\/\/\S+/i)
    return match ? match[0] : ''
  }

  function stopTimer () {
    if (timer) {
      clearInterval(timer)
      timer = null
    }
  }

  function goNext () {
    if (!target.value) return

    redirecting.value = true
    stopTimer()
    window.location.href = target.value
  }

  function startCountdown () {
    stopTimer()
    countdown.value = REDIRECT_SECONDS

    timer = setInterval(() => {
      countdown.value -= 1
      if (countdown.value <= 0) goNext()
    }, 1000)
  }

  async function load () {
    const params = route.params.link
    const raw = Array.isArray(params) ? params.join('/') : String(params || '')
    target.value = decodeTarget(raw)

    if (!target.value) {
      error.value = 'This redirect link is invalid.'
      loading.value = false
      return
    }

    try {
      const res = await $fetch<{ success?: boolean, data?: AdsLinkInfo }>('/api/check_ads_link', {
        query: { ads_link: target.value },
        ignoreResponseError: true,
      })

      if (!res || res.success === false || !res.data) {
        error.value = extractApiMessage(res, 'This link is invalid or has expired.')
        return
      }

      info.value = res.data

      // update_result === 3 means the generated link can no longer be used,
      // so sending the visitor through the ads would only waste their time.
      if (res.data.update_result === 3) {
        error.value = res.data.errorMessage || 'This link is no longer available.'
        return
      }

      if (res.data.errorMessage) warning.value = res.data.errorMessage
      startCountdown()
    } catch (error_) {
      error.value = apiErrorMessage(error_, 'Could not reach the server. Please try again.')
    } finally {
      loading.value = false
    }
  }

  onMounted(load)
  onBeforeUnmount(stopTimer)
</script>

<template>
  <v-container
    class="py-8"
    max-width="720"
  >
    <v-card
      :loading="loading"
      rounded="lg"
      variant="outlined"
    >
      <v-card-item>
        <template #title>
          Redirecting
        </template>

        <template #subtitle>
          {{ subtitle }}
        </template>
      </v-card-item>

      <v-card-text>
        <v-alert
          v-if="error"
          class="mb-4"
          title="Link unavailable"
          type="error"
          variant="tonal"
        >
          {{ error }}
        </v-alert>

        <template v-if="!loading && info">
          <div class="d-flex align-center ga-3 mb-4">
            <HosterIcon
              :domain="info.host"
              :size="40"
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
            v-if="warning"
            class="mb-4"
            density="compact"
            type="warning"
            variant="tonal"
          >
            {{ warning }}
          </v-alert>

          <div
            v-if="countdown > 0"
            class="text-center py-4"
          >
            <v-progress-circular
              class="mb-3"
              color="primary"
              :model-value="((REDIRECT_SECONDS - countdown) / REDIRECT_SECONDS) * 100"
              :size="96"
              :width="8"
            >
              {{ countdown }}
            </v-progress-circular>

            <div class="text-body-2 text-medium-emphasis">
              Redirecting automatically in {{ countdown }}s…
            </div>
          </div>

          <div class="d-flex justify-center mt-4">
            <v-btn
              append-icon="mdi-open-in-new"
              color="primary"
              :disabled="!target"
              :loading="redirecting"
              prepend-icon="mdi-arrow-right"
              size="large"
              variant="flat"
              @click="goNext"
            >
              {{ nextActionLabel }}
            </v-btn>
          </div>
        </template>

        <div
          v-if="error"
          class="d-flex justify-center mt-4"
        >
          <v-btn
            prepend-icon="mdi-home"
            to="/"
            variant="text"
          >
            Back to generator
          </v-btn>
        </div>
      </v-card-text>
    </v-card>
  </v-container>
</template>
