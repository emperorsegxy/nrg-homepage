<script setup lang="ts"></script>

<template>
  <section id="estimator" class="estimator">
    <div class="estimator__inner">
      <div class="estimator__copy">
        <span class="estimator__eyebrow">Savings Estimator</span>
        <h2 class="estimator__title">Award-winning solar, the smart way.</h2>
        <p class="estimator__subtitle">
          Schedule a 15-minute virtual call and get a full savings estimate with a custom design
          for your home — no site visit, no pressure.
        </p>
        <div class="estimator__actions">
          <a href="#" class="estimator__cta">Schedule a virtual call</a>
        </div>
      </div>
      <div class="estimator__card">
        <div class="estimator__card-bar">
          <span class="estimator__dot" />
          <span class="estimator__dot" />
          <span class="estimator__dot" />
          <span class="estimator__card-label">Your custom design — San Jose, CA</span>
        </div>
        <div class="estimator__render-wrap">
          <div class="estimator__render">
            <ImagePlaceholder label="3D roof model render" :radius="12" />
          </div>
        </div>
        <div class="estimator__stats">
          <div class="estimator__stat">
            <span class="estimator__stat-label">Estimated 25-year savings</span>
            <span class="estimator__stat-value">$44,400</span>
          </div>
          <div class="estimator__stat estimator__stat--right">
            <span class="estimator__stat-title">5.18 kW system</span>
            <span class="estimator__stat-sub">REC panels &middot; SolarEdge</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.estimator {
  background: var(--color-surface-muted);
  border-top: 1px solid var(--color-border-light);
  border-bottom: 1px solid var(--color-border-light);
}

.estimator__inner {
  max-width: 1160px;
  margin: 0 auto;
  padding: 88px 32px;
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 72px;
  align-items: center;
}

.estimator__copy {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.estimator__eyebrow {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.estimator__title {
  margin: 0;
  font-size: 36px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-navy);
  text-wrap: balance;
}

.estimator__subtitle {
  margin: 0;
  font-size: 17px;
  line-height: 1.7;
  color: var(--color-text-secondary);
  max-width: 48ch;
  text-wrap: pretty;
}

.estimator__actions {
  margin-top: 8px;
}

.estimator__cta {
  display: inline-block;
  text-decoration: none;
  color: var(--color-navy);
  border: 2px solid var(--color-navy);
  font-size: 16px;
  font-weight: 700;
  padding: 13px 26px;
  border-radius: 10px;
  transition: background 0.15s, color 0.15s;
}

.estimator__cta:hover {
  background: var(--color-navy);
  color: #ffffff;
}

.estimator__card {
  background: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: 0 16px 40px rgba(15, 37, 64, 0.08);
  overflow: hidden;
}

.estimator__card-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--color-border-light);
}

.estimator__dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--color-border);
}

.estimator__card-label {
  margin-left: 12px;
  font-size: 12px;
  font-weight: 600;
  color: #8a93a0;
}

.estimator__render-wrap {
  padding: 20px;
}

.estimator__render {
  width: 100%;
  height: 230px;
}

.estimator__stats {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 4px 24px 24px;
}

.estimator__stat {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.estimator__stat--right {
  text-align: right;
}

.estimator__stat-label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.estimator__stat-value {
  font-size: 34px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-success);
}

.estimator__stat-title {
  font-size: 15px;
  font-weight: 800;
  color: var(--color-navy);
}

.estimator__stat-sub {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-secondary);
}
</style>
