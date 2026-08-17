"use strict";
const common_vendor = require("./vendor.js");
const baseUrl = "https://api.example.com";
const httpRequestConfig = {
  baseUrl,
  header: {
    "content-type": "application/json"
  },
  timeout: 5e4,
  meta: {
    originalData: true,
    toast: true,
    loading: true
  }
};
const httpInterceptor = {
  // 请求拦截器
  request: (config) => {
    const meta = config.meta || {};
    meta.loading && showLoading();
    return config;
  },
  // 响应拦截器
  response: async (response) => {
    var _a;
    const meta = ((_a = response.config) == null ? void 0 : _a.meta) || {};
    meta.loading && hideLoading();
    const { statusCode, data: rawData, errMsg } = response;
    if (errMsg && errMsg.includes("Failed to connect")) {
      meta.toast && showToast("网络错误", "error");
      throw new Error("网络错误");
    }
    if (errMsg && errMsg.includes("request:fail")) {
      meta.toast && showToast("请求错误：未知", "error");
      throw new Error("请求错误：未知");
    }
    if (!(statusCode >= 200 && statusCode < 300)) {
      const errorMessage = `请求错误[${statusCode}]`;
      meta.toast && showToast(errorMessage, "error");
      throw new Error(`${errorMessage}：${errMsg}`);
    }
    return rawData;
  }
};
function showLoading() {
  common_vendor.index.showLoading({
    title: "加载中...",
    mask: true
  });
}
function hideLoading() {
  setTimeout(() => {
    common_vendor.index.hideLoading();
  }, 1e3);
}
function showToast(title = "", icon = "none", options = { duration: 2e3 }) {
  if (title.length === 0) {
    return;
  }
  setTimeout(() => {
    common_vendor.index.showToast({
      title,
      icon: title.length && title.length > 7 ? "none" : icon,
      duration: options.duration || 2e3
    });
  }, 1e3);
}
exports.httpInterceptor = httpInterceptor;
exports.httpRequestConfig = httpRequestConfig;
