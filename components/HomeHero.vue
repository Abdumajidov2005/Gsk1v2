<template>
  <section class="hero" @mousemove="handleMouseMove" @mouseleave="handleMouseLeave">
    <div class="hero-video-wrapper">
      <video autoplay loop muted playsinline class="hero-video hero-video-scale">
        <source src="https://assets.mixkit.co/videos/preview/mixkit-logistics-warehouse-with-workers-and-a-forklift-4832-large.mp4" type="video/mp4" />
      </video>
      <div class="hero-overlay-dark"></div>
    </div>

    <div class="container hero-content" :style="parallaxStyle">
      <div class="hero-badge">{{ t2('hero.badge', 'Комплексные решения «под ключ»') }}</div>
      <h1 class="hero-title">{{ $t('hero.title') }}</h1>
      <p class="hero-subtitle">{{ $t('hero.subtitle') }}</p>
      <div class="hero-actions">
        <a href="#portfolio" class="btn-primary" @click="onNavClick">{{ t2('hero.cta', 'Наша продукция') }}</a>
      </div>
    </div>

    <div class="hero-shape-wrap wrap-1">
      <div class="hero-shape shape-1" :style="shape1Style"></div>
    </div>
    <div class="hero-shape-wrap wrap-2">
      <div class="hero-shape shape-2" :style="shape2Style"></div>
    </div>

    <div class="scroll-hint" :class="{ show: !isIntro }">
      <span></span>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  isIntro: { type: Boolean, default: true }
})

const { t } = useI18n()
const t2 = (key, fallback) => {
  const val = t(key)
  return val === key ? fallback : val
}

// 3D parallax
const mouseX = ref(0)
const mouseY = ref(0)

const handleMouseMove = (e) => {
  if (props.isIntro) return
  const { clientX, clientY } = e
  const { innerWidth, innerHeight } = window
  mouseX.value = (clientX / innerWidth) - 0.5
  mouseY.value = (clientY / innerHeight) - 0.5
}
const handleMouseLeave = () => {
  mouseX.value = 0
  mouseY.value = 0
}

const parallaxStyle = computed(() => {
  const rotateX = -mouseY.value * 20
  const rotateY = mouseX.value * 20
  return {
    transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(30px)`,
    transition: props.isIntro ? 'none' : 'transform 0.35s cubic-bezier(0.25, 1, 0.5, 1)'
  }
})
const shape1Style = computed(() => ({
  transform: `translate3d(${mouseX.value * -45}px, ${mouseY.value * -45}px, 0)`,
}))
const shape2Style = computed(() => ({
  transform: `translate3d(${mouseX.value * 30}px, ${mouseY.value * 30}px, 0) rotate(45deg)`,
}))

const onNavClick = (e) => {
  const href = e.currentTarget.getAttribute('href')
  if (!href || !href.startsWith('#')) return
  const target = document.querySelector(href)
  if (!target) return
  e.preventDefault()
  const headerOffset = 96
  const top = target.getBoundingClientRect().top + window.scrollY - headerOffset
  window.scrollTo({ top, behavior: 'smooth' })
}
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: #0b0f19;
  perspective: 1000px;
  transform-style: preserve-3d;
}
.hero-video-wrapper { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 1; }
.hero-video { width: 100%; height: 100%; object-fit: cover; }
.hero-overlay-dark {
  position: absolute;
  inset: 0;
  background: linear-gradient(75deg, rgba(11, 15, 25, 0.92) 30%, rgba(11, 15, 25, 0.6) 100%);
  z-index: 2;
}

.hero-content {
  position: relative;
  z-index: 3;
  max-width: 850px;
  opacity: 0;
  padding: 0 60px !important;
  will-change: transform, opacity;
}
@media screen and (max-width: 600px) {
  .hero-content { padding: 0 30px !important; }
}
.hero-badge {
  display: inline-block;
  padding: 6px 16px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(8px);
  border-radius: 50px;
  font-size: 13px;
  font-weight: 600;
  color: #fff;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 24px;
}
.hero-title {
  font-family: var(--font-display);
  font-size: clamp(44px, 7vw, 76px);
  font-weight: 900;
  line-height: 1.05;
  color: #fff;
  text-shadow: 0 4px 24px rgba(0, 0, 0, 0.2);
}
.hero-subtitle {
  font-size: clamp(18px, 2.5vw, 24px);
  color: rgba(255, 255, 255, 0.75);
  max-width: 650px;
  margin-top: 24px;
  line-height: 1.6;
}
.hero-actions { margin-top: 40px; }
.btn-primary {
  display: inline-block;
  padding: 16px 36px;
  background: #fff;
  color: #0b0f19;
  font-weight: 700;
  font-family: var(--font-display);
  border-radius: 100px;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 8px 30px rgba(255, 255, 255, 0.15);
}
.btn-primary:hover { transform: translateY(-3px); box-shadow: 0 12px 35px rgba(255, 255, 255, 0.25); }
.btn-primary:active { transform: translateY(-1px); }

.hero-shape-wrap { position: absolute; z-index: 2; pointer-events: none; }
.wrap-1 { top: 20%; right: 10%; animation: floatShape1 9s ease-in-out infinite; }
.wrap-2 { bottom: 15%; left: 5%; animation: floatShape2 11s ease-in-out infinite; }

.hero-shape {
  border: 1px solid rgba(255, 255, 255, 0.05);
  will-change: transform;
  transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1);
}
.shape-1 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.02) 0%, transparent 70%);
  border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
}
.shape-2 {
  width: 250px;
  height: 250px;
  border: 1px dashed rgba(255, 255, 255, 0.08);
  transform: rotate(45deg);
}
@keyframes floatShape1 {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(0, -22px, 0); }
}
@keyframes floatShape2 {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(14px, -14px, 0); }
}

.scroll-hint {
  position: absolute;
  bottom: 36px;
  left: 50%;
  transform: translateX(-50%);
  width: 26px;
  height: 42px;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-radius: 14px;
  z-index: 3;
  opacity: 0;
  transition: opacity 0.6s ease 1.9s;
}
.scroll-hint.show { opacity: 1; }
.scroll-hint span {
  position: absolute;
  top: 8px;
  left: 50%;
  width: 4px;
  height: 8px;
  background: #fff;
  border-radius: 2px;
  transform: translateX(-50%);
  animation: scrollHintDrop 1.8s ease-in-out infinite;
}
@keyframes scrollHintDrop {
  0% { opacity: 1; transform: translate(-50%, 0); }
  70% { opacity: 0; transform: translate(-50%, 14px); }
  100% { opacity: 0; transform: translate(-50%, 0); }
}

.container { width: 100%; max-width: 1240px; margin: 0 auto; padding: 0 20px; }

@media (max-width: 768px) {
  .hero { min-height: 85vh; }
}
</style>
