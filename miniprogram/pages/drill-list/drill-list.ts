// drill-list.ts
const drillsJson2 = require('../../data/drills')
const rhMap: Record<string, string> = {}
drillsJson2.presetRhythms.forEach((r: any) => {
  rhMap[JSON.stringify(r.pattern)] = r.name
})

Page({
  data: {
    categoryId: '',
    categoryName: '',
    drills: [] as Array<{id: string, name: string, rhythmTag: string}>
  },
  onLoad(options: any) {
    const categoryId = options.categoryId || ''
    const category = drillsJson2.categories.find((c: any) => c.id === categoryId)
    if (!category) return

    wx.setNavigationBarTitle({ title: category.name })
    this.setData({
      categoryId: categoryId,
      categoryName: category.name,
      drills: category.drills.map((d: any) => ({
        id: d.id,
        name: d.name,
        rhythmTag: d.defaultRhythm ? (rhMap[JSON.stringify(d.defaultRhythm)] || '') : ''
      }))
    })
  },
  onDrillTap(e: any) {
    const drillId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: '/pages/training/training?categoryId=' + this.data.categoryId + '&drillId=' + drillId
    })
  }
})
