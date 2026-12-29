<script lang="ts" setup>
  const config = useRuntimeConfig()
  const siteUrl = String(config.public.siteUrl || 'https://www.premiumlinkdebrid.xyz').replace(/\/+$/, '')

  const pageTitle = 'Terms of Service | PremiumLinkDebrid'
  const pageDescription = 'Terms of Service for PremiumLinkDebrid, a guest-friendly premium link generator for supported file hosters.'

  useHead({
    title: pageTitle,
    meta: [
      { name: 'description', content: pageDescription },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: `${siteUrl}/terms` },
      { property: 'og:title', content: pageTitle },
      { property: 'og:description', content: pageDescription },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: pageTitle },
      { name: 'twitter:description', content: pageDescription },
    ],
    link: [
      { rel: 'canonical', href: `${siteUrl}/terms` },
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
      <span aria-current="page">Terms of Service</span>
    </nav>

    <h1 class="text-h4 text-sm-h3 font-weight-bold mb-2">
      Terms of Service
    </h1>

    <p class="text-caption text-medium-emphasis mb-6">
      Last updated: December 2026
    </p>

    <p class="text-body-1 text-medium-emphasis mb-4">
      By accessing or using PremiumLinkDebrid (the "Service"), you agree to these Terms of Service. If you do not agree with them, please do not use the Service.
    </p>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      1. Nature of the Service
    </h2>

    <ul class="text-body-1 text-medium-emphasis pl-6">
      <li class="mb-2"><strong>No hosting:</strong> PremiumLinkDebrid does not host, store or distribute any files. The Service only generates download links for content hosted on third-party platforms.</li>
      <li class="mb-2"><strong>User-generated links:</strong> Links are generated at the request of users. We are not responsible for the content of those links or for what users do with them.</li>
      <li class="mb-2"><strong>Temporary links:</strong> Links are temporary and may expire, be rate-limited or stop working at any time, with or without notice.</li>
      <li class="mb-2"><strong>No affiliation:</strong> PremiumLinkDebrid is not affiliated with, endorsed by or sponsored by any third-party file hosting platform.</li>
      <li><strong>Guest limits:</strong> Guest access is subject to daily limits on the number of links and traffic, which may change over time.</li>
    </ul>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      2. Acceptable use
    </h2>

    <ul class="text-body-1 text-medium-emphasis pl-6">
      <li class="mb-2">You agree to use the Service only for lawful purposes and in compliance with applicable laws.</li>
      <li class="mb-2">Do not use the Service to access or distribute illegal content, malware, or copyrighted material without authorization.</li>
      <li class="mb-2">By using the Service, you confirm that you are entitled to access or download the content you request.</li>
      <li class="mb-2">Do not attempt to abuse, overload, scrape or reverse engineer the Service, or bypass its limits and security measures.</li>
      <li>You are responsible for all activity carried out through your connection.</li>
    </ul>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      3. Third-party content
    </h2>

    <p class="text-body-1 text-medium-emphasis mb-4">
      All downloads and use of third-party content are at your own risk. Some generated links require completing ad steps provided by third parties before the download starts. We do not control those third-party pages and are not responsible for their content.
    </p>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      4. No warranty
    </h2>

    <p class="text-body-1 text-medium-emphasis mb-4">
      The Service is provided "as is" and "as available". We make no warranties of any kind, express or implied, regarding the Service, the availability of links, or the legality or safety of any content. We do not guarantee uninterrupted or error-free access.
    </p>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      5. Limitation of liability
    </h2>

    <p class="text-body-1 text-medium-emphasis mb-4">
      To the maximum extent permitted by law, PremiumLinkDebrid and its operators are not liable for any direct, indirect, incidental, consequential or punitive damages arising from your access to or use of the Service, including damages related to downloaded content, data loss or copyright issues.
    </p>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      6. Copyright and abuse reports
    </h2>

    <p class="text-body-1 text-medium-emphasis mb-4">
      If you believe the Service is being used to access infringing or unlawful content, please contact us with enough details for us to review it. We may remove or block link generation for specific URLs or hosters when appropriate.
    </p>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      7. Changes to the Service and these Terms
    </h2>

    <p class="text-body-1 text-medium-emphasis mb-4">
      We may modify, suspend or discontinue the Service (in whole or in part) at any time. We may also update these Terms at any time. Continued use of the Service after changes means you accept the updated Terms.
    </p>

    <h2 class="text-h5 font-weight-bold mt-8 mb-3">
      8. Contact
    </h2>

    <p class="text-body-1 text-medium-emphasis mb-0">
      Questions about these Terms? See our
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
