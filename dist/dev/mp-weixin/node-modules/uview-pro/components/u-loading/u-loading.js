"use strict";
const common_vendor = require("../../../../common/vendor.js");
const __default__ = {
  name: "u-loading",
  options: {
    addGlobalClass: true,
    virtualHost: true,
    styleIsolation: "shared"
  }
};
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  ...__default__,
  props: common_vendor.LoadingProps,
  setup(__props) {
    const props = __props;
    const cricleStyle = common_vendor.computed(() => {
      let style = {};
      style.width = props.size + "rpx";
      style.height = props.size + "rpx";
      if (props.mode === "circle") {
        style.borderColor = `var(--u-divider-color) var(--u-divider-color) var(--u-divider-color) ${props.color ? props.color : "var(--u-light-color)"}`;
      }
      return style;
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: _ctx.show
      }, _ctx.show ? {
        b: common_vendor.n(_ctx.mode === "circle" ? "u-loading-circle" : "u-loading-flower"),
        c: common_vendor.n(_ctx.customClass),
        d: common_vendor.s(common_vendor.unref(common_vendor.$u).toStyle(cricleStyle.value, _ctx.customStyle))
      } : {});
    };
  }
});
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-9666de9c"]]);
wx.createComponent(Component);
