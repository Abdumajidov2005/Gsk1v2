import { u as useTheme, _ as __nuxt_component_0 } from './AppHeader-DjqBfgB9.mjs';
import { ref, mergeProps, computed, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderTeleport, ssrRenderAttr, ssrRenderComponent, ssrRenderStyle, ssrInterpolate, ssrRenderClass, ssrRenderList } from 'vue/server-renderer';
import { _ as _export_sfc, u as useI18n } from './server.mjs';
import { p as publicAssetsURL } from '../routes/renderer.mjs';
import { _ as _imports_0$2 } from './_virtual_public-CEu87jeG.mjs';
import './nuxt-link-BejN3ivu.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'vue-router';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';

const _sfc_main$9 = {
  __name: "HomeHero",
  __ssrInlineRender: true,
  props: {
    isIntro: { type: Boolean, default: true }
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const t2 = (key, fallback) => {
      const val = t(key);
      return val === key ? fallback : val;
    };
    const mouseX = ref(0);
    const mouseY = ref(0);
    const parallaxStyle = computed(() => {
      const rotateX = -mouseY.value * 20;
      const rotateY = mouseX.value * 20;
      return {
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(30px)`,
        transition: props.isIntro ? "none" : "transform 0.35s cubic-bezier(0.25, 1, 0.5, 1)"
      };
    });
    const shape1Style = computed(() => ({
      transform: `translate3d(${mouseX.value * -45}px, ${mouseY.value * -45}px, 0)`
    }));
    const shape2Style = computed(() => ({
      transform: `translate3d(${mouseX.value * 30}px, ${mouseY.value * 30}px, 0) rotate(45deg)`
    }));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "hero" }, _attrs))} data-v-50cb6d63><div class="hero-video-wrapper" data-v-50cb6d63><video autoplay loop muted playsinline class="hero-video hero-video-scale" data-v-50cb6d63><source src="https://assets.mixkit.co/videos/preview/mixkit-logistics-warehouse-with-workers-and-a-forklift-4832-large.mp4" type="video/mp4" data-v-50cb6d63></video><div class="hero-overlay-dark" data-v-50cb6d63></div></div><div class="container hero-content" style="${ssrRenderStyle(parallaxStyle.value)}" data-v-50cb6d63><div class="hero-badge" data-v-50cb6d63>${ssrInterpolate(t2("hero.badge", "\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441\u043D\u044B\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u044F \xAB\u043F\u043E\u0434 \u043A\u043B\u044E\u0447\xBB"))}</div><h1 class="hero-title" data-v-50cb6d63>${ssrInterpolate(_ctx.$t("hero.title"))}</h1><p class="hero-subtitle" data-v-50cb6d63>${ssrInterpolate(_ctx.$t("hero.subtitle"))}</p><div class="hero-actions" data-v-50cb6d63><a href="#portfolio" class="btn-primary" data-v-50cb6d63>${ssrInterpolate(t2("hero.cta", "\u041D\u0430\u0448\u0430 \u043F\u0440\u043E\u0434\u0443\u043A\u0446\u0438\u044F"))}</a></div></div><div class="hero-shape-wrap wrap-1" data-v-50cb6d63><div class="hero-shape shape-1" style="${ssrRenderStyle(shape1Style.value)}" data-v-50cb6d63></div></div><div class="hero-shape-wrap wrap-2" data-v-50cb6d63><div class="hero-shape shape-2" style="${ssrRenderStyle(shape2Style.value)}" data-v-50cb6d63></div></div><div class="${ssrRenderClass([{ show: !__props.isIntro }, "scroll-hint"])}" data-v-50cb6d63><span data-v-50cb6d63></span></div></section>`);
    };
  }
};
const _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/HomeHero.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["__scopeId", "data-v-50cb6d63"]]);
const _imports_0$1 = publicAssetsURL("/images/about.jfif");
const _sfc_main$8 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  _push(`<div${ssrRenderAttrs(_attrs)} data-v-a658d177><section id="about" class="section" data-v-a658d177><div class="container" data-v-a658d177><div class="about-grid" data-v-a658d177><div class="about-image reveal reveal-left" data-v-a658d177><img${ssrRenderAttr("src", _imports_0$1)} alt="GSK-1 Supply" data-v-a658d177></div><div class="about-text reveal reveal-right" data-v-a658d177><p class="about-desc" data-v-a658d177>${ssrInterpolate(_ctx.$t("about.desc"))}</p></div></div></div></section><section class="section section-mission" data-v-a658d177><div class="container" data-v-a658d177><div class="mission-grid" data-v-a658d177><div class="mission-left reveal" data-v-a658d177><h2 class="section-title" data-v-a658d177>${ssrInterpolate(_ctx.$t("about.mission_heading"))}</h2><p class="section-title-light" data-v-a658d177>${ssrInterpolate(_ctx.$t("about.mission_sub"))}</p></div><div class="mission-right reveal" style="${ssrRenderStyle({ "transition-delay": ".12s" })}" data-v-a658d177><p class="mission-text" data-v-a658d177>${ssrInterpolate(_ctx.$t("about.mission_text"))}</p></div></div></div></section></div>`);
}
const _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/HomeAbout.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
const __nuxt_component_2 = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["ssrRender", _sfc_ssrRender], ["__scopeId", "data-v-a658d177"]]);
const _imports_0 = publicAssetsURL("/images/stat_img.jfif");
const _sfc_main$7 = {
  __name: "HomeStats",
  __ssrInlineRender: true,
  setup(__props, { expose: __expose }) {
    const sectionEl = ref(null);
    const statCounts = ref([0, 0, 0, 0]);
    const stats = [
      { num: 450, suffix: "+", label: "stats.projects_label", sub: "stats.projects_sub" },
      { num: 120, suffix: "+", label: "stats.clients_label", sub: "stats.clients_sub" },
      { num: 17, suffix: "", label: "stats.experience_label", sub: "stats.experience_sub" },
      { num: 3, suffix: "", label: "stats.continents_label", sub: "stats.continents_sub" }
    ];
    const displayStat = (i) => `${statCounts.value[i]}${stats[i].suffix}`;
    __expose({ sectionEl });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "stats",
        class: "section section-stats",
        ref_key: "sectionEl",
        ref: sectionEl
      }, _attrs))} data-v-7d61c665><div class="container" data-v-7d61c665><div class="stats-grid" data-v-7d61c665><div class="stats-left" data-v-7d61c665><!--[-->`);
      ssrRenderList(stats, (s, i) => {
        _push(`<div class="stat-card reveal" style="${ssrRenderStyle({ transitionDelay: i * 0.1 + "s" })}" data-v-7d61c665><span class="stat-num" data-v-7d61c665>${ssrInterpolate(displayStat(i))}</span><div data-v-7d61c665><span class="stat-label" data-v-7d61c665>${ssrInterpolate(_ctx.$t(s.label))}</span><span class="stat-sub" data-v-7d61c665>${ssrInterpolate(_ctx.$t(s.sub))}</span></div></div>`);
      });
      _push(`<!--]--></div><div class="stats-right reveal reveal-right" data-v-7d61c665><img${ssrRenderAttr("src", _imports_0)} alt="GSK-1 Logistics" data-v-7d61c665></div></div></div></section>`);
    };
  }
};
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/HomeStats.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
const __nuxt_component_3 = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-7d61c665"]]);
const directorImg = "/images/director.jpg";
const _sfc_main$6 = {
  __name: "HomeDirector",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "section section-director director-pin-wrap" }, _attrs))} data-v-b01f43e0><div class="container" data-v-b01f43e0><div class="director-grid reveal director-pin-target" data-v-b01f43e0><div class="director-bg" data-v-b01f43e0><img${ssrRenderAttr("src", directorImg)} alt="\u0422\u0430\u043D\u0434\u0430\u043B\u0438\u0434\u0438\u0441 \u041F\u0430\u0432\u0435\u043B \u0414\u043C\u0438\u0442\u0440\u0438\u0435\u0432\u0438\u0447" data-v-b01f43e0></div><div class="director-text" data-v-b01f43e0><h2 class="director-heading" data-v-b01f43e0>${ssrInterpolate(_ctx.$t("director.title"))}</h2><blockquote class="director-quote" data-v-b01f43e0>${ssrInterpolate(_ctx.$t("director.quote"))}</blockquote><p class="director-name" data-v-b01f43e0>${ssrInterpolate(_ctx.$t("director.name"))}</p><p class="director-role" data-v-b01f43e0>${ssrInterpolate(_ctx.$t("director.role"))}</p></div></div></div></section>`);
    };
  }
};
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/HomeDirector.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const __nuxt_component_4 = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-b01f43e0"]]);
const _sfc_main$5 = {
  __name: "HomeServices",
  __ssrInlineRender: true,
  setup(__props) {
    const services = [
      {
        title: "services.s1_title",
        desc: "services.s1_desc",
        icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
      },
      {
        title: "services.s2_title",
        desc: "services.s2_desc",
        icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z"
      },
      {
        title: "services.s3_title",
        desc: "services.s3_desc",
        icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      },
      {
        title: "services.s4_title",
        desc: "services.s4_desc",
        icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
      },
      {
        title: "services.s5_title",
        desc: "services.s5_desc",
        icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
      },
      {
        title: "services.s6_title",
        desc: "services.s6_desc",
        icon: "M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "services",
        class: "section"
      }, _attrs))} data-v-fc6b1e92><div class="container" data-v-fc6b1e92><h2 class="section-title reveal" data-v-fc6b1e92>${ssrInterpolate(_ctx.$t("services.heading"))}</h2><p class="section-title-light reveal" data-v-fc6b1e92>${ssrInterpolate(_ctx.$t("services.sub"))}</p><div class="services-grid mt-6" data-v-fc6b1e92><!--[-->`);
      ssrRenderList(services, (s, i) => {
        _push(`<div class="service-card card reveal" style="${ssrRenderStyle({ transitionDelay: i * 0.08 + "s" })}" data-v-fc6b1e92><div class="service-icon" data-v-fc6b1e92><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-fc6b1e92><path${ssrRenderAttr("d", s.icon)} data-v-fc6b1e92></path></svg></div><h3 class="service-name" data-v-fc6b1e92>${ssrInterpolate(_ctx.$t(s.title))}</h3><p class="service-desc" data-v-fc6b1e92>${ssrInterpolate(_ctx.$t(s.desc))}</p></div>`);
      });
      _push(`<!--]--></div></div></section>`);
    };
  }
};
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/HomeServices.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const __nuxt_component_5 = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-fc6b1e92"]]);
const _sfc_main$4 = {
  __name: "HomeProducts",
  __ssrInlineRender: true,
  setup(__props) {
    const products = [
      { label: "products.p1", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
      { label: "products.p2", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z" },
      { label: "products.p3", icon: "M9.663 17h4.674M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" },
      { label: "products.p4", icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" },
      { label: "products.p5", icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" },
      { label: "products.p6", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
      { label: "products.p7", icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
      { label: "products.p8", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
      { label: "products.p9", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
      { label: "products.p10", icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" },
      { label: "products.p11", icon: "M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L4.929 4.929m0 14.142L19.07 4.929" },
      { label: "products.p12", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "portfolio",
        class: "section section-dark"
      }, _attrs))} data-v-1778d84e><div class="container" data-v-1778d84e><h2 class="section-title text-white reveal" data-v-1778d84e>${ssrInterpolate(_ctx.$t("products.title"))}</h2><p class="section-subtitle reveal" data-v-1778d84e>${ssrInterpolate(_ctx.$t("products.sub"))}</p><div class="products-grid mt-6" data-v-1778d84e><!--[-->`);
      ssrRenderList(products, (p, i) => {
        _push(`<div class="product-card reveal" style="${ssrRenderStyle({ transitionDelay: i * 0.05 + "s" })}" data-v-1778d84e><div class="product-icon" data-v-1778d84e><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-1778d84e><path${ssrRenderAttr("d", p.icon)} data-v-1778d84e></path></svg></div><span class="product-name" data-v-1778d84e>${ssrInterpolate(_ctx.$t(p.label))}</span></div>`);
      });
      _push(`<!--]--></div></div></section>`);
    };
  }
};
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/HomeProducts.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const __nuxt_component_6 = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-1778d84e"]]);
const _sfc_main$3 = {
  __name: "HomeIndustries",
  __ssrInlineRender: true,
  setup(__props) {
    const industries = [
      { label: "industries.i1", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" },
      { label: "industries.i2", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
      { label: "industries.i3", icon: "M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" },
      { label: "industries.i4", icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" },
      { label: "industries.i5", icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" },
      { label: "industries.i6", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
      { label: "industries.i7", icon: "M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0A1.75 1.75 0 003 15.546" },
      { label: "industries.i8", icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" },
      { label: "industries.i9", icon: "M13 10V3L4 14h7v7l9-11h-7z" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "section" }, _attrs))} data-v-43f954cc><div class="container" data-v-43f954cc><h2 class="section-title reveal" data-v-43f954cc>${ssrInterpolate(_ctx.$t("industries.title"))}</h2><div class="industries-grid mt-6" data-v-43f954cc><!--[-->`);
      ssrRenderList(industries, (ind, i) => {
        _push(`<div class="industry-card reveal" style="${ssrRenderStyle({ transitionDelay: i * 0.05 + "s" })}" data-v-43f954cc><div class="industry-icon" data-v-43f954cc><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-43f954cc><path${ssrRenderAttr("d", ind.icon)} data-v-43f954cc></path></svg></div><span class="industry-name" data-v-43f954cc>${ssrInterpolate(_ctx.$t(ind.label))}</span></div>`);
      });
      _push(`<!--]--></div></div></section>`);
    };
  }
};
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/HomeIndustries.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const __nuxt_component_7 = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-43f954cc"]]);
const _sfc_main$2 = {
  __name: "HomeHowWeWork",
  __ssrInlineRender: true,
  setup(__props) {
    const steps = [
      { title: "howWeWork.step1_title", desc: "howWeWork.step1_desc" },
      { title: "howWeWork.step2_title", desc: "howWeWork.step2_desc" },
      { title: "howWeWork.step3_title", desc: "howWeWork.step3_desc" },
      { title: "howWeWork.step4_title", desc: "howWeWork.step4_desc" },
      { title: "howWeWork.step5_title", desc: "howWeWork.step5_desc" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "section" }, _attrs))} data-v-b390d3f0><div class="container" data-v-b390d3f0><h2 class="section-title reveal" data-v-b390d3f0>${ssrInterpolate(_ctx.$t("howWeWork.title"))}</h2><p class="section-title-light reveal" data-v-b390d3f0>${ssrInterpolate(_ctx.$t("howWeWork.sub"))}</p><div class="steps-grid mt-6" data-v-b390d3f0><!--[-->`);
      ssrRenderList(steps, (step, i) => {
        _push(`<div class="step-card reveal" style="${ssrRenderStyle({ transitionDelay: i * 0.08 + "s" })}" data-v-b390d3f0><div class="step-number" data-v-b390d3f0>${ssrInterpolate(String(i + 1).padStart(2, "0"))}</div><h3 class="step-title" data-v-b390d3f0>${ssrInterpolate(_ctx.$t(step.title))}</h3><p class="step-desc" data-v-b390d3f0>${ssrInterpolate(_ctx.$t(step.desc))}</p></div>`);
      });
      _push(`<!--]--></div></div></section>`);
    };
  }
};
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/HomeHowWeWork.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_8 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-b390d3f0"]]);
const _sfc_main$1 = {
  __name: "HomeAdvantages",
  __ssrInlineRender: true,
  setup(__props) {
    const advantages = [
      {
        label: "advantages.a1",
        desc: "advantages.a1_desc",
        icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
      },
      {
        label: "advantages.a2",
        desc: "advantages.a2_desc",
        icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z"
      },
      {
        label: "advantages.a3",
        desc: "advantages.a3_desc",
        icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
      },
      {
        label: "advantages.a4",
        desc: "advantages.a4_desc",
        icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "advantages",
        class: "section"
      }, _attrs))} data-v-4ccd8191><div class="container" data-v-4ccd8191><h2 class="section-title reveal" data-v-4ccd8191>${ssrInterpolate(_ctx.$t("advantages.title"))}</h2><div class="advantages-grid mt-6" data-v-4ccd8191><!--[-->`);
      ssrRenderList(advantages, (a, i) => {
        _push(`<div class="advantage-card card reveal" style="${ssrRenderStyle({ transitionDelay: i * 0.06 + "s" })}" data-v-4ccd8191><div class="advantage-icon" data-v-4ccd8191><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-4ccd8191><path${ssrRenderAttr("d", a.icon)} data-v-4ccd8191></path></svg></div><h3 class="advantage-title" data-v-4ccd8191>${ssrInterpolate(_ctx.$t(a.label))}</h3><p class="advantage-desc" data-v-4ccd8191>${ssrInterpolate(_ctx.$t(a.desc))}</p></div>`);
      });
      _push(`<!--]--></div></div></section>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/HomeAdvantages.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_9 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-4ccd8191"]]);
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useTheme();
    const showIntroOverlay = ref(true);
    const isIntro = ref(true);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppHeader = __nuxt_component_0;
      const _component_HomeHero = __nuxt_component_1;
      const _component_HomeAbout = __nuxt_component_2;
      const _component_HomeStats = __nuxt_component_3;
      const _component_HomeDirector = __nuxt_component_4;
      const _component_HomeServices = __nuxt_component_5;
      const _component_HomeProducts = __nuxt_component_6;
      const _component_HomeIndustries = __nuxt_component_7;
      const _component_HomeHowWeWork = __nuxt_component_8;
      const _component_HomeAdvantages = __nuxt_component_9;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "home" }, _attrs))} data-v-76f5dc8e>`);
      ssrRenderTeleport(_push, (_push2) => {
        if (showIntroOverlay.value) {
          _push2(`<div class="intro-overlay" data-v-76f5dc8e><div class="intro-logo" data-v-76f5dc8e><img${ssrRenderAttr("src", _imports_0$2)} alt="GSK-1" class="intro-logo-img" data-v-76f5dc8e></div></div>`);
        } else {
          _push2(`<!---->`);
        }
      }, "body", false, _parent);
      _push(ssrRenderComponent(_component_AppHeader, null, null, _parent));
      _push(ssrRenderComponent(_component_HomeHero, { "is-intro": isIntro.value }, null, _parent));
      _push(ssrRenderComponent(_component_HomeAbout, null, null, _parent));
      _push(ssrRenderComponent(_component_HomeStats, null, null, _parent));
      _push(ssrRenderComponent(_component_HomeDirector, null, null, _parent));
      _push(ssrRenderComponent(_component_HomeServices, null, null, _parent));
      _push(ssrRenderComponent(_component_HomeProducts, null, null, _parent));
      _push(ssrRenderComponent(_component_HomeIndustries, null, null, _parent));
      _push(ssrRenderComponent(_component_HomeHowWeWork, null, null, _parent));
      _push(ssrRenderComponent(_component_HomeAdvantages, null, null, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-76f5dc8e"]]);

export { index as default };
//# sourceMappingURL=index-Cm2jPwsr.mjs.map
