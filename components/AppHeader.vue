<template>
  <header class="header" :class="{ scrolled: isScrolled }">
    <div class="header-inner" :class="{ 'dark-mode': isDark }">
      <div class="header-left">
        <div class="theme-toggle-wrap">
          <button class="theme-toggle" :class="{ dark: isDark }" @click="toggle" aria-label="Toggle theme">
            <span class="toggle-icon-swap" :class="{ flipped: isDark }">
              <svg class="icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
              </svg>
              <svg class="icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
              </svg>
            </span>
          </button>
        </div>
      </div>

      <NuxtLink :to="localePath('/')" class="logo">
        <img src="/logo.jpg" alt="GSK1" class="logo-img" />
        <h3 class="mobile-header-text" style="color: #fff;">GSK1</h3>
        <div class="logo-text">
          <span class="logo-name">GSK-1</span>
          <span class="logo-sub">КОМПЛЕКСНЫЕ ПОСТАВКИ</span>
        </div>
      </NuxtLink>

      <div class="header-right">
        <div class="lang-switcher">
          <button
            v-for="loc in availableLocales"
            :key="loc.code"
            class="lang-btn"
            :class="{ active: locale === loc.code }"
            @click="switchLocale(loc.code)"
          >
            <img :src="getFlag(loc.code)" :alt="loc.code" class="lang-flag" />
            {{ loc.code.toUpperCase() }}
          </button>
        </div>
        <button class="menu-btn" @click="menuOpen = !menuOpen" :aria-label="menuOpen ? 'Close' : 'Menu'">
          <span>{{ $t('nav.menu') }}</span>
          <div class="menu-icon" :class="{ open: menuOpen }">
            <span></span>
            <span></span>
          </div>
        </button>
      </div>
    </div>

    <!-- Mobile Menu overlay -->
    <Teleport to="body">
      <Transition name="menu">
        <div v-if="menuOpen" class="menu-overlay" @click.self="menuOpen = false">
          <nav class="menu-dropdown">
            <a
              v-for="(item, idx) in navItems"
              :key="item.id"
              :href="'#' + item.id"
              class="menu-link"
              :style="{ transitionDelay: menuOpen ? (idx * 0.05 + 0.05) + 's' : '0s' }"
              @click="onMenuLinkClick"
            >
              {{ $t(item.label) }}
            </a>
            <div class="lang-switcher lang-switch-mobile">
              <button
                v-for="loc in availableLocales"
                :key="loc.code"
                class="lang-btn"
                :class="{ active: locale === loc.code }"
                @click="switchLocale(loc.code)"
              >
                <img :src="getFlag(loc.code)" :alt="loc.code" class="lang-flag" />
                {{ loc.code.toUpperCase() }}
              </button>
            </div>
            <div class="mobile-lang-switcher">
              <button
                v-for="loc in availableLocales"
                :key="loc.code"
                class="lang-btn"
                :class="{ active: locale === loc.code }"
                @click="switchLocale(loc.code)"
              >
                <img :src="getFlag(loc.code)" :alt="loc.code" class="lang-flag" />
                {{ loc.code.toUpperCase() }}
              </button>
            </div>
          </nav>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const { locale, locales, setLocale } = useI18n()
const localePath = useLocalePath()
const { isDark, toggle } = useTheme()

const menuOpen = ref(false)
const isScrolled = ref(false)
const availableLocales = computed(() => locales.value)

const navItems = [
  { id: 'about', label: 'nav.about' },
  { id: 'stats', label: 'nav.stats' },
  { id: 'services', label: 'nav.services' },
  { id: 'portfolio', label: 'nav.portfolio' },
  { id: 'advantages', label: 'nav.advantages' },
  { id: 'contacts', label: 'nav.contacts' },
]

const localeFlags = {
  uz: '/flags/uz.svg',
  ru: '/flags/ru.svg',
  en: '/flags/en.svg',
  zh: '/flags/zh.svg',
}
const getFlag = (code) => localeFlags[code] || ''
const switchLocale = async (code) => { await setLocale(code) }

const handleScroll = () => {
  isScrolled.value = window.scrollY > 24
}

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

const onMenuLinkClick = (e) => {
  menuOpen.value = false
  onNavClick(e)
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.header {
  position: fixed;
  top: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  width: calc(100% - 32px);
  max-width: 1280px;
  transition: top 0.35s cubic-bezier(0.25, 1, 0.5, 1);
}
.header.scrolled { top: 10px; }

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  padding: 0 24px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border-radius: 100px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: background 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
}
.header.scrolled .header-inner {
  background: rgba(11, 15, 25, 0.55);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.25);
  border-color: rgba(255, 255, 255, 0.14);
}

.logo-img { opacity: 1; }

.theme-toggle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  background: transparent;
  border: 1.5px solid rgba(255, 255, 255, 0.2);
  cursor: pointer;
  transition: border-color 0.25s ease, transform 0.25s ease;
}
.theme-toggle:hover { border-color: rgba(255, 255, 255, 0.45); transform: scale(1.05); }
.theme-toggle:active { transform: scale(0.94); }

.toggle-icon-swap { position: relative; width: 16px; height: 16px; display: block; }
.toggle-icon-swap svg {
  position: absolute;
  inset: 0;
  transition: opacity 0.3s ease, transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.toggle-icon-swap .icon-sun { opacity: 1; transform: rotate(0deg) scale(1); }
.toggle-icon-swap .icon-moon { opacity: 0; transform: rotate(-60deg) scale(0.5); }
.toggle-icon-swap.flipped .icon-sun { opacity: 0; transform: rotate(60deg) scale(0.5); }
.toggle-icon-swap.flipped .icon-moon { opacity: 1; transform: rotate(0deg) scale(1); }

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  position: absolute;
  left: 50%;
  transform: translateX(-70%);
}
.logo-img { height: 36px; border-radius: 8px; object-fit: contain; }
.logo-text { display: flex; flex-direction: column; }
.logo-name { font-family: var(--font-display); font-size: 18px; font-weight: 800; color: #fff; line-height: 1; }
.logo-sub { font-size: 9px; font-weight: 500; color: rgba(255, 255, 255, 0.6); letter-spacing: 1px; text-transform: uppercase; }
.header-right { display: flex; align-items: center; gap: 12px; }
.lang-switcher { display: flex; gap: 2px; }
.lang-btn { padding: 4px 8px; font-size: 11px; font-weight: 600; color: rgba(255, 255, 255, 0.7); border-radius: 100px; background: transparent; display: flex; align-items: center; gap: 3px; cursor: pointer; border: none; transition: background 0.25s ease, color 0.25s ease; }
.lang-flag { width: 18px; height: 14px; object-fit: cover; border-radius: 2px; }
.lang-btn.active { background: #1A1A2E; color: #fff; border: 1px solid rgba(255, 255, 255, 0.2); }
.lang-btn:not(.active):hover { color: #fff; }

.menu-btn { display: flex; align-items: center; gap: 8px; padding: 8px 16px; background: #1A1A2E; color: #fff; border-radius: 100px; font-size: 14px; font-weight: 500; border: 1px solid rgba(255, 255, 255, 0.1); cursor: pointer; transition: transform 0.25s ease, box-shadow 0.25s ease; }
.menu-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25); }
.menu-btn:active { transform: translateY(0); }
.menu-icon { width: 20px; height: 14px; display: flex; flex-direction: column; justify-content: center; gap: 4px; }
.menu-icon span { width: 100%; height: 2px; background: #fff; border-radius: 2px; transition: transform 0.3s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.2s ease; }
.menu-icon.open span:first-child { transform: translateY(3px) rotate(45deg); }
.menu-icon.open span:last-child { transform: translateY(-3px) rotate(-45deg); }

.menu-overlay { position: fixed; inset: 0; z-index: 1001; background: rgba(0, 0, 0, 0.4); }
.menu-dropdown {
  position: fixed;
  top: 90px;
  right: max(16px, calc(50% - 620px));
  background: rgba(15, 22, 40, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 200px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.mobile-header-text {
  display: none;
}

@media screen and (max-width: 600px) {
  .mobile-header-text {
    display: block;
  }
}

.menu-link {
  font-family: var(--font-display);
  font-size: 18px;
  color: rgba(255, 255, 255, 0.85);
  padding: 8px 0;
  text-decoration: none;
  transition: color 0.2s ease, transform 0.2s ease, opacity 0.3s ease;
}
.menu-link:hover { color: #fff; transform: translateX(4px); }
.mobile-lang-switcher { display: none; gap: 6px; margin-top: 12px; padding-top: 16px; border-top: 1px solid rgba(255, 255, 255, 0.08); }

.menu-enter-active,
.menu-leave-active { transition: opacity 0.3s ease; }
.menu-enter-from,
.menu-leave-to { opacity: 0; }

.menu-enter-active .menu-dropdown,
.menu-leave-active .menu-dropdown {
  transition: opacity 0.35s cubic-bezier(0.25, 1, 0.5, 1), transform 0.35s cubic-bezier(0.25, 1, 0.5, 1);
}
.menu-enter-from .menu-dropdown,
.menu-leave-to .menu-dropdown {
  opacity: 0;
  transform: translateY(-14px) scale(0.96);
}

.menu-enter-active .menu-link,
.menu-leave-active .menu-link { transition: opacity 0.3s ease, transform 0.3s ease; }
.menu-enter-from .menu-link,
.menu-leave-to .menu-link { opacity: 0; transform: translateX(-8px); transition-delay: 0s !important; }

.lang-switch-mobile {
  display: none;
}

@media (max-width: 600px) {
  .lang-switch-mobile {
    display: flex;
  }
}

@media (max-width: 768px) {
  .logo-text, .lang-switcher { display: none; }
  .menu-dropdown { right: 16px; top: 74px; }
}
</style>
