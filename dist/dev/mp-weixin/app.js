"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
const common_uviewPro_theme = require("./common/uview-pro.theme.js");
const locale_index = require("./locale/index.js");
const stores_index = require("./stores/index.js");
const common_http_interceptor = require("./common/http.interceptor.js");
if (!Math) {
  "./pages/home/home.js";
  "./pages/about/about.js";
}
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "App",
  setup(__props) {
    common_vendor.onLaunch(() => {
    });
    return () => {
    };
  }
});
const GlobalRootView = () => "./App.root.js";
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  app.use(common_vendor.uViewPro, {
    theme: {
      themes: common_uviewPro_theme.themes,
      defaultTheme: "green",
      defaultDarkMode: "light"
    },
    locale: {
      locales: [locale_index.zhCN, locale_index.enUS],
      defaultLocale: "zh-CN"
    }
  });
  app.use(common_vendor.httpPlugin, {
    requestConfig: common_http_interceptor.httpRequestConfig,
    interceptor: common_http_interceptor.httpInterceptor
  });
  app.use(stores_index.pinia);
  app.component("global-root-view", GlobalRootView);
  return {
    app,
    Pinia: common_vendor.Pinia
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
