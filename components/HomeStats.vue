<template>
  <section id="stats" class="section section-stats" ref="sectionEl">
    <div class="container">
      <div class="stats-grid">
        <div class="stats-left">
          <div class="stat-card reveal" v-for="(s, i) in stats" :key="i" :style="{ transitionDelay: (i * 0.1) + 's' }">
            <span class="stat-num">{{ displayStat(i) }}</span>
            <div>
              <span class="stat-label">{{ $t(s.label) }}</span>
              <span class="stat-sub">{{ $t(s.sub) }}</span>
            </div>
          </div>
        </div>
        <div class="stats-right reveal reveal-right">
          <img src="/images/stat_img.jfif" alt="GSK-1 Logistics" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const sectionEl = ref(null)
const statCounts = ref([0, 0, 0, 0])

const stats = [
  { num: 450, suffix: '+', label: 'stats.projects_label', sub: 'stats.projects_sub' },
  { num: 120, suffix: '+', label: 'stats.clients_label', sub: 'stats.clients_sub' },
  { num: 17, suffix: '', label: 'stats.experience_label', sub: 'stats.experience_sub' },
  { num: 3, suffix: '', label: 'stats.continents_label', sub: 'stats.continents_sub' },
]

const displayStat = (i) => `${statCounts.value[i]}${stats[i].suffix}`

let gsap, ScrollTrigger
let trigger = null

onMounted(async () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const gsapModule = await import('gsap')
  gsap = gsapModule.gsap
  const stModule = await import('gsap/ScrollTrigger')
  ScrollTrigger = stModule.ScrollTrigger
  gsap.registerPlugin(ScrollTrigger)

  if (reduceMotion) {
    statCounts.value = stats.map(s => s.num)
    return
  }

  if (!sectionEl.value) return
  const counters = stats.map(s => ({ val: 0, target: s.num }))

  trigger = ScrollTrigger.create({
    trigger: sectionEl.value,
    start: 'top 75%',
    once: true,
    onEnter: () => {
      counters.forEach((c, i) => {
        gsap.to(c, {
          val: c.target,
          duration: 1.4,
          ease: 'power3.out',
          onUpdate: () => { statCounts.value[i] = Math.round(c.val) },
        })
      })
    },
  })
})

onBeforeUnmount(() => {
  if (trigger) trigger.kill()
})

defineExpose({ sectionEl })
</script>

<style scoped>
.section { padding: 100px 0; scroll-margin-top: 96px; }
.container { width: 100%; max-width: 1240px; margin: 0 auto; padding: 0 20px; }
.stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
.stats-left { display: flex; flex-direction: column; gap: 16px; }
.stat-card {
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-card);
  padding: 32px;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.stat-card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08); }
.stat-num { font-size: 48px; font-weight: 800; font-variant-numeric: tabular-nums; }
.stat-label { font-size: 14px; font-weight: 600; display: block; }
.stat-sub { font-size: 13px; color: var(--text-muted); display: block; }
.stats-right img { width: 100%; height: 100%; object-fit: cover; min-height: 400px; border-radius: 20px; }

.reveal {
  opacity: 0;
  will-change: opacity, transform;
}

@media (max-width: 768px) {
  .stats-grid { grid-template-columns: 1fr; }
}
</style>
