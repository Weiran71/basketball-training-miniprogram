// timer.ts
let finishAudio: WechatMiniprogram.InnerAudioContext | null = null
let timerInterval: any = null

Component({
  properties: {
    running: {
      type: Boolean,
      value: false,
      observer(val: boolean) {
        if (val) {
          this.startTimer()
        } else {
          this.pauseTimer()
        }
      }
    }
  },

  data: {
    mode: 'free',
    display: '00:00',
    seconds: 0,
    countdownTotal: 0,
    countdownPresets: [60, 120, 180, 300],
    selectedPreset: 0
  },

  lifetimes: {
    attached() {
      finishAudio = wx.createInnerAudioContext()
      finishAudio.src = '/assets/sounds/finish.wav'
    },
    detached() {
      this.clearTimer()
      if (finishAudio) {
        finishAudio.destroy()
        finishAudio = null
      }
    }
  },

  methods: {
    onModeChange(e: WechatMiniprogram.TouchEvent) {
      const mode = e.currentTarget.dataset.mode as string
      this.setData({ mode, seconds: 0, display: '00:00' })
      if (mode === 'countdown' && this.data.selectedPreset > 0) {
        this.updateCountdownDisplay(this.data.selectedPreset)
      }
    },

    onCountdownPreset(e: WechatMiniprogram.TouchEvent) {
      const total = e.currentTarget.dataset.seconds as number
      this.setData({ countdownTotal: total, selectedPreset: total, seconds: 0 })
      this.updateCountdownDisplay(total)
    },

    reset() {
      this.clearTimer()
      this.setData({ seconds: 0, display: '00:00' })
      if (this.data.mode === 'countdown' && this.data.countdownTotal > 0) {
        this.updateCountdownDisplay(this.data.countdownTotal)
      }
    },

    startTimer() {
      this.clearTimer()
      timerInterval = setInterval(() => {
        const seconds = this.data.seconds + 1

        if (this.data.mode === 'countdown') {
          const remaining = this.data.countdownTotal - seconds
          if (remaining <= 0) {
            this.clearTimer()
            this.setData({ seconds, display: '00:00' })
            this.playFinish()
            this.triggerEvent('finished')
            return
          }
          this.setData({ seconds, display: this.formatTime(remaining) })
        } else {
          this.setData({ seconds, display: this.formatTime(seconds) })
        }
      }, 1000)
    },

    pauseTimer() {
      this.clearTimer()
    },

    clearTimer() {
      if (timerInterval) {
        clearInterval(timerInterval)
        timerInterval = null
      }
    },

    formatTime(totalSeconds: number): string {
      const min = Math.floor(totalSeconds / 60)
      const sec = totalSeconds % 60
      return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`
    },

    updateCountdownDisplay(total: number) {
      this.setData({ display: this.formatTime(total) })
    },

    playFinish() {
      if (finishAudio) {
        finishAudio.stop()
        finishAudio.seek(0)
        finishAudio.play()
      }
      wx.vibrateShort({ type: 'heavy' })
    }
  }
})
