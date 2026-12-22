/* =========================
   ИНФОРМАЦИЯ О ПЕРСОНАЖАХ И СЕРИЯХ
   Подключается ПОСЛЕ script.js
   Формат: "ИМЯ": [короткое описание, полное описание, дебют, серии, озвучка]
========================= */
(function () {
  const ALL = "Все 8 серий";

  const INFO = {
    "UZI": ["Главная героиня сериала. Бунтарка-подросток, дочь Khan и Nori Doorman. Носит рейлган.",
      "Главная героиня Murder Drones. Мятежная Worker Drone-подросток, единственная дочь Khan и Nori: от матери ей достались фиолетовые волосы и неоновые фиолетовые глаза. Подружившись с N, которого прислали её убить, Uzi оказывается связана с Absolute Solver. В Cabin Fever её силы выходят из-под контроля, а в финале Absolute End она вместе с N сражается против Cyn.",
      "Pilot (серия 1)", ALL, "Elsie Lovelock"],
    "N": ["Disassembly Drone с обозначением N. Дружелюбный дейтерагонист, друг Uzi.",
      "Serial Designation N, дейтерагонист сериала. Disassembly Drone, которого отправили уничтожить Uzi, но он с ней подружился и старается быть полезным своему отряду. Серия Home намекает, а Dead End подтверждает, что N и его друзей превратил в Disassembly Drones сам Absolute Solver. N тайно влюблён в V.",
      "Pilot (серия 1)", ALL, "Michael Kovach"],
    "V": ["Disassembly Drone с обозначением V. Кровожадная и импульсивная.",
      "Serial Designation V, третья главная героиня. Импульсивная Disassembly Drone, в которую тайно влюблён N. По данным вики, у неё есть собственная цель, связанная с Cyn. Doll показывает ей воспоминание, как V убила её мать. В Dead End V остаётся одна, окружённая Sentinels, и приручает красноглазого Sentinel по имени Sparky.",
      "Pilot (серия 1)", "Pilot, Heartbeat, The Promening, Cabin Fever, Dead End, Absolute End", "Nola Klop"],
    "J": ["Disassembly Drone с обозначением J. «Смертельная трудоголичка», лидер отряда.",
      "Serial Designation J, лидер отряда N и V. Её уничтожает рейлган Uzi, но затем J восстанавливает Tessa и открывает ей «ложь», которую внушила Cyn. После этого J возвращается на Copper-9 и работает против планов Cyn.",
      "Pilot (серия 1)", "Pilot, The Promening, Cabin Fever (и другие серии)", "Shara Kirby"],
    "KHAN": ["Отец Uzi. Трусоватый дрон, одержимый дверями. Член Worker Defense Force.",
      "Khan Doorman, отец Uzi и муж Nori. Помешан на дверях: построил первую дверь колонии. Во флэшбеке The Promening показывает Uzi фото её матери. В Heartbeat на встрече с учителем узнаёт, что Uzi однажды взяла под контроль сознание Braidon. На старой групповой фотографии из Camp 98.7 он снят с Nori, Yeva, отцом Doll, Ron и Sarah.",
      "Pilot (серия 1)", "Pilot, Heartbeat, The Promening (флэшбек)", "David J. Dixon"],
    "LIZZY": ["Самая популярная девочка в классе Uzi. Лучшая подруга V.",
      "Одноклассница Uzi, самая популярная в школьной иерархии, обожает подкалывать Uzi. Раньше дружила с Doll, но после того, как Doll приняла Absolute Solver, подружилась с V. В финале Lizzy попадает в космос, а за ней гонится Sparky.",
      "Pilot (серия 1)", "Pilot, Heartbeat, The Promening, Cabin Fever, Absolute End", "Caitlin Dizon (в Pilot: Katie Hood)"],
    "THAD": ["Одноклассник Uzi. Школьный качок, друг N.",
      "Worker Drone с повадками школьного качка. Единственный, кто осмелился отбиваться при первом вторжении J и V, пока его не спасли Uzi и N. Известен вечеринками только для крутых. В Cabin Fever выясняется, что он дружит с N.",
      "Pilot (серия 1)", "Pilot, Heartbeat, Cabin Fever", "Sean Chiplock"],
    "TEACHER": ["Учитель Uzi. Невозмутимый и равнодушный к опасности.",
      "Учитель Uzi и её одноклассников. Совершенно апатичный и бесстрашный: не переживает за учеников, даже когда рядом опасность. В Heartbeat на встрече с Khan упоминает случай, когда Uzi взяла под контроль Braidon.",
      "Pilot (серия 1)", "Pilot, Heartbeat, Cabin Fever", "Liam Vickers (создатель сериала)"],
    "DOLL": ["Русскоговорящая одноклассница Uzi. Использует Absolute Solver.",
      "Worker Drone, говорящая по-русски. Использует Absolute Solver после того, как увидела, как V убила её мать. В The Promening убивает нескольких Worker Drones, в Home у неё появляется повязка на левом глазу. В Dead End держит в руках keybug. Уникальна тем, что, кроме Uzi, единственная связана с программой Solver.",
      "Pilot (серия 1)", "Pilot, Heartbeat, The Promening, Home, Dead End", "Emma Breezy"],
    "CYN": ["Worker Drone, первый известный носитель Absolute Solver.",
      "Одна из горничных Elliott Manor. Выясняется, что она «зомби»-дрон, самовключившаяся после неправильной утилизации, и первый известный носитель Absolute Solver, который уничтожил Землю. Главный противник финала: в Absolute End Uzi и N сражаются с Cyn.",
      "Heartbeat (серия 2)", "Heartbeat, Home, Absolute End", "Allanah Fitzgerald"],
    "NORI": ["Мать Uzi и жена Khan. Бывшая жительница Camp 98.7.",
      "Nori Doorman, мать Uzi. Вместе с Yeva жила в Camp 98.7. После нападения Disassembly Drone пострадала от нанитной кислоты. В Mass Destruction пытаются изгнать из неё Absolute Solver, и она оказывается одержима им.",
      "The Promening (серия 3, на фото)", "The Promening, Dead End, Mass Destruction", "Darcy Maguire"],
    "YEVA": ["Мать Doll. Подопытный «48» из Cabin Fever Labs.",
      "Worker Drone, мать Doll. Как и Nori, жила в Camp 98.7. В Mass Destruction её находят среди подопытных лаборатории (под номером 48), и она останавливает в воздухе летящий Crucifix Patch.",
      "The Promening (серия 3, на фото)", "The Promening (фото), Mass Destruction", ""],
    "SARAH": ["Worker Drone из Worker Defense Force.",
      "Верный член Worker Defense Force. В Heartbeat докладывает Khan о гибели Frank и Tim. Есть на групповой фотографии из Camp 98.7 вместе с Khan, Nori, Yeva и Ron.",
      "Heartbeat (серия 2)", "Heartbeat", ""],
    "RON": ["Worker Drone. Впускает Uzi, N и Thad обратно в колонию.",
      "Worker Drone, который в Heartbeat впускает Uzi, N и Thad обратно внутрь. Есть на групповой фотографии из Camp 98.7. Не путать с Ronathan, который возит класс на экскурсию в Cabin Fever.",
      "Heartbeat (серия 2)", "Heartbeat", "Jasmine Yang"],
    "DARREN": ["Worker Drone из Cabin Fever. Убит Uzi.",
      "Worker Drone, появляется в серии Cabin Fever, где его убивает Uzi.",
      "Cabin Fever (серия 4)", "Cabin Fever", "David J. Dixon"],
    "REBECCA": ["Одноклассница Uzi. Убита в Cabin Fever.",
      "Worker Drone. В The Promening Lizzy говорит ей, что она не может сидеть с ней и Doll. В Cabin Fever возвращается в лагерь без ног, а затем её убивает Uzi. Её тело мелькает в Absolute End.",
      "The Promening (серия 3)", "The Promening, Cabin Fever, Absolute End", "Nola Klop"],
    "EMILY": ["Worker Drone из Cabin Fever.",
      "Worker Drone из класса Uzi. В Cabin Fever плывёт в одной лодке с N, Rebecca и Braidon и сидит у костра с одноклассниками.",
      "Cabin Fever (серия 4)", "Cabin Fever", ""],
    "SAM": ["Worker Drone из Cabin Fever. Убит Uzi.",
      "Worker Drone. В Cabin Fever Braidon случайно наступает ему на голову, выходя из автобуса. Позже Sam убит Uzi.",
      "Cabin Fever (серия 4)", "Cabin Fever", "Sean Chiplock"],
    "BRAIDEN": ["Одноклассник Uzi с горящей головой. Погиб в Cabin Fever.",
      "Одноклассник Uzi (в вики пишется Braidon, в титрах Braiden). В Heartbeat Uzi берёт под контроль его сознание, после чего его голова загорается. В Cabin Fever стреляет в соседа на стрельбе из лука, а затем его убивает Uzi. Его тело мелькает в Absolute End.",
      "Heartbeat (серия 2)", "Heartbeat, The Promening, Cabin Fever, Absolute End", ""],
    "ALICE": ["Дикая Worker Drone из Cabin Fever Labs. Убита Sentinel.",
      "Одичавшая Worker Drone, жившая в подземном офисном комплексе Cabin Fever Labs (номер 017). Пряталась от Sentinels и собирала детали с погибших дронов. Была подопытной в исследованиях Absolute Solver. Убита Sentinel. В антагонистических вики указано, что она винила Nori в давней трагедии.",
      "Dead End (серия 6)", "Dead End", "Amber May"],
    "BEAU": ["Дрон-паучок, помощник Alice.",
      "Разумный Worker Drone в облике паучка. Помогает Alice заманивать дронов в ловушки, чтобы забирать у них детали. В Absolute End шляпу Beau носит Sparky.",
      "Dead End (серия 6)", "Dead End, Absolute End (шляпа)", ""],
    "AMDA": ["Worker Drone 029. Подопытная Cabin Fever Labs.",
      "Worker Drone с номером 029, одна из подопытных Cabin Fever Labs. Пытаясь спасти другого дрона, была убита Sentinel, а затем найдена и обезглавлена Alice.",
      "Dead End (серия 6)", "Dead End", "Lizzie Freeman"],
    "MAKAROV": ["Worker Drone на службе у Khan. Убит N.",
      "Worker Drone, работавший на Khan, с накладными усами, как у Khan. Играл в карты с Todd и Braxton. Когда N выломал дверь, побежал, но был убит ракетой N.",
      "серия уточняется", "", "Cameron Gavinski"],
    "BRAXTON": ["Worker Drone на службе у Khan.",
      "Worker Drone, играл в карты с Makarov и Todd, когда N выломал дверь. Судьба в источниках не уточняется.",
      "серия уточняется", "", ""],
    "GRANT": ["Worker Drone в каске. Убит V.",
      "Worker Drone с зелёными неоновыми глазами, в коричневой каске и джемпере. Появляется в Pilot, где его убивает V во флэшбеке.",
      "Pilot (серия 1)", "Pilot", "Luke Lerdwichagul (сооснователь Glitch)"],
    "PENNY": ["Worker Drone с выпускного. Убита Doll.",
      "Worker Drone из The Promening: отдаёт V свою корону, а позже её убивает Doll.",
      "The Promening (серия 3)", "The Promening", "Elsie Lovelock"],
    "REID": ["Worker Drone. Первый дрон, убитый человеком.",
      "Worker Drone из The Promening, которого убивает «Tessa». Он первый Worker Drone, прямо убитый человеком. В титрах озвучку ошибочно приписали David J. Dixon.",
      "The Promening (серия 3)", "The Promening", "Michael Kovach"],
    "RILEY": ["Worker Drone из Pilot.",
      "Worker Drone с лаймовыми глазами в оранжевой каске и куртке. Появляется в Pilot, где виден на презентации рейлгана Uzi.",
      "Pilot (серия 1)", "Pilot", "Liam Vickers"],
    "TIM": ["Worker Drone. Убит ИИ Absolute Solver.",
      "Worker Drone, которого в Heartbeat убивает ИИ Absolute Solver. О гибели Tim и Frank Sarah сообщает Khan.",
      "Heartbeat (серия 2)", "Heartbeat", "Edwyn Tiong"],
    "BUTLER N": ["Образ N из прошлого в Elliott Manor.",
      "Образ N, связанный с его прошлым слуги в Elliott Manor. Серия Home показывает воспоминания N о доме, где он вместе с V, J и Cyn служил слугой.",
      "Home (серия 5)", "Home", "Michael Kovach"],
    "HOUSEMAID V": ["Образ V из прошлого в Elliott Manor.",
      "Образ V, связанный с её прошлым слуги в Elliott Manor. Серия Home показывает воспоминания о доме, где V вместе с N, J и Cyn служила слугой.",
      "Home (серия 5)", "Home", "Nola Klop"],
    "HOUSEMAID J": ["Образ J из прошлого в Elliott Manor.",
      "Образ J, связанный с её прошлым слуги в Elliott Manor. Серия Home показывает воспоминания о доме, где J вместе с N, V и Cyn служила слугой.",
      "Home (серия 5)", "Home", "Shara Kirby"],
    "CYNTESSA": ["Образ Cyn, выдающей себя за Tessa Elliott.",
      "Название образа, в котором Cyn связана с Tessa Elliott. По данным вики, Cyn присвоила личность и тело настоящей Tessa, которая давно погибла. Подробности в карточках CYN и TESSA.",
      "Heartbeat (серия 2)", "Heartbeat, Home, Dead End, Absolute End", "Allanah Fitzgerald"],
    "TESSA": ["Образ «Tessa», под которым скрывается Absolute Solver.",
      "В Heartbeat появляется как техник JCJenson, якобы единственный выживший человек. По данным вики, это маскировка: настоящая Tessa давно мертва, а под её обликом скрываются Cyn и Absolute Solver. В Dead End Absolute Solver в облике Tessa помогает добраться до Cabin Fever Labs.",
      "Heartbeat (серия 2)", "Heartbeat, The Promening, Cabin Fever, Dead End", "Daisy Rose"],
    "TESSA ELLIOTT": ["Настоящая девочка из семьи Elliott. Давно мертва.",
      "Человеческая девочка, дочь James и Louisa Elliott. По данным вики, давно погибла, а Cyn присвоила её личность и тело. Через образ «Tessa» она связана со многими событиями сериала.",
      "Heartbeat (серия 2, образ)", "Heartbeat, Home", "Daisy Rose"],
    "JAMES ELLIOTT": ["Муж Louisa и отец Tessa. Убит Cyn.",
      "Человек, муж Louisa Elliott и отец Tessa. Показан силуэтом: высокий худой мужчина в цилиндре. Впервые появляется во флэшбеке Heartbeat, затем в Home. Убит Cyn.",
      "Heartbeat (серия 2, флэшбек)", "Heartbeat, Home", "David J.G. Doyle"],
    "LUISA ELLIOTT": ["Жена James и мать Tessa. Убита Cyn.",
      "Человек, жена James Elliott и мать Tessa. Появляется в воспоминаниях N в серии Home. Убита Cyn.",
      "Home (серия 5)", "Home", "Cecelia Ramsdale"],
    "MITCHELL": ["Стажёр JCJenson в Cabin Fever Labs.",
      "Человек, стажёр-учёный JCJenson в подземном соборе Cabin Fever Labs. По ошибке надел бейдж Dr. Chambers. Его посылают за Yeva, а потом на глазах у него Absolute Solver забирает Nori. Вероятно, погиб при коллапсе ядра Copper-9.",
      "Mass Destruction (серия 7)", "Mass Destruction", "Sean Chiplock"],
    "DR. CHAMBERS": ["Высокопоставленный учёный. Его бейдж носил Mitchell.",
      "Высокопоставленный учёный JCJenson. На экране не показан: в Mass Destruction Mitchell по ошибке надевает его бейдж и форму, чем запутывает коллег.",
      "Mass Destruction (серия 7, по бейджу)", "Mass Destruction", ""],
    "DR. RIDLEY": ["Учёная JCJenson. Пыталась удержать Solver под контролем.",
      "Человек, учёная JCJenson и руководитель эксперимента в Cabin Fever Labs. Пыталась удержать Absolute Solver под контролем, но не смогла и погибла: в Mass Destruction её затягивает в яму из плоти.",
      "Mass Destruction (серия 7)", "Mass Destruction", "Emma Breezy"],
    "SENTINELS": ["Роботы-рапторы, охраняющие Cabin Fever Labs.",
      "Sentinels, антидроновые роботизированные животные, похожие на рапторов. Охраняют Cabin Fever Labs и опаснее самих Disassembly Drones. Намёк на них есть в Cabin Fever: записка «LIGHTS BELOW» с царапинами от когтей. Главные противники в Dead End.",
      "Dead End (серия 6)", "Dead End, Absolute End", ""],
    "SPARKY": ["Красноглазый Sentinel. Питомец V.",
      "Anti-Drone Sentinel, охранявший Cabin Fever Labs. В Dead End укусил Absolute Solver в облике Tessa, замкнул и стал красноглазым. V приручила его. В Absolute End Sparky носит шляпу Beau и гонится за Lizzy.",
      "Dead End (серия 6)", "Dead End, Absolute End", ""],
    "ZOMBIE SPARKY": ["Вариант Sparky.",
      "Отдельная карточка-вариант Sparky. Канонические сведения о Sparky смотрите в карточке SPARKY.",
      "Dead End (серия 6)", "Dead End, Absolute End", ""],
    "KEY BUG": ["Золотой робот-таракан, ключ от лифта Cabin Fever Labs.",
      "Keybug, золотой робот-таракан, который активирует лифт в Cabin Fever Labs. Uzi находит его в Cabin Fever. В Dead End keybug оказывается у Doll, а потом Tessa забирает его.",
      "Cabin Fever (серия 4)", "Cabin Fever, Dead End", ""]
  };
  // Передаём базу персонажей кубику
window.SOLVER_CHARACTER_INFO = INFO;

// На страницах без базы пропускаем создание карточек
if (!document.querySelector(".modal-info")) return;

  /* [номер, название, дата выхода, о чём серия] */
  const EPISODES = [
    ["01", "PILOT", "29.10.2021", "Презентация рейлгана Uzi и первое вторжение J и V."],
    ["02", "HEARTBEAT", "18.11.2022", "Встреча Khan с учителем. ИИ Absolute Solver убивает Frank и Tim."],
    ["03", "THE PROMENING", "17.02.2023", "Uzi, N и V идут на выпускной, а Doll ведёт себя подозрительно."],
    ["04", "CABIN FEVER", "07.04.2023", "Экскурсия в Camp 98.7, поиск keybug."],
    ["05", "HOME", "09.06.2023", "Elliott Manor: Uzi помогает N вспомнить прошлое и узнать о Cyn."],
    ["06", "DEAD END", "18.08.2023", "Cabin Fever Labs и нашествие Sentinels."],
    ["07", "MASS DESTRUCTION", "29.03.2024", "Раскрываются истоки событий."],
    ["08", "ABSOLUTE END", "23.08.2024", "Финал: Uzi и N против Cyn."]
  ];
  const ALL_EPS = EPISODES.map(e => e[1]).join(" ");
  /* ---------- стили ---------- */
  const style = document.createElement("style");
  style.textContent = `
    .modal-info .wide { grid-column: 1 / -1; }
    .modal-info b { display: block; line-height: 1.5; }
    .episodes { width: 90%; max-width: 1400px; margin: auto; padding: 20px 0 100px; }
    .episode-list { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: 30px; }
    .episode {
      text-align: left; cursor: pointer; padding: 18px;
      background: linear-gradient(145deg, #171a1a, #0d0f0f);
      border: 1px solid #303333; color: var(--white);
      font-family: var(--mono); display: flex; flex-direction: column; gap: 8px;
      transition: transform .25s, border-color .25s, box-shadow .25s;
    }
    .episode:hover { transform: translateY(-4px); border-color: rgba(234,255,0,.6); box-shadow: 0 15px 40px rgba(0,0,0,.5); }
    .ep-num { color: var(--yellow); font-size: 30px; font-family: var(--display); }
    .ep-title { font-family: var(--display); font-size: 15px; letter-spacing: 1px; }
    .ep-date { color: var(--muted); font-size: 12px; }
    .ep-note { color: #a3a8a4; font-size: 13px; line-height: 1.5; }
    .ep-go { margin-top: auto; color: var(--yellow); font-size: 11px; letter-spacing: 1px; }
    @media (max-width: 1050px) { .episode-list { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 700px)  { .episode-list { grid-template-columns: 1fr; } }
  `;
  document.head.appendChild(style);

  /* ---------- окно: новые поля ---------- */
  const infoBox = document.querySelector(".modal-info");
  [["DEBUT", "modalDebut", ""], ["VOICE", "modalVoice", ""], ["EPISODES", "modalEpisodes", "wide"]]
    .forEach(([label, id, cls]) => {
      const box = document.createElement("div");
      if (cls) box.className = cls;
      const s = document.createElement("span");
      s.textContent = label;
      const b = document.createElement("b");
      b.id = id;
      b.textContent = "—";
      box.append(s, b);
      infoBox.append(box);
    });

  function showCard(card, name, full, debut, eps, voice) {
    const des = card.querySelector(".designation").textContent;
    const threat = card.querySelector(".danger").textContent;
    openCard(name, des, threat, full);
    document.getElementById("modalDebut").textContent = debut || "—";
    document.getElementById("modalVoice").textContent = voice || "—";
    document.getElementById("modalEpisodes").textContent = eps || "уточняется";
  }

  /* ---------- карточки ---------- */
  document.querySelectorAll(".card").forEach(card => {
    const name = card.dataset.name;
    const data = INFO[name];
    if (!data) return;
    const [short, full, debut, eps, voice] = data;

    card.querySelector(".card-description").textContent = short;

    if (debut && !/уточн/i.test(debut)) {
      const tag = document.createElement("span");
      tag.textContent = "EP · " + debut.split(" (")[0].toUpperCase();
      card.querySelector(".tags").append(tag);
    }

    /* заменяем кнопку, чтобы убрать старый обработчик */
    const old = card.querySelector(".details");
    const btn = old.cloneNode(true);
    old.replaceWith(btn);
    btn.addEventListener("click", () => showCard(card, name, full, debut, eps, voice));

    /* поиск только по имени — индекс задаётся в script.js */
  });

  /* ---------- раздел «Серии» ---------- */
  const system = document.getElementById("system");
  const section = document.createElement("section");
  section.className = "episodes";
  section.id = "episodes";

  const head = document.createElement("div");
  head.className = "database-title";
  head.innerHTML = '<div><p class="mini-title">EPISODES // 8 FILES</p><h2>EPISODE LOG</h2></div>' +
                   '<div class="records">Нажмите на серию, чтобы увидеть её персонажей</div>';

  const list = document.createElement("div");
  list.className = "episode-list";

  EPISODES.forEach(([num, title, date, note]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "episode";
    [["ep-num", num], ["ep-title", title], ["ep-date", date], ["ep-note", note], ["ep-go", "ПОКАЗАТЬ ПЕРСОНАЖЕЙ →"]]
      .forEach(([c, t]) => {
        const s = document.createElement("span");
        s.className = c;
        s.textContent = t;
        b.append(s);
      });
    b.addEventListener("click", () => {
      const input = document.getElementById("search");
      input.value = title.toLowerCase();
      input.dispatchEvent(new Event("input"));
      document.getElementById("database").scrollIntoView({ behavior: "smooth" });
    });
    list.append(b);
  });

  section.append(head, list);
  system.parentNode.insertBefore(section, system);

  /* ---------- ссылка в меню ---------- */
  const nav = document.querySelector("nav");
  const first = nav && nav.querySelector('a[href="#system"]');
  if (first) {
    const a = document.createElement("a");
    a.href = "#episodes";
    a.textContent = "EPISODES";
    nav.insertBefore(a, first);
  }
})();