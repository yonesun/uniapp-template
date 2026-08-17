"use strict";
const common_vendor = require("../../common/vendor.js");
require("../../stores/index.js");
const stores_tabbar = require("../../stores/tabbar.js");
const __unplugin_components_0 = () => "../../node-modules/uview-pro/components/u-tabbar/u-tabbar.js";
if (!Array) {
  const _component_u_tabbar = __unplugin_components_0;
  _component_u_tabbar();
}
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  ...{
    options: {
      addGlobalClass: true,
      virtualHost: true,
      styleIsolation: "shared"
    }
  },
  __name: "app-tabbar",
  setup(__props) {
    const { tabbarList } = stores_tabbar.useTabbarStore();
    const current = common_vendor.ref(0);
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(($event) => current.value = $event),
        b: common_vendor.p({
          list: common_vendor.unref(tabbarList),
          ["active-color"]: common_vendor.unref(common_vendor.$u).color.primary,
          modelValue: current.value
        })
      };
    };
  }
});
wx.createComponent(_sfc_main);
