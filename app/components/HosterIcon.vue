<script lang="ts" setup>
  const props = withDefaults(defineProps<{
    domain?: string | null
    size?: number | string
  }>(), {
    domain: '',
    size: 24,
  })

  const images = import.meta.glob('../assets/hosters/*.png', {
    eager: true,
    query: '?url',
    import: 'default',
  }) as Record<string, string>

  const fallback = images['../assets/hosters/default.png'] || ''

  const src = computed(() => {
    const domain = (props.domain || '').trim().toLowerCase()
    if (!domain) return fallback

    return images[`../assets/hosters/${domain}.png`] || fallback
  })
</script>

<template>
  <v-img
    :alt="domain || 'Hoster'"
    class="flex-grow-0 flex-shrink-0"
    contain
    :height="size"
    :src="src"
    :width="size"
  />
</template>
