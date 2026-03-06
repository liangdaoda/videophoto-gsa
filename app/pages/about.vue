<script setup lang="ts">
import { useHead } from '#imports';
import { ref } from 'vue'
import Card from '~/components/common/Card.vue'

useHead({
  title: '关于 - GSAP + Nuxt',
  meta: [
    { name: 'description', content: '了解项目架构与技术栈' }
  ]
})

const techStack = ref([
  { name: 'Vue 3', description: 'Composition API + TypeScript' },
  { name: 'Nuxt 3', description: '现代化 Vue 框架' },
  { name: 'GSAP', description: '专业级动画库' },
  { name: 'UnoCSS', description: '原子化 CSS 引擎' },
])
</script>

<template>
    <div class="max-w-[800px] mx-auto px-4 py-8">
      <h1 class="text-5xl font-extrabold text-gray-800 mb-12">关于项目</h1>
      
      <section class="mb-12">
        <h2 class="text-3xl font-bold text-gray-700 mb-4">工程化实践</h2>
        <p class="text-lg leading-relaxed text-gray-500">
          本项目基于 <strong class="text-[#667eea] font-semibold">investment</strong> skill 的最佳实践构建，
          遵循 Vue 3 + TypeScript + Composition API 的工程化架构。
        </p>
      </section>

      <section class="mb-12">
        <h2 class="text-3xl font-bold text-gray-700 mb-4">技术栈</h2>
        <div class="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 mt-6">
          <Card
            v-for="tech in techStack"
            :key="tech.name"
            :title="tech.name"
            :subtitle="tech.description"
            :hoverable="true"
          />
        </div>
      </section>

      <section class="mb-12">
        <h2 class="text-3xl font-bold text-gray-700 mb-4">架构原则</h2>
        <ul class="list-none p-0 mt-6">
          <li class="text-lg text-gray-700 py-3 border-b border-gray-200 last:border-none">✅ 组件职责清晰：展示型 vs 容器型</li>
          <li class="text-lg text-gray-700 py-3 border-b border-gray-200 last:border-none">✅ 逻辑沉淀到 composables（useXxx）</li>
          <li class="text-lg text-gray-700 py-3 border-b border-gray-200 last:border-none">✅ 按功能/领域分组组织代码</li>
          <li class="text-lg text-gray-700 py-3 border-b border-gray-200 last:border-none">✅ 副作用清理（onUnmounted）</li>
        </ul>
      </section>
    </div>
</template>


