import { _ as __nuxt_component_0 } from './AppHeader-DjqBfgB9.mjs';
import { mergeProps, ref, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrRenderList, ssrRenderStyle } from 'vue/server-renderer';
import { _ as _export_sfc } from './server.mjs';
import './nuxt-link-BejN3ivu.mjs';
import './_virtual_public-CEu87jeG.mjs';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';

const _sfc_main$1 = {
  __name: "AppFooter",
  __ssrInlineRender: true,
  setup(__props) {
    const year = (/* @__PURE__ */ new Date()).getFullYear();
    const sending = ref(false);
    const success = ref(false);
    const form = ref({
      name: "",
      phone: "",
      message: "",
      agree: false
    });
    const partners = ["\u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D", "\u041A\u0438\u0442\u0430\u0439", "\u0422\u0443\u0440\u0446\u0438\u044F", "\u0420\u043E\u0441\u0441\u0438\u044F", "\u042E\u0436\u043D\u0430\u044F \u041A\u043E\u0440\u0435\u044F", "\u0418\u043D\u0434\u0438\u044F", "\u0418\u0440\u0430\u043D", "\u0415\u0432\u0440\u043E\u043F\u0430"];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<footer${ssrRenderAttrs(mergeProps({
        id: "contacts",
        class: "footer"
      }, _attrs))} data-v-eb952b0f><div class="container" data-v-eb952b0f><div class="footer-contact" data-v-eb952b0f><div class="contact-bg" data-v-eb952b0f><div class="contact-grid" data-v-eb952b0f><div class="contact-left" data-v-eb952b0f><h2 class="contact-title" data-v-eb952b0f>${ssrInterpolate(_ctx.$t("contacts.cta_title"))}</h2></div><div class="contact-right" data-v-eb952b0f><form class="contact-form" data-v-eb952b0f><input${ssrRenderAttr("value", unref(form).name)} type="text" class="form-input"${ssrRenderAttr("placeholder", _ctx.$t("contacts.name"))} required data-v-eb952b0f><input${ssrRenderAttr("value", unref(form).phone)} type="tel" class="form-input"${ssrRenderAttr("placeholder", _ctx.$t("contacts.phone"))} required data-v-eb952b0f><textarea class="form-textarea"${ssrRenderAttr("placeholder", _ctx.$t("contacts.comment"))} rows="3" data-v-eb952b0f>${ssrInterpolate(unref(form).message)}</textarea><div class="form-footer" data-v-eb952b0f><label class="checkbox-label" data-v-eb952b0f><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(unref(form).agree) ? ssrLooseContain(unref(form).agree, null) : unref(form).agree) ? " checked" : ""} required data-v-eb952b0f><span data-v-eb952b0f>${ssrInterpolate(_ctx.$t("contacts.agree"))}</span></label><button type="submit" class="btn btn-dark"${ssrIncludeBooleanAttr(unref(sending)) ? " disabled" : ""} data-v-eb952b0f>${ssrInterpolate(unref(sending) ? _ctx.$t("contacts.sending") : _ctx.$t("contacts.submit"))}</button></div>`);
      if (unref(success)) {
        _push(`<p class="form-success" data-v-eb952b0f>${ssrInterpolate(_ctx.$t("contacts.success"))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</form></div></div></div></div><div class="partners-section" data-v-eb952b0f><h3 class="partners-title" data-v-eb952b0f>${ssrInterpolate(_ctx.$t("footer.partners_title"))}</h3><div class="partners-row" data-v-eb952b0f><!--[-->`);
      ssrRenderList(partners, (p) => {
        _push(`<div class="partner-item" data-v-eb952b0f><span data-v-eb952b0f>${ssrInterpolate(p)}</span></div>`);
      });
      _push(`<!--]--></div></div><div class="footer-info" data-v-eb952b0f><div class="footer-map" data-v-eb952b0f><iframe src="https://yandex.ru/map-widget/v1/?um=constructor%3A44c5e13e5f8e6a0c7e2e3e0f5c5b5a5e&amp;source=constructor" width="100%" height="240" frameborder="0" style="${ssrRenderStyle({ "border-radius": "var(--radius-lg)", "border": "1px solid var(--border-card)" })}" data-v-eb952b0f></iframe></div><div class="footer-details" data-v-eb952b0f><div class="footer-social" data-v-eb952b0f><p data-v-eb952b0f>${ssrInterpolate(_ctx.$t("footer.social"))}</p><div class="social-icons" data-v-eb952b0f><a href="#" aria-label="VK" data-v-eb952b0f><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" data-v-eb952b0f><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" data-v-eb952b0f></path></svg></a><a href="#" aria-label="Telegram" data-v-eb952b0f><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" data-v-eb952b0f><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" data-v-eb952b0f></path></svg></a></div></div><div class="footer-contacts-row" data-v-eb952b0f><a href="tel:+998787071020" class="footer-phone" data-v-eb952b0f>${ssrInterpolate(_ctx.$t("contacts.phone_val"))}</a><a href="tel:+998908878770" class="footer-phone" data-v-eb952b0f>${ssrInterpolate(_ctx.$t("contacts.phone_val2"))}</a><p class="footer-address" data-v-eb952b0f>${ssrInterpolate(_ctx.$t("contacts.address_val"))}</p><a href="mailto:info@gsk1.com" class="footer-email" data-v-eb952b0f>${ssrInterpolate(_ctx.$t("contacts.email_val"))}</a><a href="https://t.me/gsk1_uzb" class="footer-telegram" data-v-eb952b0f>Telegram: ${ssrInterpolate(_ctx.$t("contacts.telegram"))}</a></div></div></div><div class="footer-bottom" data-v-eb952b0f><nav class="footer-nav" data-v-eb952b0f><a href="#about" data-v-eb952b0f>${ssrInterpolate(_ctx.$t("nav.about"))}</a><a href="#services" data-v-eb952b0f>${ssrInterpolate(_ctx.$t("nav.services"))}</a><a href="#portfolio" data-v-eb952b0f>${ssrInterpolate(_ctx.$t("nav.portfolio"))}</a><a href="#contacts" data-v-eb952b0f>${ssrInterpolate(_ctx.$t("nav.contacts"))}</a></nav><p class="footer-copy" data-v-eb952b0f>\xA9 ${ssrInterpolate(unref(year))} GSK-1. ${ssrInterpolate(_ctx.$t("footer.rights"))}</p></div></div></footer>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppFooter.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-eb952b0f"]]);
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_AppHeader = __nuxt_component_0;
  const _component_AppFooter = __nuxt_component_1;
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "app-layout" }, _attrs))} data-v-e8ed6055>`);
  _push(ssrRenderComponent(_component_AppHeader, null, null, _parent));
  _push(`<main data-v-e8ed6055>`);
  ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
  _push(`</main>`);
  _push(ssrRenderComponent(_component_AppFooter, null, null, _parent));
  _push(`</div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _default = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender], ["__scopeId", "data-v-e8ed6055"]]);

export { _default as default };
//# sourceMappingURL=default-_kIwp5Sr.mjs.map
