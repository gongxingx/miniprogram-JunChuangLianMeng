Page({
  data: {
    card: {
      name: '张建军',
      role: '正式会员',
      company: '深圳军创科技有限公司 创始人',
      phone: '138****8888',
      industry: '科技创新',
      address: '深圳市南山区',
    },
  },

  onShare() {
    wx.showToast({ title: '分享功能开发中', icon: 'none' })
  },
})
