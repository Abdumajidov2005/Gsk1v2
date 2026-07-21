<template>
  <section class="section">
    <div class="container">
      <h2 class="section-title reveal">{{ $t('industries.title') }}</h2>
      <div class="industries-grid mt-6">
        <div
          v-for="(ind, i) in industries"
          :key="i"
          class="industry-card reveal"
          :style="{ transitionDelay: (i * 0.05) + 's' }"
        >
          <div class="industry-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path :d="ind.icon" />
            </svg>
          </div>
          <span class="industry-name">{{ $t(ind.label) }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const industries = [
  { label: 'industries.i1', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5' },
  { label: 'industries.i2', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { label: 'industries.i3', icon: 'M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z' },
  { label: 'industries.i4', icon: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z' },
  { label: 'industries.i5', icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' },
  { label: 'industries.i6', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
  { label: 'industries.i7', icon: 'M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0A1.75 1.75 0 003 15.546' },
  { label: 'industries.i8', icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01' },
  { label: 'industries.i9', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
]
</script>

<style scoped>
.section { padding: 100px 0; scroll-margin-top: 96px; }
.container { width: 100%; max-width: 1240px; margin: 0 auto; padding: 0 20px; }
.section-title { font-size: 36px; font-weight: 800; }
.mt-6 { margin-top: 32px; }
.industries-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.industry-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 24px;
  background: var(--bg-card);
  border: 1px solid var(--border-card);
  border-radius: 14px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.industry-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(0, 0, 0, 0.06); }
.industry-icon {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: rgba(26, 26, 46, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
[data-theme="dark"] .industry-icon { background: rgba(255, 255, 255, 0.06); }
.industry-name { font-size: 15px; font-weight: 600; }

.reveal {
  opacity: 0;
  will-change: opacity, transform;
}

@media (max-width: 1024px) {
  .industries-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 768px) {
  .industries-grid { grid-template-columns: 1fr; }
}
</style>
