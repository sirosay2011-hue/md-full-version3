(function () {
  const hosts = document.getElementById("hosts");
  if (!hosts || document.getElementById("powers")) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* [название, группа, источник, анимация значка, описание] */
  const POWERS = [
    ["ТЕЛЕКИНЕЗ", "force", "СЕРИАЛ", "float",
     "Двигает предметы силой мысли. Doll раздавливает робота-таракана, глядя на фото, а над её глазом появляется символ Solver."],
    ["УПРАВЛЕНИЕ МАТЕРИЕЙ", "force", "ВИКИ", "morph",
     "Worker Drones с Solver умеют управлять материей. Disassembly Drones этого не умеют."],
    ["NULL: ЧЁРНАЯ ДЫРА", "force", "ВИКИ", "ripple",
     "По данным вики, Solver создаёт [null]-сингулярность: так была уничтожена Земля. Подробнее в разделе NULL."],
    ["ИСКАЖЕНИЕ РЕАЛЬНОСТИ", "force", "ВИКИ", "ripple",
     "В описаниях зомби-дронов с Solver среди его сил названо искажение реальности."],
    ["ТЕЛЕПОРТАЦИЯ", "force", "СЕРИАЛ", "blink",
     "Doll телепортируется: например, появляется в доме, чтобы починить себя и вернуть пулю, выпущенную V."],
    ["TRANSLATE / ROTATE / SCALE / EDIT", "force", "ФАНАТЫ", "pulse",
     "В фанатской трактовке силы Solver сведены к четырём командам: перемещение (Translate), вращение (Rotate), изменение размера (Scale) и правка материи (Edit): объект можно растягивать и сжимать. Это трактовка фанатов, не подтверждённая сюжетом механика."],
    ["ОДЕРЖИМОСТЬ", "control", "СЕРИАЛ", "spin",
     "Solver берёт носителя под контроль. В Dead End Uzi временно им одержима, в Mass Destruction он овладевает Nori."],
    ["МАСКИРОВКА", "control", "СЕРИАЛ", "blink",
     "В Dead End Solver появляется в облике Tessa Elliott. Настоящая Tessa, по данным вики, давно мертва."],
    ["ВНУШЕНИЕ В ПАМЯТЬ", "control", "ФАНАТЫ", "pulse",
     "По данным фанатской вики, Solver умеет внедрять информацию в память, например в память Nori."],
    ["РЕГЕНЕРАЦИЯ", "life", "ВИКИ", "pulse",
     "Solver восстанавливает повреждения носителя. Поэтому Disassembly Drones почти невозможно уничтожить обычным способом."],
    ["ОЖИВЛЕНИЕ «ЗОМБИ»", "life", "ВИКИ", "spin",
     "Solver может оживлять неправильно выключенных дронов. По данным вики, заражается лишь около 0,7% таких дронов."],
    ["СОЗДАНИЕ DISASSEMBLY DRONES", "life", "СЕРИАЛ", "morph",
     "В Dead End выясняется, что Disassembly Drones создал сам Solver, чтобы остановить дальнейшие исследования."]
  ];

  const SRC_CLASS = {
    "СЕРИАЛ": "series",
    "ВИКИ": "wiki",
    "ФАНАТЫ": "fans"
  };

  const GROUPS = [
    ["all", "ВСЕ"],
    ["force", "СИЛЫ"],
    ["control", "КОНТРОЛЬ"],
    ["life", "ЖИЗНЬ"]
  ];

  /* ---------- СТИЛИ ---------- */

  const style = document.createElement("style");

  style.textContent = `
    .power-filters {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 22px;
    }

    .power-filters button {
      padding: 10px 14px;
      background: transparent;
      border: 1px solid #333;
      color: #9a9f9b;
      cursor: pointer;
      font-family: var(--mono);
      font-size: 12px;
      letter-spacing: 1px;
      transition: background .2s, color .2s, border-color .2s;
    }

    .power-filters button:hover,
    .power-filters button.active {
      background: var(--yellow);
      color: #000;
      border-color: var(--yellow);
    }

    .power-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
    }

    .power {
      position: relative;
      padding: 22px;
      border: 1px solid #303333;
      background: linear-gradient(145deg, #171a1a, #0d0f0f);
      transition: transform .25s, border-color .25s, box-shadow .25s;
    }

    .power:hover {
      transform: translateY(-4px);
      border-color: rgba(234,255,0,.6);
      box-shadow: 0 15px 40px rgba(0,0,0,.5);
    }

    .power.appear {
      animation: cardIn .35s ease-out;
    }

    .power h4 {
      margin: 18px 0 10px;
      font-size: 14px;
      letter-spacing: 1px;
      color: var(--yellow);
    }

    .power p {
      color: #a3a8a4;
      font-family: var(--mono);
      font-size: 13px;
      line-height: 1.7;
    }

    .src {
      position: absolute;
      top: 18px;
      right: 18px;
      padding: 4px 8px;
      border: 1px solid #444;
      font-family: var(--mono);
      font-size: 10px;
      letter-spacing: 1px;
    }

    .src.s-series { color: #7fd58b; }
    .src.s-wiki { color: #ffc65c; }
    .src.s-fans { color: #ff9a9a; }

    /* Значки способностей */

    .ico {
      position: relative;
      width: 44px;
      height: 44px;
    }

    .ico::before {
      content: "";
      position: absolute;
      inset: 2px;
      background: url("solver_icon_40x40.png") center / contain no-repeat;
      filter: drop-shadow(0 0 8px rgba(234,255,0,.55));
    }

    .ico::after {
      content: "";
      position: absolute;
      inset: 0;
      border: 1px solid rgba(234,255,0,.35);
      opacity: 0;
    }

    .i-float::before {
      animation: icoFloat 2.4s ease-in-out infinite;
    }

    .i-morph::before {
      animation: icoMorph 3s ease-in-out infinite;
    }

    .i-ripple::after {
      border-radius: 50%;
      animation: icoRipple 2.4s ease-out infinite;
    }

    .i-blink::before {
      animation: icoBlink 2s steps(1) infinite;
    }

    .i-pulse::before {
      animation: icoPulse 2s ease-in-out infinite;
    }

    .i-spin::before {
      animation: icoSpin 6s linear infinite;
    }

    @keyframes icoFloat {
      0%,100% { transform: translateY(4px); }
      50% { transform: translateY(-4px) rotate(8deg); }
    }

    @keyframes icoMorph {
      0%,100% { border-radius: 0; }
      50% { transform: scale(1.1) rotate(6deg); }
    }

    @keyframes icoRipple {
      from { opacity: .8; transform: scale(.5); }
      to { opacity: 0; transform: scale(1.3); }
    }

    @keyframes icoBlink {
      0%,70% { opacity: 1; transform: none; }
      75% { opacity: 0; transform: translateX(10px); }
      85% { opacity: 1; transform: translateX(-6px); }
    }

    @keyframes icoPulse {
      0%,100% { transform: scale(.8); }
      50% { transform: scale(1.1); }
    }

    @keyframes icoSpin {
      to { transform: rotate(360deg); }
    }

    /* Песочница */

    .lab {
      margin-top: 36px;
      border: 1px solid #303333;
      background: #0a0c0c;
    }

    .lab-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
      padding: 12px 14px;
      border-bottom: 1px solid #303333;
    }

    .lab-bar button {
      padding: 9px 14px;
      background: transparent;
      border: 1px solid #333;
      color: #9a9f9b;
      cursor: pointer;
      font-family: var(--mono);
      font-size: 12px;
      letter-spacing: 1px;
      transition: background .2s, color .2s, border-color .2s;
    }

    .lab-bar button:hover,
    .lab-bar button.active {
      background: var(--yellow);
      color: #000;
      border-color: var(--yellow);
    }

    .lab-null {
      position: absolute;
      width: 150px;
      touch-action: none;
      cursor: grab;
      outline: none;
    }

    .lab-null:active {
      cursor: grabbing;
    }

    .lab-null:focus-visible {
      outline: 2px dashed rgba(234,255,0,.6);
      outline-offset: 6px;
    }

    .lab-null img {
      display: block;
      width: 100%;
      height: auto;
      pointer-events: none;
      user-select: none;
      filter: drop-shadow(0 0 18px rgba(234,255,0,.5));
      animation: nullIn .45s ease-out both;
    }

    .lab-null.fallback {
      height: 70px;
      width: 70px;
      border-radius: 50%;
      background: #000;
      border: 2px solid var(--yellow);
      box-shadow: 0 0 25px rgba(234,255,0,.6);
    }

    .lab-null .pull-ring {
      position: absolute;
      left: 52%;
      top: 44%;
      width: 520px;
      height: 520px;
      margin: -260px 0 0 -260px;
      border: 1px dashed rgba(234,255,0,.22);
      border-radius: 50%;
      pointer-events: none;
    }

    .lab-null.fallback .pull-ring {
      left: 50%;
      top: 50%;
    }

    .lab-field.null-mode,
    .lab-field.null-mode .lab-box,
    .lab-field.null-mode .lab-null {
      cursor: crosshair;
    }

    @keyframes nullIn {
      from { opacity: 0; transform: scale(.3); }
      to { opacity: 1; transform: none; }
    }

    /* EDIT */

    .lab-code {
      position: absolute;
      z-index: 5;
      margin: 0;
      padding: 6px 9px;
      border: 1px solid rgba(255,86,86,.5);
      background: rgba(10,12,12,.88);
      color: var(--red);
      font: 11px/1.6 var(--mono);
      white-space: pre;
      pointer-events: none;
      opacity: 0;
      transition: opacity .25s;
    }

    .lab-code.show {
      opacity: 1;
      animation: codeFlicker .5s steps(2) infinite;
    }

    @keyframes codeFlicker {
      50% { opacity: .72; }
    }

    .lab-field .lab-box.editing {
      box-shadow: 0 0 0 1px rgba(255,86,86,.7),
                  0 0 26px rgba(255,86,86,.55) !important;
    }

    .lab-field .lab-box.editing img {
      filter: drop-shadow(0 0 14px rgba(255,86,86,.85));
    }

    .lab-field .lab-null.editing img {
      filter: drop-shadow(0 0 16px rgba(255,86,86,.85));
    }

    .lab-bar button svg {
      vertical-align: -2px;
      margin-right: 7px;
    }

    .lab-info {
      margin-left: auto;
      color: var(--muted);
      font-family: var(--mono);
      font-size: 12px;
    }

    .lab-field {
      position: relative;
      height: 300px;
      overflow: hidden;
      background:
        linear-gradient(rgba(234,255,0,.05) 1px, transparent 1px) 0 0 / 40px 40px,
        linear-gradient(90deg, rgba(234,255,0,.05) 1px, transparent 1px) 0 0 / 40px 40px;
    }

    .lab-box {
      position: absolute;
      left: calc(50% - 40px);
      top: calc(50% - 40px);
      width: 80px;
      height: 80px;
      border: 2px solid var(--yellow);
      background: rgba(234,255,0,.1);
      box-shadow: 0 0 25px rgba(234,255,0,.45);
      cursor: grab;
      touch-action: none;
      transition: box-shadow .2s;
      outline: none;
    }

    .lab-box:active {
      cursor: grabbing;
    }

    .lab-box:focus-visible {
      box-shadow: 0 0 0 3px rgba(234,255,0,.5),
                  0 0 25px rgba(234,255,0,.45);
    }

        .lab-box::before {
      content: "";
      position: absolute;
      inset: 10px;
      background: url("solver_icon_40x40.png") center / contain no-repeat;
      filter: drop-shadow(0 0 8px rgba(234,255,0,.6));
      pointer-events: none;
    }

    .lab-field .lab-box.editing::before {
      filter: drop-shadow(0 0 10px rgba(255,86,86,.9));
    }

    @keyframes cardIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: none; }
    }

    .lab-note {
      padding: 12px 14px;
      border-top: 1px solid #303333;
      color: var(--muted);
      font-family: var(--mono);
      font-size: 12px;
      line-height: 1.7;
    }

    @media (max-width: 1050px) {
      .power-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 750px) {
      .power-grid {
        grid-template-columns: 1fr;
      }

      .lab-info {
        margin-left: 0;
        width: 100%;
      }
    }
  `;

  document.head.appendChild(style);

  /* ---------- РАЗДЕЛ ---------- */

  const section = document.createElement("section");
  section.id = "powers";

  const wrap = document.createElement("div");
  wrap.className = "wrap";

  const label = document.createElement("p");
  label.className = "label";
  label.textContent = "//// 02.5 // SOLVER FUNCTIONS";
  wrap.append(label);

  /* Фильтры */

  const filters = document.createElement("div");
  filters.className = "power-filters";

  GROUPS.forEach(([key, name], i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = name;
    b.dataset.group = key;
    b.setAttribute("aria-pressed", i === 0 ? "true" : "false");

    if (i === 0) b.classList.add("active");

    filters.append(b);
  });

  wrap.append(filters);

  /* Карточки */

  const grid = document.createElement("div");
  grid.className = "power-grid";

  POWERS.forEach(([name, group, src, anim, text]) => {
    const card = document.createElement("article");
    card.className = "power";
    card.dataset.group = group;

    const badge = document.createElement("span");
    badge.className = "src s-" + (SRC_CLASS[src] || "wiki");
    badge.textContent = src;

    const ico = document.createElement("div");
    ico.className = "ico i-" + anim;

    const h = document.createElement("h4");
    h.textContent = name;

    const p = document.createElement("p");
    p.textContent = text;

    card.append(badge, ico, h, p);
    grid.append(card);
  });

  wrap.append(grid);

  const legend = document.createElement("p");
  legend.className = "lab-note";
  legend.textContent =
    "СЕРИАЛ: показано в сюжете. ВИКИ: из вики и справочников. ФАНАТЫ: трактовка фанатов, не подтверждена.";

  wrap.append(legend);

  /* ---------- ПЕСОЧНИЦА ---------- */

  const lab = document.createElement("div");
  lab.className = "lab";

  lab.innerHTML =
    '<div class="lab-bar">' +

      '<button type="button" class="active" data-mode="translate">' +
        '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M8 1v14M1 8h14M8 1 6 3M8 1l2 2M8 15l-2-2M8 15l2-2M1 8l2-2M1 8l2 2M15 8l-2-2M15 8l2 2"/>' +
        '</svg> TRANSLATE' +
      '</button>' +

      '<button type="button" data-mode="rotate">' +
        '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M13 8a5 5 0 1 1-1.5-3.5M13 2v3h-3"/>' +
        '</svg> ROTATE' +
      '</button>' +

      '<button type="button" data-mode="scale">' +
        '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M2 14 14 2M9 2h5v5M7 14H2V9"/>' +
        '</svg> SCALE' +
      '</button>' +

      '<button type="button" data-mode="edit">' +
        '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M2 14l1-4 8-8 3 3-8 8zM9 4l3 3"/>' +
        '</svg> EDIT' +
      '</button>' +

      '<button type="button" data-mode="null">' +
        '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">' +
          '<ellipse cx="8" cy="8" rx="7" ry="3.2" transform="rotate(-20 8 8)"/>' +
          '<circle cx="8" cy="8" r="1.8"/>' +
        '</svg> NULL' +
      '</button>' +

      '<button type="button" data-mode="reset">RESET</button>' +

      '<span class="lab-info" id="labInfo"></span>' +
    '</div>' +

    '<div class="lab-field" id="labField">' +
      '<div class="lab-box" id="labBox" tabindex="0" role="group" aria-label="Куб для демонстрации режимов Translate, Rotate, Scale, Edit и Null"></div>' +
    '</div>' +

    '<p class="lab-note">' +
      'Демо по мотивам фанатской трактовки сил Solver. TRANSLATE: перетащите объект. ROTATE: тяните по кругу вокруг объекта. SCALE: тяните вправо и вверх. EDIT: правка материи, как у Solver в сериале. Тяните, чтобы растянуть или сжать объект: вправо и влево меняет ширину, вверх и вниз высоту; появляются красные строки кода. NULL: нажмите в поле, чтобы поставить чёрную дыру. Она втягивает модель, если та внутри пунктирного круга, а чем дыра больше, тем шире круг. Саму дыру можно двигать, вращать, масштабировать и деформировать теми же режимами: возьмите её мышью. Колесо мыши и клавиши действуют на последний выбранный объект: стрелки двигают, + и − меняют размер, Q и E вращают, X и Y меняют ширину и высоту (с Shift в обратную сторону), N ставит дыру. В EDIT колесо мыши меняет ширину, а с Shift высоту. RESET возвращает всё.' +
    '</p>';

  wrap.append(lab);

  section.append(wrap);
  hosts.parentNode.insertBefore(section, hosts);

  /* ---------- ФИЛЬТР КАРТОЧЕК ---------- */

  filters.addEventListener("click", event => {
    const btn = event.target.closest("button[data-group]");
    if (!btn) return;

    filters.querySelectorAll("button").forEach(b => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-pressed", b === btn ? "true" : "false");
    });

    grid.querySelectorAll(".power").forEach(card => {
      const show =
        btn.dataset.group === "all" ||
        card.dataset.group === btn.dataset.group;

      const wasHidden = card.style.display === "none";
      card.style.display = show ? "" : "none";

      if (show && wasHidden && !reduceMotion) {
        card.classList.add("appear");

        card.addEventListener(
          "animationend",
          () => card.classList.remove("appear"),
          { once: true }
        );
      }
    });
  });

  /* ---------- ПЕСОЧНИЦА ---------- */

  const field = document.getElementById("labField");
  const box = document.getElementById("labBox");
  const info = document.getElementById("labInfo");
  const modeButtons = lab.querySelectorAll("button[data-mode]");

  const fresh = () => ({
    x: 0,
    y: 0,
    s: 1,
    r: 0,
    ex: 1,
    ey: 1
  });

  const M = fresh();
  const H = fresh();

  const PULL_R = 260;
  const SHRINK_R = 110;

  let mode = "translate";
  let target = M;
  let k = 1;
  let hole = null;
  let pullId = 0;
  let pullFrames = 0;
  let nullState = "";
  let drag = null;

  const wrapDeg = v => ((v % 360) + 360) % 360;

  function clampObj(o, keepPos) {
    o.s = Math.min(Math.max(o.s, 0.4), 2.5);
    o.r = wrapDeg(o.r);
    o.ex = Math.min(Math.max(o.ex, 0.3), 3);
    o.ey = Math.min(Math.max(o.ey, 0.3), 3);

    if (keepPos) return;

    const half = 40 * o.s;
    const maxX = Math.max(field.clientWidth / 2 - half, 0);
    const maxY = Math.max(field.clientHeight / 2 - half, 0);

    o.x = Math.min(Math.max(o.x, -maxX), maxX);
    o.y = Math.min(Math.max(o.y, -maxY), maxY);
  }

  function renderHole() {
    const fb = hole.classList.contains("fallback");

    const ox = fb ? 50 : 52;
    const oy = fb ? 50 : 44;

    hole.style.left = "calc(50% + " + H.x + "px)";
    hole.style.top = "calc(50% + " + H.y + "px)";
    hole.style.transformOrigin = ox + "% " + oy + "%";

    hole.style.transform =
      "translate(-" + ox + "%, -" + oy + "%) " +
      "rotate(" + H.r + "deg) " +
      "scale(" + (H.s * H.ex) + ", " + (H.s * H.ey) + ")";
  }

  function render() {
    const moving =
      nullState === "pulling" ||
      nullState === "consumed";

    clampObj(M, moving);

    box.style.transform =
      "translate(" + M.x + "px, " + M.y + "px) " +
      "rotate(" + M.r + "deg) " +
      "scale(" + (M.s * k * M.ex) + ", " + (M.s * k * M.ey) + ")";

    box.style.opacity = k < 1 ? String(k) : "";

    if (hole) {
      clampObj(H, false);
      renderHole();
    }

    const t = hole ? target : M;

    info.textContent =
      "mode: " + mode +
      "  target: " + (t === H ? "null" : "model") +
      "  x: " + Math.round(t.x) +
      "  y: " + Math.round(-t.y) +
      "  scale: " + t.s.toFixed(2) +
      "  rot: " + Math.round(t.r) + "°" +
      "  shape: " + t.ex.toFixed(2) + "×" + t.ey.toFixed(2) +
      (nullState ? "  [NULL]: " + nullState : "");
  }

  /* ---------- EDIT: КРАСНЫЕ СТРОКИ КОДА ---------- */

  const code = document.createElement("pre");
  code.className = "lab-code";
  code.setAttribute("aria-hidden", "true");

  field.append(code);

  let codeTimer = 0;

  function showCode(o) {
    clampObj(o, true);

    const side = o.x > 0 ? -1 : 1;
    const gap = 46 * o.s + 10;

    code.style.left =
      "calc(50% + " + (o.x + side * gap) + "px)";

    code.style.top =
      "calc(50% + " + o.y + "px)";

    code.style.transform =
      "translate(" + (side < 0 ? "-100%" : "0") + ", -50%)";

    code.textContent =
      (o === H ? "null" : "model") + ".matter.edit()\n" +
      "scale.x = " + o.ex.toFixed(2) + "\n" +
      "scale.y = " + o.ey.toFixed(2);

    code.classList.add("show");

    box.classList.toggle("editing", o === M);

    if (hole) {
      hole.classList.toggle("editing", o === H);
    }

    clearTimeout(codeTimer);

    codeTimer = setTimeout(() => {
      code.classList.remove("show");
      box.classList.remove("editing");

      if (hole) {
        hole.classList.remove("editing");
      }
    }, 1400);
  }

  /* ---------- NULL: ПРИТЯЖЕНИЕ ---------- */

  function pull() {
    const dx = H.x - M.x;
    const dy = H.y - M.y;
    const d = Math.hypot(dx, dy);

    if (d < 4 || ++pullFrames > 400) {
      M.x = H.x;
      M.y = H.y;
      k = 0;

      nullState = "consumed";
      pullId = 0;

      render();
      return;
    }

    M.x += dx * 0.07;
    M.y += dy * 0.07;
    M.r += 9;

    k = Math.min(d / (SHRINK_R * H.s), 1);

    render();

    pullId = requestAnimationFrame(pull);
  }

  function settle() {
    cancelAnimationFrame(pullId);

    pullId = 0;
    pullFrames = 0;

    if (!hole) {
      k = 1;
      nullState = "";
      render();
      return;
    }

    clampObj(H, false);

    const inside =
      Math.hypot(H.x - M.x, H.y - M.y) <= PULL_R * H.s;

    if (!inside) {
      k = 1;
      nullState = "idle";
      render();
      return;
    }

    nullState = "pulling";

    if (reduceMotion) {
      M.x = H.x;
      M.y = H.y;
      k = 0;

      nullState = "consumed";

      render();
      return;
    }

    pullId = requestAnimationFrame(pull);
  }

  /* ---------- ОБРАБОТЧИКИ МОДЕЛИ И ДЫРЫ ---------- */

  function bindObject(el, o) {
    el.addEventListener("focus", () => {
      target = o;
      render();
    });

    el.addEventListener("pointerdown", event => {
      if (event.button !== 0) return;

      target = o;

      if (mode === "null") {
        render();
        return;
      }

      cancelAnimationFrame(pullId);
      pullId = 0;

      if (hole) {
        k = 1;
        nullState = "idle";
      }

      el.setPointerCapture(event.pointerId);

      const rect = field.getBoundingClientRect();

      const cx = rect.left + rect.width / 2 + o.x;
      const cy = rect.top + rect.height / 2 + o.y;

      drag = {
        o,
        px: event.clientX,
        py: event.clientY,
        x: o.x,
        y: o.y,
        s: o.s,
        r: o.r,
        ex: o.ex,
        ey: o.ey,
        cx,
        cy,
        a0: Math.atan2(
          event.clientY - cy,
          event.clientX - cx
        )
      };

      if (mode === "edit") {
        showCode(o);
      }

      render();
    });

    el.addEventListener("pointermove", event => {
      if (!drag || drag.o !== o) return;

      const dx = event.clientX - drag.px;
      const dy = event.clientY - drag.py;

      if (mode === "translate") {
        o.x = drag.x + dx;
        o.y = drag.y + dy;

      } else if (mode === "rotate") {
        const a = Math.atan2(
          event.clientY - drag.cy,
          event.clientX - drag.cx
        );

        o.r = drag.r + (a - drag.a0) * 180 / Math.PI;

      } else if (mode === "scale") {
        o.s = drag.s + (dx - dy) / 150;

      } else if (mode === "edit") {
        o.ex = drag.ex + dx / 120;
        o.ey = drag.ey - dy / 120;

        showCode(o);
      }

      render();
    });

    const end = () => {
      if (!drag || drag.o !== o) return;

      drag = null;
      settle();
    };

    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);

    el.addEventListener("keydown", event => onKey(event, o));
  }

  /* ---------- УПРАВЛЕНИЕ КЛАВИАТУРОЙ ---------- */

  function onKey(event, o) {
    const step = 12;

    const moves = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step]
    };

    const key =
      event.key.length === 1
        ? event.key.toLowerCase()
        : event.key;

    if (moves[key]) {
      event.preventDefault();

      o.x += moves[key][0];
      o.y += moves[key][1];

    } else if (key === "+" || key === "=") {
      o.s += 0.1;

    } else if (key === "-") {
      o.s -= 0.1;

    } else if (key === "q") {
      o.r -= 15;

    } else if (key === "e") {
      o.r += 15;

    } else if (key === "x") {
      o.ex += event.shiftKey ? -0.1 : 0.1;
      showCode(o);

    } else if (key === "y") {
      o.ey += event.shiftKey ? -0.1 : 0.1;
      showCode(o);

    } else if (key === "n") {
      setMode("null");

      placeHole(
        (Math.random() * 2 - 1) * field.clientWidth * 0.35,
        (Math.random() * 2 - 1) * field.clientHeight * 0.35
      );

      return;

    } else {
      return;
    }

    settle();
  }

  /* ---------- ЧЁРНАЯ ДЫРА ---------- */

  function createHole() {
    hole = document.createElement("div");

    hole.className = "lab-null";
    hole.tabIndex = 0;

    hole.setAttribute("role", "group");

    hole.setAttribute(
      "aria-label",
      "[NULL]: чёрная дыра, её можно двигать, вращать и масштабировать"
    );

    const ring = document.createElement("div");
    ring.className = "pull-ring";

    const img = document.createElement("img");

    img.alt = "";
    img.draggable = false;

    // ИЗМЕНЁННЫЙ ПУТЬ К КАРТИНКЕ
    img.src = "null_emblem.png";

    img.addEventListener("error", () => {
      hole.classList.add("fallback");
      img.remove();
      render();
    });

    hole.append(ring, img);

    field.insertBefore(hole, box);

    bindObject(hole, H);
  }

  function placeHole(px, py) {
    if (!hole) {
      createHole();
    }

    H.x = px;
    H.y = py;

    settle();
  }

  /* ---------- RESET ---------- */

  function resetAll() {
    cancelAnimationFrame(pullId);

    pullId = 0;

    if (hole) {
      hole.remove();
      hole = null;
    }

    Object.assign(M, fresh());
    Object.assign(H, fresh());

    target = M;
    k = 1;
    nullState = "";
    drag = null;

    render();
  }

  /* ---------- СМЕНА РЕЖИМА ---------- */

  function setMode(next) {
    mode = next;

    field.classList.toggle(
      "null-mode",
      mode === "null"
    );

    modeButtons.forEach(b => {
      b.classList.toggle(
        "active",
        b.dataset.mode === mode
      );
    });

    render();
  }

  modeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.mode === "reset") {
        resetAll();
      } else {
        setMode(btn.dataset.mode);
      }
    });
  });

  bindObject(box, M);

  /* ---------- КЛИК ДЛЯ СОЗДАНИЯ NULL ---------- */

  field.addEventListener("pointerdown", event => {
    if (mode !== "null" || event.button !== 0) return;

    const rect = field.getBoundingClientRect();

    placeHole(
      event.clientX - rect.left - rect.width / 2,
      event.clientY - rect.top - rect.height / 2
    );
  });

  /* ---------- КОЛЕСО МЫШИ ---------- */

  field.addEventListener("wheel", event => {
    if (mode === "translate" || mode === "null") return;

    event.preventDefault();

    const o = hole ? target : M;

    const delta = event.deltaY || event.deltaX;
    const dir = delta < 0 ? 1 : -1;

    if (mode === "scale") {
      o.s += dir * 0.08;

    } else if (mode === "rotate") {
      o.r += dir * 10;

    } else if (mode === "edit") {
      if (event.shiftKey) {
        o.ey += dir * 0.1;
      } else {
        o.ex += dir * 0.1;
      }

      showCode(o);
    }

    settle();

  }, { passive: false });

  window.addEventListener("resize", render);

  render();

  /* ---------- ССЫЛКА В МЕНЮ ---------- */

  const nav = document.querySelector("nav");

  const hostsLink =
    nav && nav.querySelector('a[href="#hosts"]');

  if (hostsLink) {
    const a = document.createElement("a");

    a.href = "#powers";
    a.dataset.spy = "powers";
    a.textContent = "POWERS";

    nav.insertBefore(a, hostsLink);
  }

  /* ---------- КОМАНДА ТЕРМИНАЛА ---------- */

  if (typeof COMMANDS !== "undefined") {
    COMMANDS.powers = () =>
      POWERS.map(p => p[0] + " [" + p[2] + "]");

    const oldHelp = COMMANDS.help;

    COMMANDS.help = () => {
      const lines = oldHelp();

      lines.splice(
        lines.length - 1,
        0,
        "  powers  функции и способности Solver"
      );

      return lines;
    };
  }

})();
