<script lang="ts" setup>
  const year = new Date().getFullYear()
</script>

<template>
  <v-footer
    border="t"
    class="d-flex justify-center"
    color="surface"
  >
    <div class="text-caption text-medium-emphasis py-2">
      &copy; {{ year }} PremiumLinkDebrid — guest access, no account required.
    </div>
  </v-footer>
</template>
