const { activities } = require('../../utils/mock')

type TabKey = 'all' | 'ongoing' | 'ended'

Page({
  data: {
    searchText: '',
    currentTab: 'all' as TabKey,
    activities,
    filteredActivities: [] as typeof activities,
  },

  onLoad() {
    this.filterActivities()
  },

  onShow() {
    const tabBar = this.getTabBar()
    if (tabBar) {
      tabBar.setData({ selected: 1 })
    }
  },

  filterActivities() {
    const { activities, currentTab, searchText } = this.data
    let result = activities

    if (currentTab !== 'all') {
      result = result.filter((item: { status: string }) => item.status === currentTab)
    }

    if (searchText) {
      const keyword = searchText.toLowerCase()
      result = result.filter((item: { title: string }) =>
        item.title.toLowerCase().includes(keyword)
      )
    }

    this.setData({ filteredActivities: result })
  },

  switchTab(e: WechatMiniprogram.TouchEvent) {
    const tab = e.currentTarget.dataset.tab as TabKey
    this.setData({ currentTab: tab }, () => {
      this.filterActivities()
    })
  },

  onSearchInput(e: WechatMiniprogram.Input) {
    this.setData({ searchText: e.detail.value }, () => {
      this.filterActivities()
    })
  },

  onSignup(e: WechatMiniprogram.TouchEvent) {
    const id = e.currentTarget.dataset.id as number
    wx.showToast({ title: `报名活动 #${id}`, icon: 'none' })
  },
})
