// drills.ts — 动作数据（新增/编辑动作只需修改此文件）
module.exports = {
  defaultBPM: 80,
  presetRhythms: [
    { name: "均匀", pattern: [1, 1, 1, 1] },
    { name: "慢快快", pattern: [1, 0, 0, 1, 1] },
    { name: "慢慢快快", pattern: [1, 0, 0, 1, 0, 0, 1, 1] },
    { name: "快快慢", pattern: [1, 1, 1, 0, 0] },
    { name: "快快快慢", pattern: [1, 1, 1, 1, 0, 0] }
  ],
  categories: [
    {
      id: "stationary",
      name: "原地运球",
      description: "原地不动，专注手感和控球",
      drills: [
        {
          id: "single-low",
          name: "单手低运球",
          tips: ["重心压低，膝盖弯曲", "球不超过膝盖高度", "用手指和手腕发力，不是手掌拍球", "眼睛平视前方，不看球"],
          defaultRhythm: [1, 1, 1, 1]
        },
        {
          id: "single-high",
          name: "单手高运球",
          tips: ["站直，球弹到腰部高度", "控制球的弹起方向", "手指包裹球体", "左右手都要练"],
          defaultRhythm: [1, 1, 1, 1]
        },
        {
          id: "crossover",
          name: "体前变向",
          tips: ["重心压低", "变向幅度大，球过身体中线", "发力在手指和手腕", "不要低头看球"],
          defaultRhythm: [1, 0, 0, 1, 1]
        },
        {
          id: "between-legs",
          name: "胯下运球",
          tips: ["前后脚站立", "球从胯下穿过", "两侧交替接球", "保持节奏稳定"],
          defaultRhythm: [1, 0, 0, 1, 1]
        },
        {
          id: "behind-back",
          name: "背后运球",
          tips: ["身体略前倾", "球从背后绕过", "接球手提前到位", "幅度要大"],
          defaultRhythm: [1, 0, 0, 1, 1]
        },
        {
          id: "spin-move",
          name: "转身运球",
          tips: ["以前脚为轴转身", "球跟着身体转", "转身后加速推球", "保持重心稳定"],
          defaultRhythm: [1, 1, 1, 1]
        },
        {
          id: "double-ball-sync",
          name: "双球同步",
          tips: ["双手各持一球", "同时运球同时弹起", "高度保持一致", "从慢速开始"],
          defaultRhythm: [1, 1, 1, 1]
        },
        {
          id: "double-ball-alternate",
          name: "双球交替",
          tips: ["双手各持一球", "交替运球左右相反", "节奏稳定", "眼睛平视"],
          defaultRhythm: [1, 1, 1, 1]
        }
      ]
    },
    {
      id: "moving",
      name: "行进间运球",
      description: "边跑边运，提升实战推进能力",
      drills: [
        {
          id: "straight-push",
          name: "直线推进",
          tips: ["球推出去在身体前方", "跑起来而不是走", "球不要弹太高", "目视前方"],
          defaultRhythm: [1, 1, 1, 1]
        },
        {
          id: "speed-change",
          name: "变速运球",
          tips: ["慢速运 3-4 下突然加速", "加速时球推出去", "减速时球拉回体侧", "节奏变化要突然"],
          defaultRhythm: [1, 0, 0, 1, 0, 0, 1, 1]
        },
        {
          id: "moving-crossover",
          name: "行进间体前变向",
          tips: ["减速做变向", "变向同时变方向跑", "变向后加速", "重心先于球移动"],
          defaultRhythm: [1, 0, 0, 1, 1]
        },
        {
          id: "moving-between-legs",
          name: "行进间胯下",
          tips: ["步伐配合胯下动作", "前脚落地同时球穿胯下", "换手后加速", "保持流畅"],
          defaultRhythm: [1, 0, 0, 1, 1]
        },
        {
          id: "moving-behind-back",
          name: "行进间背后",
          tips: ["跑动中球从背后绕过", "换手后推球加速", "身体不要停顿", "幅度自然"],
          defaultRhythm: [1, 0, 0, 1, 1]
        },
        {
          id: "zigzag",
          name: "Z字形变向推进",
          tips: ["45度角变向前进", "每次变向用不同动作", "变向后加速2-3步", "模拟实战过人路线"],
          defaultRhythm: [1, 1, 1, 1]
        }
      ]
    },
    {
      id: "rhythm",
      name: "节奏运球",
      description: "用节奏变化迷惑防守，核心技巧",
      drills: [
        {
          id: "even-beat",
          name: "均匀节拍运球",
          tips: ["跟着节拍器匀速运球", "保持每一下力度一致", "从慢到快逐步提升 BPM", "注意节奏的稳定性"],
          defaultRhythm: [1, 1, 1, 1]
        },
        {
          id: "slow-fast-fast",
          name: "慢快快节奏",
          tips: ["一下慢两下快循环", "慢的那下稍用力", "快的两下轻柔控制", "感受节奏的韵律"],
          defaultRhythm: [1, 0, 0, 1, 1]
        },
        {
          id: "slow-slow-fast-fast",
          name: "慢慢快快节奏",
          tips: ["两下慢两下快循环", "节奏感像\"等一等-走走\"", "身体跟着节奏起伏", "保持重心稳定"],
          defaultRhythm: [1, 0, 0, 1, 0, 0, 1, 1]
        },
        {
          id: "hesitation",
          name: "犹豫步运球",
          tips: ["运球突然停顿", "停顿时球停在手中", "然后突然加速推进", "用节奏骗防守"],
          defaultRhythm: [1, 1, 1, 0, 0]
        },
        {
          id: "stop-burst",
          name: "停顿-爆发",
          tips: ["匀速运球突然停住", "停 1-2 拍后突然加速", "模拟实战急停急起", "重心控制是关键"],
          defaultRhythm: [1, 1, 1, 1, 0, 0]
        }
      ]
    },
    {
      id: "combo",
      name: "实战组合运球",
      description: "串联多个动作，模拟实战过人",
      drills: [
        {
          id: "crossover-between-legs",
          name: "体前+胯下",
          tips: ["先做体前变向", "紧接胯下运球", "两个动作无缝连接", "重心保持低"],
          defaultRhythm: [1, 0, 0, 1, 1]
        },
        {
          id: "hesitation-crossover",
          name: "犹豫步+crossover",
          tips: ["先做犹豫步停顿", "防守重心偏移后立刻 crossover", "动作要快要果断", "眼睛观察防守"],
          defaultRhythm: [1, 1, 1, 0, 0]
        },
        {
          id: "behind-back-spin",
          name: "背后+转身",
          tips: ["背后运球吸引防守", "紧接转身过人", "两个动作方向相反制造空间", "转身后加速"],
          defaultRhythm: [1, 0, 0, 1, 1]
        },
        {
          id: "continuous-crossover",
          name: "连续变向过人",
          tips: ["串联 3-4 个不同变向动作", "动作之间不停顿", "模拟实战面对防守连续摆脱", "保持重心低和稳"],
          defaultRhythm: [1, 1, 1, 1]
        },
        {
          id: "double-crossover-between-legs",
          name: "体前+体前+胯下",
          tips: ["连续两次体前变向", "第三下胯下突破", "节奏变化迷惑防守", "最后一下加速"],
          defaultRhythm: [1, 0, 0, 1, 1]
        },
        {
          id: "freestyle",
          name: "自由组合",
          tips: ["自选动作随意组合", "跟着节奏即兴发挥", "重点练衔接流畅度", "享受运球的感觉"],
          defaultRhythm: [1, 1, 1, 1]
        }
      ]
    }
  ]
}
