const { navItems, activities, banners } = require('../../utils/mock')

Page({
  data: {
    navItems,
    banners,
    hotActivities: activities.slice(0, 2),
  },

  onShow() {
    const tabBar = this.getTabBar()
    if (tabBar) {
      tabBar.setData({ selected: 0 })
    }
  },

  onBannerTap(e) {
    const url = e.currentTarget.dataset.url
    if (url) {
      wx.navigateTo({ url })
    }
  },

  goPartyDetail() {
    wx.navigateTo({ url: '/pages/detail/detail' })
  },

  onNavTap(e) {
    const id = e.currentTarget.dataset.id
    if (id === 1) {
      wx.navigateTo({ url: '/pages/about/about' })
      return
    }
    if (id === 2) {
      this.goPartyDetail()
      return
    }
    wx.showToast({ title: '功能开发中', icon: 'none' })
  },

  onNewsTap() {
    wx.showToast({ title: '最新动态', icon: 'none' })
  },

  onJoinTap() {
    wx.navigateTo({ url: '/pages/join/join' })
  },

  goEvents() {
    wx.switchTab({ url: '/pages/events/events' })
  },

  onSignup(e) {
    const id = e.currentTarget.dataset.id
    wx.showToast({ title: `报名活动 #${id}`, icon: 'none' })
  },
})
