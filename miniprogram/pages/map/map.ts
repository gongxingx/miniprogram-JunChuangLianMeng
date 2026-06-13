const { mapPerson } = require('../../utils/mock')

Page({
  data: {
    latitude: mapPerson.latitude,
    longitude: mapPerson.longitude,
    scale: 14,
    searchText: '',
    showProfile: true,
    person: mapPerson,
    markers: [
      {
        id: 1,
        latitude: mapPerson.latitude,
        longitude: mapPerson.longitude,
        width: 32,
        height: 32,
        callout: {
          content: mapPerson.name,
          display: 'ALWAYS',
          padding: 8,
          borderRadius: 8,
          fontSize: 12,
        },
      },
    ],
  },

  onShow() {
    const tabBar = this.getTabBar()
    if (tabBar) {
      tabBar.setData({ selected: 2 })
    }
  },

  onSearchInput(e: WechatMiniprogram.Input) {
    this.setData({ searchText: e.detail.value })
  },

  moveToLocation() {
    const mapCtx = wx.createMapContext('contactMap')
    mapCtx.moveToLocation()
  },

  onMarkerTap() {
    this.setData({ showProfile: true })
  },

  toggleList() {
    wx.showToast({ title: '列表视图开发中', icon: 'none' })
  },
})
