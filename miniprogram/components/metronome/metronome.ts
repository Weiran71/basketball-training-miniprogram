// metronome.ts
let audioCtx: WechatMiniprogram.InnerAudioContext | null = null
let timer: any = null
let beatIndex = 0

Component({
  properties: {
    rhythm: {
      type: Array,
      value: [1, 1, 1, 1]
    },
    bpm: {
      type: Number,
      value: 80,
      observer(val: number) {
        this.setData({ displayBPM: val })
      }
    },
    presets: {
      type: Array,
      value: []
    },
    playing: {
      type: Boolean,
      value: false,
      observer(val: boolean) {
        if (val) {
          this.startPlayback()
        } else {
          this.stopPlayback()
        }
      }
    }
  },

  data: {
    currentBeat: -1,
    displayBPM: 80,
    bpmPresets: [60, 80, 100, 120]
  },

  lifetimes: {
    attached() {
      this.setData({ displayBPM: this.properties.bpm })
      audioCtx = wx.createInnerAudioContext()
      audioCtx.src = '/assets/sounds/tick.wav'
      audioCtx.volume = 1
    },
    detached() {
      this.stopPlayback()
      if (audioCtx) {
        audioCtx.destroy()
        audioCtx = null
      }
    }
  },

  methods: {
    onBeatTap(e: WechatMiniprogram.TouchEvent) {
      if (this.properties.playing) return
      const idx = e.currentTarget.dataset.index as number
      const rhythm = (this.properties.rhythm as number[]).slice()
      rhythm[idx] = rhythm[idx] ? 0 : 1
      this.setData({ rhythm })
      this.triggerEvent('rhythmchange', { rhythm })
    },

    onAddBeat() {
      if (this.properties.playing) return
      const rhythm = (this.properties.rhythm as number[]).slice()
      if (rhythm.length >= 12) return
      rhythm.push(1)
      this.setData({ rhythm })
      this.triggerEvent('rhythmchange', { rhythm })
    },

    onRemoveBeat() {
      if (this.properties.playing) return
      const rhythm = (this.properties.rhythm as number[]).slice()
      if (rhythm.length <= 2) return
      rhythm.pop()
      this.setData({ rhythm })
      this.triggerEvent('rhythmchange', { rhythm })
    },

    onPresetTap(e: WechatMiniprogram.TouchEvent) {
      if (this.properties.playing) return
      const pattern = e.currentTarget.dataset.pattern as number[]
      const rhythm = pattern.slice()
      this.setData({ rhythm })
      this.triggerEvent('rhythmchange', { rhythm })
    },

    onBPMDecrease() {
      let bpm = this.data.displayBPM - 5
      if (bpm < 40) bpm = 40
      this.setData({ displayBPM: bpm })
      this.triggerEvent('bpmchange', { bpm })
      if (this.properties.playing) this.restartPlayback()
    },

    onBPMIncrease() {
      let bpm = this.data.displayBPM + 5
      if (bpm > 200) bpm = 200
      this.setData({ displayBPM: bpm })
      this.triggerEvent('bpmchange', { bpm })
      if (this.properties.playing) this.restartPlayback()
    },

    onBPMPreset(e: WechatMiniprogram.TouchEvent) {
      const bpm = e.currentTarget.dataset.bpm as number
      this.setData({ displayBPM: bpm })
      this.triggerEvent('bpmchange', { bpm })
      if (this.properties.playing) this.restartPlayback()
    },

    playTick() {
      if (audioCtx) {
        audioCtx.stop()
        audioCtx.seek(0)
        audioCtx.play()
      }
    },

    startPlayback() {
      beatIndex = 0
      this.tick()
    },

    tick() {
      const rhythm = this.properties.rhythm as number[]
      if (!rhythm || rhythm.length === 0) return

      const idx = beatIndex % rhythm.length
      this.setData({ currentBeat: idx })

      if (rhythm[idx] === 1) {
        this.playTick()
      }

      beatIndex++
      const interval = 60000 / this.data.displayBPM
      timer = setTimeout(() => this.tick(), interval)
    },

    stopPlayback() {
      if (timer) {
        clearTimeout(timer)
        timer = null
      }
      this.setData({ currentBeat: -1 })
      beatIndex = 0
    },

    restartPlayback() {
      this.stopPlayback()
      this.startPlayback()
    }
  }
})
