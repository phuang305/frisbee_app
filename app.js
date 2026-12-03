(function () {
  const STORAGE_KEY = 'ultimate_os_state_v1';
  const PLAN = window.ULTIMATE_PLAN;

  const todayDate = new Date();
  const formatDateKey = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };
  const todayKey = formatDateKey(todayDate);

  function getDefaultState() {
    const prs = {};
    Object.entries(PLAN.profile.baseline).forEach(([k, info]) => {
      prs[k] = [{ date: todayKey, value: info.value, note: info.note }];
    });
    return {
      currentWeek: 1,
      selectedDayOfWeek: todayDate.getDay(),
      stretchMode: 'warmup',
      checkins: {},
      workouts: {},
      nutrition: {},
      notes: {},
      prs
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      return { ...getDefaultState(), ...parsed };
    } catch {
      return getDefaultState();
    }
  }

  let state = loadState();
  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // Toast 提示
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2200);
  }

  // 睡眠时长计算（支持跨午夜，如 23:15 -> 07:00）
  function calcSleepHours(bedtime, waketime) {
    if (!bedtime || !waketime) return 0;
    const [bh, bm] = bedtime.split(':').map(Number);
    const [wh, wm] = waketime.split(':').map(Number);
    let diffMin = wh * 60 + wm - (bh * 60 + bm);
    if (diffMin <= 0) diffMin += 24 * 60;
    return Math.round((diffMin / 60) * 10) / 10;
  }

  // 绿/黄/红灯恢复评估引擎
  function evaluateReadiness(sleepHours, fatigue, hamstringPain) {
    if (sleepHours < 6.5 || fatigue >= 5 || hamstringPain >= 5) {
      return {
        level: 'red',
        label: '红灯 · 恢复保护',
        advice:
          '⚠️ 触发恢复保护模式：睡眠严重不足或大腿后侧/身体极度疲劳。今天取消大重量深蹲/RDL与冲刺，仅做等长臀桥激活、关节活动度与站姿传盘！'
      };
    }
    if (sleepHours < 7.5 || fatigue >= 4 || hamstringPain >= 3) {
      return {
        level: 'yellow',
        label: '黄灯 · 适度减量',
        advice:
          '⚡ 触发减量保护模式：建议辅助动作减少 1 组，冲刺控制在 75-80% 渐进跑，避免爆发性急停，练后务必做髋屈肌与温和滑行拉伸。'
      };
    }
    return {
      level: 'green',
      label: '绿灯 · 状态极佳',
      advice:
        '✅ 恢复状态优秀！今天可按课表全量执行，保持动作规范并稳步推进渐进超负荷。'
    };
  }

  // Tab 切换
  const tabTitles = {
    today: '今日训练',
    sleep: '睡眠与恢复',
    plan: '16周课表与防伤',
    stats: 'PR数据与备份'
  };

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('.nav-item').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${target}`).classList.add('active');
      document.getElementById('header-title').textContent = tabTitles[target];
      if (target === 'sleep') renderSleepTab();
      if (target === 'plan') renderPlanTab();
      if (target === 'stats') renderStatsTab();
    });
  });

  // 头部周次切换按钮直接跳转到课表 Tab
  document.getElementById('btn-phase-pill').addEventListener('click', () => {
    const nextWeek = state.currentWeek >= 16 ? 1 : state.currentWeek + 1;
    state.currentWeek = nextWeek;
    saveState();
    updateWeekLabel();
    showToast(`已切换至第 ${nextWeek} 周${nextWeek % 4 === 0 ? ' (Deload 减量周)' : ''}`);
    renderPlanTab();
  });

  function updateWeekLabel() {
    document.getElementById('current-week-label').textContent = state.currentWeek;
  }

  // 渲染星期条 (周一到周日顺序)
  const dayOrder = [1, 2, 3, 4, 5, 6, 0];
  function renderDayStrip() {
    const container = document.getElementById('day-strip');
    container.innerHTML = '';
    dayOrder.forEach((dow) => {
      const dayInfo = PLAN.days[dow];
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `day-chip ${state.selectedDayOfWeek === dow ? 'active' : ''}`;
      const isToday = dow === todayDate.getDay();
      chip.innerHTML = `<span>${isToday ? '今天' : '周'}</span><strong>${dayInfo.short}</strong>`;
      chip.addEventListener('click', () => {
        state.selectedDayOfWeek = dow;
        saveState();
        renderDayStrip();
        renderWorkoutList();
        renderNutritionCard();
      });
      container.appendChild(chip);
    });
  }

  // 晨起打卡逻辑
  const inputBed = document.getElementById('input-bedtime');
  const inputWake = document.getElementById('input-waketime');
  const inputQuality = document.getElementById('input-sleep-quality');
  const inputFatigue = document.getElementById('input-fatigue');
  const inputHamPain = document.getElementById('input-hamstring-pain');
  const painValLabel = document.getElementById('hamstring-pain-val');
  const calcHoursEl = document.getElementById('calc-sleep-hours');

  function refreshCheckinPreview() {
    const hrs = calcSleepHours(inputBed.value, inputWake.value);
    calcHoursEl.textContent = hrs.toFixed(1);
    painValLabel.textContent = `${inputHamPain.value} / 10`;

    const existing = state.checkins[todayKey];
    const badge = document.getElementById('readiness-badge');
    const adviceEl = document.getElementById('readiness-advice');

    const evalRes = evaluateReadiness(
      hrs,
      Number(inputFatigue.value),
      Number(inputHamPain.value)
    );
    badge.className = `status-pill ${evalRes.level}`;
    badge.textContent = existing ? evalRes.label : `${evalRes.label} (预览)`;
    adviceEl.className = `readiness-advice ${evalRes.level}`;
    adviceEl.textContent = evalRes.advice;
  }

  function initCheckinForm() {
    document.getElementById('today-date-str').textContent = `${todayKey} · 晨起状态`;
    const saved = state.checkins[todayKey];
    if (saved) {
      inputBed.value = saved.bedtime;
      inputWake.value = saved.waketime;
      inputQuality.value = String(saved.quality);
      inputFatigue.value = String(saved.fatigue);
      inputHamPain.value = String(saved.hamstringPain);
    }
    refreshCheckinPreview();
  }

  [inputBed, inputWake, inputQuality, inputFatigue, inputHamPain].forEach((el) => {
    el.addEventListener('input', refreshCheckinPreview);
  });

  document.getElementById('btn-save-checkin').addEventListener('click', () => {
    const sleepHours = calcSleepHours(inputBed.value, inputWake.value);
    const fatigue = Number(inputFatigue.value);
    const hamstringPain = Number(inputHamPain.value);
    const evalRes = evaluateReadiness(sleepHours, fatigue, hamstringPain);

    state.checkins[todayKey] = {
      date: todayKey,
      bedtime: inputBed.value,
      waketime: inputWake.value,
      sleepHours,
      quality: Number(inputQuality.value),
      fatigue,
      hamstringPain,
      level: evalRes.level
    };
    saveState();
    refreshCheckinPreview();
    showToast(`已保存：睡 ${sleepHours}h · ${evalRes.label}`);
  });

  // 热身/拉伸引导
  function renderStretches() {
    const listEl = document.getElementById('stretch-list');
    const items = PLAN.stretches[state.stretchMode];
    listEl.innerHTML = '';
    items.forEach((item) => {
      const div = document.createElement('div');
      div.className = 'stretch-item';
      div.innerHTML = `
        <div>
          <h4>${item.name}</h4>
          <p>${item.detail}</p>
        </div>
        <button type="button" class="stretch-timer-btn">${item.seconds}s 计时</button>
      `;
      div.querySelector('.stretch-timer-btn').addEventListener('click', () => {
        startRestTimer(item.seconds);
        showToast(`开始计时：${item.name} (${item.seconds}秒)`);
      });
      listEl.appendChild(div);
    });
  }

  document.querySelectorAll('.seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.stretchMode = btn.dataset.stretchMode;
      saveState();
      renderStretches();
    });
  });

  // 今日训练动作清单
  function getWorkoutRecordKey(dow) {
    return `${todayKey}_d${dow}`;
  }

  function renderWorkoutList() {
    const dow = state.selectedDayOfWeek;
    const dayData = PLAN.days[dow];
    const isDeload = state.currentWeek % 4 === 0;
    document.getElementById('workout-day-title').textContent =
      dayData.title + (isDeload ? ' [Deload 减量周]' : '');
    document.getElementById('workout-day-meta').textContent = dayData.meta;

    const recordKey = getWorkoutRecordKey(dow);
    if (!state.workouts[recordKey]) state.workouts[recordKey] = {};
    const dayRecord = state.workouts[recordKey];

    const listEl = document.getElementById('exercise-list');
    listEl.innerHTML = '';

    let doneSets = 0;
    let totalSets = 0;

    dayData.exercises.forEach((ex) => {
      const actualSets = isDeload && ex.sets > 2 ? ex.sets - 1 : ex.sets;
      totalSets += actualSets;

      if (!dayRecord[ex.id]) {
        dayRecord[ex.id] = Array.from({ length: actualSets }, () => ({
          weight: ex.defaultWeight || '',
          reps: ex.reps,
          done: false
        }));
      }
      // 同步组数（如从普通周切换到减量周）
      const setsArr = dayRecord[ex.id];
      const exDoneCount = setsArr.slice(0, actualSets).filter((s) => s.done).length;
      doneSets += exDoneCount;

      const card = document.createElement('div');
      card.className = `exercise-card ${exDoneCount === actualSets ? 'completed' : ''}`;
      card.innerHTML = `
        <div class="ex-top">
          <div>
            <span class="ex-tag ${ex.tagType}">${ex.tag}</span>
            <div class="ex-title">${ex.name}</div>
          </div>
          <div class="ex-prescription">${actualSets} 组 × ${ex.reps}</div>
        </div>
        <div class="ex-cue">💡 ${ex.cue}</div>
        <div class="set-rows"></div>
      `;

      const rowsContainer = card.querySelector('.set-rows');
      for (let i = 0; i < actualSets; i++) {
        if (!setsArr[i]) {
          setsArr[i] = { weight: ex.defaultWeight || '', reps: ex.reps, done: false };
        }
        const s = setsArr[i];
        const row = document.createElement('div');
        row.className = 'set-row';
        row.innerHTML = `
          <span class="set-num">第${i + 1}组</span>
          <input type="number" step="0.5" placeholder="kg/0" value="${s.weight}" aria-label="重量" />
          <input type="text" placeholder="次数/秒" value="${s.reps}" aria-label="次数" />
          <button type="button" class="set-check ${s.done ? 'checked' : ''}">${s.done ? '✓' : '○'}</button>
        `;
        const [wInput, rInput] = row.querySelectorAll('input');
        const checkBtn = row.querySelector('.set-check');

        wInput.addEventListener('change', () => {
          s.weight = wInput.value;
          saveState();
        });
        rInput.addEventListener('change', () => {
          s.reps = rInput.value;
          saveState();
        });
        checkBtn.addEventListener('click', () => {
          s.done = !s.done;
          saveState();
          renderWorkoutList();
          if (s.done) {
            startRestTimer(90);
          }
        });
        rowsContainer.appendChild(row);
      }

      listEl.appendChild(card);
    });

    document.getElementById('workout-progress-text').textContent = `${doneSets}/${totalSets} 组完成`;
    document.getElementById('input-workout-notes').value = state.notes[recordKey] || '';
  }

  document.getElementById('btn-save-notes').addEventListener('click', () => {
    const recordKey = getWorkoutRecordKey(state.selectedDayOfWeek);
    state.notes[recordKey] = document.getElementById('input-workout-notes').value;
    saveState();
    showToast('今日训练笔记已保存');
  });

  // 浮动组间休息计时器
  let timerSeconds = 90;
  let timerInterval = null;
  let timerRunning = false;
  const countdownEl = document.getElementById('timer-countdown');
  const toggleBtn = document.getElementById('btn-timer-toggle');

  function updateTimerDisplay() {
    const m = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
    const s = String(timerSeconds % 60).padStart(2, '0');
    countdownEl.textContent = `${m}:${s}`;
  }

  function stopRestTimer() {
    clearInterval(timerInterval);
    timerRunning = false;
    toggleBtn.textContent = '开始';
  }

  function startRestTimer(sec) {
    stopRestTimer();
    if (typeof sec === 'number') timerSeconds = sec;
    updateTimerDisplay();
    timerRunning = true;
    toggleBtn.textContent = '暂停';
    timerInterval = setInterval(() => {
      if (timerSeconds <= 1) {
        timerSeconds = 0;
        updateTimerDisplay();
        stopRestTimer();
        showToast('⏰ 计时结束，准备下一组！');
        if (navigator.vibrate) navigator.vibrate([150, 80, 150]);
        return;
      }
      timerSeconds -= 1;
      updateTimerDisplay();
    }, 1000);
  }

  document.querySelectorAll('.timer-preset').forEach((btn) => {
    btn.addEventListener('click', () => {
      startRestTimer(Number(btn.dataset.sec));
    });
  });

  toggleBtn.addEventListener('click', () => {
    if (timerRunning) {
      stopRestTimer();
    } else {
      if (timerSeconds <= 0) timerSeconds = 90;
      startRestTimer(timerSeconds);
    }
  });

  // TAB 2: 睡眠与恢复渲染
  function renderSleepTab() {
    const entries = Object.values(state.checkins).sort((a, b) => a.date.localeCompare(b.date));
    const last7 = entries.slice(-7);
    const last14 = entries.slice(-14);

    const avg7 = last7.length
      ? (last7.reduce((sum, x) => sum + x.sleepHours, 0) / last7.length).toFixed(1)
      : '--';
    const greenCount = last14.filter((x) => x.level === 'green').length;

    document.getElementById('sleep-avg-7d').textContent = `${avg7} h`;
    document.getElementById('sleep-green-days').textContent = `${greenCount} 天`;

    const chartEl = document.getElementById('sleep-chart-container');
    if (last14.length === 0) {
      chartEl.innerHTML = '<p class="muted" style="padding: 30px 0; text-align:center;">暂无睡眠打卡记录，请先在「今日」页完成晨起打卡。</p>';
    } else {
      const w = 320;
      const h = 140;
      const barW = Math.max(12, Math.floor((w - 20) / last14.length) - 6);
      const maxH = 10;
      const goalY = h - 20 - (7.5 / maxH) * (h - 35);
      const bars = last14
        .map((item, idx) => {
          const x = 14 + idx * (barW + 6);
          const barH = Math.min(h - 35, (item.sleepHours / maxH) * (h - 35));
          const y = h - 20 - barH;
          const color =
            item.level === 'green' ? '#22c55e' : item.level === 'yellow' ? '#eab308' : '#ef4444';
          return `
            <rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="4" fill="${color}" opacity="0.88" />
            <text x="${x + barW / 2}" y="${h - 5}" text-anchor="middle" fill="#94a3b8" font-size="9">${item.date.slice(5)}</text>
          `;
        })
        .join('');

      chartEl.innerHTML = `
        <svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}">
          <line x1="8" y1="${goalY}" x2="${w - 8}" y2="${goalY}" stroke="#38bdf8" stroke-dasharray="4 4" stroke-width="1.2" />
          ${bars}
        </svg>
      `;
    }

    const histEl = document.getElementById('sleep-history-list');
    histEl.innerHTML = '';
    if (entries.length === 0) {
      histEl.innerHTML = '<p class="muted">暂无历史记录</p>';
      return;
    }
    entries
      .slice()
      .reverse()
      .slice(0, 14)
      .forEach((item) => {
        const div = document.createElement('div');
        div.className = 'history-item';
        const badgeColor =
          item.level === 'green' ? 'green' : item.level === 'yellow' ? 'yellow' : 'red';
        div.innerHTML = `
          <div>
            <strong>${item.date}</strong> · ${item.bedtime} → ${item.waketime}
            <div class="muted">睡 ${item.sleepHours}h · 疲劳 ${item.fatigue}/5 · 大腿后侧 ${item.hamstringPain}/10</div>
          </div>
          <span class="status-pill ${badgeColor}">${item.sleepHours}h</span>
        `;
        histEl.appendChild(div);
      });
  }

  // TAB 3: 课表与防伤库
  function renderPlanTab() {
    const currentPhase = Math.ceil(state.currentWeek / 4);
    const selector = document.getElementById('phase-selector');
    selector.innerHTML = '';
    PLAN.phases.forEach((ph) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `phase-btn ${currentPhase === ph.id ? 'active' : ''}`;
      btn.innerHTML = `<strong>${ph.name}</strong><span>${ph.short}</span>`;
      btn.addEventListener('click', () => {
        state.currentWeek = (ph.id - 1) * 4 + 1;
        saveState();
        updateWeekLabel();
        renderPlanTab();
        renderWorkoutList();
        showToast(`已切换至 ${ph.name}`);
      });
      selector.appendChild(btn);
    });
    const activePhaseObj = PLAN.phases.find((p) => p.id === currentPhase) || PLAN.phases[0];
    document.getElementById('phase-description').textContent = activePhaseObj.desc;

    const hrList = document.getElementById('hr-zones-list');
    hrList.innerHTML = PLAN.hrZones
      .map(
        (z) => `
      <div class="hr-row">
        <div><strong>${z.zone}</strong><div class="muted">${z.desc}</div></div>
        <span class="ex-prescription">${z.range}</span>
      </div>
    `
      )
      .join('');
  }

  // TAB 4: 数据与备份
  function renderStatsTab() {
    const grid = document.getElementById('pr-grid');
    grid.innerHTML = '';
    Object.entries(PLAN.profile.baseline).forEach(([key, info]) => {
      const list = state.prs[key] || [{ value: info.value }];
      const latest = list[list.length - 1];
      const card = document.createElement('div');
      card.className = 'pr-item';
      const displayVal =
        key === 'run1000'
          ? `${Math.floor(latest.value / 60)}分${String(Math.round(latest.value % 60)).padStart(2, '0')}秒`
          : `${latest.value} ${info.unit}`;
      card.innerHTML = `
        <span>${info.label}</span>
        <strong>${displayVal}</strong>
        <div class="muted">${latest.note || ''}</div>
      `;
      grid.appendChild(card);
    });
    renderPrChart();
  }

  function renderPrChart() {
    const key = document.getElementById('pr-chart-select').value;
    const list = state.prs[key] || [];
    const container = document.getElementById('pr-chart-container');
    if (list.length < 2) {
      container.innerHTML = `<p class="muted" style="padding: 28px 0; text-align:center;">当前仅 1 条基准记录（${list[0]?.value ?? '--'}），点击右上角「+ 更新记录」后即可生成变化曲线。</p>`;
      return;
    }
    const w = 320;
    const h = 140;
    const vals = list.map((x) => Number(x.value));
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const span = max - min || 1;
    const pts = list
      .map((item, idx) => {
        const x = 20 + (idx / (list.length - 1)) * (w - 40);
        const y = h - 24 - ((item.value - min) / span) * (h - 46);
        return `${x},${y}`;
      })
      .join(' ');
    container.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}">
        <polyline fill="none" stroke="#38bdf8" stroke-width="2.5" points="${pts}" />
      </svg>
    `;
  }

  document.getElementById('pr-chart-select').addEventListener('change', renderPrChart);

  // PR 弹窗
  const prModal = document.getElementById('pr-modal');
  document.getElementById('btn-add-pr').addEventListener('click', () => prModal.classList.remove('hidden'));
  document.getElementById('pr-modal-close').addEventListener('click', () => prModal.classList.add('hidden'));
  document.getElementById('modal-pr-cancel').addEventListener('click', () => prModal.classList.add('hidden'));
  document.getElementById('modal-pr-save').addEventListener('click', () => {
    const key = document.getElementById('modal-pr-key').value;
    const val = parseFloat(document.getElementById('modal-pr-value').value);
    const note = document.getElementById('modal-pr-note').value.trim();
    if (Number.isNaN(val)) {
      showToast('请输入有效数值');
      return;
    }
    if (!state.prs[key]) state.prs[key] = [];
    state.prs[key].push({ date: todayKey, value: val, note });
    saveState();
    prModal.classList.add('hidden');
    document.getElementById('modal-pr-value').value = '';
    document.getElementById('modal-pr-note').value = '';
    renderStatsTab();
    showToast('新 PR 已记录！');
  });

  // JSON 导出 / 导入
  document.getElementById('btn-export-json').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ultimate-os-backup-${todayKey}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('已导出 JSON 备份文件');
  });

  document.getElementById('input-import-json').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (!imported || typeof imported !== 'object') throw new Error('Invalid');
        state = { ...getDefaultState(), ...imported };
        saveState();
        initAll();
        showToast('数据已成功恢复！');
      } catch {
        showToast('备份文件格式有误');
      }
    };
    reader.readAsText(file);
  });

  // 注册 Service Worker（仅在 http/https 下生效）
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // 今日饮食与塑形打卡
  function renderNutritionCard() {
    const isRestDay = state.selectedDayOfWeek === 0;
    const cfg = isRestDay ? PLAN.nutrition.restDay : PLAN.nutrition.trainingDay;
    const badge = document.getElementById('nutrition-day-badge');
    badge.textContent = cfg.label;
    badge.className = `status-pill ${isRestDay ? 'yellow' : 'green'}`;
    document.getElementById('nutrition-macro-line').textContent =
      `${cfg.kcal} · 蛋白 ${cfg.protein} · 碳水 ${cfg.carbs}`;
    document.getElementById('nutrition-tip').textContent = `🥗 ${cfg.tip}`;

    const nutKey = `${todayKey}_d${state.selectedDayOfWeek}`;
    if (!state.nutrition) state.nutrition = {};
    if (!state.nutrition[nutKey]) state.nutrition[nutKey] = {};
    const record = state.nutrition[nutKey];

    const listEl = document.getElementById('nutrition-checklist');
    listEl.innerHTML = '';
    PLAN.nutrition.checklist.forEach((item) => {
      const checked = Boolean(record[item.id]);
      const row = document.createElement('div');
      row.className = `nutrition-item ${checked ? 'checked' : ''}`;
      row.innerHTML = `
        <span class="nut-box">${checked ? '✓' : ''}</span>
        <span>${item.label}</span>
      `;
      row.addEventListener('click', () => {
        record[item.id] = !record[item.id];
        saveState();
        renderNutritionCard();
      });
      listEl.appendChild(row);
    });
  }

  function initAll() {
    updateWeekLabel();
    renderDayStrip();
    initCheckinForm();
    renderStretches();
    renderWorkoutList();
    renderNutritionCard();
  }

  initAll();
})();
