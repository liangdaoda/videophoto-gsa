<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useGsapAnimation } from '~/composables/useGsapAnimation'

/**
 * 展示型组件：Card
 * 遵循 investment skill 原则：纯净的 props + slots
 */
interface Props {
  title?: string
  subtitle?: string
  hoverable?: boolean
  animated?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  hoverable: true,
  animated: true
})

const cardRef = ref<HTMLDivElement>()
const { fadeIn, slideInFromBottom } = useGsapAnimation()

onMounted(() => {
  if (props.animated && cardRef.value) {
    slideInFromBottom(cardRef.value, 50, 0.8)
  }
})
</script>

<template>
  <div
    ref="cardRef"
    :class="[
      'bg-white rounded-2xl p-6 shadow-md transition-all duration-300 opacity-0',
      { 'hover:-translate-y-2 hover:shadow-xl': hoverable }
    ]"
  >
    <div v-if="title || subtitle" class="mb-4">
      <h3 v-if="title" class="text-2xl font-bold text-gray-800 mb-2">{{ title }}</h3>
      <p v-if="subtitle" class="text-sm text-gray-500 m-0">{{ subtitle }}</p>
    </div>
    
    <div class="text-gray-700 leading-relaxed">
      <slot />
    </div>
    
    <div v-if="$slots.footer" class="mt-4 pt-4 border-t border-gray-200">
      <slot name="footer" />
    </div>
  </div>
</template>


