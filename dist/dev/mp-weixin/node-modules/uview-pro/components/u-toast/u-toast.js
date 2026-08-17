"use strict";
const common_vendor = require("../../../../common/vendor.js");
if (!Math) {
  (uLoading + uIcon + uMask)();
}
const uIcon = () => "../u-icon/u-icon.js";
const uLoading = () => "../u-loading/u-loading.js";
const uMask = () => "../u-mask/u-mask.js";
const __default__ = {
  name: "u-toast",
  options: {
    addGlobalClass: true,
    virtualHost: true,
    styleIsolation: "shared"
  }
};
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  ...__default__,
  props: common_vendor.ToastProps,
  setup(__props, { expose: __expose }) {
    const props = __props;
    const isInit = common_vendor.ref(false);
    const isShow = common_vendor.ref(false);
    let timer = null;
    const config = common_vendor.computed(() => {
      return {
        zIndex: props.zIndex,
        // z-index值
        type: props.type,
        // 主题类型，primary，success，error，warning，black
        duration: props.duration,
        // 显示的时间，毫秒
        icon: props.icon,
        // 显示的图标
        position: props.position,
        // toast出现的位置
        callback: props.callback,
        // 执行完后的回调函数
        back: props.back,
        // 结束toast是否自动返回上一页
        isTab: props.isTab,
        // 是否跳转tab页面
        url: props.url,
        // toast消失后是否跳转页面，有则跳转，优先级高于back参数
        params: props.params,
        // URL跳转的参数，对象
        loading: props.loading,
        title: ""
        // 显示文本
      };
    });
    const tmpConfig = common_vendor.ref({ ...config.value });
    const iconName = common_vendor.computed(() => {
      if (["error", "warning", "success", "info"].indexOf(tmpConfig.value.type) >= 0 && tmpConfig.value.icon) {
        let icon = common_vendor.$u.type2icon(tmpConfig.value.type);
        return icon;
      }
      return "";
    });
    const uZIndex = common_vendor.computed(() => {
      return isShow.value ? props.zIndex ? props.zIndex : common_vendor.$u.zIndex.toast : "999999";
    });
    function show(options) {
      tmpConfig.value = common_vendor.$u.deepMerge(config.value, options);
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      isShow.value = true;
      if (tmpConfig.value.duration > 0) {
        timer = setTimeout(() => {
          isShow.value = false;
          clearTimeout(timer);
          timer = null;
          typeof tmpConfig.value.callback === "function" && tmpConfig.value.callback();
          timeEnd();
        }, tmpConfig.value.duration);
      }
    }
    function hide() {
      isShow.value = false;
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
    }
    function timeEnd() {
      if (tmpConfig.value.url) {
        if (tmpConfig.value.url[0] != "/")
          tmpConfig.value.url = "/" + tmpConfig.value.url;
        if (Object.keys(tmpConfig.value.params).length) {
          let query = "";
          if (/.*\/.*\?.*=.*/.test(tmpConfig.value.url)) {
            query = common_vendor.$u.queryParams(tmpConfig.value.params, false);
            tmpConfig.value.url = tmpConfig.value.url + "&" + query;
          } else {
            query = common_vendor.$u.queryParams(tmpConfig.value.params);
            tmpConfig.value.url += query;
          }
        }
        if (tmpConfig.value.isTab) {
          common_vendor.index.switchTab({ url: tmpConfig.value.url });
        } else {
          common_vendor.index.navigateTo({ url: tmpConfig.value.url });
        }
      } else if (tmpConfig.value.back) {
        common_vendor.$u.route({ type: "back" });
      }
    }
    function onServiceShow(payload) {
      show(payload || {});
    }
    function onServiceHide() {
      hide();
    }
    const isGlobal = common_vendor.computed(() => !!props.global);
    const isPage = common_vendor.computed(() => !!props.page);
    const showEvent = common_vendor.computed(
      () => isGlobal.value ? common_vendor.U_TOAST_GLOBAL_EVENT_SHOW : isPage.value ? common_vendor.getEventWithCurrentPage(common_vendor.U_TOAST_EVENT_SHOW, props.page) : ""
    );
    const hideEvent = common_vendor.computed(
      () => isGlobal.value ? common_vendor.U_TOAST_GLOBAL_EVENT_HIDE : isPage.value ? common_vendor.getEventWithCurrentPage(common_vendor.U_TOAST_EVENT_HIDE, props.page) : ""
    );
    function startListeners() {
      var _a, _b;
      if (isInit.value) {
        return;
      }
      isInit.value = true;
      if (showEvent.value) {
        ((_a = common_vendor.index) == null ? void 0 : _a.$on) && common_vendor.index.$on(showEvent.value, onServiceShow);
      }
      if (hideEvent.value) {
        ((_b = common_vendor.index) == null ? void 0 : _b.$on) && common_vendor.index.$on(hideEvent.value, onServiceHide);
      }
    }
    function stopListeners() {
      var _a, _b;
      if (!isInit.value) {
        return;
      }
      isInit.value = false;
      if (showEvent.value) {
        ((_a = common_vendor.index) == null ? void 0 : _a.$off) && common_vendor.index.$off(showEvent.value, onServiceShow);
      }
      if (hideEvent.value) {
        ((_b = common_vendor.index) == null ? void 0 : _b.$off) && common_vendor.index.$off(hideEvent.value, onServiceHide);
      }
    }
    common_vendor.onPageShow(() => {
      startListeners();
    });
    common_vendor.onPageHide(() => {
      stopListeners();
    });
    common_vendor.onMounted(() => {
      startListeners();
    });
    common_vendor.onBeforeUnmount(() => {
      stopListeners();
    });
    __expose({
      show,
      hide,
      close: hide
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: tmpConfig.value.loading
      }, tmpConfig.value.loading ? {
        b: common_vendor.p({
          mode: "circle",
          ["custom-style"]: "margin-right: 16rpx;",
          color: common_vendor.unref(common_vendor.$u).color[tmpConfig.value.type]
        })
      } : tmpConfig.value.icon && iconName.value ? {
        d: common_vendor.p({
          ["custom-class"]: "u-toast_icon",
          ["custom-style"]: "margin-right: 10rpx;",
          name: iconName.value,
          size: 40,
          color: tmpConfig.value.type
        })
      } : {}, {
        c: tmpConfig.value.icon && iconName.value,
        e: common_vendor.t(tmpConfig.value.title),
        f: common_vendor.n(isShow.value ? "u-show" : ""),
        g: common_vendor.n("u-type-" + tmpConfig.value.type),
        h: common_vendor.n("u-position-" + tmpConfig.value.position),
        i: common_vendor.n(_ctx.customClass),
        j: common_vendor.s(common_vendor.unref(common_vendor.$u).toStyle({
          zIndex: uZIndex.value
        }, _ctx.customStyle)),
        k: common_vendor.p({
          ["z-index"]: uZIndex.value,
          show: isShow.value,
          ["custom-style"]: "background-color:transparent;"
        })
      });
    };
  }
});
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-b09e1691"]]);
wx.createComponent(Component);
