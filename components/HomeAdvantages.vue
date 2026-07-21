<template>
  <section id="advantages" class="section">
    <div class="container">
      <h2 class="section-title reveal">{{ $t('advantages.title') }}</h2>
      <div class="advantages-grid mt-6">
        <div
          v-for="(a, i) in advantages"
          :key="i"
          class="advantage-card card reveal"
          :style="{ transitionDelay: (i * 0.06) + 's' }"
        >
          <div class="advantage-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path :d="a.icon" />
            </svg>
          </div>
          <h3 class="advantage-title">{{ $t(a.label) }}</h3>
          <p class="advantage-desc">{{ $t(a.desc) }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const advantages = [
  {
    label: 'advantages.a1',
    desc: 'advantages.a1_desc',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
  },
  {
    label: 'advantages.a2',
    desc: 'advantages.a2_desc',
    icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z'
  },
  {
    label: 'advantages.a3',
    desc: 'advantages.a3_desc',
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
  },
  {
    label: 'advantages.a4',
    desc: 'advantages.a4_desc',
    icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6'
  },
]
</script>

<style scoped>
.section { padding: 100px 0; scroll-margin-top: 96px; }
.container { width: 100%; max-width: 1240px; margin: 0 auto; padding: 0 20px; }
.section-title { font-size: 36px; font-weight: 800; }
.mt-6 { margin-top: 24px; }
.advantages-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.advantage-card {
  padding: 32px;
  background: var(--bg-card);
  border-radius: 16px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.advantage-card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08); }
.advantage-icon {
  width: 52px;
  height: 52px;
  border-radius: 12px;
  background: rgba(26, 26, 46, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
  transition: transform 0.3s ease;
}
.advantage-card:hover .advantage-icon { transform: scale(1.12) rotate(-4deg); }
[data-theme="dark"] .advantage-icon { background: rgba(255, 255, 255, 0.06); }
.advantage-title { font-size: 16px; font-weight: 700; margin-bottom: 8px; }
.advantage-desc { font-size: 14px; color: var(--text-secondary); line-height: 1.6; }

.reveal {
  opacity: 0;
  will-change: opacity, transform;
}

@media (max-width: 1024px) {
  .advantages-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 768px) {
  .advantages-grid { grid-template-columns: 1fr; }
}
</style>
