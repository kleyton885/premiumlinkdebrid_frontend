<template>
  <div class="d-flex flex-column min-vh-100">
    <AppNavbar />

    <v-main class="flex-grow-1">
      <slot />
    </v-main>

    <AppFooter />
  </div>
</template>
