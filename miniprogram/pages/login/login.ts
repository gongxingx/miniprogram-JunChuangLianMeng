const app = getApp<IAppOption>()

const defaultAvatar =
  'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'

Page({
  data: {
    userInfo: {
      avatarUrl: '',
      nickName: '',
    },
    defaultAvatar,
    loading: false,
  },

  onLoad() {
    if (app.globalData.isLoggedIn) {
      wx.switchTab({ url: '/pages/index/index' })
    }
  },

  onChooseAvatar(e: WechatMiniprogram.CustomEvent) {
    const { avatarUrl } = e.detail
    this.setData({ 'userInfo.avatarUrl': avatarUrl })
  },

  onNicknameInput(e: WechatMiniprogram.Input) {
    this.setData({ 'userInfo.nickName': e.detail.value })
  },

  onNicknameChange(e: WechatMiniprogram.Input) {
    this.setData({ 'userInfo.nickName': e.detail.value })
  },

  handleLogin() {
    const { avatarUrl, nickName } = this.data.userInfo
    const finalAvatarUrl = avatarUrl || defaultAvatar
    const finalNickName = nickName || '用户' + Math.floor(Math.random() * 100000000)

    this.setData({ loading: true })

    wx.login({
      success: res => {
        if (res.code) {
          const userInfo: IUserInfo = {
            avatarUrl: finalAvatarUrl,
            nickName: finalNickName,
          }
          const token = 'token_' + Date.now()

          wx.setStorageSync('userInfo', userInfo)
          wx.setStorageSync('token', token)

          app.globalData.userInfo = userInfo
          app.globalData.isLoggedIn = true
          app.globalData.token = token

          wx.showToast({ title: '登录成功', icon: 'success' })

          setTimeout(() => {
            const pages = getCurrentPages()
            if (pages.length > 1) {
              wx.navigateBack()
            } else {
              wx.switchTab({ url: '/pages/index/index' })
            }
          }, 1500)
        } else {
          wx.showToast({ title: '登录失败', icon: 'none' })
        }
        this.setData({ loading: false })
      },
      fail: () => {
        wx.showToast({ title: '登录失败', icon: 'none' })
        this.setData({ loading: false })
      },
    })
  },
})
