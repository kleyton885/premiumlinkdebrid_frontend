<script lang="ts" setup>
  const config = useRuntimeConfig()
  const siteUrl = String(config.public.siteUrl || 'https://www.premiumlinkdebrid.xyz').replace(/\/+$/, '')

  const pageTitle = 'Privacy Policy | PremiumLinkDebrid'
  const pageDescription = 'Privacy Policy for PremiumLinkDebrid: what data we process, how guest IP addresses are used and how to contact us.'

  useHead({
    title: pageTitle,
    meta: [
      { name: 'description', content: pageDescription },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: `${siteUrl}/privacy` },
      { property: 'og:title', content: pageTitle },
      { property: 'og:description', content: pageDescription },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: pageTitle },
      { name: 'twitter:description', content: pageDescription },
    ],
    link: [
      { rel: 'canonical', href: `${siteUrl}/privacy` },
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
      <span aria-current="page">Privacy Policy</span>
    </nav>

    <h1 class="text-h4 text-sm-h3 font-weight-bold mb-2">
      Privacy Policy
    </h1>

    <p class="text-caption text-medium-emphasis mb-6">
      Last updated: December 2026
    </p>

    <p class="text-body-1 text-medium-emphasis mb-4">
      PremiumLinkDebrid respects your privacy. This policy explains what data we process when you use the Service and how it is used.
    </p>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      1. Data we process
    </h2>

    <ul class="text-body-1 text-medium-emphasis pl-6">
      <li class="mb-2"><strong>IP address:</strong> when you generate a link, your IP address is used to apply daily guest quotas (limits per visitor) and to help prevent abuse. This is why the IP is forwarded to our backend and download servers when processing your request.</li>
      <li class="mb-2"><strong>Submitted links and request metadata:</strong> the file URL you paste, the hoster domain, timestamps, file name and file size are stored to generate and track your link and to show your daily usage.</li>
      <li class="mb-2"><strong>Technical data:</strong> standard server logs such as browser user agent, requested pages and error messages are processed for security, troubleshooting and performance monitoring.</li>
      <li>We do not ask for your name, address or account details. No account or registration is required to use the Service.</li>
    </ul>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      2. Cookies and local storage
    </h2>

    <p class="text-body-1 text-medium-emphasis mb-4">
      We use only the minimal browser storage needed to keep the Service working (for example, interface preferences). We do not use tracking cookies or advertising cookies on this site. Third-party pages opened from generated links (such as ad steps) may set their own cookies, which are governed by their own policies.
    </p>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      3. How data is used
    </h2>

    <ul class="text-body-1 text-medium-emphasis pl-6">
      <li class="mb-2">Generate and manage your temporary download links.</li>
      <li class="mb-2">Apply daily guest limits and keep the Service fair for everyone.</li>
      <li class="mb-2">Prevent abuse, fraud and malicious requests.</li>
      <li>Respond to support, abuse and copyright reports.</li>
    </ul>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      4. Data sharing
    </h2>

    <p class="text-body-1 text-medium-emphasis mb-4">
      We do not sell, rent or trade your personal data. We only share data with infrastructure providers that help us operate the Service (hosting, DNS/CDN and download servers) and when required by law. To generate a link, the file URL and your IP address must be sent to the download server that fetches the file from the hoster.
    </p>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      5. Retention and security
    </h2>

    <p class="text-body-1 text-medium-emphasis mb-4">
      Link and usage records are kept for a limited period needed for the Service and abuse prevention. We apply reasonable technical measures to protect the data, but no online service can guarantee absolute security.
    </p>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      6. Your rights
    </h2>

    <p class="text-body-1 text-medium-emphasis mb-4">
      Subject to applicable law, you may request access to, correction of or deletion of personal data related to your usage. You can also ask us to clarify how your data is processed.
    </p>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      7. Changes to this policy
    </h2>

    <p class="text-body-1 text-medium-emphasis mb-4">
      We may update this Privacy Policy from time to time. Changes take effect when published on this page; please review it periodically.
    </p>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      8. Contact
    </h2>

    <p class="text-body-1 text-medium-emphasis mb-0">
      Privacy questions or requests? Visit our
      <NuxtLink
        class="text-primary text-decoration-none"
        to="/contact"
      >
        contact page
      </NuxtLink>
      or email
      <a
        class="text-primary"
        href="mailto:premiumlinkdebrid@gmail.com"
      >premiumlinkdebrid@gmail.com</a>.
    </p>
  </v-container>
</template>
