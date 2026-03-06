<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer__container">
      <div class="footer__content">
        <p class="footer__text">
          基于 <strong>investment</strong> skill 构建
        </p>
        <p class="footer__copyright">
          © {{ currentYear }} GSAP + Nuxt 工程化项目
        </p>
      </div>
      
      <div class="footer__links">
        <a href="https://gsap.com" target="_blank" class="footer__link">GSAP</a>
        <a href="https://nuxt.com" target="_blank" class="footer__link">Nuxt</a>
        <a href="https://unocss.dev" target="_blank" class="footer__link">UnoCSS</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #1f2937;
  color: white;
  padding: 48px 24px;
  margin-top: 80px;
}

.footer__container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 24px;
}

.footer__content {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.footer__text {
  font-size: 14px;
  color: #9ca3af;
  margin: 0;
}

.footer__text strong {
  color: #667eea;
}

.footer__copyright {
  font-size: 12px;
  color: #6b7280;
  margin: 0;
}

.footer__links {
  display: flex;
  gap: 24px;
}

.footer__link {
  font-size: 14px;
  color: #9ca3af;
  text-decoration: none;
  transition: color 0.3s ease;
}

.footer__link:hover {
  color: #667eea;
}
</style>
