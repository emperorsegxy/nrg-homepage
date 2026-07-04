<script setup lang="ts">
import { trustLogos } from '~/config/content'
</script>

<template>
  <section class="trust">
    <div class="trust__row">
      <div v-for="logo in trustLogos" :key="logo.id" class="trust__slot">
        <ImagePlaceholder :label="logo.label" :radius="8" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.trust {
  max-width: 1160px;
  margin: 0 auto;
  padding: 56px 32px;
}

.trust__row {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 18px 44px;
}

.trust__slot {
  width: 140px;
  height: 48px;
}
</style>
