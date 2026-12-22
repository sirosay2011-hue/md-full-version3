(function () {
  "use strict";

  /* ============================ ДАННЫЕ ============================ */

  /* Чтобы добавить проект на сайт, допишите объект в конец списка (посетители проекты добавить не могут).
     type:  "game" | "series" | "other"
     hot:   true, если проект заметный (высокие оценки или много отзывов на его странице)
     youtube: прямая ссылка на видео (youtube.com или youtu.be). Если её нет, на карточке
              будет кнопка поиска по названию. noYt: true убирает кнопку.
     info:  факты в «Подробнее» (сейчас только у анимаций и других проектов):
            [["Формат", "фанатский сериал"], ["Источник", "фан-вики"]]
     links: дополнительные ссылки: [["Вики игры", "https://..."]]
     cover: картинка-обложка. Положите файл в images/fanprojects/ и укажите путь.
            Если файла нет, показывается цветная заставка с названием.  */
  const C = "../images/fanprojects/";

  const PROJECTS = [
    {
      title: "Murder Drones Virtual Training",
      type: "game", hot: true,
      platform: "itch.io / Lexaloffle",
      author: "Autopawn, Crjönch, Remi Mixer, Miszuk",
      text: "Сложный платформер для PICO-8: вы новый Disassembly Drone на обучении. Больше 10 уровней, два режима сложности и 8-битная музыка по мотивам сериала. Оценки на itch.io около 4.4–4.8 из 5.",
      url: "https://autopawn.itch.io/mdvt",
      cover: C + "virtual-training.jpg"
    },
    {
      title: "Five Hours on Copper 9",
      type: "game", hot: true,
      platform: "itch.io",
      author: "",
      text: "Серия фан-игр в духе Five Nights at Freddy's с героями Murder Drones. Для Windows, macOS и Linux. Авторы подчёркивают, что их история отдельная и со студией GLITCH не связана.",
      url: "https://actionsoftware.itch.io/fnoc9-clickteam",
      cover: C + "five-hours-copper-9.jpg"
    },
    {
      title: "The Singularity Awakens",
      type: "game",
      platform: "itch.io",
      author: "swag-swag-senate",
      text: "Хаотичная версия серии Home для Windows: вы играете за N и J и сражаетесь с Cyn. Боссфайт на Unreal Engine, вышла 16 июля 2023 года, на странице оценка 5.0 из 5.",
      url: "https://swag-swag-senate.itch.io/the-singularity-awakens",
      cover: C + "singularity-awakens.jpg"
    },
    {
      title: "Murder Drones: Connect",
      type: "game",
      platform: "itch.io",
      author: "yourfluxpoint",
      text: "Двумерная кооперативная фан-игра: вы с другом играете за Uzi и N и защищаете других от одержимости теми, кто связан с Solver. Авторы пишут, что сделали её без разрешения GLITCH, поэтому она не может быть коммерческой.",
      url: "https://yourfluxpoint.itch.io/md-connect",
      cover: C + "connect.jpg"
    },
    {
      title: "Murder Drones: Space Exploration",
      type: "game",
      platform: "itch.io",
      author: "yourfluxpoint",
      text: "События идут сразу после 8 серий и клипа: дроны спасают галактику, путешествуя по планетам. Обещают уровни, лёгкие головоломки и бои. Авторы ищут художников, программистов и актёров озвучки.",
      url: "https://yourfluxpoint.itch.io/md-space",
      cover: C + "space-exploration.jpg"
    },
    {
      title: "Murder Drones: Disassembly Chaos",
      type: "game",
      platform: "itch.io",
      author: "Homka",
      text: "Трёхмерный сайдскроллер с двумерными спрайтами на Godot. Действие идёт на Copper 9 в 3071 году, авторы стараются передать лор сериала. Игра в разработке.",
      url: "https://nothomka.itch.io/md-disassembly-chaos",
      cover: C + "disassembly-chaos.jpg"
    },
    {
      title: "Murder Drones: Camp 98.7",
      type: "game",
      platform: "itch.io",
      author: "Homka",
      text: "Игра для Windows: вы Serial Designation J в пещерах под Camp 98.7 и должны следить, чтобы работали генераторы, но по пещерам ходит Sentinel.",
      url: "https://nothomka.itch.io/murder-drones-camp-987",
      cover: C + "camp-987.jpg"
    },
    {
      title: "Murder Drones: Turn To Murder",
      type: "game",
      platform: "itch.io",
      author: "Error Unit",
      text: "Пошаговый файтинг за Disassembly Drones в мире Copper 9, сделан в Scratch. Авторы пишут, что целиком создали его на телефоне. Последнее обновление в списке: v0.4.7 от 21 ноября 2025.",
      url: "https://error-unit.itch.io/murder-drones-turn-to-murder",
      cover: C + "turn-to-murder.jpg"
    },
    {
      title: "Murder Drones: Escape Copper 9",
      type: "game",
      platform: "itch.io",
      author: "CraftWorks",
      text: "Приключенческая 3D-головоломка на Unity: вы играете за Uzi и помогаете N починить посадочную капсулу. Нужно обходить другие капсулы дронов, собирать детали и решать загадки. Для Windows и macOS.",
      url: "https://craftworks.itch.io/murder-drones-game",
      cover: C + "escape-copper-9.jpg"
    },
    {
      title: "Murder Drones: Midnight Massacre",
      type: "game",
      platform: "itch.io",
      author: "British Scout",
      text: "Хоррор от первого лица в стиле PlayStation на Unreal Engine, геймплей вдохновлён 123 Slaughter Me Street. Вы играете за Khan: через 3 года после вторжения дроны прорываются в колонию. На 45–60 минут, в разработке.",
      url: "https://terrabeta-entertainent.itch.io/murder-dronesmidnight-massacre",
      cover: C + "midnight-massacre.jpg"
    },
    {
      title: "Murder Drones: The End of Code",
      type: "game",
      platform: "itch.io / GameJolt",
      author: "Jbs_2",
      text: "Фан-игра для Windows в жанрах выживания, экшена и RPG с точечным управлением. Есть испанский и английский языки. Релиз состоялся в январе 2026 года.",
      url: "https://jbs-games.itch.io/murder-drones-the-end-of-code",
      cover: C + "end-of-code.jpg"
    },
    {
      title: "Murder Drones Sudo",
      type: "game",
      platform: "itch.io / GameJolt",
      author: "embergamingstudios",
      text: "Визуальная новелла на Ren'Py с открытым исходным кодом (GPL v3), для браузера и Android, есть порт на iOS. Игра в разработке, на прохождение уходит около часа.",
      url: "https://embergamingstudios.itch.io/murder-drones-sudo",
      cover: C + "sudo.jpg"
    },
    {
      title: "Solverkind",
      type: "game",
      platform: "Unity / mdfanprojects.org",
      author: "RomeoMan, _n00b_",
      text: "Игра на Unity для Windows, Linux и macOS, вышла 15 февраля 2026 года. Музыку написал swig. Её делали авторы Worker Murdering Simulator.",
      url: "https://mdfanprojects.org/wiki/Solverkind",
      cover: C + "solverkind.jpg"
    },
    {
      title: "Murder Drones The Videogame",
      type: "game",
      platform: "itch.io",
      author: "xenogamer",
      text: "Игровая адаптация сериала, сделанная фанатом «со своим взглядом на историю».",
      url: "https://xenogamer.itch.io/murder-drones-the-videogame",
      cover: C + "the-videogame.jpg"
    },
    {
      title: "Five Nights with Murder Drones",
      type: "game",
      platform: "GameJolt",
      author: "",
      text: "Хоррор-пародия на Five Nights at Freddy's с героями Murder Drones. В комментариях игру хвалят за 3D и отмечают, что её сделал русскоязычный разработчик.",
      url: "https://gamejolt.com/games/MurderDronesFNAFgame/862717",
      cover: C + "five-nights.jpg"
    },
    {
      title: "Murder Drones: Exponential End",
      type: "game",
      platform: "CastingCall.club",
      author: "",
      text: "Хоррор на выживание по мотивам Dead by Daylight: раунды, где нужно выжить или охотиться на других игроков. На странице проекта авторы ищут участников команды.",
      url: "https://www.castingcall.club/projects/fight-or-flight-e8a4de26-a274-4f92-baa7-376888a90c84",
      cover: C + "exponential-end.jpg"
    },
    {
      title: "Funky Murder Night",
      type: "game",
      platform: "GameBanana",
      author: "Shadow_Shaggy",
      text: "Мод для Friday Night Funkin' на Codename Engine по мотивам Murder Drones: 3 недели, собственные меню и заснеженный титульный экран.",
      url: "https://gamebanana.com/mods/745685",
      cover: C + "funky-murder-night.jpg"
    },
    {
      title: "Murder Drones Insecurity",
      type: "series", hot: true,
      platform: "фан-вики ФДУ",
      author: "Animate A Thing",
      text: "Фанатская анимация, начатая в 2023 году; дата выхода пилота пока неизвестна. По сюжету силы колонии решают убрать Disassembly Drones силой: двери, оружие и большой робот. Герои: Кэл и Serial Model B.",
      url: "https://fan-drones-murders.fandom.com/ru/wiki/Murder_Drones_Insecurity",
      info: [["Начата", "2023 год"], ["Пилот", "дата выхода пока неизвестна"], ["Герои", "Кэл и Serial Model B"], ["Источник", "фан-вики ФДУ"]],
      cover: C + "insecurity.jpg"
    },
    {
      title: "Murder Drones Rescue Tessa",
      type: "series",
      platform: "фан-вики ФДУ",
      author: "Soldat_General",
      text: "Фанатская анимация в стиле Madness Combat, события идут после основного сюжета. Планируется около 5 актов, пилот ожидается в 2026–2030 годах (по данным фан-вики).",
      url: "https://fan-drones-murders.fandom.com/ru/wiki/Murder_Drones_Rescue_Tessa",
      info: [["Стиль", "как в Madness Combat"], ["Объём", "около 5 актов"], ["Пилот", "ожидается в 2026–2030 годах (по данным фан-вики)"], ["Источник", "фан-вики ФДУ"]],
      cover: C + "rescue-tessa.jpg"
    },
    {
      title: "Murder Drones: Eternal Destruction",
      type: "series",
      platform: "CastingCall.club",
      author: "Ian Falter (режиссёр)",
      text: "Некоммерческий фанатский сериал, события которого идут через 3 года после 8 серии. На странице проекта открыты роли для озвучки, аниматоров и музыкантов.",
      url: "https://www.castingcall.club/projects/murder-drones-eternal-destruction-03a0881d-96ae-4f40-8ff2-ea4085e31194",
      info: [["Режиссёр", "Ian Falter"], ["Сюжет", "через 3 года после 8 серии"], ["Формат", "некоммерческий фанатский сериал"], ["Команда", "открыты роли озвучки, аниматоров и музыкантов"]],
      cover: C + "eternal-destruction.jpg"
    },
    {
      title: "Misfit Engines: The Beginning",
      type: "series",
      platform: "CastingCall.club",
      author: "",
      text: "Полностью анимированный фанатский сериал в стиле Murder Drones. На странице проекта ищут художников, аниматоров и музыкантов.",
      url: "https://www.castingcall.club/projects/misfit-engines-the-begin",
      cover: C + "misfit-engines.jpg"
    },
    {
      title: "Murder Drones: Fractured Skies",
      type: "other",
      platform: "CastingCall.club",
      author: "",
      text: "Долгосрочный некоммерческий фанатский проект по событиям после 8 серии: Cyn выживает и узнаёт правду о программе Disassembly Drone и гибели Земли. Авторы ищут волонтёров.",
      url: "https://www.castingcall.club/projects/murder-drones-fractured-skies",
      cover: C + "fractured-skies.jpg"
    },
    {
      title: "Murder Drones, Before The Solver",
      type: "other",
      platform: "CastingCall.club",
      author: "",
      text: "Фанатский проект о времени до того, как N, V и J стали Murder Drones. На странице собирали актёров озвучки для Cyn, Tessa, James Elliott, Butler N и Maid V.",
      url: "https://www.castingcall.club/projects/murder-drones-before-the-solver-fan-project",
      cover: C + "before-the-solver.jpg"
    },
    {
      title: "Murder Drones Fan Projects Wiki",
      type: "other", hot: true,
      platform: "mdfanprojects.org",
      author: "сообщество",
      text: "Энциклопедия фанатских проектов, в которой больше 300 игр, анимаций и других работ. В избранном на главной: игры The Manor, Intermission и серия The Eldritch Host, шоу Absolute Control, REINCARNATED и CultOfNUzi.",
      url: "https://mdfanprojects.org/wiki/Main_Page",
      info: [["Объём", "больше 300 игр, анимаций и других работ"], ["Формат", "энциклопедия сообщества"]],
      noYt: true,
      cover: C + "fan-projects-wiki.jpg"
    },
    {
      title: "Фан Дроны Убийцы (ФДУ)",
      type: "other",
      platform: "Fandom",
      author: "сообщество",
      text: "Первый русскоязычный фанон по сериалу: основан 17 июня 2023 года пользователем Mr.Wanderer666. Здесь описывают фанатские сериалы, игры и персонажей.",
      url: "https://fan-drones-murders.fandom.com/ru/wiki/%D0%A4%D0%94%D0%A3_(%D0%95%D0%B4%D0%B8%D0%BD%D0%B0%D1%8F_%D0%A1%D1%82%D0%B0%D1%82%D1%8C%D1%8F)",
      info: [["Основан", "17 июня 2023"], ["Основатель", "Mr.Wanderer666"], ["Язык", "русский"]],
      noYt: true,
      cover: C + "fdu.jpg"
    }
  ];

  const TYPE_LABEL = { game: "ИГРА", series: "АНИМАЦИЯ", other: "ПРОЕКТ" };
  const TYPE_HUE = { game: 275, series: 38, other: 215 };

  /* ссылки только http(s): никаких javascript: и прочего */
  function safeUrl(value) {
    try {
      const u = new URL(String(value));
      return u.protocol === "https:" || u.protocol === "http:" ? u.href : null;
    } catch (e) { return null; }
  }

  /* обложка: либо файл из images/fanprojects/, либо https-ссылка */
  function safeCover(value) {
    const v = String(value || "").trim();
    if (!v) return "";
    if (/^\.\.\/images\/fanprojects\/[\w.-]+\.(jpg|jpeg|png|webp)$/i.test(v)) return v;
    return safeUrl(v) || "";
  }

  /* прямая ссылка на видео принимается только с YouTube */
  function safeYouTube(value) {
    const href = safeUrl(value);
    if (!href) return "";
    const host = new URL(href).hostname.replace(/^www\.|^m\./, "");
    return host === "youtube.com" || host === "youtu.be" ? href : "";
  }

  /* факты о проекте: список пар [название, значение] */
  function cleanInfo(list) {
    if (!Array.isArray(list)) return [];
    return list
      .filter((r) => Array.isArray(r) && r[0] && r[1])
      .slice(0, 10)
      .map((r) => [String(r[0]).trim().slice(0, 30), String(r[1]).trim().slice(0, 160)]);
  }

  /* дополнительные ссылки: список пар [подпись, адрес] */
  function cleanLinks(list) {
    if (!Array.isArray(list)) return [];
    return list
      .map((r) => (Array.isArray(r) ? { label: String(r[0] || "").trim().slice(0, 60), url: safeUrl(r[1]) } : null))
      .filter((r) => r && r.label && r.url)
      .slice(0, 6);
  }

  /* ссылка на YouTube: если прямого видео нет, открывается поиск по названию */
  function youtubeLink(p) {
    if (p.youtube) return { href: p.youtube, label: "▶ ВИДЕО", direct: true };
    if (p.noYt) return null;
    const extra = p.type === "game" ? " gameplay" : p.type === "series" ? " animation" : "";
    return {
      href: "https://www.youtube.com/results?search_query=" + encodeURIComponent(p.title + extra),
      label: "▶ YOUTUBE",
      direct: false
    };
  }

  function clean(p) {
    if (!p || typeof p !== "object") return null;
    const url = safeUrl(p.url);
    const title = String(p.title || "").trim().slice(0, 80);
    if (!url || !title) return null;
    return {
      title,
      type: TYPE_LABEL[p.type] ? p.type : "other",
      hot: !!p.hot,
      platform: String(p.platform || "").trim().slice(0, 40),
      author: String(p.author || "").trim().slice(0, 60),
      text: String(p.text || "").trim().slice(0, 320),
      url,
      cover: safeCover(p.cover),
      youtube: safeYouTube(p.youtube),
      noYt: !!p.noYt,
      info: cleanInfo(p.info),
      links: cleanLinks(p.links)
    };
  }

  /* стили для «Подробнее» и кнопки YouTube. Можно перенести в fanprojects.css */
  (function addStyles() {
    const s = document.createElement("style");
    s.textContent = [
      ".fp-more{margin-top:2px;padding-top:10px;border-top:1px solid #262929}",
      ".fp-more summary{cursor:pointer;list-style:none;color:var(--yellow,#eaff00);font-family:var(--mono,monospace);font-size:12px;letter-spacing:1px}",
      ".fp-more summary::-webkit-details-marker{display:none}",
      ".fp-more summary::before{content:'+ '}",
      ".fp-more[open] summary::before{content:'\\2212 '}",
      ".fp-more summary:focus-visible{outline:2px dashed var(--yellow,#eaff00);outline-offset:3px}",
      ".fp-info{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;margin:12px 0 0;font-family:var(--mono,monospace);font-size:12px;line-height:1.6}",
      ".fp-info dt{color:var(--muted,#8a8f8b)}",
      ".fp-info dd{margin:0;color:#c9cdc9}",
      ".fp-links{list-style:none;display:grid;gap:6px;margin:12px 0 0;padding:0;font-family:var(--mono,monospace);font-size:12px}",
      ".fp-links a{color:var(--yellow,#eaff00);border-bottom:1px solid rgba(234,255,0,.4);padding-bottom:1px}",
      ".fp-open.fp-yt{color:#ff7a7a;border-color:rgba(255,90,90,.55)}",
      ".fp-open.fp-yt:hover{background:#ff3b3b;border-color:#ff3b3b;color:#fff}"
    ].join("\n");
    document.head.append(s);
  })();

  const catalog = PROJECTS.map(clean).filter(Boolean);


  /* ============================ КАТАЛОГ ============================ */

  const grid = document.getElementById("fpGrid");
  const countEl = document.getElementById("fpCount");
  const searchEl = document.getElementById("fpSearch");
  const tabs = document.querySelectorAll("#fpTabs button");

  let filter = "all";
  let query = "";

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  /* название превращается в короткий значок-монограмму для заставки */
  function monogram(title) {
    const words = title.replace(/[^\p{L}\p{N} ]/gu, " ").split(/\s+/).filter(Boolean);
    const skip = new Set(["murder", "drones", "the", "of", "a", "and"]);
    const main = words.filter((w) => !skip.has(w.toLowerCase()));
    const src = main.length ? main : words;
    return src.slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "MD";
  }

  function hueOf(p) {
    let h = 0;
    for (let i = 0; i < p.title.length; i++) h = (h * 31 + p.title.charCodeAt(i)) % 360;
    return (TYPE_HUE[p.type] + (h % 40) - 20 + 360) % 360;
  }

  function buildCover(p) {
    const box = el("div", "fp-cover");
    box.style.setProperty("--h", hueOf(p));

    const mono = el("span", "fp-mono", monogram(p.title));
    mono.setAttribute("aria-hidden", "true");
    box.append(mono);

    if (p.cover) {
      const img = document.createElement("img");
      img.alt = "Обложка проекта: " + p.title;
      img.loading = "lazy";
      img.decoding = "async";
      img.referrerPolicy = "no-referrer";
      img.src = p.cover;
      img.addEventListener("error", () => img.remove());   // нет файла: остаётся заставка
      box.append(img);
    }

    if (p.hot) box.append(el("span", "fp-hot", "★ ЗАМЕТНОЕ"));

    return box;
  }

  /* раскрывающийся блок: факты о проекте и дополнительные ссылки */
  function buildMore(p) {
    if (!p.info.length && !p.links.length) return null;

    const d = el("details", "fp-more");
    d.append(el("summary", "", "ПОДРОБНЕЕ"));

    if (p.info.length) {
      const dl = el("dl", "fp-info");
      p.info.forEach(([k, v]) => dl.append(el("dt", "", k), el("dd", "", v)));
      d.append(dl);
    }

    if (p.links.length) {
      const ul = el("ul", "fp-links");
      p.links.forEach((l) => {
        const li = document.createElement("li");
        const a = el("a", "", l.label + " →");
        a.href = l.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        li.append(a);
        ul.append(li);
      });
      d.append(ul);
    }

    return d;
  }

  function buildCard(p) {
    const card = el("article", "fp-card");
    card.append(buildCover(p));

    const body = el("div", "fp-body");

    const tags = el("div", "fp-tags");
    tags.append(el("span", "fp-tag t-" + p.type, TYPE_LABEL[p.type]));
    if (p.platform) tags.append(el("span", "fp-tag plat", p.platform));

    body.append(tags, el("h3", "", p.title));

    if (p.author) body.append(el("p", "fp-author", "АВТОР: " + p.author));
    if (p.text) body.append(el("p", "fp-text", p.text));

    const more = buildMore(p);
    if (more) body.append(more);

    const foot = el("div", "fp-foot");

    const a = el("a", "fp-open", "ОТКРЫТЬ →");
    a.href = p.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", "Открыть проект в новой вкладке: " + p.title);
    foot.append(a);

    const yt = youtubeLink(p);
    if (yt) {
      const y = el("a", "fp-open fp-yt", yt.label);
      y.href = yt.href;
      y.target = "_blank";
      y.rel = "noopener noreferrer";
      y.title = yt.direct ? "Видео на YouTube" : "Поиск видео об этом проекте на YouTube";
      y.setAttribute("aria-label", (yt.direct ? "Смотреть на YouTube: " : "Искать на YouTube: ") + p.title);
      foot.append(y);
    }

    body.append(foot);
    card.append(body);
    return card;
  }

  function render() {
    const all = catalog;

    const q = query.trim().toLowerCase();

    const shown = all.filter((p) => {
      if (filter === "hot" && !p.hot) return false;
      if (filter !== "all" && filter !== "hot" && p.type !== filter) return false;
      if (!q) return true;
      return (p.title + " " + p.platform + " " + p.author + " " + p.text).toLowerCase().includes(q);
    });

    grid.textContent = "";

    shown.forEach((p) => grid.append(buildCard(p)));

    if (!shown.length) {
      grid.append(el("p", "fp-empty", "Ничего не найдено. Попробуйте другое слово или тип."));
    }

    countEl.textContent = "ПОКАЗАНО " + shown.length + " ИЗ " + all.length;
  }

  tabs.forEach((b) => {
    b.addEventListener("click", () => {
      filter = b.dataset.type;
      tabs.forEach((x) => {
        x.classList.toggle("active", x === b);
        x.setAttribute("aria-selected", x === b ? "true" : "false");
      });
      render();
    });
  });

  searchEl.addEventListener("input", () => {
    query = searchEl.value;
    render();
  });

  /* цифры в шапке считаются из списка, чтобы не расходились с каталогом */
  const stats = {
    total: catalog.length,
    game: catalog.filter((p) => p.type === "game").length,
    series: catalog.filter((p) => p.type === "series").length,
    plat: new Set(catalog.flatMap((p) => p.platform.split("/").map((s) => s.trim().toLowerCase()))).size
  };

  [["statTotal", stats.total], ["statGame", stats.game], ["statSeries", stats.series], ["statPlat", stats.plat]]
    .forEach(([id, n]) => {
      const b = document.getElementById(id);
      if (b) { b.dataset.count = n; b.textContent = n; }
    });



  /* ============================ ФОН: РОЙ НАНИТОВ ============================ */
  /* Светящиеся точки медленно дрейфуют, соединяются линиями и отталкиваются от курсора,
     а на заднем плане плавают большие шестиугольники, как на экранах Solver. */

  (function swarmBackground() {
    const canvas = document.createElement("canvas");
    canvas.id = "fpSwarm";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);

    const css = document.createElement("style");
    css.textContent = [
      "#fpSwarm{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:.6}",
      "main,footer{position:relative;z-index:1}",
      "@media (max-width:750px){#fpSwarm{opacity:.4}}"
    ].join("\n");
    document.head.append(css);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const LINK = 125;
    const rand = (a, b) => a + Math.random() * (b - a);

    let w = 0, h = 0, dpr = 1;
    let dots = [];
    let hexes = [];
    const mouse = { x: -999, y: -999 };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const n = Math.min(90, Math.max(24, Math.floor((w * h) / 17000)));
      dots = Array.from({ length: n }, () => ({
        x: rand(0, w), y: rand(0, h),
        vx: rand(-0.28, 0.28), vy: rand(-0.28, 0.28),
        r: rand(1, 2.2)
      }));

      const hn = w < 750 ? 3 : 5;
      hexes = Array.from({ length: hn }, () => ({
        x: rand(0, w), y: rand(0, h),
        vx: rand(-0.12, 0.12), vy: rand(-0.12, 0.12),
        size: rand(40, 110),
        rot: rand(0, Math.PI),
        spin: rand(-0.003, 0.003),
        a: rand(0.07, 0.15)
      }));
    }

    function hexPath(x, y, size, rot) {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const ang = rot + (Math.PI / 3) * i;
        const px = x + Math.cos(ang) * size;
        const py = y + Math.sin(ang) * size;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);

      /* шестиугольники: контур и вложенный меньший */
      ctx.lineWidth = 1.5;
      for (const hx of hexes) {
        ctx.strokeStyle = "rgba(234, 255, 0, " + hx.a + ")";
        hexPath(hx.x, hx.y, hx.size, hx.rot);
        ctx.stroke();
        ctx.strokeStyle = "rgba(234, 255, 0, " + hx.a * 0.6 + ")";
        hexPath(hx.x, hx.y, hx.size * 0.6, hx.rot);
        ctx.stroke();
      }

      /* линии между близкими точками */
      ctx.lineWidth = 1;
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            const k = 1 - Math.sqrt(d2) / LINK;
            ctx.strokeStyle = "rgba(234, 255, 0, " + (k * 0.22) + ")";
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      /* сами точки со свечением */
      ctx.shadowColor = "rgba(234, 255, 0, 0.8)";
      ctx.shadowBlur = 6;
      ctx.fillStyle = "rgba(234, 255, 0, 0.65)";
      for (const d of dots) {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    }

    function step() {
      for (const d of dots) {
        /* курсор мягко отталкивает точки */
        const dx = d.x - mouse.x, dy = d.y - mouse.y;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < 140 * 140 && dist2 > 1) {
          const dist = Math.sqrt(dist2);
          const f = (1 - dist / 140) * 0.5;
          d.vx += (dx / dist) * f * 0.1;
          d.vy += (dy / dist) * f * 0.1;
        }

        /* лёгкое трение, чтобы после толчка точки успокаивались */
        d.vx *= 0.995;
        d.vy *= 0.995;
        if (Math.abs(d.vx) < 0.06) d.vx += rand(-0.01, 0.01);
        if (Math.abs(d.vy) < 0.06) d.vy += rand(-0.01, 0.01);

        d.x += d.vx;
        d.y += d.vy;

        if (d.x < -10) d.x = w + 10; else if (d.x > w + 10) d.x = -10;
        if (d.y < -10) d.y = h + 10; else if (d.y > h + 10) d.y = -10;
      }

      for (const hx of hexes) {
        hx.x += hx.vx;
        hx.y += hx.vy;
        hx.rot += hx.spin;
        const m = hx.size;
        if (hx.x < -m) hx.x = w + m; else if (hx.x > w + m) hx.x = -m;
        if (hx.y < -m) hx.y = h + m; else if (hx.y > h + m) hx.y = -m;
      }
    }

    let last = 0;

    function loop(now) {
      requestAnimationFrame(loop);
      if (document.hidden || now - last < 33) return;   /* ~30 кадров в секунду */
      last = now;
      step();
      draw();
    }

    window.addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    window.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });

    let timer;
    window.addEventListener("resize", () => {
      clearTimeout(timer);
      timer = setTimeout(() => { resize(); draw(); }, 200);
    });

    resize();
    draw();
    if (!reduceMotion) requestAnimationFrame(loop);
  })();

  /* раздел «Добавить проект» убран: чистим его и в HTML, если он там остался */
  const submitBox = document.getElementById("submit");
  if (submitBox) submitBox.remove();
  document.querySelectorAll('a[href="#submit"]').forEach((a) => a.remove());

  render();
})();
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// Заранее создаём буфер шума, чтобы не генерировать его при каждом клике
const noiseBuffer = (() => {
  const size = Math.floor(audioCtx.sampleRate * 0.05);
  const buffer = audioCtx.createBuffer(1, size, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < size; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / size, 3);
  }
  return buffer;
})();

function playKeySound() {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const t = audioCtx.currentTime;

  // Небольшая случайность, чтобы каждый клик звучал чуть по-разному
  const variation = 0.9 + Math.random() * 0.2;

  const master = audioCtx.createGain();
  master.gain.value = 0.5; // общая громкость (0-1)
  master.connect(audioCtx.destination);

  // 1. Резкий "клак" (пластик клавиши)
  const noise = audioCtx.createBufferSource();
  noise.buffer = noiseBuffer;
  const bandpass = audioCtx.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.frequency.value = 3500 * variation;
  bandpass.Q.value = 0.8;
  const noiseGain = audioCtx.createGain();
  noiseGain.gain.setValueAtTime(1, t);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
  noise.connect(bandpass);
  bandpass.connect(noiseGain);
  noiseGain.connect(master);
  noise.start(t);

  // 2. Глухой "стук" (клавиша бьёт по основанию)
  const osc = audioCtx.createOscillator();
  const oscGain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(220 * variation, t);
  osc.frequency.exponentialRampToValueAtTime(70, t + 0.04);
  oscGain.gain.setValueAtTime(0.7, t);
  oscGain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
  osc.connect(oscGain);
  oscGain.connect(master);
  osc.start(t);
  osc.stop(t + 0.06);
}

// Звук на кнопки и ссылки
document.addEventListener('click', (e) => {
  const el = e.target.closest('button, a[href], input[type="button"], input[type="submit"], [role="button"]');
  if (!el || el.disabled || el.classList.contains('no-sound')) return;

  playKeySound();

  // Для ссылок на другую страницу: короткая задержка, чтобы звук успел сыграть
  const isLink = el.tagName === 'A';
  const sameTab = !el.target || el.target === '_self';
  const plainClick = !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0);
  const isHash = el.getAttribute('href')?.startsWith('#');

  if (isLink && sameTab && plainClick && !isHash && !e.defaultPrevented) {
    e.preventDefault();
    setTimeout(() => { window.location.href = el.href; }, 100);
  }
});