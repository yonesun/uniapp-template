<script setup lang="ts">
import { $u, useLocale } from 'uview-pro'
const { t } = useLocale()

// 跳转到功能页面
function navigateToFeature(url: string, _title: string) {
  uni.navigateTo({
    url,
    success: () => {
      // 跳转成功
    },
    fail: (err) => {
      $u.toast(`${t('common.jumpFailed')}: ${err.errMsg}`, 'error')
    },
  })
}

// 跳转到页面
function goToUrl(url: string) {
  // #ifdef H5
  window.open(url, '_blank')
  // #endif
  // #ifndef H5
  uni.setClipboardData({
    data: url,
    success: () => {
      $u.toast(t('common.copySuccess'))
    },
  })
  // #endif
}
</script>

<template>
  <app-page :nav-title="t('common.home')" show-tabbar>
    <view class="app-container">
      欢迎你
    </view>
  </app-page>
</template>

<style lang="scss" scoped>
.app-container {
  padding: 24rpx;
  background: linear-gradient(180deg, rgba(41, 121, 255, 0.03) 0%, transparent 100%);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}


</style>
