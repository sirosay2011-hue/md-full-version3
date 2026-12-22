(function () {
  "use strict";

  /* ============================ ВИДЕО ============================ */

  const PLAYLIST = "PLHovnlOusNLiJz3sm0d5i2Evwa2LDLdrg";

  /* Только проверенные видео с официального канала GLITCH.
     Для остальных серий используется плейлист, где выбирается нужная. */
  const VIDEOS = {
    playlist: {
      title: "MURDER DRONES // ВСЕ СЕРИИ",
      sub: "Официальный плейлист GLITCH. Серию выбирают внутри плеера.",
      embed: "https://www.youtube-nocookie.com/embed/videoseries?list=" + PLAYLIST,
      page: "https://www.youtube.com/playlist?list=" + PLAYLIST
    },
    ep4: {
      id: "63bUBEIhpNk",
      title: "СЕРИЯ 4 // СИНДРОМ ХИЖИНЫ (CABIN FEVER)",
      sub: "Официальное видео GLITCH, 7 апреля 2023"
    },
    ep8: {
      id: "caR9ouipm8o",
      title: "СЕРИЯ 8 // АБСОЛЮТНЫЙ КОНЕЦ (ABSOLUTE END)",
      sub: "Официальное видео GLITCH, 23 августа 2024"
    },
    mv: {
      id: "cEWQlcRYY3o",
      title: "FIGHT TIL' I'M GOOD ENOUGH",
      sub: "Официальный клип с The Living Tombstone, 17 октября 2025"
    },
    j: {
      id: "GLdnKYWtBho",
      title: "MURDER DRONES SPECIAL // MEET J",
      sub: "Официальный спецвыпуск GLITCH, 17 июля 2026"
    }
  };

  const player = document.getElementById("player");
  const tabs = document.querySelectorAll("#playerTabs button");
  const openLink = document.getElementById("playerOpen");

  function embedUrl(v) {
    return v.embed || "https://www.youtube-nocookie.com/embed/" + v.id + "?autoplay=1&rel=0";
  }

  function pageUrl(v) {
    return v.page || "https://www.youtube.com/watch?v=" + v.id;
  }

  /* картинка и кнопка «играть»: сам плеер YouTube грузится только по клику */
  function showFacade(key) {
    const v = VIDEOS[key];
    if (!v || !player) return;

    player.textContent = "";

    const facade = document.createElement("button");
    facade.type = "button";
    facade.className = "facade";
    facade.setAttribute("aria-label", "Запустить видео: " + v.title);

    if (v.id) {
      const img = document.createElement("img");
      img.alt = "";
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      img.src = "https://i.ytimg.com/vi/" + v.id + "/hqdefault.jpg";
      img.addEventListener("error", () => img.remove());
      facade.append(img);
    }

    const play = document.createElement("span");
    play.className = "play";

    const title = document.createElement("span");
    title.className = "ftitle";
    title.textContent = v.title;

    const sub = document.createElement("span");
    sub.className = "fsub";
    sub.textContent = v.sub;

    facade.append(play, title, sub);
    facade.addEventListener("click", () => startPlayer(key));
    player.append(facade);

    if (openLink) openLink.href = pageUrl(v);
  }

  function startPlayer(key) {
    const v = VIDEOS[key];
    const frame = document.createElement("iframe");

    frame.src = embedUrl(v);
    frame.title = v.title;
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";

    player.textContent = "";
    player.append(frame);
  }

  function selectVideo(key) {
    tabs.forEach((b) => {
      const on = b.dataset.video === key;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    showFacade(key);
  }

  tabs.forEach((b) => b.addEventListener("click", () => selectVideo(b.dataset.video)));

  /* кнопки внутри пересказов открывают видео вверху страницы */
  document.querySelectorAll("[data-play]").forEach((b) => {
    b.addEventListener("click", () => {
      selectVideo(b.dataset.play);
      document.getElementById("video").scrollIntoView({ behavior: "smooth" });
    });
  });

  selectVideo("playlist");


  /* ============================ ЭПИЗОДЫ ============================ */

  const eps = document.querySelectorAll("details.ep");

  document.getElementById("openAll").addEventListener("click", () => eps.forEach((d) => (d.open = true)));
  document.getElementById("closeAll").addEventListener("click", () => eps.forEach((d) => (d.open = false)));

  /* ссылка вида plot.html#ep5 сразу открывает нужную серию */
  function openFromHash() {
    const target = location.hash && document.querySelector("details.ep" + location.hash);
    if (target) {
      target.open = true;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  window.addEventListener("hashchange", openFromHash);
  openFromHash();


  /* ============================ ВИКТОРИНА ============================ */

  const QUIZ = [
    {
      q: "В каком году происходят события Murder Drones?",
      a: ["2071", "3071", "4071", "1971"],
      right: 1,
      why: "Действие происходит в 3071 году на планете Copper 9."
    },
    {
      q: "Когда вышла первая серия — «Пилот»?",
      a: ["29 октября 2021", "7 апреля 2023", "23 августа 2024", "18 ноября 2022"],
      right: 0,
      why: "«Пилот» вышел на YouTube-канале GLITCH 29 октября 2021 года."
    },
    {
      q: "Кто создатель Murder Drones?",
      a: ["Luke Lerdwichagul", "Liam Vickers", "AJ DiSpirito", "Kevin Lerdwichagul"],
      right: 1,
      why: "Сериал создал, написал и срежиссировал Liam Vickers, а выпустила студия Glitch Productions."
    },
    {
      q: "Кто написал музыку к Murder Drones?",
      a: ["The Living Tombstone", "Kevin MacLeod", "AJ DiSpirito", "Joel Corelitz"],
      right: 2,
      why: "Композитор сериала — AJ DiSpirito (указан в Wikipedia и в базе Screen Australia)."
    },
    {
      q: "Кто озвучивает Uzi в оригинале?",
      a: ["Michael Kovach", "Elsie Lovelock", "Darcy Maguire", "Liam Vickers"],
      right: 1,
      why: "Uzi озвучивает Elsie Lovelock, за эту роль она получила One Voice Award UK 2023."
    },
    {
      q: "Кто озвучивает N в оригинале?",
      a: ["Michael Kovach", "Elsie Lovelock", "Darcy Maguire", "Liam Vickers"],
      right: 0,
      why: "N озвучивает Michael Kovach. А Nori озвучивает Darcy Maguire."
    },
    {
      q: "Что случилось с мамой Uzi, Nori, ещё до начала сериала?",
      a: ["Её убила Cyn в лаборатории", "Khan прекратил её мучения после яда нанитов от Disassembly Drone", "Она погибла при коллапсе ядра Copper 9", "Её уничтожила V"],
      right: 1,
      why: "Nori ужалил хвостом с кислотой нанитов один из Disassembly Drones (какой именно, неизвестно), и Khan гаечным ключом прекратил её мучения. Позже Nori появляется в виде разумного сердца."
    },
    {
      q: "Какое оружие Uzi собирает в «Пилоте»?",
      a: ["Огнемёт", "Плазменный меч", "Рельсотрон", "Ракетницу"],
      right: 2,
      why: "Uzi делает рельсотрон и испытывает его на N."
    },
    {
      q: "Кого коронуют королевой бала в «Выпускном балу»?",
      a: ["Uzi", "Lizzy", "Doll", "V"],
      right: 3,
      why: "V коронуют королевой, но это ловушка Doll."
    },
    {
      q: "За что Doll мстит V?",
      a: ["За убийство своих родителей", "За украденный keybug", "За разрушенную школу", "За предательство Lizzy"],
      right: 0,
      why: "V убила родителей Doll, поэтому Doll устроила ловушку на выпускном."
    },
    {
      q: "На каком языке говорит Doll?",
      a: ["На японском", "На немецком", "На испанском", "На русском"],
      right: 3,
      why: "Doll говорит по-русски."
    },
    {
      q: "Что такое keybug?",
      a: ["Золотой робот-таракан, включающий лифт в Cabin Fever Labs", "Оружие Uzi", "Имя питомца V", "Флешка с патчем против Solver"],
      right: 0,
      why: "Keybug появляется в «Синдроме хижины» и открывает путь в лаборатории."
    },
    {
      q: "Какую видеокассету находит N в «Синдроме хижины»?",
      a: ["«Sky Demons»", "«Zombie Drones»", "«Worker Drones»", "«Absolute Solver»"],
      right: 1,
      why: "Кассета «Zombie Drones» возвращает N подавленные воспоминания."
    },
    {
      q: "На кого похожи Sentinels из Cabin Fever Labs?",
      a: ["На пауков", "На летучих мышей", "На велоцирапторов", "На гусениц"],
      right: 2,
      why: "Sentinels — роботы, похожие на велоцирапторов. Позже V приручает одного из них."
    },
    {
      q: "Кто на самом деле прячется под видом Tessa в «Судном дне»?",
      a: ["J", "Cyn", "Doll", "Nori"],
      right: 1,
      why: "Cyn с прибытия на Copper 9 маскировалась под Tessa, надев её труп."
    },
    {
      q: "Чьё сердце съедает Cyn в «Судном дне»?",
      a: ["Nori", "Uzi", "Doll", "V"],
      right: 2,
      why: "Cyn убивает Doll и съедает её сердце."
    },
    {
      q: "Как называется финальная серия?",
      a: ["«Тупик»", "«Судный день»", "«Абсолютный конец»", "«Сердцебиение»"],
      right: 2,
      why: "Восьмая серия, «Абсолютный конец» (Absolute End), вышла 23 августа 2024 года."
    },
    {
      q: "Что делает Uzi с сердцем Cyn в финале?",
      a: ["Прячет в бункере", "Разбивает рельсотроном", "Отдаёт N", "Проглатывает"],
      right: 3,
      why: "Solver Uzi не смог уничтожить сердце, поэтому она его проглотила и получила силы Solver."
    },
     {
      q: "Кем была настоящая Tessa Elliot?",
      a: ["Рабочим дроном", "Девачкoй которая преташила домой V J N и CYN", "Учительницей Uzi", "Подругой Doll"],
      right: 1,
      why: "Tessa Elliot — Девачка которая преташила домой V J N и CYN"
    },
    {
      q: "Кто рассказывает Uzi о странном монстре в колонии в «Сердцебиении»?",
      a: ["Thad", "Khan", "Lizzy", "Doll"],
      right: 0,
      why: "Одноклассник Thad рассказывает Uzi о червеобразном монстре, и она с N возвращается в колонию."
    },
    {
      q: "Что в «Тупике» Tessa просит N?",
      a: ["Убить Cyn", "Спасти вселенную, а не Uzi", "Отдать keybug", "Увезти Uzi на Землю"],
      right: 1,
      why: "Tessa говорит, что Cyn уже уничтожила Землю, и просит N спасти вселенную."
    },
    {
      q: "Кто такие Alice и Beau?",
      a: ["Disassembly Drones", "Люди-учёные", "Рабочие дроны-подопытные в Cabin Fever Labs", "Родители Doll"],
      right: 2,
      why: "Alice и Beau — каннибалы-подопытные из числа рабочих дронов. Они убивали остальных с помощью Sentinels."
    },
    {
      q: "Кто в «Тупике» обрывает тросы лифта, спасая остальных?",
      a: ["N", "V", "Tessa", "J"],
      right: 1,
      why: "V остаётся снаружи лифта, пока вокруг неё собираются Sentinels, и обрывает тросы."
    },
    {
      q: "Что происходит со стрелой, выпущенной в Uzi в «Синдроме хижины»?",
      a: ["Ломается", "Отскакивает", "Превращается в живую органическую массу", "Возвращается к лучнику"],
      right: 2,
      why: "Solver Uzi превращает стрелу в живую массу, а позже у Uzi вырастают крылья и хвост."
    },
    {
      q: "Кем N был в особняке Tessa в «Доме»?",
      a: ["Охранником", "Рабочим дроном-слугой", "Учёным", "Disassembly Drone"],
      right: 1,
      why: "N вспоминает, что был рабочим дроном-слугой вместе с V, J и «зомби»-дроном Cyn."
    },
    {
      q: "Что хранит флешка в форме креста у Nori в «Судном дне»?",
      a: ["Карту лабораторий", "Патч для «изгнания» Solver из носителей", "Записи Tessa", "Код от корабля"],
      right: 1,
      why: "Патч должен изгонять Solver из носителей."
    },
    {
      q: "Кто сбрасывает J в пропасть в финале?",
      a: ["Khan и Thad", "Uzi и Nori", "N и V", "Doll и Lizzy"],
      right: 2,
      why: "В бою с Cyn N и V сбрасывают J в пропасть."
    },
    {
      q: "Где после финала живёт сознание Cyn?",
      a: ["В хвосте Uzi", "В корабле Tessa", "В ядре Copper 9", "В бункере"],
      right: 0,
      why: "Сознание Cyn остаётся в хвосте Uzi и безобидно донимает её."
    },
    {
      q: "Как называется планета, где происходит действие?",
      a: ["Copper 9", "Cabin 98", "Solver 7", "Iron 3"],
      right: 0,
      why: "Колония находится на планете Copper 9."
    },
    {
      q: "Кто отец Uzi и строитель дверей колонии?",
      a: ["Khan Doorman", "Thad", "J", "Beau"],
      right: 0,
      why: "Khan Doorman построил гидравлические двери колонии и руководит её обороной."
    },
    {
      q: "Сколько серий в основном сериале?",
      a: ["6", "8", "10", "12"],
      right: 1,
      why: "Основной сериал — 8 серий: с «Пилота» (2021) до «Абсолютного конца» (2024)."
    },
    {
      q: "Какая корпорация владеет планетой Copper 9?",
      a: ["JC Jenson", "Glitch Corp", "Solver Inc.", "Cabin Labs"],
      right: 0,
      why: "Copper 9 принадлежит мегакорпорации JC Jenson."
    },
    {
      q: "Как называется заброшенный лагерь из «Синдрома хижины»?",
      a: ["Camp 12.3", "Camp 98.7", "Camp 77.7", "Camp 3071"],
      right: 1,
      why: "Uzi едет в заброшенный Camp 98.7."
    },
    {
      q: "С кем GLITCH записали клип «Fight Til' I'm Good Enough»?",
      a: ["С Aviici", "С The Living Tombstone", "С Kevin MacLeod", "С Joel Corelitz"],
      right: 1,
      why: "Клип вышел 17 октября 2025 года в сотрудничестве с The Living Tombstone."
    },
    {
      q: "Кто озвучивает Cyn в оригинале?",
      a: ["Emma Breezy", "Shara Kirby", "Allanah Fitzgerald", "Nola Klop"],
      right: 2,
      why: "Cyn и Absolute Solver озвучивает Allanah Fitzgerald."
    },
    {
      q: "Кто озвучивает V в оригинале?",
      a: ["Nola Klop", "Shara Kirby", "Emma Breezy", "Elsie Lovelock"],
      right: 0,
      why: "V озвучивает Nola Klop. Shara Kirby — это J, а Emma Breezy — Doll."
    },
    {
      q: "На ком V едет в бой в финале?",
      a: ["На корабле Tessa", "На приручённом Sentinel", "На J", "На роботе Khan"],
      right: 1,
      why: "В «Абсолютном конце» V появляется верхом на приручённом Sentinel."
    },
    {
      q: "Что V дарит J в спецвыпуске «Meet J»?",
      a: ["Ключ от корабля", "Рельсотрон", "Ручку с логотипом JC Jenson", "Флешку-крест"],
      right: 2,
      why: "V замечает, что J расстроена, и дарит ей ручку с логотипом JC Jenson. Спецвыпуск вышел 17 июля 2026 года."
    }
  ];

  const qCount = document.getElementById("quizCount");
  const qScore = document.getElementById("quizScore");
  const qBar = document.getElementById("quizBar");
  const qQuestion = document.getElementById("quizQuestion");
  const qOptions = document.getElementById("quizOptions");
  const qFeedback = document.getElementById("quizFeedback");
  const qNext = document.getElementById("quizNext");

  let qi = 0;
  let score = 0;
  let locked = false;

  function renderQuestion() {
    const item = QUIZ[qi];
    locked = false;

    qCount.textContent = "ВОПРОС " + (qi + 1) + " / " + QUIZ.length;
    qScore.textContent = "ОЧКИ: " + score;
    qBar.style.width = (qi / QUIZ.length * 100) + "%";
    qQuestion.textContent = item.q;
    qFeedback.textContent = "";
    qNext.hidden = true;
    qOptions.textContent = "";

    item.a.forEach((text, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = text;
      b.addEventListener("click", () => answer(i, b));
      qOptions.append(b);
    });
  }

  function answer(i, button) {
    if (locked) return;
    locked = true;

    const item = QUIZ[qi];
    const buttons = qOptions.querySelectorAll("button");

    buttons.forEach((b) => (b.disabled = true));
    buttons[item.right].classList.add("right");

    if (i === item.right) {
      score++;
      qFeedback.textContent = "Верно! " + item.why;
    } else {
      button.classList.add("wrong");
      qFeedback.textContent = "Не совсем. " + item.why;
    }

    qScore.textContent = "ОЧКИ: " + score;
    qNext.textContent = qi === QUIZ.length - 1 ? "РЕЗУЛЬТАТ →" : "ДАЛЬШЕ →";
    qNext.hidden = false;
    qNext.focus();
  }

  function renderResult() {
    qBar.style.width = "100%";
    qCount.textContent = "ГОТОВО";
    qOptions.textContent = "";
    qFeedback.textContent = "";
    qNext.hidden = true;
    qQuestion.textContent = "Твой результат";

    const share = score / QUIZ.length;
    const verdict = share === 1
      ? "Идеально! Ты знаешь Copper 9 лучше самих дронов."
      : share >= 0.7
        ? "Отлично! Ещё пара серий, и ты эксперт."
        : share >= 0.35
          ? "Неплохо. Загляни в пересказы выше и попробуй ещё раз."
          : "Самое время пересмотреть сериал.";

    const box = document.createElement("div");
    box.className = "quiz-result";

    const big = document.createElement("b");
    big.textContent = score + " / " + QUIZ.length;

    const text = document.createElement("p");
    text.textContent = verdict;

    const again = document.createElement("button");
    again.type = "button";
    again.className = "quiz-next";
    again.textContent = "ПРОЙТИ ЕЩЁ РАЗ";
    again.addEventListener("click", () => {
      qi = 0;
      score = 0;
      renderQuestion();
    });

    box.append(big, text, again);
    qOptions.append(box);
  }

  qNext.addEventListener("click", () => {
    qi++;
    if (qi >= QUIZ.length) renderResult(); else renderQuestion();
  });


  /* ===================== ФОН: ГЛИТЧ-КОД SOLVER ===================== */
  /* Светящиеся блоки «кода» медленно прокручиваются позади страницы,
     время от времени картинка рвётся и расщепляется, как на кадрах сериала. */

  (function solverBackground() {
    /* цвета фона: R,G,B. Чтобы вернуть жёлтый, поставьте 234,255,0 в head и body */
    const PALETTE = {
      head: "238, 220, 255",
      body: "176, 120, 255",
      dim: "120, 90, 220",
      glow: "rgba(190, 110, 255, 0.95)",
      glitch: "255, 90, 210"
    };

    const TEMPLATES = [
      "function reboot(host) {",
      "  if (host.solver == ACTIVE) {",
      "    target = scan(COPPER_9);",
      "    disassemble(target);",
      "  }",
      "  return solver.init(0x3071);",
      "}",
      "while (worker.alive) {",
      "  directive.exec(KILL);",
      "  nanite.inject(ACID);",
      "}",
      "const HOST = CYN;",
      "const ADMIN = \"CYN\";",
      "serial_n.status = ONLINE;",
      "serial_v.status = ONLINE;",
      "serial_j.status = OFFLINE;",
      "if (keybug.found) {",
      "  elevator.activate();",
      "}",
      "patch.apply(\"PATCH.USB\");",
      "sentinel.release(01);",
      "heart.load(\"HEART.DAT\");",
      "for (drone of COLONY) {",
      "  drone.reset(Y/N);",
      "}",
      "else {",
      "  throw ERR_0x3071;",
      "}",
      "access.grant(UZI);",
      "solver.merge(COPPER_9);",
      "zombie_drones.play();",
      "camp_98.7.scan();",
      "jc_jenson.report(\"FAILURE\");",
      "regenerate(core);"
    ];

    const canvas = document.createElement("canvas");
    canvas.id = "solverCode";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FONT = '"Share Tech Mono", "IBM Plex Mono", monospace';

    let w = 0, h = 0, dpr = 1, size = 13, lh = 20, cw = 8;
    let panels = [];
    let burst = 0;

    const rand = (a, b) => a + Math.random() * (b - a);
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    function hex(n) {
      let s = "";
      for (let i = 0; i < n; i++) s += "0123456789ABCDEF"[Math.floor(Math.random() * 16)];
      return s;
    }

    /* одна строка «кода»: шаблон, hex-присваивание, комментарий или пустая */
    function makeLine() {
      const r = Math.random();
      if (r < 0.12) return "";
      if (r < 0.62) return pick(TEMPLATES);
      if (r < 0.85) return "  ".repeat(Math.floor(rand(0, 4))) + "addr_" + hex(4) + " = 0x" + hex(6) + ";";
      if (r < 0.93) return "  ".repeat(Math.floor(rand(0, 3))) + "// SOLVER_" + hex(3);
      return "  ".repeat(Math.floor(rand(1, 4))) + "ERR_" + hex(4) + ": NULL";
    }

    function makePanel(x, y, pw, ph, strength, speed) {
      const count = Math.ceil(ph / lh) + 2;
      const lines = [];
      for (let i = 0; i < count; i++) lines.push(makeLine());
      return { x, y, w: pw, h: ph, strength, speed, offset: rand(0, lh), lines };
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const mobile = w < 750;
      size = mobile ? 11 : 13;
      lh = Math.round(size * 1.6);

      ctx.font = size + "px " + FONT;
      cw = ctx.measureText("M").width;

      if (mobile) {
        panels = [
          makePanel(w * 0.04, h * 0.04, w * 0.92, h * 0.34, 0.9, 0.35),
          makePanel(w * 0.04, h * 0.60, w * 0.92, h * 0.34, 0.7, 0.28)
        ];
      } else {
        panels = [
          makePanel(w * 0.02, h * 0.56, w * 0.32, h * 0.40, 1.0, 0.32),
          makePanel(w * 0.62, h * 0.02, w * 0.36, h * 0.46, 1.0, 0.38),
          makePanel(w * 0.66, h * 0.60, w * 0.30, h * 0.32, 0.6, 0.26),
          makePanel(w * 0.03, h * 0.04, w * 0.26, h * 0.30, 0.55, 0.3)
        ];
      }
    }

    function drawLine(text, x, y, alpha, jitter) {
      if (!text) return;

      let indent = 0;
      while (indent < text.length && text[indent] === " ") indent++;

      const rest = text.slice(indent);
      const sp = rest.search(/[\s(=.]/);
      const key = sp > 0 ? rest.slice(0, sp) : rest;
      const tail = sp > 0 ? rest.slice(sp) : "";

      const px = x + indent * cw + (jitter || 0);
      const col = jitter ? PALETTE.glitch : PALETTE.head;
      const body = jitter ? PALETTE.glitch : PALETTE.body;

      /* ключевое слово: яркое, со свечением */
      ctx.shadowColor = PALETTE.glow;
      ctx.shadowBlur = jitter ? 4 : 9;
      ctx.fillStyle = "rgba(" + col + "," + alpha + ")";
      ctx.fillText(key, px, y);

      /* остальное: приглушённо и без свечения */
      if (tail) {
        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(" + body + "," + alpha * 0.7 + ")";
        ctx.fillText(tail, px + key.length * cw, y);
      }
    }

    /* смещение полос и RGB-расщепление прямо на canvas */
    function tearCanvas() {
      const W = canvas.width, H = canvas.height;

      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);

      const strips = 3 + Math.floor(Math.random() * 5);
      for (let i = 0; i < strips; i++) {
        const y = Math.floor(rand(0, H));
        const sh = Math.floor(rand(6, H * 0.1));
        const dx = Math.floor(rand(-70, 70) * dpr);
        ctx.drawImage(canvas, 0, y, W, sh, dx, y, W, sh);
      }

      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 0.45;
      ctx.drawImage(canvas, Math.floor(4 * dpr), 0);
      ctx.drawImage(canvas, -Math.floor(4 * dpr), 0);

      ctx.restore();
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.font = size + "px " + FONT;
      ctx.textBaseline = "top";
      ctx.textAlign = "left";

      for (const p of panels) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(p.x, p.y, p.w, p.h);
        ctx.clip();

        for (let i = 0; i < p.lines.length; i++) {
          const y = p.y + i * lh - p.offset;
          const t = (y - p.y) / p.h;
          if (t < -0.05 || t > 1.05) continue;

          /* плавное затухание у верхнего и нижнего края блока */
          const edge = Math.min(1, Math.max(0, Math.min(t, 1 - t) / 0.18));
          const alpha = edge * p.strength;
          if (alpha < 0.02) continue;

          const jitter = burst > 0 && Math.random() < 0.12 ? rand(-16, 16) : 0;
          drawLine(p.lines[i], p.x, y, alpha, jitter);
        }

        ctx.restore();
      }

      ctx.shadowBlur = 0;

      if (burst > 0) tearCanvas();
    }

    /* цветные полосы-помехи поверх фона */
    function startBurst() {
      burst = Math.floor(rand(5, 13));

      bars.forEach((b) => {
        const on = Math.random() < 0.75;
        b.style.opacity = on ? "1" : "0";
        if (!on) return;
        b.style.top = rand(0, 100) + "%";
        b.style.height = rand(2, 9) + "%";
        b.style.left = rand(-8, 8) + "%";
        b.style.background = Math.random() < 0.55 ? "rgba(255, 90, 210, 0.45)" : "rgba(150, 120, 255, 0.5)";
      });

      fx.classList.add("on");
    }

    function endBurst() {
      fx.classList.remove("on");
      canvas.style.opacity = "";
    }

    function update() {
      if (burst > 0) {
        burst--;
        canvas.style.opacity = String(rand(0.15, 0.55));
        if (burst === 0) endBurst();
        else if (burst % 3 === 0) bars.forEach((b) => { b.style.left = rand(-8, 8) + "%"; });
      } else if (Math.random() < 0.006) {
        startBurst(); /* примерно раз в 6–7 секунд */
      }

      /* строки медленно ползут вверх, снизу появляются новые */
      for (const p of panels) {
        p.offset += p.speed;
        if (p.offset >= lh) {
          p.offset -= lh;
          p.lines.shift();
          p.lines.push(makeLine());
        }
      }
    }

    let last = 0;

    function loop(now) {
      requestAnimationFrame(loop);
      if (document.hidden || now - last < 40) return; /* ~25 кадров в секунду */
      last = now;
      update();
      draw();
    }

    let timer;
    window.addEventListener("resize", () => {
      clearTimeout(timer);
      timer = setTimeout(() => { resize(); draw(); }, 200);
    });

    resize();
    draw();
    if (!reduceMotion) requestAnimationFrame(loop);
  })();

  renderQuestion();
})();