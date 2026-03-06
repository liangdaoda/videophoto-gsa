<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import gsap from 'gsap'
import { useGsapAnimation } from '~/composables/useGsapAnimation'
import { useGsapFlip } from '~/composables/useGsapFlip'
import { useHead } from '#app'

useHead({
  title: 'GSAP + Nuxt 工程化项目',
  meta: [
    { name: 'description', content: '基于 investment skill 最佳实践的 Vue 3 + GSAP + Nuxt 项目' }
  ]
})

const { createTimeline, createScrollTimelineConfig } = useGsapAnimation()
const { animateFromFullScreen } = useGsapFlip()

onMounted(async () => {
  // 等待 DOM 完全渲染
  await nextTick()
  
  let tl = createTimeline(createScrollTimelineConfig('.container'))

  // 使用 Flip 动画：从全屏收缩到自然布局位置
  const flipTween = await animateFromFullScreen('.myself')
  if (flipTween) {
    tl.add(flipTween as gsap.core.Animation)
  }


  let tl2 = createTimeline(createScrollTimelineConfig('.section2', {
    scrollTrigger: { end: 'bottom' }
  }))
  
  

  tl2
  .from('.article2', {
    scale: 10,
    x: -400
  }) 
  
  // Section3: 扇形元素的相对动画
  let tl3 = createTimeline(createScrollTimelineConfig('.section3-fan', {
    scrollTrigger: { 
      scrub: 1,               // 🔑 启用 scrub，动画与滚动绑定（1秒延迟）
      markers: true,          // 🔍 开启调试标记，查看触发点
    }
  }))
  
  tl3
  // 方式1: 使用 stagger 让每个扇形元素依次出现
  .from('.fan-item', {
    scale: 0,
    opacity: 0,
    rotation: '24', // 相对值：每个元素相对于自己的初始角度再旋转 -360 度
    transformOrigin: '100% 50%',
    stagger: {
      // amount: 1,        // 所有元素的动画在 1 秒内完成
      //  amount 和 each 不能同时使用，二选一
      each: 0.3,//每个元素之间的间隔时间（秒）
      from: 'start',    // 从第一个元素开始
      ease: 'power2.out'
    },
    duration: 0.8
  })
  // 方式2: 添加后续动画 - 整体旋转
  .to('.fan-container', {
    rotation: '+=40', // 相对当前角度再旋转 45 度
    duration: 1,
    ease: 'power2.inOut'
  }, '-=0.5') // 提前 0.5 秒开始，与上一个动画重叠
  
  // Section4: 横向滚动视频背景场景
  let tl4 = createTimeline({
    scrollTrigger: {
      trigger: '.section4',
      pin: true,
      start: 'top top',
      end: '+=300%',
      scrub: 1,
      markers: true,
      // snap: {
      //   snapTo: [0, 1/3, 2/3, 1],  // 在每个屏幕处停顿
      //   duration: { min: 0.2, max: 0.8 },
      //   delay: 0.1
      // }
    }
  })
  
  // 横向滚动分段移动（每个屏幕之间有停顿）
  tl4
  // 第一屏：停留
  .addLabel('panel1', 0)
  .from('.panel-1 .text-content', {
    opacity: 0,
    y: 50,
    duration: 0.4,
    ease: 'power2.out'
  }, 'panel1+=0.2')  // 在 panel1 标签后 0.2 秒开始文字动画
  
  // 停顿后移动到第二屏
  .to('.horizontal-scroll-container', {
    x: '-100vw',
    duration: 1,
    ease: 'power2.inOut'
  }, 'panel1+=1.2')  // 在第一屏停留 1.2 秒后开始移动
  
  // 第二屏：停留
  .addLabel('panel2')
  .from('.panel-2 .text-content', {
    opacity: 0,
    y: 50,
    duration: 0.4,
    ease: 'power2.out'
  }, 'panel2+=0.2')
  
  // 停顿后移动到第三屏
  .to('.horizontal-scroll-container', {
    x: '-200vw',
    duration: 1,
    ease: 'power2.inOut'
  }, 'panel2+=1.2')
  
  // 第三屏：停留
  .addLabel('panel3')
  .from('.panel-3 .text-content', {
    opacity: 0,
    y: 50,
    duration: 0.4,
    ease: 'power2.out'
  }, 'panel3+=0.2')
  
  // 🔑 等待所有动画创建完成后刷新 ScrollTrigger
  await nextTick()
  setTimeout(() => {
    const gsapInstance = window.gsap as any
    if (gsapInstance && gsapInstance.ScrollTrigger) {
      gsapInstance.ScrollTrigger.refresh()
    }
  }, 100)
  
})

onUnmounted(() => {
})


</script>

<template>
     <section class="container ">
      <div class="flex flex-col gap-60">

      <div class="article1 h-screen flex justify-center items-center relative z-1">
        <div class="w-200px h-200px bg-red-500 mr-[120px] myself bg-[url('~/assets/images/r-q-sea-9983074_1920.jpg')] bg-cover bg-no-repeat bg-center">
        </div>
        <div class="text-">1212</div>
      </div>
      
      </div>

    </section>
    <section class="section2 overflow-hidden">
      <div class="article2 h-screen flex justify-center items-center flex-row-reverse relative z-0">
        <div class="w-200px h-200px bg-blue-500 ml-[120px]">
        </div>
        <div>22323</div>
      </div>
    </section>
    <!-- Section3: 扇形动画 -->
    <section class="section3-fan overflow-hidden">
      <div class="article3 h-screen flex justify-center items-center relative z-0">
        <div class="fan-container relative" >
          <div v-for="n in 6" :key="n" class="fan-item w-200px h-200px bg-green-500 absolute top-0 left-0 bottom-0 right-0 translate-x-[-50%] mx-auto my-auto rotate-origin-[50%_100%] hover:scale-[1.2] hover:bg-red-500 hover:box-shadow-[0_0_20px_0_rgba(0,0,0,0.5)] border-rounded-lg" :style="{transform: `rotate(${n * -60}deg)`}" style="transform-origin: 100% 50%">
            {{ n }}
          </div>
        </div>
      </div>
    </section>

    <!-- Section4: 横向滚动视频背景场景 -->
    <section class="section4 h-screen relative overflow-hidden">
      <!-- 固定视频背景 -->
      <video class="fixed top-0 left-0 w-screen h-screen object-cover z-0" autoplay loop muted playsinline>
        <source src="~/assets/video/14776555_3840_2160_60fps.mp4" type="video/mp4">
      </video>
      
      <!-- 横向滚动容器 -->
      <div class="horizontal-scroll-container flex w-[300vw] h-full relative z-10">
        <!-- 第一屏：左侧毛玻璃文字 + 右侧镂空 -->
        <div class="h-panel panel-1 w-screen h-full flex">
          <div class="glass-bg w-2/3 h-full flex items-center justify-center backdrop-blur-md bg-white/25">
            <div class="text-content text-6xl font-bold text-white">
              稻香，家的味道
            </div>
          </div>
          <div class="w-1/3 h-full"></div>
        </div>
        
        <!-- 第二屏：左侧镂空 + 右侧文字 -->
        <div class="h-panel panel-2 w-screen h-full flex">
          <div class="w-1/3 h-full"></div>
          <div class="glass-bg w-2/3 h-full flex items-center justify-center backdrop-blur-md bg-white/25">
            <div class="text-content text-6xl font-bold text-white">
              摇曳的风铃
            </div>
          </div>
        </div>
        
        <!-- 第三屏：左侧镂空 + 右侧文字 -->
        <div class="h-panel panel-3 w-screen h-full flex">
          <div class="w-1/3 h-full"></div>
          <div class="glass-bg w-2/3 h-full flex items-center justify-center backdrop-blur-md bg-white/25">
            <div class="text-content text-6xl font-bold text-white">
              随着河流继续"奔跑"
            </div>
          </div>
        </div>
      </div>
    </section>
</template>

