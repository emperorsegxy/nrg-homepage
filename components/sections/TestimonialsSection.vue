<script setup lang="ts">
import { testimonials } from '~/config/content'
</script>

<template>
  <section class="testimonials">
    <div class="testimonials__heading">
      <span class="testimonials__eyebrow">Reviews</span>
      <h2 class="testimonials__title">Homeowners, in their own words.</h2>
    </div>
    <div class="testimonials__grid">
      <figure v-for="t in testimonials" :key="t.name" class="testimonials__card">
        <blockquote class="testimonials__quote">&ldquo;{{ t.quote }}&rdquo;</blockquote>
        <figcaption class="testimonials__caption">
          <span class="testimonials__initials">{{ t.initials }}</span>
          <span class="testimonials__who">
            <span class="testimonials__name">{{ t.name }}</span>
            <span class="testimonials__location">{{ t.location }}</span>
          </span>
        </figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.testimonials {
  max-width: 1160px;
  margin: 0 auto;
  padding: 32px 32px 96px;
}

.testimonials__heading {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 36px;
  max-width: 60ch;
}

.testimonials__eyebrow {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.testimonials__title {
  margin: 0;
  font-size: 36px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-navy);
}

.testimonials__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.testimonials__card {
  margin: 0;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  padding: 30px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.testimonials__quote {
  margin: 0;
  font-size: 16px;
  line-height: 1.7;
  color: var(--color-text-primary);
  font-weight: 500;
}

.testimonials__caption {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: auto;
}

.testimonials__initials {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(15, 37, 64, 0.08);
  color: var(--color-navy);
  font-size: 13px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}

.testimonials__who {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.testimonials__name {
  font-size: 14px;
  font-weight: 800;
  color: var(--color-navy);
}

.testimonials__location {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text-muted);
}
</style>
