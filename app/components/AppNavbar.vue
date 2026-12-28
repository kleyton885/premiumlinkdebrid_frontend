<script lang="ts" setup>
  const theme = useTheme()

  function toggleTheme () {
    theme.cycle()
  }
</script>

<template>
  <v-app-bar
    border="b"
    color="surface"
    flat
  >
    <NuxtLink
      aria-label="PremiumLinkDebrid home"
      class="brand d-flex align-center ml-4"
      to="/"
    >
      <v-img
        alt=""
        contain
        height="28"
        src="@/assets/logo.svg"
        width="28"
      />

      <span class="brand-name ml-2">PremiumLinkDebrid</span>
    </NuxtLink>

    <v-spacer />

    <v-chip
      class="mr-2 d-none d-sm-inline-flex"
      color="info"
      prepend-icon="mdi-account-outline"
      size="small"
      variant="tonal"
    >
      Guest
    </v-chip>

    <v-btn
      aria-label="Toggle color theme"
      icon="mdi-theme-light-dark"
      variant="text"
      @click="toggleTheme"
    />
  </v-app-bar>
</template>

<style scoped>
.brand {
  color: inherit;
  text-decoration: none;
}

.brand-name {
  color: rgb(var(--v-theme-primary));
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: 0.2px;
}
</style>
