<script setup lang="ts">
import { solutions } from '~/config/content'
</script>

<template>
  <section id="solutions" class="solutions">
    <div class="solutions__heading">
      <span class="solutions__eyebrow">Solutions</span>
      <h2 class="solutions__title">One home, fully powered.</h2>
    </div>
    <div class="solutions__grid">
      <a v-for="item in solutions" :key="item.title" href="#" class="solutions__card">
        <svg
          v-if="item.icon === 'sun'"
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0F2540"
          stroke-width="1.8"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="4" />
          <line x1="12" y1="2" x2="12" y2="4.5" />
          <line x1="12" y1="19.5" x2="12" y2="22" />
          <line x1="2" y1="12" x2="4.5" y2="12" />
          <line x1="19.5" y1="12" x2="22" y2="12" />
          <line x1="4.9" y1="4.9" x2="6.7" y2="6.7" />
          <line x1="17.3" y1="17.3" x2="19.1" y2="19.1" />
          <line x1="4.9" y1="19.1" x2="6.7" y2="17.3" />
          <line x1="17.3" y1="6.7" x2="19.1" y2="4.9" />
        </svg>
        <svg
          v-else-if="item.icon === 'battery'"
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0F2540"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <rect x="3" y="7" width="16" height="10" rx="2" />
          <line x1="22" y1="10.5" x2="22" y2="13.5" />
          <line x1="7" y1="10.5" x2="7" y2="13.5" />
          <line x1="11" y1="10.5" x2="11" y2="13.5" />
        </svg>
        <svg
          v-else
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0F2540"
          stroke-width="1.8"
          stroke-linejoin="round"
        >
          <polygon points="13 2 6 13 11 13 9 22 17 10 12 10" />
        </svg>
        <div class="solutions__copy">
          <span class="solutions__card-title">{{ item.title }}</span>
          <span class="solutions__card-benefit">{{ item.benefit }}</span>
        </div>
        <span class="solutions__link">Learn more →</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.solutions {
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 32px 88px;
}

.solutions__heading {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 36px;
  max-width: 60ch;
}

.solutions__eyebrow {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.solutions__title {
  margin: 0;
  font-size: 36px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-navy);
}

.solutions__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.solutions__card {
  text-decoration: none;
  background: var(--color-surface-muted);
  border: 1px solid transparent;
  border-radius: 16px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: background 0.15s, border-color 0.15s;
}

.solutions__card:hover {
  background: #ffffff;
  border-color: var(--color-border);
}

.solutions__copy {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.solutions__card-title {
  font-size: 20px;
  font-weight: 800;
  color: var(--color-navy);
  letter-spacing: -0.01em;
}

.solutions__card-benefit {
  font-size: 15px;
  line-height: 1.55;
  color: var(--color-text-secondary);
  font-weight: 500;
}

.solutions__link {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-teal-dark);
  margin-top: auto;
}
</style>
