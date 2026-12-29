<script lang="ts" setup>
  const config = useRuntimeConfig()
  const siteUrl = String(config.public.siteUrl || 'https://www.premiumlinkdebrid.xyz').replace(/\/+$/, '')
  const contactEmail = 'premiumlinkdebrid@gmail.com'

  const pageTitle = 'Contact PremiumLinkDebrid'
  const pageDescription = 'Contact PremiumLinkDebrid for support, feedback, bug reports, abuse reports or copyright concerns.'

  useHead({
    title: pageTitle,
    meta: [
      { name: 'description', content: pageDescription },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: `${siteUrl}/contact` },
      { property: 'og:title', content: pageTitle },
      { property: 'og:description', content: pageDescription },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: pageTitle },
      { name: 'twitter:description', content: pageDescription },
    ],
    link: [
      { rel: 'canonical', href: `${siteUrl}/contact` },
    ],
  })

  const subject = ref('')
  const message = ref('')

  const mailtoHref = computed(() => {
    const params = new URLSearchParams({
      subject: subject.value.trim() || 'PremiumLinkDebrid contact',
      body: message.value.trim(),
    })
    return `mailto:${contactEmail}?${params.toString()}`
  })
</script>

<template>
  <v-container
    class="py-8"
    max-width="900"
  >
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
      <span aria-current="page">Contact</span>
    </nav>

    <h1 class="text-h4 text-sm-h3 font-weight-bold mb-4">
      Contact us
    </h1>

    <p class="text-body-1 text-medium-emphasis mb-6">
      Questions, feedback, bug reports or abuse reports? We are happy to help. Email us at
      <a
        class="text-primary"
        :href="`mailto:${contactEmail}`"
      >{{ contactEmail }}</a>
      and we will reply as soon as possible.
    </p>

    <v-card
      class="pa-4"
      rounded="lg"
      variant="outlined"
    >
      <v-text-field
        v-model="subject"
        class="mb-3"
        density="comfortable"
        label="Subject"
        placeholder="How can we help?"
        variant="outlined"
      />

      <v-textarea
        v-model="message"
        auto-grow
        density="comfortable"
        label="Message"
        placeholder="Write your message here…"
        rows="4"
        variant="outlined"
      />

      <div class="d-flex flex-wrap ga-2 mt-2">
        <v-btn
          color="primary"
          :href="mailtoHref"
          prepend-icon="mdi-email-outline"
          variant="flat"
        >
          Send email
        </v-btn>

        <v-btn
          color="primary"
          :href="`mailto:${contactEmail}`"
          prepend-icon="mdi-content-copy"
          variant="tonal"
        >
          {{ contactEmail }}
        </v-btn>
      </div>

      <p class="text-caption text-medium-emphasis mt-4 mb-0">
        The buttons open your default email app with the subject and message pre-filled.
      </p>
    </v-card>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      Common requests
    </h2>

    <ul class="text-body-1 text-medium-emphasis pl-6">
      <li class="mb-2"><strong>Hosters:</strong> suggest a hoster or report one that is not working.</li>
      <li class="mb-2"><strong>Bugs:</strong> include the hoster, the page URL and what happened.</li>
      <li class="mb-2"><strong>Abuse and copyright:</strong> include the generated link and enough details for us to review it. We do not host files, but we take reports seriously and can disable link generation for specific content or hosters.</li>
    </ul>
  </v-container>
</template>
