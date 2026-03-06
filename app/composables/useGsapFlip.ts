import { nextTick } from 'vue'
import { Flip } from 'gsap/Flip'

/**
 * GSAP Flip 动画 Composable
 * 封装复杂的 Flip 动画逻辑，简化使用
 */
export const useGsapFlip = () => {
  /**
   * 从全屏状态动画到元素的自然布局位置
   * @param target - CSS 选择器或 DOM 元素
   * @param options - Flip 动画配置选项
   * @returns Flip 动画实例
   */
  const animateFromFullScreen = async (
    target: string | Element,
    options: Record<string, any> = {}
  ) => {
    // 确保 DOM 已渲染完成
    await nextTick()

    // 获取目标元素
    const element = typeof target === 'string' 
      ? document.querySelector(target) as HTMLElement
      : target as HTMLElement

    if (!element) {
      console.warn(`[useGsapFlip] 元素未找到: ${target}`)
      return null
    }

    // 1. 保存当前样式
    const originalCssText = element.style.cssText

    // 2. 设置全屏起始状态
    Object.assign(element.style, {
      position: 'fixed',
      top: '0',
      left: '0',
      width: '100vw',
      height: '100vh',
      zIndex: '9999',
      margin: '0',
      borderRadius: '0'
    })

    // 3. 捕捉全屏状态
    const state = Flip.getState(element)

    // 4. 恢复原始状态
    element.style.cssText = originalCssText

    // 5. 创建并返回 Flip 动画
    const flipAnimation = Flip.from(state, {
      scale: true,
      duration: 1,
      ease: 'power1.inOut',
      ...options
    })

    return flipAnimation
  }

  return {
    animateFromFullScreen
  }
}
