"use strict";
const common_vendor = require("../../../../common/vendor.js");
const __default__ = {
  name: "u-badge",
  options: {
    addGlobalClass: true,
    virtualHost: true,
    styleIsolation: "shared"
  }
};
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  ...__default__,
  props: common_vendor.BadgeProps,
  setup(__props) {
    const props = __props;
    const boxStyle = common_vendor.computed(() => {
      let style = {};
      if (props.isCenter) {
        style.top = 0;
        style.right = 0;
        style.transform = "translateY(-50%) translateX(50%)";
      } else {
        style.top = props.offset[0] + "rpx";
        style.right = props.offset[1] + "rpx";
        style.transform = "translateY(0) translateX(0)";
      }
      if (props.size === "mini") {
        style.transform = style.transform + " scale(0.8)";
      }
      return style;
    });
    const showText = common_vendor.computed(() => {
      if (props.isDot)
        return "";
      else {
        if (Number(props.count) > props.overflowCount)
          return `${props.overflowCount}+`;
        else
          return props.count;
      }
    });
    const show = common_vendor.computed(() => {
      if (Number(props.count) === 0 && props.showZero === false)
        return false;
      else
        return true;
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: show.value
      }, show.value ? {
        b: common_vendor.t(showText.value),
        c: common_vendor.n(_ctx.isDot ? "u-badge-dot" : ""),
        d: common_vendor.n(_ctx.size === "mini" ? "u-badge-mini" : ""),
        e: common_vendor.n(_ctx.type ? "u-badge--bg--" + _ctx.type : ""),
        f: common_vendor.n(_ctx.customClass),
        g: common_vendor.s(common_vendor.unref(common_vendor.$u).toStyle({
          top: _ctx.offset[0] + "rpx",
          right: _ctx.offset[1] + "rpx",
          fontSize: _ctx.fontSize + "rpx",
          position: _ctx.absolute ? "absolute" : "static",
          color: _ctx.color,
          backgroundColor: _ctx.bgColor
        }, boxStyle.value, _ctx.customStyle))
      } : {});
    };
  }
});
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-8337ffeb"]]);
wx.createComponent(Component);
