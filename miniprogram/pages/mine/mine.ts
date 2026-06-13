const app = getApp<IAppOption>()

const defaultAvatar =
  'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'

Page({
  data: {
    isLoggedIn: false,
    userInfo: { avatarUrl: '', nickName: '' },
    defaultAvatar,
    services: [
      { id: 1, name: '我的活动', icon: '📅' },
      { id: 2, name: '我的人脉', icon: '👤' },
      { id: 3, name: '我的订单', icon: '📋' },
      { id: 4, name: '我的供需', icon: '🤝' },
      { id: 5, name: '我的福利', icon: '🎁' },
      { id: 6, name: '表单记录', icon: '📝' },
    ],
    menuItems: [
      { id: 1, name: '我的资料' },
      { id: 2, name: '邀请入会' },
      { id: 3, name: '公众号关联' },
      { id: 4, name: '更新单位身份' },
      { id: 5, name: '联系我们' },
      { id: 6, name: '用户协议及隐私协议' },
    ],
  },

  onShow() {
    const tabBar = this.getTabBar()
    if (tabBar) {
      tabBar.setData({ selected: 4 })
    }
    this.checkLoginStatus()
  },

  checkLoginStatus() {
    app.checkLoginStatus()
    const { isLoggedIn, userInfo } = app.globalData
    this.setData({
      isLoggedIn,
      userInfo: userInfo || { avatarUrl: '', nickName: '' },
    })
  },

  onProfileTap() {
    if (this.data.isLoggedIn) {
      wx.showToast({ title: '个人资料', icon: 'none' })
    } else {
      wx.navigateTo({ url: '/pages/login/login' })
    }
  },

  requireLogin(): boolean {
    if (!this.data.isLoggedIn) {
      wx.showToast({ title: '请先登录', icon: 'none' })
      wx.navigateTo({ url: '/pages/login/login' })
      return false
    }
    return true
  },

  onServiceTap() {
    if (!this.requireLogin()) return
    wx.showToast({ title: '功能开发中', icon: 'none' })
  },

  onMenuTap() {
    if (!this.requireLogin()) return
    wx.showToast({ title: '功能开发中', icon: 'none' })
  },

  handleLogout() {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      confirmColor: '#8B2C24',
      success: res => {
        if (res.confirm) {
          app.logout()
          this.setData({
            isLoggedIn: false,
            userInfo: { avatarUrl: '', nickName: '' },
          })
          wx.showToast({ title: '已退出登录', icon: 'success' })
        }
      },
    })
  },
})
