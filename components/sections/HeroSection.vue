<script setup lang="ts">
import { siteConfig } from '~/config/site'
</script>

<template>
  <section class="hero">
    <div class="hero__grid">
      <div class="hero__copy">
        <div class="hero__eyebrow">
          <span class="hero__dot" />
          <span class="hero__eyebrow-text">Solar, The Smart Way&reg;</span>
        </div>
        <h1 class="hero__title">Solar, the smart way — a quote in 2 minutes.</h1>
        <p class="hero__subtitle">
          Best-price guarantee, top-tier equipment, and zero pressure. Designed, permitted, and
          installed by local California teams.
        </p>
        <div class="hero__actions">
          <a href="#cta" class="hero__cta" :style="{ background: siteConfig.ctaColor }">
            Instant Quote
          </a>
          <a href="#estimator" class="hero__secondary-cta">Schedule a virtual call</a>
        </div>
        <div class="hero__trust-row">
          <div class="hero__rating">
            <span class="hero__stars">★★★★★</span>
            <span class="hero__rating-value">4.9</span>
          </div>
          <span class="hero__divider" />
          <span class="hero__trust-item">BBB A+ Accredited</span>
          <span class="hero__divider" />
          <span class="hero__trust-item">10+ years in California</span>
        </div>
      </div>
      <div class="hero__media">
        <div class="hero__image">
          <ImagePlaceholder label="Hero photo — home with panels" :radius="18" />
        </div>
        <div v-if="siteConfig.showSavingsChip" class="hero__savings-chip">
          <span class="hero__savings-label">Example 25-year savings</span>
          <span class="hero__savings-value">$44,400</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  max-width: 1160px;
  margin: 0 auto;
  padding: 80px 32px 72px;
}

.hero__grid {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 64px;
  align-items: center;
}

.hero__copy {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.hero__eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
}

.hero__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-teal);
}

.hero__eyebrow-text {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.hero__title {
  margin: 0;
  font-size: 56px;
  line-height: 1.06;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--color-navy);
  text-wrap: balance;
}

.hero__subtitle {
  margin: 0;
  font-size: 19px;
  line-height: 1.6;
  color: var(--color-text-secondary);
  max-width: 46ch;
  text-wrap: pretty;
}

.hero__actions {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-top: 8px;
}

.hero__cta {
  text-decoration: none;
  color: #ffffff;
  font-size: 17px;
  font-weight: 700;
  padding: 16px 30px;
  border-radius: 10px;
  transition: filter 0.15s;
}

.hero__cta:hover {
  filter: brightness(1.08);
}

.hero__secondary-cta {
  text-decoration: none;
  color: var(--color-navy);
  font-size: 16px;
  font-weight: 700;
  border-bottom: 2px solid var(--color-teal);
  padding-bottom: 2px;
}

.hero__trust-row {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 12px;
}

.hero__rating {
  display: flex;
  align-items: center;
  gap: 8px;
}

.hero__stars {
  color: var(--color-star);
  font-size: 15px;
  letter-spacing: 2px;
}

.hero__rating-value {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-navy);
}

.hero__divider {
  width: 1px;
  height: 16px;
  background: var(--color-border);
}

.hero__trust-item {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-secondary);
}

.hero__media {
  position: relative;
}

.hero__image {
  width: 100%;
  height: 460px;
}

.hero__savings-chip {
  position: absolute;
  left: -24px;
  bottom: 28px;
  background: #ffffff;
  border: 1px solid var(--color-border-light);
  border-radius: 14px;
  padding: 16px 20px;
  box-shadow: 0 12px 32px rgba(15, 37, 64, 0.12);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.hero__savings-label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.hero__savings-value {
  font-size: 26px;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: var(--color-success);
}
</style>
