<script lang="ts" setup>
  const year = new Date().getFullYear()

  const links = [
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
    { label: 'Terms of Service', to: '/terms' },
    { label: 'Privacy Policy', to: '/privacy' },
  ]
</script>

<template>
  <v-footer
    border="t"
    class="d-flex flex-column align-center ga-2"
    color="surface"
  >
    <nav
      aria-label="Footer"
      class="d-flex flex-wrap justify-center ga-4 pt-3"
    >
      <NuxtLink
        v-for="link in links"
        :key="link.to"
        class="text-caption text-decoration-none"
        :to="link.to"
      >
        {{ link.label }}
      </NuxtLink>
    </nav>

    <div class="text-caption text-medium-emphasis pb-3">
      &copy; {{ year }} PremiumLinkDebrid — guest access, no account required.
    </div>
  </v-footer>
</template>
