const article = require('../../utils/party-news')

function buildBlocks(data: typeof article) {
  const blocks: Array<{ type: string; content?: string; caption?: string; theme?: string }> = []
  data.paragraphs.forEach((text: string, index: number) => {
    blocks.push({ type: 'text', content: text })
    if (data.images[index]) {
      blocks.push({ type: 'image', ...data.images[index] })
    }
  })
  return blocks
}

Page({
  data: {
    article,
    blocks: buildBlocks(article),
    scrollTop: 0,
    showBackTop: false,
  },

  onScroll(e: WechatMiniprogram.ScrollViewScroll) {
    this.setData({ showBackTop: e.detail.scrollTop > 400 })
  },

  scrollToTop() {
    this.setData({ scrollTop: 0, showBackTop: false })
  },
})
