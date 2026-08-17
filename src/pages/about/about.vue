<script setup lang="ts">
import { useLocale } from 'uview-pro'
import { ref } from 'vue'

const { t } = useLocale()
const uToastRef = ref()


// 获取图片地址
function getImageUrl(name: string, force: boolean = false) {
  let url = `https://ik.imagekit.io/anyup/images/social/${name}.png`
  if (force) {
    url = `${url}?updatedAt=${new Date().getTime()}`
  }
  return url
}

/**
 * 导航到指定页面
 */
function navigateTo(path: string) {
  uni.navigateTo({
    url: path,
  })
}

/**
 * 列表项点击事件
 */
function itemClick(item: any) {
  item.click && item.click()
}

/**
 * 图片预览
 */
function preview(url: string) {
  if (!url)
    return
  if (!url.includes('http')) {
    url = getImageUrl(url, true)
  }
  uni.previewImage({
    urls: [url],
    current: url,
  })
}

/**
 * 复制链接，兼容H5和小程序
 */
function copyLink(url: string) {
  // #ifdef H5
  window.open(url)
  // #endif
  // #ifndef H5
  uni.setClipboardData({
    data: url,
    success: () => {
      showToast(t('common.copySuccess'))
    },
  })
  // #endif
}

// 显示Toast
function showToast(title: string) {
  // 通过ref调用uToast组件的show方法
  uToastRef.value?.show({
    title,
    type: 'success',
  })
}
</script>

<template>
  <app-page :nav-title="t('about.title')" show-tabbar>
    <view class="about-page">
      <!-- 用户信息卡片 -->
      <u-toast ref="uToastRef" />
    </view>
  </app-page>
</template>

<style lang="scss" scoped>
.about-page {
  padding: 24rpx;
  background: linear-gradient(180deg, rgba(41, 121, 255, 0.03) 0%, transparent 100%);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}


</style>
