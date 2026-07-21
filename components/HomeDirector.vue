<template>
  <section class="section section-director director-pin-wrap">
    <div class="container">
      <div class="director-grid reveal director-pin-target">
        <div class="director-bg">
          <img :src="directorImg" alt="Тандалидис Павел Дмитриевич" />
        </div>
        <div class="director-text">
          <h2 class="director-heading">{{ $t('director.title') }}</h2>
          <blockquote class="director-quote">{{ $t('director.quote') }}</blockquote>
          <p class="director-name">{{ $t('director.name') }}</p>
          <p class="director-role">{{ $t('director.role') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const directorImg = '/images/director.jpg'
</script>

<style scoped>
.section { padding: 100px 0; scroll-margin-top: 96px; }
.container { width: 100%; max-width: 1240px; margin: 0 auto; padding: 0 20px; }
.director-grid {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  background: linear-gradient(135deg, #0b1a3d 0%, #162a52 100%);
  border-radius: 20px;
  overflow: hidden;
}
.director-bg img { width: 100%; height: 100%; object-fit: cover; min-height: 400px; }
.director-text { padding: 48px; display: flex; flex-direction: column; justify-content: center; }
.director-heading {
  font-family: var(--font-display);
  font-size: clamp(24px, 3vw, 32px);
  font-weight: 800;
  color: #fff;
  margin-bottom: 24px;
}
.director-quote {
  font-size: 16px;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.75);
  margin-bottom: 32px;
  font-style: italic;
}
.director-name {
  font-weight: 700;
  font-size: 18px;
  color: #fff;
}
.director-role {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
  margin-top: 4px;
}

.reveal {
  opacity: 0;
  will-change: opacity, transform;
}

@media (max-width: 768px) {
  .director-grid { grid-template-columns: 1fr; }
  .director-text { padding: 32px; }
}
</style>
