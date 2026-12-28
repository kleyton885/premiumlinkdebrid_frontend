<script lang="ts" setup>
  const route = useRoute()
  const config = useRuntimeConfig()
  const siteUrl = String(config.public.siteUrl || 'https://www.premiumlinkdebrid.xyz').replace(/\/+$/, '')
  const { data: hosters, error: hostersError } = await useSupportedHosters()
  const requestedDomain = computed(() => {
    const value = route.params.domain
    return (Array.isArray(value) ? value[0] : value || '').toLowerCase()
  })
  const hoster = computed(() => hosters.value.find(item => item.domain === requestedDomain.value))

  if (!hostersError.value && !hoster.value) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Supported hoster not found',
    })
  }

  const domain = computed(() => hoster.value?.domain || requestedDomain.value)
  const statusLabel = computed(() => {
    if (hoster.value?.status === 'online') return 'currently listed as online'
    if (hoster.value?.status === 'offline') return 'currently listed as offline'
    return 'availability is currently unknown'
  })
  const pageTitle = computed(() => `${domain.value} Premium Link Generator & Debrid Leecher | PremiumLinkDebrid`)
  const pageDescription = computed(() => `Generate a download link from a supported ${domain.value} file URL with PremiumLinkDebrid. Guest access, live hoster status, and daily limits apply.`)
  const canonicalUrl = computed(() => `${siteUrl}/generator/${encodeURIComponent(domain.value)}`)

  const faqs = computed(() => [
    {
      question: `How do I generate a ${domain.value} premium link?`,
      answer: `Paste a valid file URL from ${domain.value} into the generator on this page and submit it. The download server will process the request if the hoster and file are available.`,
    },
    {
      question: `Is ${domain.value} available right now?`,
      answer: `${domain.value} is ${statusLabel.value}. Hoster status can change, and individual files may still be unavailable.`,
    },
    {
      question: `Can I use this as a ${domain.value} debrid or leecher?`,
      answer: `PremiumLinkDebrid provides a debrid-style link-generation workflow for supported ${domain.value} URLs. Guest requests are subject to daily limits, file-size restrictions, and any required ad steps.`,
    },
    {
      question: `Do I need an account to download from ${domain.value}?`,
      answer: 'No account is required for guest access. Guest requests are subject to the daily link and traffic limits shown in the generator.',
    },
  ])
  const structuredFaq = computed(() => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.value.map(faq => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer,
      },
    })),
  }))

  useHead(() => ({
    title: pageTitle.value,
    meta: [
      { name: 'description', content: pageDescription.value },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: canonicalUrl.value },
      { property: 'og:title', content: pageTitle.value },
      { property: 'og:description', content: pageDescription.value },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: pageTitle.value },
      { name: 'twitter:description', content: pageDescription.value },
      ...(hostersError.value ? [{ name: 'robots', content: 'noindex, nofollow' }] : []),
    ],
    link: [
      ...(hostersError.value ? [] : [{ rel: 'canonical', href: canonicalUrl.value }]),
    ],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify(structuredFaq.value),
      },
    ],
  }))
</script>

<template>
  <v-container
    class="py-8"
    max-width="1000"
  >
    <template v-if="hoster">
      <nav
        aria-label="Breadcrumb"
        class="text-body-2 text-medium-emphasis mb-4"
      >
        <NuxtLink
          class="text-decoration-none"
          to="/"
        >
          Home
        </NuxtLink>

        <span aria-hidden="true"> / </span>

        <NuxtLink
          class="text-decoration-none"
          to="/#supported-hosters"
        >
          Supported hosters
        </NuxtLink>

        <span aria-hidden="true"> / </span>
        <span aria-current="page">{{ domain }}</span>
      </nav>

      <header class="mb-6">
        <h1 class="text-h4 text-sm-h3 font-weight-bold mb-3">
          {{ domain }} Premium Link Generator
        </h1>

        <p class="text-body-1 text-medium-emphasis">
          Generate a downloadable link from a supported {{ domain }} file URL using PremiumLinkDebrid's debrid-style link generator. Hoster availability and guest limits apply.
        </p>

        <v-alert
          class="mt-4"
          :type="hoster.status === 'online' ? 'success' : hoster.status === 'offline' ? 'warning' : 'info'"
          variant="tonal"
        >
          {{ domain }} is {{ statusLabel }}.

          <template v-if="hoster.status_text">
            {{ hoster.status_text }}
          </template>
        </v-alert>
      </header>

      <section
        id="generator"
        class="mb-8"
      >
        <LinkGenerator :hoster-domain="domain" />
      </section>

      <section class="mb-8">
        <h2 class="text-h5 font-weight-bold mb-3">
          How to use the {{ domain }} debrid link generator
        </h2>

        <ol class="text-body-1 text-medium-emphasis pl-6">
          <li class="mb-2">Copy the file URL from {{ domain }} and paste it into the generator above.</li>
          <li class="mb-2">Submit the URL and allow the download server to process the request.</li>
          <li>Follow the result page instructions. Some guest downloads require completing ad steps.</li>
        </ol>

        <p class="text-body-1 text-medium-emphasis mt-4">
          This {{ domain }} downloader works with supported file links, not hoster account pages or unsupported URLs. Requests may fail if the file was removed, the hoster is unavailable, or your guest quota has been reached.
        </p>
      </section>

      <section>
        <h2 class="text-h5 font-weight-bold mb-3">
          {{ domain }} premium link generator FAQ
        </h2>

        <v-expansion-panels variant="accordion">
          <v-expansion-panel
            v-for="faq in faqs"
            :key="faq.question"
          >
            <v-expansion-panel-title>
              {{ faq.question }}
            </v-expansion-panel-title>

            <v-expansion-panel-text>
              {{ faq.answer }}
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </section>
    </template>

    <v-alert
      v-else
      type="warning"
      variant="tonal"
    >
      Hoster information is temporarily unavailable.
      <NuxtLink
        class="text-decoration-none"
        to="/"
      >
        Return to the homepage
      </NuxtLink>
    </v-alert>
  </v-container>
</template>
