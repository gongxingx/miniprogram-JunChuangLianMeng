const { activities } = require('../../utils/mock')

Page({
  data: {
    searchText: '',
    currentTab: 'all',
    activities,
    filteredActivities: [],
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
      result = result.filter(item => item.status === currentTab)
    }

    if (searchText) {
      const keyword = searchText.toLowerCase()
      result = result.filter(item => item.title.toLowerCase().includes(keyword))
    }

    this.setData({ filteredActivities: result })
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({ currentTab: tab }, () => {
      this.filterActivities()
    })
  },

  onSearchInput(e) {
    this.setData({ searchText: e.detail.value }, () => {
      this.filterActivities()
    })
  },

  onSignup(e) {
    const id = e.currentTarget.dataset.id
    wx.showToast({ title: `报名活动 #${id}`, icon: 'none' })
  },
})
