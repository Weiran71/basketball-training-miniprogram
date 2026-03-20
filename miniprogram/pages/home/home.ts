// home.ts
const drillsJson = require('../../data/drills')

Page({
  data: {
    categories: [] as Array<{id: string, name: string, description: string, count: number}>
  },
  onLoad() {
    const cats = drillsJson.categories.map((cat: any) => ({
      id: cat.id,
      name: cat.name,
      description: cat.description,
      count: cat.drills.length
    }))
    this.setData({ categories: cats })
  },
  onCategoryTap(e: any) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/drill-list/drill-list?categoryId=' + id })
  }
})
