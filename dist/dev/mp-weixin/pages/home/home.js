"use strict";
const common_vendor = require("../../common/vendor.js");
const __unplugin_components_0 = () => "../../components/app-page/app-page.js";
if (!Array) {
  const _easycom_app_page2 = __unplugin_components_0;
  const _component_global_root_view = common_vendor.resolveComponent("global-root-view");
  (_easycom_app_page2 + _component_global_root_view)();
}
const _easycom_app_page = () => "../../components/app-page/app-page.js";
if (!Math) {
  _easycom_app_page();
}
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "home",
  setup(__props) {
    const { t } = common_vendor.useLocale();
    return (_ctx, _cache) => {
      return {
        a: common_vendor.p({
          ["nav-title"]: common_vendor.unref(t)("common.home"),
          ["show-tabbar"]: true
        })
      };
    };
  }
});
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-0cd09a48"]]);
wx.createPage(MiniProgramPage);
