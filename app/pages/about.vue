<script lang="ts" setup>
  const config = useRuntimeConfig()
  const siteUrl = String(config.public.siteUrl || 'https://www.premiumlinkdebrid.xyz').replace(/\/+$/, '')

  const pageTitle = 'About PremiumLinkDebrid | Premium Link Generator'
  const pageDescription = 'Learn about PremiumLinkDebrid, a guest-friendly premium link generator for Mega, Emload, Jumploads, Kshared, DepositFiles, Filespace, 1fichier and more.'

  useHead({
    title: pageTitle,
    meta: [
      { name: 'description', content: pageDescription },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: `${siteUrl}/about` },
      { property: 'og:title', content: pageTitle },
      { property: 'og:description', content: pageDescription },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: pageTitle },
      { name: 'twitter:description', content: pageDescription },
    ],
    link: [
      { rel: 'canonical', href: `${siteUrl}/about` },
    ],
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
      <span aria-current="page">About</span>
    </nav>

    <h1 class="text-h4 text-sm-h3 font-weight-bold mb-4">
      About PremiumLinkDebrid
    </h1>

    <p class="text-body-1 text-medium-emphasis mb-4">
      PremiumLinkDebrid is a free, guest-friendly premium link generator. Paste a file URL from a supported hoster and our download server prepares a link you can use to download the file, without creating an account.
    </p>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      What we offer
    </h2>

    <ul class="text-body-1 text-medium-emphasis pl-6">
      <li class="mb-2">A simple debrid-style link generator for supported file hosters.</li>
      <li class="mb-2">Guest access — no registration, no account, no email required.</li>
      <li class="mb-2">Support for popular hosters such as Mega, Emload, Jumploads, Kshared, DepositFiles, Filespace and 1fichier, plus others listed on the homepage.</li>
      <li class="mb-2">Live hoster status so you can check availability before trying.</li>
      <li>Daily guest limits that keep the service usable for everyone.</li>
    </ul>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      How it works
    </h2>

    <p class="text-body-1 text-medium-emphasis mb-4">
      When you submit a link, the request goes to a remote download server (seedbox) that fetches the file from the hoster and returns a temporary download link. PremiumLinkDebrid does not host, store or distribute files — it only generates links to content hosted on third-party platforms.
    </p>

    <p class="text-body-1 text-medium-emphasis mb-4">
      Generated links are temporary and may expire or stop working at any time. Some downloads require completing a few ad steps before the download starts; those steps help keep the service free.
    </p>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      Important notice
    </h2>

    <p class="text-body-1 text-medium-emphasis mb-4">
      PremiumLinkDebrid is not affiliated with any third-party file hosting platform. Please only use the service for lawful purposes and for content you are allowed to access or download. You are responsible for how you use the generated links.
    </p>

    <div class="d-flex flex-wrap ga-2 mt-8">
      <v-btn
        color="primary"
        prepend-icon="mdi-link-variant"
        to="/"
        variant="flat"
      >
        Open the generator
      </v-btn>

      <v-btn
        prepend-icon="mdi-email-outline"
        to="/contact"
        variant="text"
      >
        Contact us
      </v-btn>
    </div>
  </v-container>
</template>
