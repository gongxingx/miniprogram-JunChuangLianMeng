// app.ts
App<IAppOption>({
  globalData: {
    userInfo: null,
    isLoggedIn: false,
    token: null,
  },

  onLaunch() {
    this.checkLoginStatus()
  },

  checkLoginStatus() {
    const userInfo = wx.getStorageSync('userInfo') as IUserInfo | ''
    const token = wx.getStorageSync('token') as string | ''

    if (userInfo && token) {
      this.globalData.userInfo = userInfo
      this.globalData.isLoggedIn = true
      this.globalData.token = token
    } else {
      this.globalData.userInfo = null
      this.globalData.isLoggedIn = false
      this.globalData.token = null
    }
  },

  logout() {
    wx.removeStorageSync('userInfo')
    wx.removeStorageSync('token')
    this.globalData.userInfo = null
    this.globalData.isLoggedIn = false
    this.globalData.token = null
  },
})
