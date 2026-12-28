<script lang="ts" setup>
  const config = useRuntimeConfig()
  const siteUrl = String(config.public.siteUrl || 'https://www.premiumlinkdebrid.xyz').replace(/\/+$/, '')

  const faqs = [
    {
      question: 'What is a premium link generator?',
      answer: 'A premium link generator sends a supported file-hosting URL to a remote download server and returns a link for downloading the file. Availability depends on the hoster and its current server status.',
    },
    {
      question: 'Which file hosters does PremiumLinkDebrid support?',
      answer: 'The supported hosters list on this page shows the domains currently available. Choose a hoster to see its live status and hoster-specific link-generation guide. Support can change as hosters become available or unavailable.',
    },
    {
      question: 'Can I use this as a debrid or leecher for supported hosters?',
      answer: 'PremiumLinkDebrid provides a debrid-style link-generation workflow for supported file-hosting URLs. The result depends on the hoster, file, current server availability, and guest limits.',
    },
    {
      question: 'How do I generate a link from a supported hoster?',
      answer: 'Copy the file URL, paste it into the generator, and submit it. Wait for the download server to process the request, then follow the instructions shown with the result.',
    },
    {
      question: 'Do I need an account to generate a link?',
      answer: 'No account is required for guest access. Guest requests are subject to the daily link and traffic limits shown on this page.',
    },
    {
      question: 'Why is my link still processing or not supported?',
      answer: 'Generation may take time while a seedbox processes the request. A hoster may also be offline, the URL may be invalid, or your guest quota may have been reached. Check the hoster status above and retry later if needed.',
    },
  ]

  const structuredFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map(faq => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer,
      },
    })),
  }

  useHead({
    title: 'Premium Link Generator for Supported Hosters | PremiumLinkDebrid',
    meta: [
      {
        name: 'description',
        content: 'Generate download links from supported file hosters with PremiumLinkDebrid, a guest-friendly debrid link generator. Browse hoster status and get started without an account.',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: `${siteUrl}/` },
      { property: 'og:title', content: 'Premium Link Generator for Supported Hosters | PremiumLinkDebrid' },
      {
        property: 'og:description',
        content: 'Generate download links from supported hosters with a debrid-style link generator. Check live hoster status and use guest access with daily limits.',
      },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: 'Premium Link Generator for Supported Hosters | PremiumLinkDebrid' },
      {
        name: 'twitter:description',
        content: 'Generate download links from supported hosters. Check live status and try the debrid-style guest generator.',
      },
    ],
    link: [
      { rel: 'canonical', href: `${siteUrl}/` },
    ],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify(structuredFaq),
      },
    ],
  })

  const steps = [
    { icon: 'mdi-link-variant', title: 'Paste your link', text: 'Copy the file link from a supported hoster and paste it above.' },
    { icon: 'mdi-cog-sync-outline', title: 'We generate it', text: 'Our seedbox turns it into a premium download link.' },
    { icon: 'mdi-download', title: 'Download', text: 'Finish the ad steps and download your file.' },
  ]
</script>

<template>
  <v-container
    class="py-8"
    max-width="1200"
  >
    <section class="text-center mb-8">
      <h1 class="text-h4 text-sm-h3 font-weight-bold mb-2">
        Premium Link Generator & Debrid Leecher
      </h1>

      <p class="text-body-1 text-medium-emphasis mb-0">
        Generate downloadable links from supported file hosters with a debrid-style link generator. Start as a guest — no account required.
      </p>
    </section>

    <v-row justify="center">
      <v-col
        id="link-generator"
        cols="12"
        lg="8"
        md="10"
      >
        <LinkGenerator />
      </v-col>
    </v-row>

    <v-row class="mt-6">
      <v-col
        v-for="step in steps"
        :key="step.title"
        cols="12"
        md="4"
      >
        <v-card
          class="h-100"
          rounded="lg"
          variant="tonal"
        >
          <v-card-text class="d-flex align-center ga-3">
            <v-icon
              color="primary"
              :icon="step.icon"
              size="32"
            />

            <div>
              <div class="font-weight-medium">
                {{ step.title }}
              </div>

              <div class="text-caption text-medium-emphasis">
                {{ step.text }}
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-6">
      <v-col cols="12">
        <HostersList />
      </v-col>
    </v-row>

    <section class="mt-8">
      <h2 class="text-h5 font-weight-bold mb-3">
        How the premium link generator works
      </h2>

      <p class="text-body-1 text-medium-emphasis">
        Paste a file URL from a supported hoster, submit it to the generator, and wait while the download server prepares your link. This debrid-style service supports guest requests with daily link and traffic limits. Hosters can be temporarily unavailable, so check the live status list before retrying.
      </p>

      <h2 class="text-h5 font-weight-bold mt-6 mb-3">
        Link generators for supported hosters
      </h2>

      <p class="text-body-1 text-medium-emphasis">
        PremiumLinkDebrid supports multiple file-hosting services. Browse the hoster list for current availability, then open a hoster page for its premium link generator, debrid-style workflow, and usage guidance. Guest requests have daily limits, and some downloads require completing the ad steps shown with the result.
      </p>
    </section>

    <section class="mt-8">
      <h2 class="text-h5 font-weight-bold mb-3">
        Premium link generator FAQ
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
  </v-container>
</template>
