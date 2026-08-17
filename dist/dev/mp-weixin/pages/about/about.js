"use strict";
const common_vendor = require("../../common/vendor.js");
const __unplugin_components_1 = () => "../../components/app-page/app-page.js";
const __unplugin_components_0 = () => "../../node-modules/uview-pro/components/u-toast/u-toast.js";
if (!Array) {
  const _component_u_toast = __unplugin_components_0;
  const _easycom_app_page2 = __unplugin_components_1;
  const _component_global_root_view = common_vendor.resolveComponent("global-root-view");
  (_component_u_toast + _easycom_app_page2 + _component_global_root_view)();
}
const _easycom_app_page = () => "../../components/app-page/app-page.js";
if (!Math) {
  _easycom_app_page();
}
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "about",
  setup(__props) {
    const { t } = common_vendor.useLocale();
    const uToastRef = common_vendor.ref();
    return (_ctx, _cache) => {
      return {
        a: common_vendor.sr(uToastRef, "b5177f87-2,b5177f87-1", {
          "k": "uToastRef"
        }),
        b: common_vendor.p({
          ["nav-title"]: common_vendor.unref(t)("about.title"),
          ["show-tabbar"]: true
        })
      };
    };
  }
});
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-b5177f87"]]);
wx.createPage(MiniProgramPage);
