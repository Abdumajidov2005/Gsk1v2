<template>
  <footer id="contacts" class="footer">
    <div class="container">
      <!-- Contact Form Section -->
      <div class="footer-contact">
        <div class="contact-bg">
          <div class="contact-grid">
            <div class="contact-left">
              <h2 class="contact-title">{{ $t('contacts.cta_title') }}</h2>
            </div>
            <div class="contact-right">
              <form class="contact-form" @submit.prevent="submitForm">
                <input
                  v-model="form.name"
                  type="text"
                  class="form-input"
                  :placeholder="$t('contacts.name')"
                  required
                />
                <input
                  v-model="form.phone"
                  type="tel"
                  class="form-input"
                  :placeholder="$t('contacts.phone')"
                  required
                />
                <textarea
                  v-model="form.message"
                  class="form-textarea"
                  :placeholder="$t('contacts.comment')"
                  rows="3"
                ></textarea>
                <div class="form-footer">
                  <label class="checkbox-label">
                    <input type="checkbox" v-model="form.agree" required />
                    <span>{{ $t('contacts.agree') }}</span>
                  </label>
                  <button type="submit" class="btn btn-dark" :disabled="sending">
                    {{ sending ? $t('contacts.sending') : $t('contacts.submit') }}
                  </button>
                </div>
                <p v-if="success" class="form-success">{{ $t('contacts.success') }}</p>
              </form>
            </div>
          </div>
        </div>
      </div>

      <!-- Partners / Geography -->
      <div class="partners-section">
        <h3 class="partners-title">{{ $t('footer.partners_title') }}</h3>
        <div class="partners-row">
          <div v-for="p in partners" :key="p" class="partner-item">
            <span>{{ p }}</span>
          </div>
        </div>
      </div>

      <!-- Footer Info -->
      <div class="footer-info">
        <div class="footer-map">
          <iframe
            src="https://yandex.ru/map-widget/v1/?um=constructor%3A44c5e13e5f8e6a0c7e2e3e0f5c5b5a5e&amp;source=constructor"
            width="100%"
            height="240"
            frameborder="0"
            style="border-radius: var(--radius-lg); border: 1px solid var(--border-card);"
          ></iframe>
        </div>
        <div class="footer-details">
          <div class="footer-social">
            <p>{{ $t('footer.social') }}</p>
            <div class="social-icons">
              <a href="#" aria-label="VK"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/></svg></a>
              <a href="#" aria-label="Telegram"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/></svg></a>
            </div>
          </div>
          <div class="footer-contacts-row">
            <a href="tel:+998787071020" class="footer-phone">{{ $t('contacts.phone_val') }}</a>
            <a href="tel:+998908878770" class="footer-phone">{{ $t('contacts.phone_val2') }}</a>
            <p class="footer-address">{{ $t('contacts.address_val') }}</p>
            <a href="mailto:info@gsk1.com" class="footer-email">{{ $t('contacts.email_val') }}</a>
            <a href="https://t.me/gsk1_uzb" class="footer-telegram">Telegram: {{ $t('contacts.telegram') }}</a>
          </div>
        </div>
      </div>

      <!-- Bottom -->
      <div class="footer-bottom">
        <nav class="footer-nav">
          <a href="#about">{{ $t('nav.about') }}</a>
          <a href="#services">{{ $t('nav.services') }}</a>
          <a href="#portfolio">{{ $t('nav.portfolio') }}</a>
          <a href="#contacts">{{ $t('nav.contacts') }}</a>
        </nav>
        <p class="footer-copy">&copy; {{ year }} GSK-1. {{ $t('footer.rights') }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
const sending = ref(false)
const success = ref(false)

const form = ref({
  name: '',
  phone: '',
  message: '',
  agree: false,
})

const partners = ['Узбекистан', 'Китай', 'Турция', 'Россия', 'Южная Корея', 'Индия', 'Иран', 'Европа']

const submitForm = async () => {
  if (!form.value.agree) return
  sending.value = true
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: form.value,
    })
    success.value = true
    form.value = { name: '', phone: '', message: '', agree: false }
  } catch (e) {
    // handle error
  } finally {
    sending.value = false
  }
}
</script>

<style scoped>
.footer {
  padding-top: 0;
}

.footer-contact {
  margin-bottom: 80px;
}

.contact-bg {
  background: linear-gradient(135deg, #C4A882, #D4B896);
  border-radius: var(--radius-xl);
  padding: 64px;
  position: relative;
  overflow: hidden;
}

.contact-bg::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80') center/cover;
  opacity: 0.2;
}

.contact-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
}

.contact-title {
  font-family: var(--font-display);
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 800;
  color: var(--white);
  line-height: 1.15;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.form-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 8px;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
  max-width: 240px;
  cursor: pointer;
}

.checkbox-label input {
  margin-top: 2px;
}

.form-success {
  font-size: 14px;
  color: var(--white);
  font-weight: 500;
  margin-top: 8px;
}

.partners-section {
  margin-bottom: 80px;
}

.partners-title {
  font-family: var(--font-display);
  font-size: clamp(24px, 3vw, 36px);
  font-weight: 700;
  margin-bottom: 32px;
}

.partners-row {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.partner-item {
  padding: 24px 40px;
  background: var(--bg-card);
  border-radius: var(--radius);
  border: 1px solid var(--border-card);
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 700;
}

:global([data-theme="dark"]) .partner-item {
  background: transparent;
  border-color: rgba(255, 255, 255, 0.1);
}

.footer-info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  margin-bottom: 48px;
}

.map-placeholder {
  width: 100%;
  height: 240px;
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-card);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
}

:global([data-theme="dark"]) .map-placeholder {
  background: transparent;
  border-color: rgba(255, 255, 255, 0.1);
}

.footer-details {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.footer-social p {
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 12px;
}

.social-icons {
  display: flex;
  gap: 12px;
}

.social-icons a {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text);
  transition: var(--transition);
}

.social-icons a:hover {
  background: var(--navy);
  color: var(--white);
  border-color: var(--navy);
}

.footer-contacts-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.footer-phone {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
}

.footer-address {
  font-size: 15px;
  color: var(--text-secondary);
}

.footer-email {
  font-size: 15px;
  color: var(--text-secondary);
}

.footer-telegram {
  font-size: 15px;
  color: var(--text-secondary);
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 0;
  border-top: 1px solid var(--border);
}

.footer-nav {
  display: flex;
  gap: 24px;
}

.footer-nav a {
  font-size: 14px;
  color: var(--text-secondary);
  transition: var(--transition);
}

.footer-nav a:hover {
  color: var(--text);
}

.footer-copy {
  font-size: 13px;
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .contact-bg {
    padding: 40px 24px;
  }

  .contact-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .form-footer {
    flex-direction: column;
    align-items: flex-start;
  }

  .footer-info {
    grid-template-columns: 1fr;
  }

  .footer-bottom {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }

  .footer-nav {
    flex-wrap: wrap;
    justify-content: center;
  }
}
</style>
