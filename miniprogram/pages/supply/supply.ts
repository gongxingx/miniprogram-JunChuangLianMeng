const { supplyList } = require('../../utils/mock')

Page({
  data: {
    searchText: '',
    filters: ['合作类型', '所属行业', '供需来源', '供需类型'],
    supplyList,
    filteredList: [] as typeof supplyList,
    scrollTop: 0,
    showBackTop: false,
  },

  onLoad() {
    this.filterList()
  },

  onShow() {
    const tabBar = this.getTabBar()
    if (tabBar) {
      tabBar.setData({ selected: 3 })
    }
  },

  filterList() {
    const { supplyList, searchText } = this.data
    let result = supplyList

    if (searchText) {
      const keyword = searchText.toLowerCase()
      result = result.filter(
        (item: { title: string; industry: string }) =>
          item.title.toLowerCase().includes(keyword) ||
          item.industry.toLowerCase().includes(keyword)
      )
    }

    this.setData({ filteredList: result })
  },

  onSearchInput(e: WechatMiniprogram.Input) {
    this.setData({ searchText: e.detail.value }, () => {
      this.filterList()
    })
  },

  onCardTap(e: WechatMiniprogram.TouchEvent) {
    const id = e.currentTarget.dataset.id as number
    wx.showToast({ title: `查看详情 #${id}`, icon: 'none' })
  },

  onPost() {
    wx.showToast({ title: '发布供需', icon: 'none' })
  },

  scrollToTop() {
    this.setData({ scrollTop: 0 })
  },
})
