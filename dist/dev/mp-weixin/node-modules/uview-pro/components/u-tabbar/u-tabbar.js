"use strict";
const common_vendor = require("../../../../common/vendor.js");
if (!Math) {
  (uIcon + uBadge)();
}
const uBadge = () => "../u-badge/u-badge.js";
const uIcon = () => "../u-icon/u-icon.js";
const __default__ = {
  name: "u-tabbar",
  options: {
    addGlobalClass: true,
    virtualHost: true,
    styleIsolation: "shared"
  }
};
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  ...__default__,
  props: common_vendor.TabbarProps,
  emits: ["change", "update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const uZIndex = common_vendor.computed(() => (props == null ? void 0 : props.zIndex) ?? common_vendor.$u.zIndex.tabbar);
    const hasCustomWidth = common_vendor.computed(() => {
      var _a;
      return ((_a = props.list) == null ? void 0 : _a.some((item) => item.width !== void 0 && item.width !== null && item.width !== "")) || false;
    });
    const autoItemWidth = common_vendor.computed(() => {
      var _a;
      if (hasCustomWidth.value)
        return "auto";
      const count = ((_a = props.list) == null ? void 0 : _a.length) || 0;
      if (count === 0)
        return "auto";
      return `${100 / count}%`;
    });
    function getItemStyle(item) {
      const style = {};
      style.backgroundColor = props.bgColor;
      if (item.width !== void 0 && item.width !== null && item.width !== "") {
        style.flex = `0 0 ${common_vendor.$u.addUnit(item.width)}`;
        style.width = common_vendor.$u.addUnit(item.width);
      } else if (hasCustomWidth.value) {
        style.flex = "1 1 auto";
        style.width = "auto";
      } else {
        style.flex = `0 0 ${autoItemWidth.value}`;
        style.width = autoItemWidth.value;
      }
      return style;
    }
    const pageUrl = common_vendor.ref("");
    common_vendor.onMounted(() => {
      if (props.hideTabBar)
        common_vendor.index.hideTabBar();
      const pages = getCurrentPages();
      pageUrl.value = pages[pages.length - 1].route;
    });
    const elIconPath = common_vendor.computed(() => {
      return (index) => {
        var _a;
        const pagePath = (_a = props.list[index]) == null ? void 0 : _a.pagePath;
        if (pagePath) {
          if (pagePath === pageUrl.value || pagePath === "/" + pageUrl.value) {
            return props.list[index].selectedIconPath;
          } else {
            return props.list[index].iconPath;
          }
        } else {
          return index == props.modelValue ? props.list[index].selectedIconPath : props.list[index].iconPath;
        }
      };
    });
    const elColor = common_vendor.computed(() => {
      return (index) => {
        var _a;
        const pagePath = (_a = props.list[index]) == null ? void 0 : _a.pagePath;
        if (pagePath) {
          if (pagePath === pageUrl.value || pagePath === "/" + pageUrl.value)
            return props.activeColor;
          else
            return props.inactiveColor;
        } else {
          return index == props.modelValue ? props.activeColor : props.inactiveColor;
        }
      };
    });
    function getCustomPrefix(index) {
      var _a;
      const customIcon = (_a = props.list[index]) == null ? void 0 : _a.customIcon;
      if (customIcon === void 0 || customIcon === null || customIcon === "") {
        return "uicon";
      }
      if (typeof customIcon === "string") {
        return customIcon;
      }
      if (typeof customIcon === "boolean") {
        return customIcon ? "custom-icon" : "uicon";
      }
      return "uicon";
    }
    async function clickHandler(index) {
      if (props.beforeSwitch && typeof props.beforeSwitch === "function") {
        let beforeSwitchResult = props.beforeSwitch(index);
        if (typeof beforeSwitchResult === "object" && beforeSwitchResult !== null && typeof beforeSwitchResult.then === "function") {
          await beforeSwitchResult.then(() => {
            switchTab(index);
          }).catch(() => {
          });
        } else if (beforeSwitchResult === true) {
          switchTab(index);
        }
      } else {
        switchTab(index);
      }
    }
    function switchTab(index) {
      var _a;
      emit("change", index);
      if ((_a = props.list[index]) == null ? void 0 : _a.pagePath) {
        common_vendor.index.switchTab({ url: props.list[index].pagePath });
      } else {
        emit("update:modelValue", index);
      }
    }
    function getOffsetRight(count, isDot) {
      if (isDot) {
        return -20;
      } else if (count > 9) {
        return -40;
      } else {
        return -30;
      }
    }
    function getBadgeOffsetTop(count, isDot) {
      return -2;
    }
    function getIconSize(index) {
      const item = props.list[index] || {};
      if (props.midButton && item.midButton) {
        return props.midButtonSize;
      }
      if (item.iconSize !== void 0 && item.iconSize !== null && item.iconSize !== "") {
        return item.iconSize;
      }
      return props.iconSize;
    }
    function getTextSize(index) {
      const item = props.list[index] || {};
      if (item.textSize !== void 0 && item.textSize !== null && item.textSize !== "") {
        return item.textSize;
      }
      return props.textSize;
    }
    function containerStyle(index) {
      const style = {};
      const item = props.list[index] || {};
      if (item.gap !== void 0 && item.gap !== null && item.gap !== "") {
        style.gap = common_vendor.$u.addUnit(item.gap);
      } else {
        style.gap = common_vendor.$u.addUnit(props.gap);
      }
      if (props.midButton && item.midButton) {
        const iconSizeRaw = getIconSize(index);
        const numericSize = parseFloat(String(iconSizeRaw)) || parseFloat(String(props.midButtonSize)) || 100;
        style.paddingTop = common_vendor.$u.addUnit(numericSize / 2 + 8);
        style.boxSizing = "border-box";
      }
      return common_vendor.$u.toStyle(style);
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: props.show
      }, props.show ? {
        b: common_vendor.f(props.list, (item, index, i0) => {
          return common_vendor.e({
            a: item.iconPath || item.selectedIconPath
          }, item.iconPath || item.selectedIconPath ? common_vendor.e({
            b: props.midButton && item.midButton && props.borderTop
          }, props.midButton && item.midButton && props.borderTop ? {
            c: props.bgColor
          } : {}, {
            d: "bf3787de-0-" + i0,
            e: common_vendor.p({
              size: getIconSize(index),
              name: elIconPath.value(index),
              ["img-mode"]: "scaleToFill",
              color: elColor.value(index),
              ["custom-prefix"]: getCustomPrefix(index)
            }),
            f: item.count || item.isDot
          }, item.count || item.isDot ? {
            g: "bf3787de-1-" + i0,
            h: common_vendor.p({
              count: item.count,
              ["is-dot"]: item.isDot,
              offset: [getBadgeOffsetTop(item.count || 0, item.isDot || false), getOffsetRight(item.count || 0, item.isDot || false)]
            })
          } : {}, {
            i: common_vendor.n(props.midButton && item.midButton ? "u-tabbar__content__circle__icon" : "u-tabbar__content__item__icon")
          }) : {}, {
            j: item.text
          }, item.text ? {
            k: common_vendor.t(item.text),
            l: elColor.value(index),
            m: common_vendor.unref(common_vendor.$u).addUnit(getTextSize(index)),
            n: item.text && !(item.iconPath || item.selectedIconPath) ? 1 : ""
          } : {}, {
            o: props.midButton && item.midButton ? 1 : "",
            p: common_vendor.s(containerStyle(index)),
            q: index,
            r: props.midButton && item.midButton ? 1 : "",
            s: common_vendor.o(($event) => clickHandler(index), index),
            t: common_vendor.s(common_vendor.unref(common_vendor.$u).toStyle(getItemStyle(item)))
          });
        }),
        c: common_vendor.unref(common_vendor.$u).addUnit(props.height),
        d: props.bgColor,
        e: uZIndex.value,
        f: props.borderTop ? 1 : "",
        g: `calc(${common_vendor.unref(common_vendor.$u).addUnit(props.height)} + ${props.midButton ? "60rpx" : "1px"})`,
        h: common_vendor.n(_ctx.customClass),
        i: common_vendor.s(common_vendor.unref(common_vendor.$u).toStyle(_ctx.customStyle)),
        j: common_vendor.o(() => {
        })
      } : {});
    };
  }
});
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-bf3787de"]]);
wx.createComponent(Component);
