/* SOLVER ADVISOR — CHARACTER DATABASE */
(function (w) {
  "use strict";

  const INFO = w.SOLVER_CHARACTER_INFO;
  const QA = w.SOLVER_ADVISOR_QA;

  if (!INFO || !Array.isArray(QA)) {
    console.error("Character database not loaded!");
    return;
  }

  const ALIASES = {
    UZI: ["Uzi Doorman", "Узи", "Узи Дорман"],
    N: ["Serial Designation N", "Эн"],
    V: ["Serial Designation V", "Ви"],
    J: ["Serial Designation J", "Джей"],
    KHAN: ["Khan Doorman", "Хан", "Хан Дверченко"],
    LIZZY: ["Lizzie", "Лиззи"],
    THAD: ["Тэд", "Тед"],
    TEACHER: ["Учитель", "Ustoz", "Преподаватель"],
    DOLL: ["Долл"],
    CYN: ["Син", "Сайн"],
    NORI: ["Nori Doorman", "Нори"],
    YEVA: ["Ева", "Йева"],
    SARAH: ["Сара"],
    RON: ["Рон"],
    DARREN: ["Даррен"],
    REBECCA: ["Ребекка"],
    EMILY: ["Эмили"],
    SAM: ["Сэм"],
    BRAIDEN: ["Braidon", "Брейдон", "Брейден"],
    ALICE: ["Алиса"],
    BEAU: ["Бо"],
    AMDA: ["Амда"],
    MAKAROV: ["Макаров"],
    BRAXTON: ["Брэкстон"],
    GRANT: ["Грант"],
    PENNY: ["Пенни"],
    REID: ["Рид"],
    RILEY: ["Райли"],
    TIM: ["Тим"],
    "BUTLER N": ["N Butler", "Дворецкий N"],
    "HOUSEMAID V": ["V Housemaid", "Горничная V"],
    "HOUSEMAID J": ["J Housemaid", "Горничная J"],
    CYNTESSA: ["Cyn Tessa", "Синтесса"],
    TESSA: ["Тесса"],
    "TESSA ELLIOTT": ["Tessa Elliot", "Настоящая Тесса"],
    "JAMES ELLIOTT": ["James Elliot", "Джеймс Эллиот"],
    "LUISA ELLIOTT": ["Louisa Elliott", "Луиза Эллиот"],
    MITCHELL: ["Митчелл"],
    "DR. CHAMBERS": ["Dr Chambers", "Доктор Чемберс"],
    "DR. RIDLEY": ["Dr Ridley", "Доктор Ридли"],
    SENTINELS: ["Sentinel", "Сентинел", "Сентинелы"],
    SPARKY: ["Спарки"],
    "ZOMBIE SPARKY": ["Zombie Sparky", "Зомби Спарки"],
    "KEY BUG": ["Keybug", "Кейбаг", "Ключевой жук"]
  };

  function normalize(value) {
    return String(value)
      .toLowerCase()
      .replace(/ё/g, "е")
      .replace(/[‘’`´]/g, "'")
      .replace(/[^a-zа-яё0-9'\-\s]/gi, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function titleCase(value) {
    return value.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
  }

  function makeAnswer(name, data) {
    const full = data[1] || data[0] || "Описание отсутствует.";
    const debut = data[2] || "Не указан";
    const episodes = data[3] || "Не указаны";
    const voice = data[4] || "Не указана";

    const displayName = titleCase(name);

    return {
      ru:
        "Персонаж " + displayName + ": " +
        full +
        " Дебют: " + debut +
        ". Серии: " + episodes +
        ". Озвучка: " + voice + ".",

      en:
        "Character " + displayName + ": " +
        full +
        " First appearance: " + debut +
        ". Episodes: " + episodes +
        ". Voice actor: " + voice +
        ". (Description is stored in Russian.)",

      uz:
        displayName + " personaji: " +
        full +
        " Birinchi chiqishi: " + debut +
        ". Qismlar: " + episodes +
        ". Ovoz aktyori: " + voice +
        ". (Tavsif rus tilida saqlangan.)"
    };
  }

  const RU = [
    "кто такой ",
    "кто такая ",
    "кто такое ",
    "кто этот ",
    "кто эта ",
    "расскажи про ",
    "расскажи о ",
    "расскажи мне про ",
    "расскажи мне о ",
    "расскажи про персонажа ",
    "расскажи мне о персонаже ",
    "информация о ",
    "описание персонажа ",
    "что за персонаж "
  ];

  const EN = [
    "who is ",
    "who's ",
    "tell me about ",
    "describe ",
    "what is ",
    "who is the character "
  ];

  function buildKeys(alias) {
    const keys = [];

    RU.forEach(prefix => keys.push(prefix + alias));
    EN.forEach(prefix => keys.push(prefix + alias));

    // Узбекский
    keys.push(
      alias + " kim",
      alias + " kim o'zi",
      alias + " haqida",
      alias + " haqida ayt",
      alias + " haqida aytib ber",
      alias + " haqida gapir",
      "kim " + alias,
      "bu " + alias + " kim"
    );

    // Дополнительные варианты
    keys.push(
      "who is " + alias + " in murder drones",
      "кто такой " + alias + " в murder drones",
      "кто такая " + alias + " в murder drones",
      alias + " кто такой",
      alias + " кто такая"
    );

    return [...new Set(keys.map(normalize))];
  }

  // Автоматически добавляем все персонажи из INFO
  Object.entries(INFO).forEach(([name, data]) => {
    const aliases = [
      name,
      ...(ALIASES[name] || [])
    ];

    const keys = aliases.flatMap(alias =>
      buildKeys(normalize(alias))
    );

    QA.push({
      keys: [...new Set(keys)],

      a: makeAnswer(name, data),

      href: "index.html#database"
    });
  });

  console.log(
    "SOLVER ADVISOR: загружено персонажей:",
    Object.keys(INFO).length
  );

})(window);