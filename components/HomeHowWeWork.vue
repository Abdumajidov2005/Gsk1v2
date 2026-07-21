<template>
  <section class="section">
    <div class="container">
      <h2 class="section-title reveal">{{ $t('howWeWork.title') }}</h2>
      <p class="section-title-light reveal">{{ $t('howWeWork.sub') }}</p>
      <div class="steps-grid mt-6">
        <div
          v-for="(step, i) in steps"
          :key="i"
          class="step-card reveal"
          :style="{ transitionDelay: (i * 0.08) + 's' }"
        >
          <div class="step-number">{{ String(i + 1).padStart(2, '0') }}</div>
          <h3 class="step-title">{{ $t(step.title) }}</h3>
          <p class="step-desc">{{ $t(step.desc) }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const steps = [
  { title: 'howWeWork.step1_title', desc: 'howWeWork.step1_desc' },
  { title: 'howWeWork.step2_title', desc: 'howWeWork.step2_desc' },
  { title: 'howWeWork.step3_title', desc: 'howWeWork.step3_desc' },
  { title: 'howWeWork.step4_title', desc: 'howWeWork.step4_desc' },
  { title: 'howWeWork.step5_title', desc: 'howWeWork.step5_desc' },
]
</script>

<style scoped>
.section { padding: 100px 0; scroll-margin-top: 96px; }
.container { width: 100%; max-width: 1240px; margin: 0 auto; padding: 0 20px; }
.section-title { font-size: 36px; font-weight: 800; }
.mt-6 { margin-top: 32px; }
.steps-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 20px; }
.step-card {
  padding: 28px 24px;
  background: var(--bg-card);
  border: 1px solid var(--border-card);
  border-radius: 16px;
  position: relative;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.step-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0, 0, 0, 0.06); }
.step-number {
  font-size: 32px;
  font-weight: 800;
  color: rgba(26, 26, 46, 0.08);
  margin-bottom: 12px;
  font-family: var(--font-display);
}
[data-theme="dark"] .step-number { color: rgba(255, 255, 255, 0.08); }
.step-title { font-size: 15px; font-weight: 700; margin-bottom: 8px; }
.step-desc { font-size: 13px; color: var(--text-secondary); line-height: 1.6; }

.reveal {
  opacity: 0;
  will-change: opacity, transform;
}

@media (max-width: 1024px) {
  .steps-grid { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 768px) {
  .steps-grid { grid-template-columns: 1fr; }
}
</style>
