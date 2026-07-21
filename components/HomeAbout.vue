<template>
  <div>
    <!-- About Section -->
    <section id="about" class="section">
      <div class="container">
        <div class="about-grid">
          <div class="about-image reveal reveal-left">
            <img src="/images/about.jfif" alt="GSK-1 Supply" />
          </div>
          <div class="about-text reveal reveal-right">
            <p class="about-desc">{{ $t('about.desc') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission Section -->
    <section class="section section-mission">
      <div class="container">
        <div class="mission-grid">
          <div class="mission-left reveal">
            <h2 class="section-title">{{ $t('about.mission_heading') }}</h2>
            <p class="section-title-light">{{ $t('about.mission_sub') }}</p>
          </div>
          <div class="mission-right reveal" style="transition-delay: .12s">
            <p class="mission-text">{{ $t('about.mission_text') }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
</script>

<style scoped>
.section { padding: 100px 0; scroll-margin-top: 96px; }
.container { width: 100%; max-width: 1240px; margin: 0 auto; padding: 0 20px; }
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; }
.about-image { border-radius: var(--radius-xl); overflow: hidden; }
.about-image img { width: 100%; height: 360px; object-fit: cover; transition: transform 0.6s ease; }
.about-image:hover img { transform: scale(1.04); }
.about-desc { font-size: 18px; color: var(--text-secondary); line-height: 1.8; }
.mission-grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 64px; }
.mission-text { font-size: 17px; color: var(--text-secondary); line-height: 1.75; }
.section-title { font-size: 36px; font-weight: 800; }

.reveal {
  opacity: 0;
  will-change: opacity, transform;
}

@media (max-width: 768px) {
  .about-grid, .mission-grid { grid-template-columns: 1fr; gap: 32px; }
}
</style>
