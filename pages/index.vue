<script setup lang="ts">
import AppHeader from '~/components/sections/AppHeader.vue'
import HeroSection from '~/components/sections/HeroSection.vue'
import WhyNrgSection from '~/components/sections/WhyNrgSection.vue'
import SolutionsSection from '~/components/sections/SolutionsSection.vue'
import EstimatorSection from '~/components/sections/EstimatorSection.vue'
import TrustStripSection from '~/components/sections/TrustStripSection.vue'
import TestimonialsSection from '~/components/sections/TestimonialsSection.vue'
import FinalCtaSection from '~/components/sections/FinalCtaSection.vue'
import AppFooter from '~/components/sections/AppFooter.vue'
</script>

<template>
  <div class="page">
    <AppHeader />
    <HeroSection />
    <WhyNrgSection />
    <SolutionsSection />
    <EstimatorSection />
    <TrustStripSection />
    <TestimonialsSection />
    <FinalCtaSection />
    <AppFooter />
  </div>
</template>

<style scoped>
.page {
  min-width: 1100px;
}
</style>
