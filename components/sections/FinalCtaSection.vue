<script setup lang="ts">
import { siteConfig } from '~/config/site'
</script>

<template>
  <section id="cta" class="final-cta">
    <div class="final-cta__inner">
      <h2 class="final-cta__title">Ready to get started?</h2>
      <p class="final-cta__subtitle">
        Get an instant price estimate — all online, in under two minutes.
      </p>
      <div class="final-cta__actions">
        <a href="#" class="final-cta__cta" :style="{ background: siteConfig.ctaColor }">
          Instant Quote
        </a>
        <a href="#estimator" class="final-cta__secondary">or schedule a virtual consultation</a>
      </div>
      <span v-if="siteConfig.showPhone" class="final-cta__phone-row">
        Prefer to talk?
        <a :href="siteConfig.phoneHref" class="final-cta__phone">{{ siteConfig.phone }}</a>
      </span>
    </div>
  </section>
</template>

<style scoped>
.final-cta {
  background: var(--color-navy);
}

.final-cta__inner {
  max-width: 1160px;
  margin: 0 auto;
  padding: 96px 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 22px;
  text-align: center;
}

.final-cta__title {
  margin: 0;
  font-size: 42px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #ffffff;
}

.final-cta__subtitle {
  margin: 0;
  font-size: 18px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.7);
  max-width: 46ch;
}

.final-cta__actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  margin-top: 10px;
}

.final-cta__cta {
  text-decoration: none;
  color: #ffffff;
  font-size: 17px;
  font-weight: 700;
  padding: 17px 36px;
  border-radius: 10px;
  transition: filter 0.15s;
}

.final-cta__cta:hover {
  filter: brightness(1.08);
}

.final-cta__secondary {
  text-decoration: none;
  color: rgba(255, 255, 255, 0.85);
  font-size: 15px;
  font-weight: 700;
  border-bottom: 2px solid var(--color-teal);
  padding-bottom: 2px;
}

.final-cta__phone-row {
  font-size: 14px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.5);
  margin-top: 8px;
}

.final-cta__phone {
  color: rgba(255, 255, 255, 0.85);
  font-weight: 700;
  text-decoration: none;
}
</style>
