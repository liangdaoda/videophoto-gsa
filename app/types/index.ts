/**
 * TypeScript 类型定义
 */

// GSAP 相关类型
export interface GsapConfig {
  duration?: number
  ease?: string
  delay?: number
  stagger?: number
}

export interface ScrollTriggerConfig {
  trigger: string | Element
  start?: string
  end?: string
  scrub?: boolean
  markers?: boolean
}

// 组件 Props 类型
export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'small' | 'medium' | 'large'
  disabled?: boolean
}

export interface CardProps {
  title?: string
  subtitle?: string
  hoverable?: boolean
  animated?: boolean
}
