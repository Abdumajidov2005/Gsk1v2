<template>
  <div class="home">
    <!-- Intro Overlay -->
    <Teleport to="body">
      <div v-if="showIntroOverlay" class="intro-overlay">
        <div class="intro-logo">
          <img src="/logo.jpg" alt="GSK-1" class="intro-logo-img" />
        </div>
      </div>
    </Teleport>

    <!-- Header -->
    <AppHeader />

    <!-- Hero -->
    <HomeHero :is-intro="isIntro" />

    <!-- About & Mission -->
    <HomeAbout />

    <!-- Stats -->
    <HomeStats />

    <!-- Director -->
    <HomeDirector />

    <!-- Services (Направления деятельности) -->
    <HomeServices />

    <!-- Products (Продукция) -->
    <HomeProducts />

    <!-- Industries (Отрасли) -->
    <HomeIndustries />

    <!-- How We Work -->
    <HomeHowWeWork />

    <!-- Advantages -->
    <HomeAdvantages />
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const { init } = useTheme()

const showIntroOverlay = ref(true)
const isIntro = ref(true)

let gsap, ScrollTrigger
let scrollTriggers = []

onMounted(async () => {
  init()

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const gsapModule = await import('gsap')
  gsap = gsapModule.gsap
  const stModule = await import('gsap/ScrollTrigger')
  ScrollTrigger = stModule.ScrollTrigger
  gsap.registerPlugin(ScrollTrigger)

  if (reduceMotion) {
    showIntroOverlay.value = false
    isIntro.value = false
    gsap.set('.hero-content', { opacity: 1, y: 0 })
    gsap.set('.reveal', { opacity: 1, x: 0, y: 0 })
  } else {
    runIntroTimeline()
    setupScrollReveal()
  }
})

onBeforeUnmount(() => {
  scrollTriggers.forEach(st => st.kill())
})

function runIntroTimeline() {
  const tl = gsap.timeline({
    onComplete: () => {
      showIntroOverlay.value = false
      isIntro.value = false
    }
  })

  tl.set('.intro-logo', { opacity: 0, scale: 0.55 })
    .set('.hero-content', { opacity: 0, y: 30 })
    .to('.intro-logo', { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' })
    .to({}, { duration: 0.5 })
    .to('.intro-overlay', { opacity: 0, duration: 0.5, ease: 'power2.inOut' })
    .to('.hero-content', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.2')
}

function setupScrollReveal() {
  gsap.set('.reveal', { opacity: 0, y: 28 })
  gsap.set('.reveal.reveal-left', { y: 0, x: -28 })
  gsap.set('.reveal.reveal-right', { y: 0, x: 28 })

  const st = ScrollTrigger.batch('.reveal', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => gsap.to(batch, {
      opacity: 1, y: 0, x: 0,
      duration: 0.8,
      stagger: 0.08,
      ease: 'power3.out',
    }),
  })
  scrollTriggers = scrollTriggers.concat(st)
}
</script>

<style scoped>
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    animation-delay: 0s !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
}

.intro-overlay {
  position: fixed;
  inset: 0;
  z-index: 3000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0b0f19;
  pointer-events: none;
  will-change: opacity;
}

.intro-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  opacity: 0;
  transform: scale(0.55);
  will-change: opacity, transform;
}
.intro-logo-img { height: 64px; object-fit: contain; }

@media (max-width: 768px) {
  .intro-logo-img { height: 48px; }
}
</style>
