"use strict";
const common_vendor = require("./common/vendor.js");
const __unplugin_components_1 = () => "./node-modules/uview-pro/components/u-config-provider/u-config-provider.js";
const __unplugin_components_0 = () => "./node-modules/uview-pro/components/u-toast/u-toast.js";
if (!Array) {
  const _component_u_toast = __unplugin_components_0;
  const _component_u_config_provider = __unplugin_components_1;
  (_component_u_toast + _component_u_config_provider)();
}
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "App.root",
  setup(__props) {
    const { darkMode, currentTheme } = common_vendor.useTheme();
    const { currentLocale, locales } = common_vendor.useLocale();
    common_vendor.onLoad(() => {
      var _a, _b;
      console.log("App.root.vue onLoad");
      console.log("darkMode->", darkMode.value);
      console.log("theme->", (_a = currentTheme.value) == null ? void 0 : _a.name);
      console.log("locale->", (_b = currentLocale.value) == null ? void 0 : _b.name);
      console.log("locales->", locales.value);
    });
    common_vendor.onMounted(() => {
      console.log("App.root.vue onMounted");
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.p({
          global: true
        })
      };
    };
  }
});
wx.createComponent(_sfc_main);
