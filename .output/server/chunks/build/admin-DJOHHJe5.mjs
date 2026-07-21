import { ref, reactive, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderClass, ssrRenderList, ssrRenderStyle, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import { _ as _imports_0 } from './_virtual_public-CEu87jeG.mjs';
import { _ as _export_sfc } from './server.mjs';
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

const _sfc_main = {
  __name: "admin",
  __ssrInlineRender: true,
  setup(__props) {
    const password = ref("");
    const authenticated = ref(false);
    const loginError = ref(false);
    const activeTab = ref("applications");
    const showAddForm = ref(false);
    const applications = ref([]);
    const portfolioProjects = ref([]);
    const newProject = reactive({
      title: "",
      description: "",
      category: "residential",
      image: "",
      year: (/* @__PURE__ */ new Date()).getFullYear().toString()
    });
    const newAppsCount = computed(
      () => applications.value.filter((a) => a.status === "new").length
    );
    const formatDate = (date) => {
      return new Date(date).toLocaleDateString("ru-RU", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "admin-page" }, _attrs))} data-v-7ffbb2ab>`);
      if (!unref(authenticated)) {
        _push(`<div class="admin-login" data-v-7ffbb2ab><div class="login-card" data-v-7ffbb2ab><img${ssrRenderAttr("src", _imports_0)} alt="GSK1" class="login-logo" data-v-7ffbb2ab><h1 class="login-title" data-v-7ffbb2ab>${ssrInterpolate(_ctx.$t("admin.title"))}</h1><div class="form-group" data-v-7ffbb2ab><label class="form-label" data-v-7ffbb2ab>${ssrInterpolate(_ctx.$t("admin.password"))}</label><input${ssrRenderAttr("value", unref(password))} type="password" class="form-input" data-v-7ffbb2ab></div><button class="btn btn-primary btn-full"${ssrIncludeBooleanAttr(!unref(password)) ? " disabled" : ""} data-v-7ffbb2ab>${ssrInterpolate(_ctx.$t("admin.login"))}</button>`);
        if (unref(loginError)) {
          _push(`<p class="login-error" data-v-7ffbb2ab>\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0430\u0440\u043E\u043B\u044C</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<div class="admin-dashboard" data-v-7ffbb2ab><div class="admin-header" data-v-7ffbb2ab><div class="container admin-header-inner" data-v-7ffbb2ab><div class="admin-header-left" data-v-7ffbb2ab><img${ssrRenderAttr("src", _imports_0)} alt="GSK1" class="admin-logo" data-v-7ffbb2ab><h1 class="admin-title" data-v-7ffbb2ab>${ssrInterpolate(_ctx.$t("admin.title"))}</h1></div><button class="btn btn-outline btn-sm" data-v-7ffbb2ab>${ssrInterpolate(_ctx.$t("admin.logout"))}</button></div></div><div class="container admin-content" data-v-7ffbb2ab><div class="admin-tabs" data-v-7ffbb2ab><button class="${ssrRenderClass([{ active: unref(activeTab) === "applications" }, "tab-btn"])}" data-v-7ffbb2ab>${ssrInterpolate(_ctx.$t("admin.applications"))} `);
        if (unref(newAppsCount) > 0) {
          _push(`<span class="tab-badge" data-v-7ffbb2ab>${ssrInterpolate(unref(newAppsCount))}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</button><button class="${ssrRenderClass([{ active: unref(activeTab) === "portfolio" }, "tab-btn"])}" data-v-7ffbb2ab>${ssrInterpolate(_ctx.$t("admin.portfolio_mgmt"))}</button></div>`);
        if (unref(activeTab) === "applications") {
          _push(`<div class="tab-content" data-v-7ffbb2ab>`);
          if (unref(applications).length === 0) {
            _push(`<div class="empty-admin" data-v-7ffbb2ab><p data-v-7ffbb2ab>${ssrInterpolate(_ctx.$t("admin.no_apps"))}</p></div>`);
          } else {
            _push(`<div class="apps-list" data-v-7ffbb2ab><!--[-->`);
            ssrRenderList(unref(applications), (app) => {
              _push(`<div class="${ssrRenderClass([{ unread: app.status === "new" }, "app-card"])}" data-v-7ffbb2ab><div class="app-header" data-v-7ffbb2ab><div data-v-7ffbb2ab><h3 class="app-name" data-v-7ffbb2ab>${ssrInterpolate(app.name)}</h3><span class="app-date" data-v-7ffbb2ab>${ssrInterpolate(formatDate(app.date))}</span></div><div class="app-actions" data-v-7ffbb2ab><span class="${ssrRenderClass([app.status, "app-status"])}" data-v-7ffbb2ab>${ssrInterpolate(app.status === "new" ? _ctx.$t("admin.new") : _ctx.$t("admin.read"))}</span>`);
              if (app.status === "new") {
                _push(`<button class="btn btn-sm btn-outline" data-v-7ffbb2ab>${ssrInterpolate(_ctx.$t("admin.mark_read"))}</button>`);
              } else {
                _push(`<!---->`);
              }
              _push(`</div></div><div class="app-details" data-v-7ffbb2ab><p data-v-7ffbb2ab><strong data-v-7ffbb2ab>Email:</strong> ${ssrInterpolate(app.email)}</p>`);
              if (app.phone) {
                _push(`<p data-v-7ffbb2ab><strong data-v-7ffbb2ab>${ssrInterpolate(_ctx.$t("contacts.phone"))}:</strong> ${ssrInterpolate(app.phone)}</p>`);
              } else {
                _push(`<!---->`);
              }
              _push(`<p class="app-message" data-v-7ffbb2ab>${ssrInterpolate(app.message)}</p></div></div>`);
            });
            _push(`<!--]--></div>`);
          }
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(activeTab) === "portfolio") {
          _push(`<div class="tab-content" data-v-7ffbb2ab><div class="portfolio-admin-header" data-v-7ffbb2ab><button class="btn btn-primary btn-sm" data-v-7ffbb2ab> + ${ssrInterpolate(_ctx.$t("admin.add_project"))}</button></div>`);
          if (unref(showAddForm)) {
            _push(`<div class="add-form card" style="${ssrRenderStyle({ "padding": "24px", "margin-bottom": "24px" })}" data-v-7ffbb2ab><div class="form-group" data-v-7ffbb2ab><label class="form-label" data-v-7ffbb2ab>${ssrInterpolate(_ctx.$t("admin.project_title"))}</label><input${ssrRenderAttr("value", unref(newProject).title)} type="text" class="form-input" data-v-7ffbb2ab></div><div class="form-group" data-v-7ffbb2ab><label class="form-label" data-v-7ffbb2ab>${ssrInterpolate(_ctx.$t("admin.project_desc"))}</label><textarea class="form-textarea" rows="3" data-v-7ffbb2ab>${ssrInterpolate(unref(newProject).description)}</textarea></div><div class="form-row-admin" data-v-7ffbb2ab><div class="form-group" data-v-7ffbb2ab><label class="form-label" data-v-7ffbb2ab>${ssrInterpolate(_ctx.$t("admin.project_category"))}</label><select class="form-select" data-v-7ffbb2ab><option value="residential" data-v-7ffbb2ab${ssrIncludeBooleanAttr(Array.isArray(unref(newProject).category) ? ssrLooseContain(unref(newProject).category, "residential") : ssrLooseEqual(unref(newProject).category, "residential")) ? " selected" : ""}>Residential</option><option value="commercial" data-v-7ffbb2ab${ssrIncludeBooleanAttr(Array.isArray(unref(newProject).category) ? ssrLooseContain(unref(newProject).category, "commercial") : ssrLooseEqual(unref(newProject).category, "commercial")) ? " selected" : ""}>Commercial</option><option value="industrial" data-v-7ffbb2ab${ssrIncludeBooleanAttr(Array.isArray(unref(newProject).category) ? ssrLooseContain(unref(newProject).category, "industrial") : ssrLooseEqual(unref(newProject).category, "industrial")) ? " selected" : ""}>Industrial</option></select></div><div class="form-group" data-v-7ffbb2ab><label class="form-label" data-v-7ffbb2ab>${ssrInterpolate(_ctx.$t("admin.project_year"))}</label><input${ssrRenderAttr("value", unref(newProject).year)} type="text" class="form-input" data-v-7ffbb2ab></div></div><div class="form-group" data-v-7ffbb2ab><label class="form-label" data-v-7ffbb2ab>${ssrInterpolate(_ctx.$t("admin.project_image"))}</label><input${ssrRenderAttr("value", unref(newProject).image)} type="url" class="form-input" placeholder="https://..." data-v-7ffbb2ab></div><div class="form-actions" data-v-7ffbb2ab><button class="btn btn-primary btn-sm" data-v-7ffbb2ab>${ssrInterpolate(_ctx.$t("admin.save"))}</button><button class="btn btn-outline btn-sm" data-v-7ffbb2ab>\u041E\u0442\u043C\u0435\u043D\u0430</button></div></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="portfolio-admin-list" data-v-7ffbb2ab><!--[-->`);
          ssrRenderList(unref(portfolioProjects), (p) => {
            _push(`<div class="portfolio-admin-item" data-v-7ffbb2ab><div class="pai-info" data-v-7ffbb2ab>`);
            if (p.image) {
              _push(`<img${ssrRenderAttr("src", p.image)} class="pai-thumb" data-v-7ffbb2ab>`);
            } else {
              _push(`<!---->`);
            }
            _push(`<div data-v-7ffbb2ab><h4 class="pai-title" data-v-7ffbb2ab>${ssrInterpolate(p.title)}</h4><p class="pai-meta" data-v-7ffbb2ab>${ssrInterpolate(p.category)} \xB7 ${ssrInterpolate(p.year)}</p></div></div><button class="btn btn-sm" style="${ssrRenderStyle({ "color": "var(--danger)" })}" data-v-7ffbb2ab>${ssrInterpolate(_ctx.$t("admin.delete"))}</button></div>`);
          });
          _push(`<!--]--></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const admin = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7ffbb2ab"]]);

export { admin as default };
//# sourceMappingURL=admin-DJOHHJe5.mjs.map
