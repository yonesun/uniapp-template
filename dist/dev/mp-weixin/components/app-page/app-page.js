"use strict";
const common_vendor = require("../../common/vendor.js");
const __unplugin_components_2 = () => "../app-tabbar/app-tabbar.js";
const __unplugin_components_1 = () => "../../node-modules/uview-pro/components/u-transition/u-transition.js";
const __unplugin_components_0 = () => "../../node-modules/uview-pro/components/u-navbar/u-navbar.js";
if (!Array) {
  const _component_u_navbar = __unplugin_components_0;
  const _component_u_transition = __unplugin_components_1;
  const _easycom_app_tabbar2 = __unplugin_components_2;
  (_component_u_navbar + _component_u_transition + _easycom_app_tabbar2)();
}
const _easycom_app_tabbar = () => "../app-tabbar/app-tabbar.js";
if (!Math) {
  _easycom_app_tabbar();
}
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "app-page",
  props: {
    navTitle: {
      type: String,
      default: "uView Pro"
    },
    showNavBack: {
      type: Boolean,
      default: true
    },
    hideNav: {
      type: Boolean,
      default: false
    },
    showTabbar: {
      type: Boolean,
      default: false
    },
    customStyle: {
      type: [String, Object],
      default: ""
    },
    customClass: {
      type: [String, Object],
      default: ""
    }
  },
  setup(__props) {
    const background = common_vendor.reactive({
      backgroundColor: "var(--u-type-primary)",
      // 渐变色
      backgroundImage: "linear-gradient(90deg, var(--u-type-primary-dark), var(--u-type-primary-disabled))"
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: !__props.hideNav
      }, !__props.hideNav ? {
        b: common_vendor.p({
          ["is-back"]: __props.showNavBack && !__props.showTabbar,
          title: __props.navTitle,
          background,
          ["is-fixed"]: true,
          immersive: false,
          ["back-icon-name"]: "arrow-leftward",
          ["title-width"]: "350",
          ["title-color"]: "#ffffff",
          ["back-icon-color"]: "#ffffff"
        })
      } : {}, {
        c: common_vendor.p({
          name: "slide-left",
          appear: true
        }),
        d: __props.showTabbar
      }, __props.showTabbar ? {} : {}, {
        e: __props.showTabbar ? 1 : "",
        f: common_vendor.s(common_vendor.unref(common_vendor.$u).toStyle(__props.customStyle))
      });
    };
  }
});
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-28e45e62"]]);
wx.createComponent(Component);
