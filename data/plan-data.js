window.ULTIMATE_PLAN = {
  profile: {
    heightCm: 180,
    weightKg: 72,
    maxHr: 188,
    baseline: {
      squat: { label: '深蹲', unit: 'kg', value: 60, note: '60kg × 6 (基线)' },
      bench: { label: '卧推', unit: 'kg', value: 40, note: '40kg × 8 (基线)' },
      pulldown: { label: '高位下拉', unit: 'lbs', value: 80, note: '80lbs × 10 (基线)' },
      sprint100: { label: '100m 冲刺', unit: 's', value: 13.5, note: '约 13.5s (基线)' },
      run1000: { label: '1000m 耐力', unit: 's', value: 210, note: '3分30秒 (基线)' },
      weight: { label: '体重', unit: 'kg', value: 72, note: '初始体重' }
    }
  },
  hrZones: [
    { zone: 'Z1 恢复区', range: '< 130 bpm', desc: '热身、慢走、主动恢复' },
    { zone: 'Z2 有氧基础', range: '131 – 148 bpm', desc: '轻松跑、站姿传盘' },
    { zone: 'Z3 节奏区', range: '149 – 162 bpm', desc: '中等强度羽毛球、连续跑接' },
    { zone: 'Z4 乳酸阈值', range: '163 – 175 bpm', desc: '持续盯人防守、高强度切入' },
    { zone: 'Z5 极限冲刺', range: '176 – 188 bpm', desc: 'RSA 反复冲刺、全场高压回合' }
  ],
  nutrition: {
    trainingDay: {
      label: '训练日 · 供能增肌',
      kcal: '2750–2900 kcal',
      protein: '130–145g',
      carbs: '340–380g',
      fat: '65–75g',
      tip: '碳水跟练走！早训前吃1根香蕉，练后补足蛋奶+主食，助力力量增长与肌肉修复。'
    },
    restDay: {
      label: '休息日 · 控脂塑形',
      kcal: '2400–2500 kcal',
      protein: '130–145g',
      carbs: '240–270g',
      fat: '75–85g',
      tip: '蛋白质保持不降（130g+），正餐主食比训练日少半拳，多吃蔬菜与优质脂肪。'
    },
    checklist: [
      { id: 'nut-pre', label: '早训/场地前垫餐（香蕉/全麦面包，不空腹硬扛）' },
      { id: 'nut-protein', label: '全天蛋白质达标（130–145g：鸡蛋+牛奶+鸡胸/牛肉/鱼虾）' },
      { id: 'nut-carbs', label: '碳水跟练分配（训练日足量主食，休息日主食减半拳）' },
      { id: 'nut-water', label: '饮水 2.5L+ 与足量蔬菜（出汗多补电解质，可选肌酸 5g）' }
    ]
  },
  phases: [
    {
      id: 1,
      name: '第 1 阶段 · W1-W4',
      short: '重启与防伤基础',
      desc: 'W1-W2 冲刺限速 75-85%，用等长臀桥与慢速离心重建大腿后侧耐受；建立深蹲/单腿稳定模式与基础防守滑步。第 4 周为减量周。'
    },
    {
      id: 2,
      name: '第 2 阶段 · W5-W8',
      short: '最大力量与变向',
      desc: '深蹲向 75-85kg 推进，引入斜面台阶蹲与辅助北欧离心弯举护膝；强化急停减速、Mark 防破防与转髋追防。第 8 周为减量周。'
    },
    {
      id: 3,
      name: '第 3 阶段 · W9-W12',
      short: '爆发力与 Hybrid',
      desc: '引入跳跃稳停（Plyo）、10-20m 反应起动与高速接盘转身 Huck；周六升级为双组 RSA 反复冲刺。第 12 周为减量周。'
    },
    {
      id: 4,
      name: '第 4 阶段 · W13-W16',
      short: '赛前峰值与整合',
      desc: '降低力量组数保持快速推起，全面对标 7v7 高压盯人防守与 Turnover 后 Hybrid 反击转换。第 16 周为赛前减量周。'
    }
  ],
  stretches: {
    warmup: [
      {
        name: '泡沫轴轻滚（臀+大腿前/外+小腿）',
        detail: '每处 30-45 秒。若大腿后侧发紧，只滚臀部和小腿，不要猛压大腿后侧痛点。',
        seconds: 90
      },
      {
        name: '世界最伟大拉伸 (World\'s Greatest Stretch)',
        detail: '大弓步，同侧手肘下探近脚背，再向天花板转体打开胸椎，左右各 5 次。',
        seconds: 60
      },
      {
        name: '90/90 髋关节内外旋切换',
        detail: '坐姿双腿呈两个 90°，缓慢左右翻膝切换，每侧 6 次，提升防守与 Pivot 转髋。',
        seconds: 45
      },
      {
        name: '垫高单/双腿臀桥等长保持',
        detail: '脚跟略往前放，抬臀保持 30 秒 × 2 组，安全激活大腿后侧与臀部。',
        seconds: 30
      },
      {
        name: '脚踝弹簧跳 (Pogo Hops)',
        detail: '双脚前脚掌高频小幅弹跳 20 次 × 2 组，唤醒跟腱与膝关节弹性。',
        seconds: 30
      }
    ],
    cooldown: [
      {
        name: '跪姿髋屈肌拉伸 (Couch Stretch 简化版)',
        detail: '单膝跪地弓步，收紧臀部骨盆微后倾，感受前侧大腿根牵拉。解放骨盆前倾对大腿后侧的拉扯！',
        seconds: 45
      },
      {
        name: '仰卧 4 字臀肌拉伸',
        detail: '仰卧将右脚踝搭在左膝上，双手抱左腿轻拉向胸口，每侧 45 秒。',
        seconds: 45
      },
      {
        name: '温和腘绳肌滑行 (Flossing，替代压腿)',
        detail: '仰卧双手托住大腿后侧保持垂直，缓慢伸直小腿到微酸（绝不刺痛），勾脚 1 秒后放下，每侧 10 次。',
        seconds: 45
      },
      {
        name: '推墙小腿拉伸（直膝 + 微屈膝）',
        detail: '先直膝拉伸腓肠肌 30 秒，再微屈后膝拉伸比目鱼肌 30 秒，保护跟腱。',
        seconds: 30
      },
      {
        name: '门框/墙角胸肩拉伸',
        detail: '小臂贴墙角身体前倾，缓解投掷与卧推后的圆肩紧张。',
        seconds: 45
      }
    ]
  },
  days: {
    1: {
      short: '一',
      title: '周一 · 下肢力量与膝/腘绳肌防伤',
      meta: '早训（健身房）· 约 60 分钟',
      exercises: [
        {
          id: 'mon-squat',
          name: '杠铃深蹲',
          tag: '主项力量',
          tagType: 'strength',
          sets: 4,
          reps: '6-8次',
          defaultWeight: 55,
          cue: '先折髋再屈膝，膝盖始终对准第2-3脚趾，严禁内扣。Phase 1 从 55kg 找深度，每周 +2.5kg。'
        },
        {
          id: 'mon-ham',
          name: '臀桥等长保持(W1-2) / 慢速RDL(W3+)',
          tag: '腘绳肌防伤',
          tagType: 'prehab',
          sets: 3,
          reps: '35秒 / 8次',
          defaultWeight: 20,
          cue: 'W1-W2 做脚跟垫高臀桥静力保持 35 秒镇痛；W3 起改用 20-40kg 哑铃/杠铃做 3 秒慢下放 RDL。'
        },
        {
          id: 'mon-bss',
          name: '保加利亚分腿蹲',
          tag: '单腿护膝',
          tagType: 'prehab',
          sets: 3,
          reps: '8次/侧',
          defaultWeight: 10,
          cue: '模拟飞盘急停与发力单腿负荷。前脚踩实，躯干微前倾，下放控制 2 秒。'
        },
        {
          id: 'mon-ecc-curl',
          name: '滑动离心腿弯举 / 辅助北欧弯举',
          tag: '离心制动',
          tagType: 'prehab',
          sets: 3,
          reps: '6-8次',
          defaultWeight: 0,
          cue: '仰卧用毛巾或健身球缓慢伸直双腿（3-4秒），感受大腿后侧在拉长时发力刹车；有酸痛感时缩小幅度。'
        },
        {
          id: 'mon-tib',
          name: '靠墙胫骨前肌抬脚尖 + Pallof Press',
          tag: '踝稳+抗旋',
          tagType: 'prehab',
          sets: 3,
          reps: '15次+10次/侧',
          defaultWeight: 10,
          cue: '靠墙抬脚尖防胫骨疼痛；弹力带/绳索抗旋转推举保护投掷时的腰椎与膝盖。'
        }
      ]
    },
    2: {
      short: '二',
      title: '周二 · 速度爆发 + 防守步法 + 传接',
      meta: '下午（田径场/草地）· 约 65 分钟',
      exercises: [
        {
          id: 'tue-sprint',
          name: '渐进加速跑 (20-30m)',
          tag: '速度基础',
          tagType: 'speed',
          sets: 5,
          reps: '25m',
          defaultWeight: 0,
          cue: 'W1 限速 75%，W2 限速 80-85%，前 10m 逐步提速，禁止冷肌肉猛蹬起跑。组间慢走休 90 秒。'
        },
        {
          id: 'tue-mark',
          name: '新人防守 1：低重心 Mark 横移防破防',
          tag: '防守专项',
          tagType: 'defense',
          sets: 4,
          reps: '20秒',
          defaultWeight: 0,
          cue: '宽站距降重心，绝不交叉步！盯住假想持盘人肩膀/髋部，快速小碎步横向封堵 Forehand/Backhand Break。'
        },
        {
          id: 'tue-openhip',
          name: '新人防守 2：后退转髋追防 (Open-Hip)',
          tag: '防守专项',
          tagType: 'defense',
          sets: 4,
          reps: '2次/侧',
          defaultWeight: 0,
          cue: '后退滑步 3m 后听哨/假想切入信号，迅速打开髋部 180° 转体加速追防 10m，防深场切入必备。'
        },
        {
          id: 'tue-decel',
          name: '10m 急停稳停 / 侧向跳稳停',
          tag: '膝盖保护',
          tagType: 'prehab',
          sets: 4,
          reps: '4次',
          defaultWeight: 0,
          cue: '最后 3 步高频小步降重心刹车，停住静止 1 秒不晃动，臀部后坐吸收冲击。'
        },
        {
          id: 'tue-throw',
          name: 'Break 低手传盘 + 30m Huck 长传',
          tag: 'Handler技术',
          tagType: 'skill',
          sets: 3,
          reps: '15球/组',
          defaultWeight: 0,
          cue: '低手反/正手跨步大且重心低；长传靠蹬地转髋带动大臂鞭打，不靠纯甩肘肩。'
        }
      ]
    },
    3: {
      short: '三',
      title: '周三 · 校队合练（重点实战防守）',
      meta: '晚上队训 · 早晨仅做 15 分钟灵活度激活',
      exercises: [
        {
          id: 'wed-am',
          name: '早晨轻度激活（髋/胸椎/肩袖）',
          tag: '早间激活',
          tagType: 'prehab',
          sets: 2,
          reps: '10分钟',
          defaultWeight: 0,
          cue: '今天有队训，早上不做大重量！做世界最伟大拉伸、90/90 转髋与弹力带肩袖外旋即可。'
        },
        {
          id: 'wed-team',
          name: '校队合练：执行 Force 站位与盯人',
          tag: '团队实战',
          tagType: 'defense',
          sets: 1,
          reps: '全场合练',
          defaultWeight: 0,
          cue: '新人上场以 D-Line 防守为根基：大声喊出 Force 方向、盯人卡内线不失位、Turnover 后果断转进攻。'
        }
      ]
    },
    4: {
      short: '四',
      title: '周四 · 上肢推拉 + 旋转核心 + 护肩',
      meta: '早训（健身房）· 约 55 分钟',
      exercises: [
        {
          id: 'thu-bench',
          name: '杠铃卧推 / 上斜哑铃推',
          tag: '上肢推力',
          tagType: 'strength',
          sets: 4,
          reps: '8次',
          defaultWeight: 40,
          cue: '肩胛骨收紧下沉贴凳，小臂垂直地面。40kg 稳定 8 次后可每次 +2.5kg 递增。'
        },
        {
          id: 'thu-pull',
          name: '高位下拉 / 辅助引体向上',
          tag: '上肢拉力',
          tagType: 'strength',
          sets: 4,
          reps: '8-10次',
          defaultWeight: 36,
          cue: '80lbs 约 36kg，下拉时胸口微挺迎向横杠，感受背阔肌发力，不用手臂硬拽。'
        },
        {
          id: 'thu-row',
          name: '单臂哑铃划船',
          tag: '背部稳定',
          tagType: 'strength',
          sets: 3,
          reps: '10次/侧',
          defaultWeight: 14,
          cue: '核心收紧不借力扭腰，向髋部方向拉起哑铃，强化单侧抗旋转稳定性。'
        },
        {
          id: 'thu-facepull',
          name: '绳索面拉 (Face Pull) + 俯卧 Y-W-T',
          tag: '投掷护肩',
          tagType: 'prehab',
          sets: 3,
          reps: '15次',
          defaultWeight: 15,
          cue: '保护投掷肩袖的核心动作！向额头方向拉并做外旋，大拇指朝后。'
        },
        {
          id: 'thu-rot',
          name: '药球侧向抛投 / 半跪姿绳索伐木',
          tag: '长传爆发',
          tagType: 'speed',
          sets: 3,
          reps: '8次/侧',
          defaultWeight: 10,
          cue: '模拟正反手长传的地面→髋→核心→上肢动力链传递，发力干脆利落。'
        }
      ]
    },
    5: {
      short: '五',
      title: '周五 · 羽毛球 / 攀岩 / 主动恢复',
      meta: '自由时段 · 二选一控量交叉训练',
      exercises: [
        {
          id: 'fri-sport',
          name: '兴趣运动（羽毛球 或 攀岩）',
          tag: '交叉训练',
          tagType: 'skill',
          sets: 1,
          reps: '60-90分钟',
          defaultWeight: 0,
          cue: '羽毛球极练网前步法与反应，若大腿后侧有紧绷感及时减量；攀岩极练抓握与核心，练后务必拉伸前臂与胸肩。'
        },
        {
          id: 'fri-core',
          name: '死虫式 + 侧桥核心巩固（可选）',
          tag: '核心恢复',
          tagType: 'prehab',
          sets: 2,
          reps: '10次/侧',
          defaultWeight: 0,
          cue: '若今天选择纯休息，在家做 10 分钟呼吸与核心控制即可。'
        }
      ]
    },
    6: {
      short: '六',
      title: '周六 · Hybrid 攻防转换 + 镜像防守 + RSA',
      meta: '下午（草地）· 约 70 分钟',
      exercises: [
        {
          id: 'sat-mirror',
          name: '双人镜像盯人 (Mirror Drill)',
          tag: '防守专项',
          tagType: 'defense',
          sets: 5,
          reps: '15秒/组',
          defaultWeight: 0,
          cue: '与同伴面对面 2 米，同伴左右变向假动作，你紧盯对方腹部/髋部贴身跟随，组间休 45 秒。'
        },
        {
          id: 'sat-hybrid',
          name: 'Hybrid 假深切 → 急停回接 → 转身出盘',
          tag: 'Hybrid跑位',
          tagType: 'skill',
          sets: 6,
          reps: '1趟/组',
          defaultWeight: 0,
          cue: '全速假跑深场诱骗防守，骤停三步折返接 Under 回传，接盘后 2 秒内完成下一脚转移。'
        },
        {
          id: 'sat-rsa',
          name: 'RSA 反复冲刺间歇 (15s 冲 / 45s 走)',
          tag: 'Z4-Z5体能',
          tagType: 'speed',
          sets: 6,
          reps: '15秒',
          defaultWeight: 0,
          cue: 'W1-W2 用 75-80% 速度找节奏；W3 起逐步提速至 90%+，心率拉进 165-185 bpm 区间。'
        }
      ]
    },
    0: {
      short: '日',
      title: '周日 · 完全休息 + 睡眠补偿 + 周复盘',
      meta: '全天恢复 · 给肌腱超量恢复时间',
      exercises: [
        {
          id: 'sun-rest',
          name: '泡沫轴放松 + 练后温和拉伸全套',
          tag: '恢复日',
          tagType: 'prehab',
          sets: 1,
          reps: '15-20分钟',
          defaultWeight: 0,
          cue: '重点松解髋屈肌、臀肌与小腿，晚上争取 23:00 前入睡，为周一早训蓄满电量。'
        }
      ]
    }
  }
};
