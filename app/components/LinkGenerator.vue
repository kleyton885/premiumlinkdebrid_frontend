<script lang="ts" setup>
  const props = defineProps<{
    hosterDomain?: string
  }>()

  const { phase, result, errorMessage, errorCategory, elapsedMs, busy, generate, reset } = useLinkGenerator()
  const { refresh: refreshGuestInfo } = useGuestInfo()

  const form = ref<{ validate: () => Promise<{ valid: boolean }>, reset: () => void } | null>(null)
  const link = ref('')
  const password = ref('')

  function isValidHttpUrl (value: string): boolean {
    try {
      const url = new URL(value.trim())
      return url.protocol === 'http:' || url.protocol === 'https:'
    } catch {
      return false
    }
  }

  const linkRules = [
    (value: string) => !!value?.trim() || 'Paste a link to generate.',
    (value: string) => (value?.trim().length || 0) >= 8 || 'The link looks too short.',
    (value: string) => isValidHttpUrl(value) || 'Enter a valid http(s) URL.',
  ]

  async function onSubmit () {
    const validity = await form.value?.validate()
    if (!validity?.valid) return

    await generate(link.value.trim(), password.value.trim())

    if (phase.value === 'done') refreshGuestInfo()
  }

  function onReset () {
    form.value?.reset()
    link.value = ''
    password.value = ''
    reset()
  }

  const downloadPage = computed(() => normalizeDlLinkPage(result.value?.dl_link_page || result.value?.adsLink))
  const isExternal = computed(() => isExternalUrl(downloadPage.value))
  const adsCount = computed(() => {
    const value = Number(result.value?.adsCount ?? result.value?.ads)
    return Number.isFinite(value) && value > 0 ? value : 0
  })
  const fileSize = computed(() => prettyBytes(result.value?.psize))
  const fileHost = computed(() => result.value?.hostDomain || result.value?.u || '')

  const statusText = computed(() => {
    switch (phase.value) {
      case 'submitting': {
        return 'Sending your link…'
      }
      case 'pending': {
        return 'Waiting for a free seedbox slot…'
      }
      case 'processing': {
        return 'Generating your premium link…'
      }
      default: {
        return ''
      }
    }
  })

  const elapsedSeconds = computed(() => Math.floor(elapsedMs.value / 1000))
</script>

<template>
  <v-card
    rounded="lg"
    variant="elevated"
  >
    <v-card-title class="text-h5 font-weight-bold">
      Premium link generator
    </v-card-title>

    <v-card-subtitle class="text-body-2">
      Paste a supported file hoster link and get a premium download link. No account needed.
    </v-card-subtitle>

    <v-card-text class="pt-4">
      <GuestQuota class="mb-4" />

      <v-form
        ref="form"
        @submit.prevent="onSubmit"
      >
        <v-text-field
          v-model="link"
          autocomplete="off"
          class="mb-1"
          clearable
          :disabled="busy"
          label="Paste your link here"
          :placeholder="props.hosterDomain ? `Paste a ${props.hosterDomain} file URL` : 'Paste a supported hoster file URL'"
          prepend-inner-icon="mdi-link-variant"
          :rules="linkRules"
          variant="outlined"
        />

        <v-text-field
          v-model="password"
          autocomplete="off"
          class="mb-1"
          :disabled="busy"
          label="Password (if required)"
          placeholder="Optional"
          prepend-inner-icon="mdi-key-outline"
          variant="outlined"
        />

        <div class="d-flex flex-wrap ga-2 mt-4">
          <v-btn
            color="primary"
            :disabled="busy"
            :loading="busy"
            prepend-icon="mdi-cloud-download-outline"
            size="large"
            type="submit"
            variant="flat"
          >
            Generate link
          </v-btn>

          <v-btn
            :disabled="phase === 'submitting'"
            prepend-icon="mdi-eraser"
            size="large"
            variant="text"
            @click="onReset"
          >
            Reset
          </v-btn>
        </div>
      </v-form>

      <v-card
        v-if="busy"
        class="mt-4"
        color="primary"
        rounded="lg"
        variant="tonal"
      >
        <v-card-text class="d-flex align-center ga-4">
          <v-progress-circular
            color="primary"
            indeterminate
            size="36"
            width="4"
          />

          <div>
            <div class="font-weight-medium">
              {{ statusText }}
            </div>

            <div class="text-caption text-medium-emphasis">
              Elapsed: {{ elapsedSeconds }}s
            </div>
          </div>
        </v-card-text>
      </v-card>

      <v-alert
        v-if="phase === 'error' && errorMessage"
        class="mt-4"
        :title="errorCategory ? 'Link generation failed' : 'Something went wrong'"
        type="error"
        variant="tonal"
      >
        {{ errorMessage }}
      </v-alert>

      <v-card
        v-if="phase === 'done' && result"
        class="mt-4"
        rounded="lg"
        variant="outlined"
      >
        <v-card-text>
          <div class="d-flex align-center ga-3">
            <HosterIcon
              :domain="fileHost"
              :size="40"
            />

            <div class="flex-grow-1 overflow-hidden">
              <div
                class="text-subtitle-1 font-weight-medium text-truncate"
                :title="result.pname"
              >
                {{ result.pname || 'Your file' }}
              </div>

              <div class="text-caption text-medium-emphasis text-truncate">
                {{ fileSize }}<template v-if="fileHost"> • {{ fileHost }}</template>
              </div>
            </div>
          </div>

          <v-alert
            v-if="adsCount > 0"
            class="mt-4"
            density="compact"
            type="info"
            variant="tonal"
          >
            This file needs {{ adsCount }} ad step{{ adsCount === 1 ? '' : 's' }} before the download starts.
          </v-alert>

          <div class="d-flex flex-wrap align-center ga-2 mt-4">
            <v-btn
              v-if="isExternal"
              append-icon="mdi-open-in-new"
              color="success"
              :href="downloadPage"
              prepend-icon="mdi-download"
              rel="noopener noreferrer"
              size="large"
              target="_blank"
              variant="flat"
            >
              Get download link
            </v-btn>

            <v-btn
              v-else-if="downloadPage"
              color="success"
              prepend-icon="mdi-download"
              size="large"
              :to="downloadPage"
              variant="flat"
            >
              Continue to download
            </v-btn>

            <v-btn
              prepend-icon="mdi-refresh"
              size="large"
              variant="text"
              @click="onReset"
            >
              Generate another
            </v-btn>
          </div>

          <div
            v-if="isExternal"
            class="text-caption text-medium-emphasis mt-2"
          >
            Opens in a new tab.
          </div>
        </v-card-text>
      </v-card>
    </v-card-text>
  </v-card>
</template>
