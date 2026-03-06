import { ref, onMounted, onUnmounted } from 'vue'
import type { Ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * GSAP ScrollTrigger Composable
 * 基于 investment skill 的单一职责原则：专注于滚动触发动画
 */
export const useScrollTrigger = () => {
  if (import.meta.client) {
    gsap.registerPlugin(ScrollTrigger)
  }

  const scrollTriggers: ScrollTrigger[] = []

  /**
   * 创建滚动触发器
   */
  const createScrollTrigger = (config: ScrollTrigger.Vars) => {
    const trigger = ScrollTrigger.create(config)
    scrollTriggers.push(trigger)
    return trigger
  }

  /**
   * 创建滚动动画
   */
  const createScrollAnimation = (
    target: gsap.TweenTarget,
    vars: gsap.TweenVars,
    triggerElement: gsap.DOMTarget,
    triggerConfig?: Partial<ScrollTrigger.Vars>
  ) => {
    const animation = gsap.to(target, {
      ...vars,
      scrollTrigger: {
        trigger: triggerElement,
        start: 'top 85%',
        end: 'bottom 20%',
        // toggleActions: 'play none none reverse',
        pin: true,
        markers: true,
        ...triggerConfig
      }
    })

    return animation
  }

  /**
   * 视差滚动效果
   */
  const createParallax = (
    target: gsap.TweenTarget,
    triggerElement: gsap.DOMTarget,
    speed = 0.5
  ) => {
    return gsap.to(target, {
      y: () => window.innerHeight * speed,
      ease: 'none',
      scrollTrigger: {
        trigger: triggerElement,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    })
  }

  /**
   * 固定元素（钉住）
   */
  const pinElement = (
    element: gsap.DOMTarget,
    config?: Partial<ScrollTrigger.Vars>
  ) => {
    return createScrollTrigger({
      trigger: element,
      pin: true,
      start: 'top top',
      end: '+=500',
      ...config
    })
  }

  /**
   * 清理：组件卸载时清除所有 ScrollTrigger
   */
  onUnmounted(() => {
    scrollTriggers.forEach(trigger => trigger.kill())
  })

  /**
   * 刷新所有 ScrollTrigger（窗口大小变化时使用）
   */
  const refresh = () => {
    ScrollTrigger.refresh()
  }

  return {
    createScrollTrigger,
    createScrollAnimation,
    createParallax,
    pinElement,
    refresh
  }
}
