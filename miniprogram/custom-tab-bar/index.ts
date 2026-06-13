Component({
  data: {
    selected: 0,
    list: [
      { pagePath: '/pages/index/index', text: '首页', icon: '🏠' },
      { pagePath: '/pages/events/events', text: '会务活动', icon: '📋' },
      { pagePath: '/pages/map/map', text: '人脉地图', icon: '📍' },
      { pagePath: '/pages/supply/supply', text: '供需', icon: '🤝' },
      { pagePath: '/pages/mine/mine', text: '我的', icon: '👤' },
    ],
  },

  methods: {
    switchTab(e: WechatMiniprogram.TouchEvent) {
      const path = e.currentTarget.dataset.path as string
      const index = e.currentTarget.dataset.index as number
      this.setData({ selected: index })
      wx.switchTab({ url: path })
    },
  },
})
