<script setup lang="ts">
import { ref } from 'vue'
import { useGsapAnimation } from '~/composables/useGsapAnimation'

/**
 * 展示型组件：Button
 * 遵循 investment skill 原则：纯净的 props + emits + slots
 */
interface Props {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'small' | 'medium' | 'large'
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'medium',
  disabled: false
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const buttonRef = ref<HTMLButtonElement>()
const { createTween } = useGsapAnimation()

const handleClick = (event: MouseEvent) => {
  if (!props.disabled) {
    // 点击动画
    createTween(buttonRef.value!, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1
    })
    emit('click', event)
  }
}
</script>

<template>
  <button
    ref="buttonRef"
    :class="[
      'inline-flex items-center justify-center border-none rounded-lg cursor-pointer font-semibold transition-all duration-300',
      {
        'px-4 py-2 text-sm': size === 'small',
        'px-6 py-3 text-base': size === 'medium',
        'px-8 py-4 text-lg': size === 'large',
        
        'bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white hover:not-disabled:(translate-y-[-2px] shadow-[0_8px_16px_rgba(102,126,234,0.3)])': variant === 'primary',
        'bg-gray-500 text-white': variant === 'secondary',
        'bg-transparent border-2 border-[#667eea] text-[#667eea]': variant === 'outline',
        
        'opacity-50 cursor-not-allowed': disabled
      }
    ]"
    :disabled="disabled"
    @click="handleClick"
  >
    <slot />
  </button>
</template>


