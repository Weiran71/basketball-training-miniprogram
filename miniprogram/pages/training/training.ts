// training.ts
const drillsJson3 = require('../../data/drills')

Page({
  data: {
    drillName: '',
    tips: [] as string[],
    rhythm: [1, 1, 1, 1] as number[],
    bpm: 80,
    presets: drillsJson3.presetRhythms,
    status: 'idle',
    isPlaying: false
  },
  onLoad(options: any) {
    const category = drillsJson3.categories.find((c: any) => c.id === options.categoryId)
    if (!category) return
    const drill = category.drills.find((d: any) => d.id === options.drillId)
    if (!drill) return

    // BPM 从本地存储读取，设置一次全局生效
    const savedBPM = wx.getStorageSync('globalBPM') || drillsJson3.defaultBPM || 80

    wx.setNavigationBarTitle({ title: drill.name })
    this.setData({
      drillName: drill.name,
      tips: drill.tips,
      rhythm: drill.defaultRhythm || [1, 1, 1, 1],
      bpm: savedBPM
    })
  },
  onReady() {
    wx.setKeepScreenOn({ keepScreenOn: true })
  },
  onUnload() {
    wx.setKeepScreenOn({ keepScreenOn: false })
    this.setData({ status: 'idle', isPlaying: false })
  },
  onRhythmChange(e: any) {
    this.setData({ rhythm: e.detail.rhythm })
  },
  onBPMChange(e: any) {
    const bpm = e.detail.bpm
    this.setData({ bpm })
    // 保存到本地存储，下次进任何训练都用这个值
    wx.setStorageSync('globalBPM', bpm)
  },
  onTimerFinished() {
    this.setData({ status: 'idle', isPlaying: false })
    wx.showToast({ title: '训练结束', icon: 'success', duration: 2000 })
  },
  onStart() {
    this.setData({ status: 'playing', isPlaying: true })
  },
  onPause() {
    this.setData({ status: 'paused', isPlaying: false })
  },
  onResume() {
    this.setData({ status: 'playing', isPlaying: true })
  },
  onStop() {
    this.setData({ status: 'idle', isPlaying: false })
    const timer = this.selectComponent('.timer-comp') as any
    if (timer) timer.reset()
  }
})
