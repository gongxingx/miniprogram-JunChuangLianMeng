const { getImageUrl } = require('../../utils/config')

Page({
  data: {
    imageUrl: '',
    loading: true,
    loadError: false,
  },

  onLoad() {
    this.loadImage()
  },

  loadImage() {
    this.setData({
      imageUrl: getImageUrl('aboutIntro'),
      loading: true,
      loadError: false,
    })
  },

  onImageLoad() {
    this.setData({ loading: false })
  },

  onImageError() {
    this.setData({ loading: false, loadError: true })
  },

  retryLoad() {
    this.loadImage()
  },
})
