<script lang="ts" setup>
  const {
    data: hosters,
    pending: loading,
    error: loadError,
    refresh: loadHosters,
  } = await useSupportedHosters()
  const search = ref('')

  const counts = computed(() => hosters.value.reduce((acc, hoster) => {
    if (hoster.status === 'online') acc.online++
    else if (hoster.status === 'offline') acc.offline++
    return acc
  }, { online: 0, offline: 0 }))

  const filtered = computed(() => {
    const query = search.value.trim().toLowerCase()
    if (!query) return hosters.value

    return hosters.value.filter(hoster =>
      hoster.domain.includes(query) || hoster.primary_domain.includes(query),
    )
  })

  function statusColor (status: string): string {
    if (status === 'online') return 'success'
    if (status === 'offline') return 'error'
    return 'grey'
  }
</script>

<template>
  <v-card
    id="supported-hosters"
    rounded="lg"
    variant="outlined"
  >
    <v-card-item>
      <template #title>
        Supported hosters
      </template>

      <template #subtitle>
        {{ hosters.length }} hosters ·
        <span class="text-success">{{ counts.online }} online</span> ·
        <span class="text-error">{{ counts.offline }} offline</span>
      </template>
    </v-card-item>

    <v-card-text>
      <v-text-field
        v-model="search"
        class="mb-4"
        clearable
        density="compact"
        hide-details
        placeholder="Search hoster"
        prepend-inner-icon="mdi-magnify"
        variant="outlined"
      />

      <div
        v-if="loading && hosters.length === 0"
        class="d-flex justify-center py-6"
      >
        <v-progress-circular
          color="primary"
          indeterminate
        />
      </div>

      <div
        v-else-if="loadError && hosters.length === 0"
        class="text-center py-6"
      >
        <p class="text-medium-emphasis mb-3">
          Could not load the hosters list right now.
        </p>

        <v-btn
          prepend-icon="mdi-refresh"
          variant="tonal"
          @click="loadHosters"
        >
          Try again
        </v-btn>
      </div>

      <div
        v-else-if="filtered.length === 0"
        class="text-medium-emphasis text-center py-6"
      >
        No hosters match your search.
      </div>

      <template v-else>
        <v-row dense>
          <v-col
            v-for="hoster in filtered"
            :key="hoster.id"
            cols="12"
            lg="3"
            md="4"
            sm="6"
          >
            <NuxtLink
              :aria-label="`Premium link generator for ${hoster.domain}`"
              class="text-decoration-none"
              :to="`/generator/${encodeURIComponent(hoster.domain)}`"
            >
              <v-card
                class="d-flex align-center pa-2"
                rounded="lg"
                variant="tonal"
              >
                <HosterIcon
                  class="mr-2"
                  :domain="hoster.primary_domain"
                  :size="22"
                />

                <div class="flex-grow-1 text-truncate text-body-2">
                  {{ hoster.domain }}
                </div>

                <v-tooltip
                  location="top"
                  max-width="280"
                >
                  <template #activator="{ props }">
                    <span
                      v-bind="props"
                      :class="`status-dot bg-${statusColor(hoster.status)}`"
                    />
                  </template>

                  <strong class="text-capitalize">{{ hoster.status }}</strong>

                  <template v-if="hoster.status_text">
                    — {{ hoster.status_text }}
                  </template>
                </v-tooltip>
              </v-card>
            </NuxtLink>
          </v-col>
        </v-row>

      </template>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.status-dot {
  display: inline-block;
  flex-shrink: 0;
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
</style>
