"use strict";
const common_vendor = require("../../../../common/vendor.js");
const __default__ = {
  name: "u-config-provider",
  options: {
    addGlobalClass: true,
    virtualHost: true,
    styleIsolation: "shared"
  }
};
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  ...__default__,
  props: common_vendor.ConfigProviderProps,
  emits: ["theme-change", "mode-change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { initTheme } = common_vendor.useTheme();
    const { initLocales, setLocale, getLocales, getCurrentLocale } = common_vendor.useLocale();
    const bootstrapTheme = () => {
      var _a;
      try {
        const existingThemes = common_vendor.configProvider.getThemes();
        if (existingThemes.length > 0) {
          if (props.currentTheme && props.currentTheme !== ((_a = common_vendor.configProvider.getCurrentTheme()) == null ? void 0 : _a.name)) {
            common_vendor.configProvider.setTheme(props.currentTheme);
          }
          if (props.darkMode && props.darkMode !== common_vendor.configProvider.getDarkMode()) {
            common_vendor.configProvider.setDarkMode(props.darkMode);
          }
          return;
        }
        if (props.themes && props.themes.length) {
          common_vendor.configProvider.initTheme(props.themes, props.currentTheme);
        } else {
          initTheme(void 0, props.currentTheme);
        }
      } catch (e) {
        console.warn("[u-config-provider] init theme failed", e);
      }
    };
    const bootstrapLocale = () => {
      var _a;
      try {
        const existingLocales = getLocales();
        if (existingLocales.length > 0) {
          if (props.currentLocale && props.currentLocale !== ((_a = getCurrentLocale()) == null ? void 0 : _a.name)) {
            setLocale(props.currentLocale);
          }
        } else {
          if (props.locales && props.locales.length) {
            initLocales(props.locales, props.currentLocale);
          } else {
            initLocales(void 0, props.currentLocale);
          }
        }
      } catch (e) {
        console.warn("[u-config-provider] init locales failed", e);
      }
    };
    common_vendor.onMounted(() => {
      bootstrapTheme();
      bootstrapLocale();
    });
    common_vendor.watch(
      () => props.themes,
      (val) => {
        if (val && val.length && val !== common_vendor.configProvider.themesRef.value) {
          common_vendor.configProvider.initTheme(val, props.currentTheme);
        }
      },
      { deep: true }
    );
    common_vendor.watch(
      () => props.currentTheme,
      (val) => {
        if (val) {
          common_vendor.configProvider.setTheme(val);
        }
      }
    );
    common_vendor.watch(
      () => props.darkMode,
      (val) => {
        if (val && val !== common_vendor.configProvider.getDarkMode()) {
          common_vendor.configProvider.setDarkMode(val);
        }
      }
    );
    common_vendor.watch(
      () => props.locales,
      (val) => {
        if (val && val.length) {
          initLocales(val, props.currentLocale);
        }
      },
      { deep: true }
    );
    common_vendor.watch(
      () => props.currentLocale,
      (val) => {
        if (val) {
          setLocale(val);
        }
      }
    );
    common_vendor.watch(
      () => common_vendor.configProvider.currentThemeRef.value,
      (val, oldVal) => {
        if (val && val.name !== (oldVal == null ? void 0 : oldVal.name)) {
          emit("theme-change", val.name);
        }
      },
      { immediate: true }
    );
    common_vendor.watch(
      () => common_vendor.configProvider.darkModeRef.value,
      (val, oldVal) => {
        if (val && val !== oldVal) {
          emit("mode-change", val);
        }
      },
      { immediate: true }
    );
    const mergedThemeStyle = common_vendor.computed(() => {
      return common_vendor.$u.toStyle(common_vendor.configProvider.cssVarsRef.value, props.customStyle);
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.n(`u-theme-${_ctx.darkMode}`),
        b: common_vendor.n(_ctx.customClass),
        c: common_vendor.s(mergedThemeStyle.value)
      };
    };
  }
});
wx.createComponent(_sfc_main);
