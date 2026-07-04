<script setup lang="ts">
import { compareOld, compareNew } from '~/config/content'
</script>

<template>
  <section class="why">
    <div class="why__heading">
      <span class="why__eyebrow">Why NRG</span>
      <h2 class="why__title">Skip the door-to-door games.</h2>
    </div>
    <div class="why__grid">
      <div class="why__col why__col--old">
        <span class="why__col-title why__col-title--old">Typical door-to-door solar</span>
        <div v-for="item in compareOld" :key="item" class="why__row">
          <span class="why__icon why__icon--old">✕</span>
          <span class="why__row-text why__row-text--old">{{ item }}</span>
        </div>
      </div>
      <div class="why__col why__col--new">
        <div class="why__brand">
          <span class="why__brand-mark">N</span>
          <span class="why__col-title">The NRG way</span>
        </div>
        <div v-for="item in compareNew" :key="item" class="why__row">
          <span class="why__icon why__icon--new">✓</span>
          <span class="why__row-text why__row-text--new">{{ item }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.why {
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 32px 88px;
}

.why__heading {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 36px;
  max-width: 60ch;
}

.why__eyebrow {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.why__title {
  margin: 0;
  font-size: 36px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-navy);
}

.why__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  border: 1px solid var(--color-border);
  border-radius: 18px;
  overflow: hidden;
}

.why__col {
  padding: 40px 44px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.why__col--old {
  border-right: 1px solid var(--color-border);
}

.why__col--new {
  background: var(--color-surface-muted);
}

.why__col-title {
  font-size: 17px;
  font-weight: 800;
  color: var(--color-navy);
}

.why__col-title--old {
  color: var(--color-text-secondary);
}

.why__brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.why__brand-mark {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  background: var(--color-navy);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-teal);
  font-weight: 800;
  font-size: 12px;
}

.why__row {
  display: flex;
  align-items: center;
  gap: 14px;
}

.why__icon {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  font-size: 13px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.why__icon--old {
  background: #eef0f3;
  color: #8a93a0;
}

.why__icon--new {
  background: rgba(31, 166, 160, 0.14);
  color: var(--color-teal-dark);
}

.why__row-text {
  font-size: 16px;
  font-weight: 600;
}

.why__row-text--old {
  color: var(--color-text-secondary);
}

.why__row-text--new {
  font-weight: 700;
  color: var(--color-navy);
}
</style>
