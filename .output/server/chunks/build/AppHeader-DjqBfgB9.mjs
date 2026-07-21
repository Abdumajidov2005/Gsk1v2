import { _ as __nuxt_component_0$1 } from './nuxt-link-BejN3ivu.mjs';
import { ref, computed, mergeProps, unref, withCtx, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderClass, ssrRenderComponent, ssrRenderAttr, ssrRenderStyle, ssrRenderList, ssrInterpolate, ssrRenderTeleport } from 'vue/server-renderer';
import { _ as _imports_0 } from './_virtual_public-CEu87jeG.mjs';
import { _ as _export_sfc, u as useI18n, b as useLocalePath, a as useState } from './server.mjs';

const useTheme = () => {
  const isDark = useState("theme-dark", () => true);
  const toggle = () => {
    isDark.value = !isDark.value;
  };
  const init = () => {
  };
  return { isDark, toggle, init };
};
const _sfc_main = {
  __name: "AppHeader",
  __ssrInlineRender: true,
  setup(__props) {
    const { locale, locales, setLocale } = useI18n();
    const localePath = useLocalePath();
    const { isDark } = useTheme();
    const menuOpen = ref(false);
    const isScrolled = ref(false);
    const availableLocales = computed(() => locales.value);
    const navItems = [
      { id: "about", label: "nav.about" },
      { id: "stats", label: "nav.stats" },
      { id: "services", label: "nav.services" },
      { id: "portfolio", label: "nav.portfolio" },
      { id: "advantages", label: "nav.advantages" },
      { id: "contacts", label: "nav.contacts" }
    ];
    const localeFlags = {
      uz: "/flags/uz.svg",
      ru: "/flags/ru.svg",
      en: "/flags/en.svg",
      zh: "/flags/zh.svg"
    };
    const getFlag = (code) => localeFlags[code] || "";
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(`<header${ssrRenderAttrs(mergeProps({
        class: ["header", { scrolled: isScrolled.value }]
      }, _attrs))} data-v-741d7eb3><div class="${ssrRenderClass([{ "dark-mode": unref(isDark) }, "header-inner"])}" data-v-741d7eb3><div class="header-left" data-v-741d7eb3><div class="theme-toggle-wrap" data-v-741d7eb3><button class="${ssrRenderClass([{ dark: unref(isDark) }, "theme-toggle"])}" aria-label="Toggle theme" data-v-741d7eb3><span class="${ssrRenderClass([{ flipped: unref(isDark) }, "toggle-icon-swap"])}" data-v-741d7eb3><svg class="icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-741d7eb3><circle cx="12" cy="12" r="5" data-v-741d7eb3></circle><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" data-v-741d7eb3></path></svg><svg class="icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-741d7eb3><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" data-v-741d7eb3></path></svg></span></button></div></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/"),
        class: "logo"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img${ssrRenderAttr("src", _imports_0)} alt="GSK1" class="logo-img" data-v-741d7eb3${_scopeId}><h3 class="mobile-header-text" style="${ssrRenderStyle({ "color": "#fff" })}" data-v-741d7eb3${_scopeId}>GSK1</h3><div class="logo-text" data-v-741d7eb3${_scopeId}><span class="logo-name" data-v-741d7eb3${_scopeId}>GSK-1</span><span class="logo-sub" data-v-741d7eb3${_scopeId}>\u041A\u041E\u041C\u041F\u041B\u0415\u041A\u0421\u041D\u042B\u0415 \u041F\u041E\u0421\u0422\u0410\u0412\u041A\u0418</span></div>`);
          } else {
            return [
              createVNode("img", {
                src: _imports_0,
                alt: "GSK1",
                class: "logo-img"
              }),
              createVNode("h3", {
                class: "mobile-header-text",
                style: { "color": "#fff" }
              }, "GSK1"),
              createVNode("div", { class: "logo-text" }, [
                createVNode("span", { class: "logo-name" }, "GSK-1"),
                createVNode("span", { class: "logo-sub" }, "\u041A\u041E\u041C\u041F\u041B\u0415\u041A\u0421\u041D\u042B\u0415 \u041F\u041E\u0421\u0422\u0410\u0412\u041A\u0418")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="header-right" data-v-741d7eb3><div class="lang-switcher" data-v-741d7eb3><!--[-->`);
      ssrRenderList(availableLocales.value, (loc) => {
        _push(`<button class="${ssrRenderClass([{ active: unref(locale) === loc.code }, "lang-btn"])}" data-v-741d7eb3><img${ssrRenderAttr("src", getFlag(loc.code))}${ssrRenderAttr("alt", loc.code)} class="lang-flag" data-v-741d7eb3> ${ssrInterpolate(loc.code.toUpperCase())}</button>`);
      });
      _push(`<!--]--></div><button class="menu-btn"${ssrRenderAttr("aria-label", menuOpen.value ? "Close" : "Menu")} data-v-741d7eb3><span data-v-741d7eb3>${ssrInterpolate(_ctx.$t("nav.menu"))}</span><div class="${ssrRenderClass([{ open: menuOpen.value }, "menu-icon"])}" data-v-741d7eb3><span data-v-741d7eb3></span><span data-v-741d7eb3></span></div></button></div></div>`);
      ssrRenderTeleport(_push, (_push2) => {
        if (menuOpen.value) {
          _push2(`<div class="menu-overlay" data-v-741d7eb3><nav class="menu-dropdown" data-v-741d7eb3><!--[-->`);
          ssrRenderList(navItems, (item, idx) => {
            _push2(`<a${ssrRenderAttr("href", "#" + item.id)} class="menu-link" style="${ssrRenderStyle({ transitionDelay: menuOpen.value ? idx * 0.05 + 0.05 + "s" : "0s" })}" data-v-741d7eb3>${ssrInterpolate(_ctx.$t(item.label))}</a>`);
          });
          _push2(`<!--]--><div class="lang-switcher lang-switch-mobile" data-v-741d7eb3><!--[-->`);
          ssrRenderList(availableLocales.value, (loc) => {
            _push2(`<button class="${ssrRenderClass([{ active: unref(locale) === loc.code }, "lang-btn"])}" data-v-741d7eb3><img${ssrRenderAttr("src", getFlag(loc.code))}${ssrRenderAttr("alt", loc.code)} class="lang-flag" data-v-741d7eb3> ${ssrInterpolate(loc.code.toUpperCase())}</button>`);
          });
          _push2(`<!--]--></div><div class="mobile-lang-switcher" data-v-741d7eb3><!--[-->`);
          ssrRenderList(availableLocales.value, (loc) => {
            _push2(`<button class="${ssrRenderClass([{ active: unref(locale) === loc.code }, "lang-btn"])}" data-v-741d7eb3><img${ssrRenderAttr("src", getFlag(loc.code))}${ssrRenderAttr("alt", loc.code)} class="lang-flag" data-v-741d7eb3> ${ssrInterpolate(loc.code.toUpperCase())}</button>`);
          });
          _push2(`<!--]--></div></nav></div>`);
        } else {
          _push2(`<!---->`);
        }
      }, "body", false, _parent);
      _push(`</header>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppHeader.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_0 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-741d7eb3"]]);

export { __nuxt_component_0 as _, useTheme as u };
//# sourceMappingURL=AppHeader-DjqBfgB9.mjs.map
