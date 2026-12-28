<script lang="ts" setup>
  const { info, refresh } = useGuestInfo()

  onMounted(() => {
    refresh()
  })

  const formatBytes = prettyBytes

  const linksLimit = computed(() => Number(info.value?.daily_links_limit) || 0)
  const linksUsed = computed(() => Number(info.value?.daily_links_generated) || 0)
  const trafficLimit = computed(() => Number(info.value?.daily_traffic_limit) || 0)
  const trafficUsed = computed(() => Number(info.value?.daily_traffic_used) || 0)

  const linksPercent = computed(() => {
    if (linksLimit.value <= 0) return 0
    return Math.min(100, Math.round((linksUsed.value / linksLimit.value) * 100))
  })

  const trafficPercent = computed(() => {
    if (trafficLimit.value <= 0) return 0
    return Math.min(100, Math.round((trafficUsed.value / trafficLimit.value) * 100))
  })
</script>

<template>
  <v-alert
    v-if="info && (linksLimit > 0 || trafficLimit > 0)"
    class="mb-4"
    density="comfortable"
    type="info"
    variant="tonal"
  >
    <template #title>
      Guest mode — no account needed
    </template>

    <div class="text-body-2">
      <template v-if="linksLimit > 0 && trafficLimit > 0">
        You can generate {{ linksLimit }} links and transfer {{ formatBytes(trafficLimit) }} per day.
      </template>

      <template v-else-if="linksLimit > 0">
        You can generate {{ linksLimit }} links per day.
      </template>

      <template v-else>
        You can transfer {{ formatBytes(trafficLimit) }} per day.
      </template>
    </div>

    <div
      v-if="linksLimit > 0"
      class="mt-3"
    >
      <div class="d-flex justify-space-between text-caption mb-1">
        <span>Links today</span>
        <span>{{ linksUsed }} / {{ linksLimit }}</span>
      </div>

      <v-progress-linear
        :color="linksPercent >= 100 ? 'error' : 'primary'"
        height="6"
        :model-value="linksPercent"
        rounded
      />
    </div>

    <div
      v-if="trafficLimit > 0"
      class="mt-3"
    >
      <div class="d-flex justify-space-between text-caption mb-1">
        <span>Traffic today</span>
        <span>{{ formatBytes(trafficUsed) }} / {{ formatBytes(trafficLimit) }}</span>
      </div>

      <v-progress-linear
        :color="trafficPercent >= 100 ? 'error' : 'primary'"
        height="6"
        :model-value="trafficPercent"
        rounded
      />
    </div>
  </v-alert>
</template>
