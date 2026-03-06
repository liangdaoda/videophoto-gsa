import { ref, shallowRef, onMounted, onUnmounted } from 'vue'
import type { Ref, ShallowRef } from 'vue'
import gsap from 'gsap'

/**
 * GSAP 动画 Composable
 * 基于 investment skill 的单一职责原则：专注于 GSAP 动画的创建与管理
 */
export const useGsapAnimation = () => {
  const timeline: ShallowRef<gsap.core.Timeline | null> = shallowRef(null)
  const animations: gsap.core.Tween[] = []

  /**
   * 创建时间线动画
   */
  const createTimeline = (config?: gsap.TimelineVars) => {
    timeline.value = gsap.timeline(config)
    return timeline.value
  }

  /**
   * 创建通用的 ScrollTrigger Timeline 配置
   * @param trigger - 触发元素选择器
   * @param options - 额外的配置选项
   */
  const createScrollTimelineConfig = (
    trigger: string,
    options: Partial<gsap.TimelineVars> = {}
  ): gsap.TimelineVars => {
    const { scrollTrigger: customScrollTrigger, ...otherOptions } = options
    
    return {
      scrollTrigger: {
        trigger,
        pin: true,
        start: 'top',
        end: 'bottom top',
        scrub: 1,
        markers: true,
        onEnter: ({progress, direction, isActive}) => console.log(progress, direction, isActive),
        onLeave: ({progress, direction, isActive}) => console.log(progress, direction, isActive),
        onEnterBack: ({progress, direction, isActive}) => console.log(progress, direction, isActive),
        onLeaveBack: ({progress, direction, isActive}) => console.log(progress, direction, isActive),
        snap: {
          snapTo: 'labels',
          duration: { min: 0.2, max: 3 },
          delay: 0.2,
        },
        ...(customScrollTrigger || {})
      },
      ...otherOptions
    }
  }

  /**
   * 创建单个补间动画
   */
  const createTween = (target: gsap.TweenTarget, vars: gsap.TweenVars) => {
    const tween = gsap.to(target, vars)
    animations.push(tween)
    return tween
  }

  /**
   * 淡入动画
   */
  const fadeIn = (target: gsap.TweenTarget, duration = 1) => {
    return createTween(target, {
      opacity: 1,
      duration,
      ease: 'power2.out'
    })
  }

  /**
   * 淡出动画
   */
  const fadeOut = (target: gsap.TweenTarget, duration = 1) => {
    return createTween(target, {
      opacity: 0,
      duration,
      ease: 'power2.in'
    })
  }

  /**
   * 从下方滑入
   */
  const slideInFromBottom = (target: gsap.TweenTarget, distance = 100, duration = 1) => {
    return createTween(target, {
      y: 0,
      opacity: 1,
      duration,
      ease: 'power3.out',
      from: {
        y: distance,
        opacity: 0
      }
    })
  }

  /**
   * 清理：在组件卸载时杀死所有动画
   */
  onUnmounted(() => {
    console.log('🗑️ [useGsapAnimation] Cleaning up animations')
    timeline.value?.kill()
    animations.forEach(anim => anim.kill())
  })

  return {
    timeline,
    createTimeline,
    createScrollTimelineConfig,
    createTween,
    fadeIn,
    fadeOut,
    slideInFromBottom
  }
}
