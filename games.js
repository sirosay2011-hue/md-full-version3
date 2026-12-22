(() => {
  "use strict";

  // ===============================
  // ТЕКСТЫ
  // ===============================

  const T = {
    idle: "Нажми SPACE чтобы начать",
    running: "Игра началась!",
    paused: "Пауза — нажми SPACE",
    over: "GAME OVER! Нажми RESTART",
    win: "ПОБЕДА! Поле заполнено!",
    startTitle: "SOLV GAME",
    startText: "Съешь Uzi — стань длиннее!\nНе врежься в стены и в себя.",
    startBtn: "START",
    pauseTitle: "ПАУЗА",
    pauseText: "Игра остановлена",
    pauseBtn: "ПРОДОЛЖИТЬ",
    overTitle: "GAME OVER",
    winTitle: "ПОБЕДА!",
    overBtn: "ЗАНОВО",
    hintStart: "SPACE / ENTER / ТАП",
    hintOver: "R — заново",
  };

  // ===============================
  // НАСТРОЙКИ ПОЛЯ
  // ===============================

  const COLS = 20;
  const ROWS = 20;
  const BOX = 20;
  const W = COLS * BOX;
  const H = ROWS * BOX;

  const FOOD_PER_LEVEL = 5; // сколько Uzi до следующего уровня
  const MIN_INTERVAL = 55; // самая быстрая скорость (мс на шаг)
  const BONUS_TTL = 30; // сколько шагов живёт золотой шар
  const BONUS_EVERY = 4; // золотой шар после каждых N Uzi

  // ===============================
  // РЕЖИМЫ ИГРЫ
  // ===============================

  const CRATE_BASE = 8; // сколько ящиков на 1 уровне = BASE + PER_LEVEL
  const CRATE_PER_LEVEL = 3; // на сколько больше ящиков с каждым уровнем
  const CRATE_MAX = 40; // потолок
  const CRATE_SAFE_DIST = 5; // ящик не появится ближе этого к голове (в клетках)
  const CRATE_SIZE = 20; // размер одного ящика в crates.png (пиксель-арт 20×20)
  const CRATE_TYPES = 4; // сколько разных ящиков в crates.png

  // foods — сколько Uzi лежит на поле одновременно
  // crates — падают ли случайные ящики
  const MODES = {
    classic: {
      name: "КЛАССИКА",
      foods: 1,
      crates: false,
      perLevel: FOOD_PER_LEVEL,
      bonusEvery: BONUS_EVERY,
      text: "Съешь Uzi — стань длиннее!\nНе врежься в стены и в себя.",
    },
    crates: {
      name: "ЯЩИКИ",
      foods: 1,
      crates: true,
      perLevel: FOOD_PER_LEVEL,
      bonusEvery: BONUS_EVERY,
      text: "В начале каждого уровня на поле\nпоявляются ящики. Не врежься!",
    },
    food: {
      name: "МНОГО ЕДЫ",
      foods: 6,
      crates: false,
      perLevel: 10,
      bonusEvery: 8,
      text: "Сразу 6 Uzi на поле!\nЕшь всех — расти длиннее.",
    },
    chaos: {
      name: "ХАОС",
      foods: 6,
      crates: true,
      perLevel: 10,
      bonusEvery: 8,
      text: "Много Uzi и падающие ящики.\nУспей поесть и не разбейся!",
    },
  };

  const DIRS = {
    UP: { x: 0, y: -1 },
    DOWN: { x: 0, y: 1 },
    LEFT: { x: -1, y: 0 },
    RIGHT: { x: 1, y: 0 },
  };
  const OPPOSITE = { UP: "DOWN", DOWN: "UP", LEFT: "RIGHT", RIGHT: "LEFT" };

  // ===============================
  // DOM
  // ===============================

  const $ = (id) => document.getElementById(id);

  const canvas = $("game");
  const ctx = canvas.getContext("2d");

  const el = {
    score: $("score"),
    best: $("best"),
    level: $("level"),
    length: $("length"),
    message: $("message"),
    overlay: $("overlay"),
    overlayTitle: $("overlayTitle"),
    overlayText: $("overlayText"),
    overlayBtn: $("overlayBtn"),
    overlayHint: $("overlayHint"),
    speed: $("speed"),
    speedValue: $("speedValue"),
    optWrap: $("optWrap"),
    optGrid: $("optGrid"),
    optSound: $("optSound"),
    pauseBtn: $("pauseBtn"),
    restartBtn: $("restartBtn"),
    board: $("board"),
    modes: $("modes"),
    mobile: $("mobileControls"),
  };

  // Чёткая картинка на Retina-экранах
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * DPR;
  canvas.height = H * DPR;

  // ===============================
  // КАРТИНКИ (если файла нет — рисуем запасной вариант)
  // ===============================

  function loadImage(src) {
    const img = new Image();
    img.src = src;
    return img;
  }

  const ready = (img) => img.complete && img.naturalWidth > 0;

  const background = loadImage("background.jpg");
  const cynSheet = loadImage("cyn-centipede.png");
  const cynHeads = loadImage("cyn-head-directions.png");
  const uziFood = loadImage("uzi-food.png");
  const crateSheet = loadImage("crates.png"); // 4 ящика в ряд, каждый 20×20

  // Координаты четырёх голов Cyn на картинке
  const heads = {
    UP: [225, 0, 477, 450],
    DOWN: [861, 0, 451, 482],
    LEFT: [238, 513, 474, 463],
    RIGHT: [847, 513, 466, 480],
  };

  const BODY_SPRITE = [475, 270, 190, 235];
  const TAIL_SPRITE = [1835, 270, 210, 235];

  // ===============================
  // СОХРАНЕНИЕ (рекорд и настройки)
  // ===============================

  const store = {
    get(key, fallback) {
      try {
        const v = localStorage.getItem(key);
        return v === null ? fallback : JSON.parse(v);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {
        /* приватный режим — не страшно */
      }
    },
  };

  const settings = Object.assign(
    { speed: 5, wrap: false, grid: true, sound: true, mode: "classic" },
    store.get("solvGameSettings", {}),
  );
  if (!MODES[settings.mode]) settings.mode = "classic";

  const cfg = () => MODES[settings.mode];
  // У каждого режима свой рекорд (рекорд классики остался прежним)
  const bestKey = (m) => (m === "classic" ? "solvGameBest" : "solvGameBest_" + m);
  let best = Number(store.get(bestKey(settings.mode), 0)) || 0;

  // ===============================
  // ЗВУК (Web Audio, без файлов)
  // ===============================

  let audio = null;

  function beep(freq, dur, type = "square", vol = 0.05, slideTo = null) {
    if (!settings.sound) return;
    try {
      if (!audio) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audio = new AC();
      }
      if (audio.state === "suspended") audio.resume();

      const t = audio.currentTime;
      const osc = audio.createOscillator();
      const gain = audio.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);

      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      osc.connect(gain).connect(audio.destination);
      osc.start(t);
      osc.stop(t + dur);
    } catch {
      /* звук недоступен */
    }
  }

  const sfx = {
    eat: () => {
      beep(520, 0.08, "square", 0.05, 880);
    },
    bonus: () => {
      beep(660, 0.08, "triangle", 0.07);
      setTimeout(() => beep(990, 0.12, "triangle", 0.07), 80);
    },
    level: () => {
      [440, 554, 659, 880].forEach((f, i) =>
        setTimeout(() => beep(f, 0.12, "square", 0.05), i * 90),
      );
    },
    die: () => {
      beep(300, 0.5, "sawtooth", 0.08, 40);
    },
    win: () => {
      [523, 659, 784, 1046, 1318].forEach((f, i) =>
        setTimeout(() => beep(f, 0.18, "triangle", 0.07), i * 120),
      );
    },
    turn: () => {
      beep(220, 0.03, "square", 0.015);
    },
    crate: () => {
      beep(140, 0.09, "square", 0.035, 70);
    },
  };

  // ===============================
  // СОСТОЯНИЕ ИГРЫ
  // ===============================

  let snake = [];
  let prevSnake = [];
  let foods = [];
  let crates = [];
  let bonus = null;
  let direction = "RIGHT";
  let queue = [];
  let score = 0;
  let eaten = 0;
  let level = 1;
  let state = "idle"; // idle | running | paused | over | won

  let particles = [];
  let floaters = [];
  let shake = 0;

  let acc = 0;
  let lastTime = 0;

  // Скорость: чем больше SPEED, тем быстрее. Каждый уровень — ещё быстрее.
  function interval() {
    const base = 230 - settings.speed * 18; // 1 → 212мс, 10 → 50мс
    return Math.max(MIN_INTERVAL, base - (level - 1) * 7);
  }

  // ===============================
  // ПОЛЕЗНЫЕ ФУНКЦИИ
  // ===============================

  // accept(x, y) — необязательный фильтр: можно ли ставить в эту клетку
  function randomFreeCell(accept) {
    const taken = new Set(snake.map((p) => p.y * COLS + p.x));
    foods.forEach((f) => taken.add(f.y * COLS + f.x));
    crates.forEach((c) => taken.add(c.y * COLS + c.x));
    if (bonus) taken.add(bonus.y * COLS + bonus.x);

    const free = [];
    for (let i = 0; i < COLS * ROWS; i++) {
      if (taken.has(i)) continue;
      if (accept && !accept(i % COLS, Math.floor(i / COLS))) continue;
      free.push(i);
    }
    if (!free.length) return null;

    const i = free[Math.floor(Math.random() * free.length)];
    return { x: i % COLS, y: Math.floor(i / COLS) };
  }

  // Доливаем Uzi, пока их на поле меньше, чем нужно режиму
  function fillFood() {
    while (foods.length < cfg().foods) {
      const cell = randomFreeCell();
      if (!cell) break;
      foods.push(cell);
    }
  }

  function popValue(node) {
    node.classList.remove("pop");
    void node.offsetWidth;
    node.classList.add("pop");
  }

  function updateHud(animate = false) {
    el.score.textContent = score;
    el.best.textContent = best;
    el.level.textContent = level;
    el.length.textContent = snake.length;
    if (animate) popValue(el.score);
  }

  function setMessage(text) {
    el.message.textContent = text;
  }

  function showOverlay(title, text, btn, hint, bad = false) {
    el.overlayTitle.textContent = title;
    el.overlayTitle.classList.toggle("bad", bad);
    el.overlayText.textContent = text;
    el.overlayBtn.textContent = btn;
    el.overlayHint.textContent = hint;
    el.overlay.classList.remove("hidden");
  }

  function hideOverlay() {
    el.overlay.classList.add("hidden");
  }

  // ===============================
  // ПЕРЕЗАПУСК
  // ===============================

  function restartGame() {
    snake = [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 },
      { x: 7, y: 10 },
      { x: 6, y: 10 },
    ];
    prevSnake = snake.map((p) => ({ ...p }));

    direction = "RIGHT";
    queue = [];
    score = 0;
    eaten = 0;
    level = 1;
    bonus = null;
    crates = [];
    particles = [];
    floaters = [];
    shake = 0;
    acc = 0;
    state = "idle";

    foods = [];
    fillFood();
    placeCrates();

    updateHud();
    setMessage(cfg().name + " · " + T.idle);
    el.pauseBtn.textContent = "PAUSE";
    showOverlay(T.startTitle, cfg().text, T.startBtn, T.hintStart);
  }

  // ===============================
  // СТАРТ / ПАУЗА
  // ===============================

  function startGame() {
    if (state === "over" || state === "won") restartGame();
    if (state !== "idle") return;

    state = "running";
    acc = 0;
    hideOverlay();
    setMessage(T.running);
    beep(440, 0.1, "square", 0.04, 660);
  }

  function pauseGame() {
    if (state !== "running") return;
    state = "paused";
    setMessage(T.paused);
    el.pauseBtn.textContent = "RESUME";
    showOverlay(T.pauseTitle, T.pauseText, T.pauseBtn, "SPACE / P");
  }

  function resumeGame() {
    if (state !== "paused") return;
    state = "running";
    acc = 0;
    setMessage(T.running);
    el.pauseBtn.textContent = "PAUSE";
    hideOverlay();
  }

  function togglePause() {
    if (state === "running") pauseGame();
    else if (state === "paused") resumeGame();
    else startGame();
  }

  // ===============================
  // УПРАВЛЕНИЕ
  // ===============================

  function steer(newDir) {
    if (state === "over" || state === "won") return;

    const last = queue.length ? queue[queue.length - 1] : direction;
    if (newDir === last || newDir === OPPOSITE[last]) return;
    if (queue.length >= 2) return;

    queue.push(newDir);
    sfx.turn();

    if (state === "idle") startGame();
    else if (state === "paused") resumeGame();
  }

  const KEYMAP = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT",
    KeyW: "UP",
    KeyS: "DOWN",
    KeyA: "LEFT",
    KeyD: "RIGHT",
  };

  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const tag = (e.target.tagName || "").toLowerCase();
    const typing = tag === "input" && e.target.type !== "range" && e.target.type !== "checkbox";
    if (typing) return;

    if (e.code === "Space" || e.code === "KeyP" || e.code === "Escape") {
      // Если фокус на кнопке — пусть SPACE не нажимает её второй раз
      e.preventDefault();
      if (e.code === "Escape" && state !== "running") return;
      if (document.activeElement && document.activeElement !== document.body) {
        document.activeElement.blur();
      }
      togglePause();
      return;
    }

    if (e.code === "Enter" && state !== "running") {
      if (e.target === el.overlayBtn) return;
      e.preventDefault();
      if (state === "over" || state === "won") restartGame();
      startGame();
      return;
    }

    if (e.code === "KeyR") {
      restartGame();
      return;
    }

    if (e.code === "KeyM") {
      el.optSound.checked = !el.optSound.checked;
      el.optSound.dispatchEvent(new Event("change"));
      return;
    }

    const dir = KEYMAP[e.code];
    if (!dir) return;

    e.preventDefault();
    steer(dir);
  });

  // Кнопки на экране (pointerdown — без задержки)
  el.mobile.querySelectorAll("button[data-dir]").forEach((btn) => {
    btn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      btn.classList.add("pressed");
      steer(btn.dataset.dir);
    });
    ["pointerup", "pointerleave", "pointercancel"].forEach((ev) =>
      btn.addEventListener(ev, () => btn.classList.remove("pressed")),
    );
  });

  // Свайпы по полю
  let touchStart = null;
  const SWIPE = 22;

  el.board.addEventListener(
    "touchstart",
    (e) => {
      const t = e.changedTouches[0];
      touchStart = { x: t.clientX, y: t.clientY, moved: false };
    },
    { passive: true },
  );

  el.board.addEventListener(
    "touchmove",
    (e) => {
      if (!touchStart) return;
      e.preventDefault();

      const t = e.changedTouches[0];
      const dx = t.clientX - touchStart.x;
      const dy = t.clientY - touchStart.y;

      if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE) return;

      steer(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "RIGHT" : "LEFT") : dy > 0 ? "DOWN" : "UP");

      touchStart = { x: t.clientX, y: t.clientY, moved: true };
    },
    { passive: false },
  );

  el.board.addEventListener("touchend", () => {
    touchStart = null;
  });

  // Кнопки панели
  el.overlayBtn.addEventListener("click", () => {
    if (state === "paused") resumeGame();
    else {
      if (state === "over" || state === "won") restartGame();
      startGame();
    }
  });

  el.pauseBtn.addEventListener("click", () => {
    togglePause();
    el.pauseBtn.blur();
  });

  el.restartBtn.addEventListener("click", () => {
    restartGame();
    el.restartBtn.blur();
  });

  // Пауза, когда вкладка скрыта
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pauseGame();
  });
  window.addEventListener("blur", pauseGame);

  // ===============================
  // НАСТРОЙКИ (слайдер и галочки)
  // ===============================

  function saveSettings() {
    store.set("solvGameSettings", settings);
  }

  el.speed.value = settings.speed;
  el.speedValue.textContent = settings.speed;
  el.optWrap.checked = settings.wrap;
  el.optGrid.checked = settings.grid;
  el.optSound.checked = settings.sound;

  // Переключатель режимов
  function syncModeButtons() {
    el.modes.querySelectorAll("button[data-mode]").forEach((b) => {
      const on = b.dataset.mode === settings.mode;
      b.classList.toggle("active", on);
      b.setAttribute("aria-checked", String(on));
    });
  }

  function setMode(m) {
    if (!MODES[m] || m === settings.mode) return;
    settings.mode = m;
    saveSettings();
    best = Number(store.get(bestKey(m), 0)) || 0;
    syncModeButtons();
    restartGame();
  }

  el.modes.querySelectorAll("button[data-mode]").forEach((b) =>
    b.addEventListener("click", () => {
      setMode(b.dataset.mode);
      b.blur();
    }),
  );

  syncModeButtons();

  el.speed.addEventListener("input", () => {
    settings.speed = Number(el.speed.value);
    el.speedValue.textContent = settings.speed;
    saveSettings();
  });
  el.speed.addEventListener("change", () => el.speed.blur());

  el.optWrap.addEventListener("change", () => {
    settings.wrap = el.optWrap.checked;
    saveSettings();
    el.optWrap.blur();
  });

  el.optGrid.addEventListener("change", () => {
    settings.grid = el.optGrid.checked;
    saveSettings();
    el.optGrid.blur();
  });

  el.optSound.addEventListener("change", () => {
    settings.sound = el.optSound.checked;
    saveSettings();
    el.optSound.blur();
    if (settings.sound) beep(660, 0.08, "square", 0.04);
  });

  // ===============================
  // ЭФФЕКТЫ
  // ===============================

  function burst(cx, cy, color, count = 18, power = 110) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = power * (0.35 + Math.random() * 0.65);
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        life: 0.55 + Math.random() * 0.35,
        max: 0.9,
        size: 1.5 + Math.random() * 2.5,
        color,
      });
    }
  }

  function floatText(x, y, text, color) {
    floaters.push({ x, y, text, color, life: 0.9, max: 0.9 });
  }

  function updateEffects(dt) {
    const s = dt / 1000;

    for (const p of particles) {
      p.x += p.vx * s;
      p.y += p.vy * s;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.life -= s;
    }
    particles = particles.filter((p) => p.life > 0);

    for (const f of floaters) {
      f.y -= 28 * s;
      f.life -= s;
    }
    floaters = floaters.filter((f) => f.life > 0);

    if (shake > 0) shake = Math.max(0, shake - dt);
  }

  // ===============================
  // ШАГ ИГРЫ
  // ===============================

  // Расстояние до головы (с учётом прохода через стены)
  function distToHead(x, y) {
    const h = snake[0];
    let dx = Math.abs(x - h.x);
    let dy = Math.abs(y - h.y);
    if (settings.wrap) {
      dx = Math.min(dx, COLS - dx);
      dy = Math.min(dy, ROWS - dy);
    }
    return dx + dy;
  }

  // Все клетки без ящиков должны быть достижимы от головы (иначе Uzi может
  // оказаться в закрытом «кармане»)
  function fieldStaysConnected() {
    const blocked = new Uint8Array(COLS * ROWS);
    crates.forEach((c) => (blocked[c.y * COLS + c.x] = 1));

    let total = 0;
    for (let i = 0; i < blocked.length; i++) if (!blocked[i]) total++;

    const h = snake[0];
    const seen = new Uint8Array(COLS * ROWS);
    const stack = [h.y * COLS + h.x];
    seen[stack[0]] = 1;
    let reached = 1;

    while (stack.length) {
      const i = stack.pop();
      const x = i % COLS;
      const y = (i / COLS) | 0;
      for (const d of Object.values(DIRS)) {
        let nx = x + d.x;
        let ny = y + d.y;
        if (settings.wrap) {
          nx = (nx + COLS) % COLS;
          ny = (ny + ROWS) % ROWS;
        } else if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) {
          continue;
        }
        const j = ny * COLS + nx;
        if (seen[j] || blocked[j]) continue;
        seen[j] = 1;
        reached++;
        stack.push(j);
      }
    }
    return reached === total;
  }

  // Ящики: в начале каждого уровня расставляем новый набор по случайным клеткам
  function placeCrates() {
    crates = [];
    if (!cfg().crates) return;

    const count = Math.min(CRATE_BASE + level * CRATE_PER_LEVEL, CRATE_MAX);
    const head = snake[0];

    for (let i = 0; i < count; i++) {
      let placed = false;

      // Несколько попыток: ящик не должен перекрыть часть поля от змеи
      for (let attempt = 0; attempt < 25 && !placed; attempt++) {
        const cell = randomFreeCell(
          (x, y) =>
            distToHead(x, y) >= CRATE_SAFE_DIST && // не вплотную к голове
            x !== head.x && // и не на её линии: так нельзя врезаться сразу
            y !== head.y,
        );
        if (!cell) break;

        crates.push({ ...cell, type: Math.floor(Math.random() * CRATE_TYPES), at: performance.now() });
        if (fieldStaysConnected()) {
          placed = true;
          burst(cell.x * BOX + BOX / 2, cell.y * BOX + BOX / 2, "#8d92b8", 8, 60);
        } else {
          crates.pop();
        }
      }
      if (!placed) break;
    }

    if (crates.length) sfx.crate();
  }

  function tick() {
    if (queue.length) direction = queue.shift();

    const d = DIRS[direction];
    const head = { x: snake[0].x + d.x, y: snake[0].y + d.y };

    if (settings.wrap) {
      head.x = (head.x + COLS) % COLS;
      head.y = (head.y + ROWS) % ROWS;
    }

    const foodIdx = foods.findIndex((f) => f.x === head.x && f.y === head.y);
    const hitFood = foodIdx !== -1;
    const hitCrate = crates.some((c) => c.x === head.x && c.y === head.y);
    const hitBonus = bonus && head.x === bonus.x && head.y === bonus.y;
    const grow = hitFood || hitBonus;

    // Хвост освободит клетку, если мы не растём
    const body = grow ? snake : snake.slice(0, -1);

    const outside = head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS;

    if (outside || hitCrate || body.some((p) => p.x === head.x && p.y === head.y)) {
      endGame(false);
      return;
    }

    prevSnake = snake.map((p) => ({ ...p }));
    snake.unshift(head);
    if (!grow) snake.pop();

    const cx = head.x * BOX + BOX / 2;
    const cy = head.y * BOX + BOX / 2;

    // Золотой шар исчезает со временем
    if (bonus) {
      bonus.ttl--;
      if (bonus.ttl <= 0) bonus = null;
    }

    if (hitFood) {
      eaten++;
      score += 10;
      burst(cx, cy, "#a020f0");
      burst(cx, cy, "#eaff00", 8, 80);
      floatText(cx, cy - 8, "+10", "#eaff00");
      sfx.eat();

      const newLevel = 1 + Math.floor(eaten / cfg().perLevel);
      if (newLevel > level) {
        level = newLevel;
        popValue(el.level);
        floatText(W / 2, H / 2, "LEVEL " + level, "#00ff88");
        sfx.level();
        placeCrates(); // новый уровень — новые ящики
      }

      foods.splice(foodIdx, 1);
      fillFood();

      if (!bonus && eaten % cfg().bonusEvery === 0) {
        const cell = randomFreeCell();
        if (cell) bonus = { ...cell, ttl: BONUS_TTL };
      }
    } else if (hitBonus) {
      score += 50;
      burst(cx, cy, "#ffd400", 28, 150);
      floatText(cx, cy - 8, "+50", "#ffd400");
      sfx.bonus();
      bonus = null;
    }

    if (score > best) {
      best = score;
      store.set(bestKey(settings.mode), best);
    }

    updateHud(hitFood || hitBonus);

    if (snake.length >= COLS * ROWS) endGame(true);
  }

  // ===============================
  // КОНЕЦ ИГРЫ
  // ===============================

  function endGame(won) {
    state = won ? "won" : "over";
    acc = 0;

    if (won) {
      sfx.win();
    } else {
      sfx.die();
      shake = 350;
      const h = snake[0];
      burst(h.x * BOX + BOX / 2, h.y * BOX + BOX / 2, "#ff5656", 30, 160);
    }

    updateHud();
    setMessage(won ? T.win : T.over);
    el.pauseBtn.textContent = "PAUSE";

    const newRecord = score > 0 && score >= best;
    const text = `Счёт: ${score}\nРекорд: ${best}${newRecord ? "  ★ НОВЫЙ!" : ""}`;

    // Небольшая задержка, чтобы успеть увидеть взрыв
    setTimeout(
      () => {
        if (state === "over" || state === "won") {
          showOverlay(won ? T.winTitle : T.overTitle, text, T.overBtn, T.hintOver, !won);
        }
      },
      won ? 300 : 650,
    );
  }

  // ===============================
  // ОТРИСОВКА
  // ===============================

  function drawBackground() {
    if (ready(background)) {
      // «cover»: заполняем всё поле без искажений
      const r = Math.max(W / background.naturalWidth, H / background.naturalHeight);
      const bw = background.naturalWidth * r;
      const bh = background.naturalHeight * r;
      ctx.drawImage(background, (W - bw) / 2, (H - bh) / 2, bw, bh);
      ctx.fillStyle = "rgba(7, 8, 8, 0.5)"; // затемнение, чтобы змея была видна
      ctx.fillRect(0, 0, W, H);
    } else {
      const g = ctx.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, W * 0.75);
      g.addColorStop(0, "#14201c");
      g.addColorStop(1, "#050707");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }

    if (settings.grid) {
      ctx.strokeStyle = "rgba(234, 255, 0, 0.06)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i <= COLS; i++) {
        ctx.moveTo(i * BOX + 0.5, 0);
        ctx.lineTo(i * BOX + 0.5, H);
      }
      for (let j = 0; j <= ROWS; j++) {
        ctx.moveTo(0, j * BOX + 0.5);
        ctx.lineTo(W, j * BOX + 0.5);
      }
      ctx.stroke();
    }
  }

  function drawFood(now) {
    for (const f of foods) drawOneFood(f, now);
  }

  function drawOneFood(f, now) {
    const cx = f.x * BOX + BOX / 2;
    const cy = f.y * BOX + BOX / 2;
    const pulse = 1 + Math.sin(now / 180 + f.x + f.y) * 0.08;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(pulse, pulse);
    ctx.shadowColor = "#a020f0";
    ctx.shadowBlur = 18;

    if (ready(uziFood)) {
      const size = foods.length > 1 ? 34 : 46; // когда Uzi много — рисуем чуть меньше
      ctx.drawImage(uziFood, -size / 2, -size / 2, size, size);
    } else {
      ctx.fillStyle = "#a020f0";
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#e9b3ff";
      ctx.beginPath();
      ctx.arc(-2.5, -2.5, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawCrates(now) {
    if (!crates.length) return;

    ctx.imageSmoothingEnabled = false; // пиксель-арт — без размытия
    const ok = ready(crateSheet);

    for (const c of crates) {
      const x = c.x * BOX;
      const y = c.y * BOX;

      // При появлении ящик «падает» (быстро уменьшается до своего размера)
      const k = Math.min(1, (now - c.at) / 180);
      const s = 1 + 0.45 * (1 - k);

      ctx.save();
      ctx.translate(x + BOX / 2, y + BOX / 2);
      ctx.scale(s, s);
      ctx.shadowColor = "rgba(0, 0, 0, 0.8)";
      ctx.shadowBlur = 6;

      if (ok) {
        ctx.drawImage(crateSheet, c.type * CRATE_SIZE, 0, CRATE_SIZE, CRATE_SIZE, -BOX / 2, -BOX / 2, BOX, BOX);
      } else {
        // Запасной вид: тёмный ящик с крестом
        ctx.fillStyle = "#2b2e48";
        ctx.strokeStyle = "#8d92b8";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(-BOX / 2 + 1.5, -BOX / 2 + 1.5, BOX - 3, BOX - 3, 2);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.moveTo(-BOX / 2 + 4, -BOX / 2 + 4);
        ctx.lineTo(BOX / 2 - 4, BOX / 2 - 4);
        ctx.moveTo(BOX / 2 - 4, -BOX / 2 + 4);
        ctx.lineTo(-BOX / 2 + 4, BOX / 2 - 4);
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.imageSmoothingEnabled = true; // для остальных картинок возвращаем сглаживание
  }

  function drawBonus(now) {
    if (!bonus) return;

    const cx = bonus.x * BOX + BOX / 2;
    const cy = bonus.y * BOX + BOX / 2;
    const pulse = 1 + Math.sin(now / 90) * 0.14;

    // Мигает, когда скоро исчезнет
    if (bonus.ttl < 9 && Math.floor(now / 120) % 2 === 0) return;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(pulse, pulse);
    ctx.shadowColor = "#ffd400";
    ctx.shadowBlur = 22;

    const g = ctx.createRadialGradient(-2, -2, 1, 0, 0, 9);
    g.addColorStop(0, "#fff7a8");
    g.addColorStop(1, "#ffb300");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 8.5, 0, Math.PI * 2);
    ctx.fill();

    // Полоска оставшегося времени
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(255,255,255,0.85)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, 11.5, -Math.PI / 2, -Math.PI / 2 + (bonus.ttl / BONUS_TTL) * Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Положение сегмента между прошлым и текущим шагом (плавное движение)
  function segmentPos(i, t) {
    const cur = snake[i];
    const old = prevSnake[i] || prevSnake[prevSnake.length - 1] || cur;

    // Через стену не «пролетаем» через всё поле
    if (Math.abs(cur.x - old.x) > 1 || Math.abs(cur.y - old.y) > 1) {
      return { x: cur.x * BOX, y: cur.y * BOX };
    }

    return {
      x: (old.x + (cur.x - old.x) * t) * BOX,
      y: (old.y + (cur.y - old.y) * t) * BOX,
    };
  }

  // Угол сегмента (смотрит на предыдущий) — с учётом прохода через стены
  function segmentAngle(i) {
    const a = snake[i - 1];
    const b = snake[i];
    let dx = a.x - b.x;
    let dy = a.y - b.y;
    if (Math.abs(dx) > 1) dx = -Math.sign(dx);
    if (Math.abs(dy) > 1) dy = -Math.sign(dy);
    return Math.atan2(dy, dx);
  }

  function drawCyn(t) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const useSprites = ready(cynSheet);
    const last = snake.length - 1;

    // Рисуем с хвоста к голове, чтобы голова была сверху
    for (let i = last; i >= 0; i--) {
      const pos = segmentPos(i, t);
      const cx = pos.x + BOX / 2;
      const cy = pos.y + BOX / 2;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.shadowColor = "#EAFF00";
      ctx.shadowBlur = i === 0 ? 18 : 9;

      if (i === 0) {
        drawHead();
      } else {
        ctx.rotate(segmentAngle(i));

        if (useSprites) {
          const [sx, sy, sw, sh] = i === last ? TAIL_SPRITE : BODY_SPRITE;
          ctx.drawImage(cynSheet, sx, sy, sw, sh, -BOX / 2, -BOX / 2, BOX, BOX);
        } else {
          // Запасной вид: неоновые сегменты
          const k = 1 - (i / snake.length) * 0.5;
          ctx.fillStyle = `rgba(234, 255, 0, ${0.5 + k * 0.5})`;
          ctx.beginPath();
          ctx.roundRect(-BOX / 2 + 1, -BOX / 2 + 2, BOX - 2, BOX - 4, 5);
          ctx.fill();
        }
      }
      ctx.restore();
    }
  }

  function drawHead() {
    if (ready(cynHeads)) {
      const [sx, sy, sw, sh] = heads[direction] || heads.RIGHT;
      ctx.drawImage(cynHeads, sx, sy, sw, sh, -20, -20, 40, 40);
      return;
    }

    // Запасной вид головы
    const d = DIRS[direction];
    ctx.rotate(Math.atan2(d.y, d.x));
    ctx.fillStyle = "#eaff00";
    ctx.beginPath();
    ctx.roundRect(-BOX / 2, -BOX / 2 + 1, BOX, BOX - 2, 6);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#000";
    ctx.beginPath();
    ctx.arc(4, -4, 2, 0, Math.PI * 2);
    ctx.arc(4, 4, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawEffects() {
    for (const p of particles) {
      ctx.globalAlpha = Math.max(0, p.life / p.max);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    }
    ctx.globalAlpha = 1;

    ctx.textAlign = "center";
    ctx.font = "bold 13px Orbitron, sans-serif";
    for (const f of floaters) {
      ctx.globalAlpha = Math.max(0, f.life / f.max);
      ctx.fillStyle = f.color;
      ctx.shadowColor = f.color;
      ctx.shadowBlur = 8;
      ctx.fillText(f.text, f.x, f.y);
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
  }

  function draw(now) {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    // Тряска экрана при проигрыше
    if (shake > 0) {
      const m = (shake / 350) * 5;
      ctx.translate((Math.random() - 0.5) * m * 2, (Math.random() - 0.5) * m * 2);
    }

    drawBackground();

    const t = state === "running" ? Math.min(acc / interval(), 1) : 1;

    drawCrates(now);
    drawBonus(now);
    drawFood(now);
    drawCyn(t);
    drawEffects();
  }

  // ===============================
  // ГЛАВНЫЙ ЦИКЛ
  // ===============================

  function frame(now) {
    requestAnimationFrame(frame);

    const dt = Math.min(now - (lastTime || now), 100);
    lastTime = now;

    if (state === "running") {
      acc += dt;
      let step = interval();
      while (acc >= step && state === "running") {
        acc -= step;
        tick();
        step = interval();
      }
    }

    updateEffects(dt);
    draw(now);
  }

  // ===============================
  // ЗАПУСК
  // ===============================

  restartGame();
  requestAnimationFrame(frame);
})();