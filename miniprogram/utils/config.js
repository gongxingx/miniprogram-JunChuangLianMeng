/**
 * 静态资源 CDN 配置
 *
 * 1. 将图片上传到服务器/CDN（如腾讯云 COS、阿里云 OSS）
 * 2. 将 ASSET_BASE_URL 改为你的 HTTPS 域名，例如：https://cdn.example.com/miniprogram
 * 3. 在微信公众平台 → 开发 → 开发管理 → 开发设置 → 服务器域名
 *    添加 downloadFile 合法域名（与图片 URL 域名一致）
 * 4. 开发阶段可在 project.private.config.json 中临时关闭 urlCheck
 */
const ASSET_BASE_URL = 'https://your-cdn-domain.com/miniprogram'

/** 是否使用远程资源（true：走 CDN；false：使用本地 /images/） */
const USE_REMOTE_ASSETS = false

const IMAGE_URLS = {
  aboutIntro: `${ASSET_BASE_URL}/images/about-intro.jpg`,
}

const LOCAL_IMAGES = {
  aboutIntro: '/images/about-intro.jpg',
}

function getImageUrl(key) {
  if (USE_REMOTE_ASSETS && IMAGE_URLS[key]) {
    return IMAGE_URLS[key]
  }
  return LOCAL_IMAGES[key] || ''
}

module.exports = {
  ASSET_BASE_URL,
  USE_REMOTE_ASSETS,
  IMAGE_URLS,
  LOCAL_IMAGES,
  getImageUrl,
}
