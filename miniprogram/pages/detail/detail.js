const article = require('../../utils/party-news')

function buildBlocks(data) {
  const blocks = []
  data.paragraphs.forEach((text, index) => {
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

  onScroll(e) {
    this.setData({ showBackTop: e.detail.scrollTop > 400 })
  },

  scrollToTop() {
    this.setData({ scrollTop: 0, showBackTop: false })
  },
})
