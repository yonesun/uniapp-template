"use strict";
const common_vendor = require("../../../../common/vendor.js");
if (!Math) {
  uIcon();
}
const uIcon = () => "../u-icon/u-icon.js";
const __default__ = {
  name: "u-navbar",
  options: {
    addGlobalClass: true,
    virtualHost: true,
    styleIsolation: "shared"
  }
};
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  ...__default__,
  props: common_vendor.NavbarProps,
  setup(__props) {
    const props = __props;
    const systemInfo = common_vendor.index.getSystemInfoSync();
    let menuButtonInfo = {};
    menuButtonInfo = common_vendor.index.getMenuButtonBoundingClientRect();
    const statusBarHeight = common_vendor.ref(0);
    const windowInfo = common_vendor.index.getWindowInfo();
    statusBarHeight.value = windowInfo.statusBarHeight || 0;
    const navbarHeight = common_vendor.computed(() => {
      let height = systemInfo.platform == "ios" ? 44 : 48;
      return props.height ? props.height : height;
    });
    const navbarPlaceholderHeight = common_vendor.computed(() => {
      return Number(navbarHeight.value) + Number(statusBarHeight.value);
    });
    const navbarInnerStyle = common_vendor.computed(() => {
      let style = {};
      style.height = String(navbarHeight.value) + "px";
      let rightButtonWidth = systemInfo.windowWidth - menuButtonInfo.left;
      style.marginRight = rightButtonWidth + "px";
      return style;
    });
    const navbarStyle = common_vendor.computed(() => {
      let style = {};
      style.zIndex = props.zIndex ? props.zIndex : common_vendor.$u.zIndex.navbar;
      Object.assign(style, props.background);
      return style;
    });
    const titleStyle = common_vendor.computed(() => {
      let style = {};
      let rightButtonWidth = systemInfo.windowWidth - menuButtonInfo.left;
      style.left = (systemInfo.windowWidth - common_vendor.index.upx2px(Number(props.titleWidth))) / 2 + "px";
      style.right = rightButtonWidth - (systemInfo.windowWidth - common_vendor.index.upx2px(Number(props.titleWidth))) / 2 + rightButtonWidth + "px";
      style.width = common_vendor.index.upx2px(Number(props.titleWidth)) + "px";
      return style;
    });
    function goBack() {
      if (typeof props.customBack === "function") {
        props.customBack();
      } else {
        common_vendor.index.navigateBack();
      }
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: statusBarHeight.value + "px",
        b: props.isBack
      }, props.isBack ? common_vendor.e({
        c: common_vendor.p({
          name: props.backIconName,
          color: props.backIconColor,
          size: props.backIconSize
        }),
        d: props.backText
      }, props.backText ? {
        e: common_vendor.t(props.backText),
        f: common_vendor.s(props.backTextStyle)
      } : {}, {
        g: common_vendor.o(goBack)
      }) : {}, {
        h: props.title
      }, props.title ? {
        i: common_vendor.t(props.title),
        j: props.titleColor,
        k: props.titleSize + "rpx",
        l: props.titleBold ? "bold" : "normal",
        m: common_vendor.s(titleStyle.value)
      } : {}, {
        n: common_vendor.s(navbarInnerStyle.value),
        o: common_vendor.s(navbarStyle.value),
        p: props.isFixed ? 1 : "",
        q: props.borderBottom ? 1 : "",
        r: props.isFixed && !props.immersive
      }, props.isFixed && !props.immersive ? {
        s: `${Number(navbarPlaceholderHeight.value)}px`
      } : {});
    };
  }
});
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-5731e8cb"]]);
wx.createComponent(Component);
