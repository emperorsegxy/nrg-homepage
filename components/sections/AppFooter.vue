<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { footerColumns, socialLinks } from '~/config/content'
</script>

<template>
  <footer class="footer">
    <div class="footer__columns">
      <div class="footer__brand-col">
        <div class="footer__brand">
          <span class="footer__mark">N</span>
          <span class="footer__brand-name">NRG Clean Power</span>
        </div>
        <p class="footer__blurb">
          Residential solar, storage, and roofing across California. Member, California Solar +
          Storage Association.
        </p>
        <a :href="siteConfig.phoneHref" class="footer__phone">{{ siteConfig.phone }}</a>
      </div>
      <div v-for="(links, title) in footerColumns" :key="title" class="footer__col">
        <span class="footer__col-title">{{ title }}</span>
        <a v-for="link in links" :key="link" href="#" class="footer__link">{{ link }}</a>
      </div>
    </div>
    <div class="footer__bottom-bar">
      <div class="footer__bottom-inner">
        <span class="footer__copyright">&copy; 2026 NRG Clean Power. All Rights Reserved.</span>
        <div class="footer__social">
          <a v-for="social in socialLinks" :key="social" href="#" class="footer__social-link">
            {{ social }}
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--color-navy);
  color: #ffffff;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

.footer__columns {
  max-width: 1160px;
  margin: 0 auto;
  padding: 64px 32px 40px;
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 48px;
}

.footer__brand-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.footer__brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.footer__mark {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: var(--color-teal);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-navy);
  font-weight: 800;
  font-size: 14px;
}

.footer__brand-name {
  font-weight: 800;
  font-size: 17px;
}

.footer__blurb {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.6);
  max-width: 30ch;
}

.footer__phone {
  text-decoration: none;
  color: #ffffff;
  font-weight: 700;
  font-size: 15px;
}

.footer__col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer__col-title {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.5);
}

.footer__link {
  text-decoration: none;
  color: rgba(255, 255, 255, 0.85);
  font-size: 14px;
  font-weight: 500;
  transition: color 0.15s;
}

.footer__link:hover {
  color: #ffffff;
}

.footer__bottom-bar {
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

.footer__bottom-inner {
  max-width: 1160px;
  margin: 0 auto;
  padding: 20px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.footer__copyright {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
}

.footer__social {
  display: flex;
  gap: 20px;
}

.footer__social-link {
  text-decoration: none;
  color: rgba(255, 255, 255, 0.6);
  font-size: 13px;
  font-weight: 600;
  transition: color 0.15s;
}

.footer__social-link:hover {
  color: #ffffff;
}
</style>
