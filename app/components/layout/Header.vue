<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useGsapAnimation } from '~/composables/useGsapAnimation'

const headerRef = ref<HTMLElement>()
const { createTween } = useGsapAnimation()

onMounted(() => {
  // 头部淡入动画
  createTween(headerRef.value!, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power2.out'
  })
})

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <header ref="headerRef" class="header">
    <div class="header__container">
      <div class="header__logo" @click="scrollToTop">
        <h1>GSAP + Nuxt</h1>
      </div>
      
      <nav class="header__nav">
        <NuxtLink to="/" class="header__link">首页</NuxtLink>
        <NuxtLink to="/about" class="header__link">关于</NuxtLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  opacity: 0;
  transform: translateY(-20px);
}

.header__container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header__logo h1 {
  font-size: 24px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  cursor: pointer;
  margin: 0;
}

.header__nav {
  display: flex;
  gap: 32px;
}

.header__link {
  font-size: 16px;
  font-weight: 500;
  color: #374151;
  text-decoration: none;
  position: relative;
  transition: color 0.3s ease;
}

.header__link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  transition: width 0.3s ease;
}

.header__link:hover {
  color: #667eea;
}

.header__link:hover::after {
  width: 100%;
}
</style>
