<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { nav } from '~/config/content'
</script>

<template>
  <header class="header">
    <div class="header__inner">
      <a href="#" class="header__brand">
        <span class="header__mark">N</span>
        <span class="header__name">NRG Clean Power</span>
      </a>
      <nav class="header__nav">
        <a v-for="item in nav" :key="item.label" :href="item.href" class="header__nav-link">
          {{ item.label }}
        </a>
      </nav>
      <div class="header__actions">
        <a v-if="siteConfig.showPhone" :href="siteConfig.phoneHref" class="header__phone">
          {{ siteConfig.phone }}
        </a>
        <a href="#cta" class="header__cta" :style="{ background: siteConfig.ctaColor }">
          Instant Quote
        </a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--color-border-light);
}

.header__inner {
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 32px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.header__brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--color-navy);
}

.header__mark {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--color-navy);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-teal);
  font-weight: 800;
  font-size: 15px;
}

.header__name {
  font-weight: 800;
  font-size: 18px;
  letter-spacing: -0.02em;
}

.header__nav {
  display: flex;
  align-items: center;
  gap: 32px;
}

.header__nav-link {
  text-decoration: none;
  color: #4b5563;
  font-size: 15px;
  font-weight: 600;
  transition: color 0.15s;
}

.header__nav-link:hover {
  color: var(--color-navy);
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.header__phone {
  text-decoration: none;
  color: var(--color-navy);
  font-size: 15px;
  font-weight: 700;
  white-space: nowrap;
}

.header__cta {
  text-decoration: none;
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  padding: 12px 22px;
  border-radius: 10px;
  white-space: nowrap;
  transition: filter 0.15s;
}

.header__cta:hover {
  filter: brightness(1.08);
}
</style>
