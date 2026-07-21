import ru from './locales/ru.json'
import en from './locales/en.json'
import uz from './locales/uz.json'
import zh from './locales/zh.json'

export default defineI18nConfig(() => ({
  legacy: false,
  locale: 'ru',
  messages: {
    ru,
    en,
    uz,
    zh,
  },
}))
